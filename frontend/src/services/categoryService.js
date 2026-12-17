import apiClient from './apiClient';
import { API_ENDPOINTS } from '../constants/apiEndpoints';
import { mockCategories } from './mock/mockData';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

const getAllMock = async ({ page, limit }) => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const start = (page - 1) * limit;
  const total = mockCategories.length;
  return {
    items: mockCategories.slice(start, start + limit),
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
};

const categoryService = {
  getAll: async ({ page, limit }) => {
    if (USE_MOCK) return getAllMock({ page, limit });

    const res = await apiClient.get(API_ENDPOINTS.CATEGORIES, {
      params: { page, limit },
    });
    return { items: res.data, meta: res.meta };
  },
};

export default categoryService;