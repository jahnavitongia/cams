import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import AssetManagement from './pages/AssetManagement';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import EmployeePortal from './pages/EmployeePortal';
import ProfilePage from './pages/ProfilePage';
import RequestsPage from './pages/RequestsPage';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/my-assets" element={<EmployeePortal />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route element={<ProtectedRoute adminOnly />}>
                <Route path="/assets" element={<AssetManagement />} />
                <Route path="/requests" element={<RequestsPage />} />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
