import apiClient from './apiClient';
import { API_ENDPOINTS } from '../constants/apiEndpoints';

const categoryService = {
  getAll: () => apiClient.get(API_ENDPOINTS.CATEGORIES),
  getById: (id) => apiClient.get(`${API_ENDPOINTS.CATEGORIES}/${id}`),
};

export default categoryService;