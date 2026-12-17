import api from './api';
import { API_ENDPOINTS } from '../constants/apiEndpoints';
import { DEFAULT_LIMIT, DEFAULT_PAGE } from '../constants/pagination';
import { getMockCategories } from './mock/categoriesMock';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

/**
 * Fetch paginated list of categories.
 * Expected BE response:
 * {
 *   success: true,
 *   message: "Success",
 *   data: [{ id, name }],
 *   meta: { page, limit, total, totalPages }
 * }
 */
export async function getCategories({ page = DEFAULT_PAGE, limit = DEFAULT_LIMIT } = {}) {
  if (USE_MOCK) {
    return getMockCategories({ page, limit });
  }

  const response = await api.get(API_ENDPOINTS.CATEGORIES, {
    params: { page, limit },
  });

  const payload = response.data;

  if (payload?.success === false) {
    const apiError = new Error(payload.message || 'Failed to load categories');
    apiError.errors = payload.errors || [];
    throw apiError;
  }

  const items = Array.isArray(payload?.data) ? payload.data : payload?.data?.items || [];

  return {
    success: true,
    message: payload?.message || 'Success',
    data: items,
    meta: payload?.meta || {
      page,
      limit,
      total: items.length,
      totalPages: Math.max(1, Math.ceil(items.length / limit)),
    },
  };
}
