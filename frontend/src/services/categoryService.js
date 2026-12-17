import apiClient from './apiClient';
import { API_ENDPOINTS } from '../constants/apiEndpoints';
import { DEFAULT_LIMIT, DEFAULT_PAGE } from '../constants/pagination';
import { getMockCategories } from './mock/categoriesMock';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

/**
 * GET /api/categories?page=&limit=
 *
 * Thành công: { success: true, message, data: [{ id, name }], meta: { page, limit, total, totalPages } }
 * Lỗi: ném ApiError { status, message, errors: [{ field, message }] }
 *
 * @returns {Promise<{ items: Array<{id:number,name:string}>, meta: object, message: string }>}
 */
export async function getCategories({ page = DEFAULT_PAGE, limit = DEFAULT_LIMIT } = {}) {
  const body = USE_MOCK
    ? await getMockCategories({ page, limit })
    : await apiClient.get(API_ENDPOINTS.CATEGORIES, { params: { page, limit } });

  const items = Array.isArray(body.data) ? body.data : [];
  const total = body.meta?.total ?? items.length;

  return {
    items,
    message: body.message,
    // BE chưa trả meta (endpoint không phân trang) thì tự dựng meta để Table vẫn chạy
    meta: body.meta ?? {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}
