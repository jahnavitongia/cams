import { createContext, useContext, useMemo, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('cams_user');
    return raw ? JSON.parse(raw) : null;
  });

  const syncSession = (data) => {
    localStorage.setItem('cams_token', data.token);
    localStorage.setItem('cams_user', JSON.stringify(data));
    setUser(data);
  };

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    syncSession(data);
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    syncSession(data);
  };

  const updateProfile = async (payload) => {
    const { data } = await api.put('/users/me', payload);
    syncSession(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('cams_token');
    localStorage.removeItem('cams_user');
    setUser(null);
  };

  const value = useMemo(() => ({
    user,
    isAdmin: user?.roles?.includes('ROLE_ADMIN'),
    login,
    register,
    updateProfile,
    logout
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
