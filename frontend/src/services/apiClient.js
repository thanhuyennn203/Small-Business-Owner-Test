import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Return response body directly: { success, message, data, meta, errors }
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || 'Cannot connect to server';
    return Promise.reject(new Error(message));
  }
);

export default apiClient;