import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cams_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const data = error.response?.data;
    const details = data?.details;

    let message = data?.message;

    if (details && typeof details === 'object') {
      const detailText = Object.values(details).filter(Boolean).join(', ');
      message = message ? `${message}: ${detailText}` : detailText;
    }

    if (!message) {
      if (status === 401) message = 'Your session has expired. Please login again.';
      else if (status === 403) message = 'You do not have permission to perform this action.';
      else if (status >= 500) message = 'Unexpected server error. Please try again.';
      else message = 'Something went wrong.';
    }

    const appError = new Error(message);
    appError.status = status;
    appError.details = details;
    return Promise.reject(appError);
  }
);

export default api;
