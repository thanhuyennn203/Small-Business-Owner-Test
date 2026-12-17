import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverPayload = error.response?.data;
    const normalizedError = new Error(
      serverPayload?.message || error.message || 'Unable to connect to the server'
    );
    normalizedError.status = error.response?.status || null;
    normalizedError.errors = serverPayload?.errors || [];
    return Promise.reject(normalizedError);
  }
);

export default api;
