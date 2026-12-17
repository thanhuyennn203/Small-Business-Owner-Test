import axios from 'axios';

/**
 * Lỗi thống nhất cho mọi request API.
 * Map từ format lỗi BE: { success: false, message, errors: [{ field, message }] }
 */
export class ApiError extends Error {
  constructor({ status = 0, message = 'Something went wrong', errors = [] } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
});

// Gắn JWT (khi đã có luồng Auth)
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('sbo_access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Chuẩn hoá: trả thẳng body { success, message, data, meta }; mọi lỗi -> ApiError
apiClient.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body?.success === false) {
      throw new ApiError({
        status: response.status,
        message: body.message,
        errors: body.errors ?? [],
      });
    }
    return body;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      return Promise.reject(
        new ApiError({
          status,
          message: data?.message || error.message,
          errors: data?.errors ?? [],
        }),
      );
    }
    // Không có response: BE chưa chạy, mất mạng hoặc timeout
    return Promise.reject(
      new ApiError({ message: 'Cannot connect to server. Please try again.' }),
    );
  },
);

export default apiClient;
