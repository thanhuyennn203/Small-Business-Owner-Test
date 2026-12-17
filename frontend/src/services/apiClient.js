import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const body = error.response?.data;
    const err = new Error(body?.message || 'Cannot connect to server');
    err.status = error.response?.status;
    err.errors = body?.errors || [];
    return Promise.reject(err);
  }
);

export default apiClient;