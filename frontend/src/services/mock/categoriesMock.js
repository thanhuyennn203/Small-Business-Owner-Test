// Khớp seed.sql của BE (bảng categories)
const MOCK_CATEGORIES = [
  { id: 1, name: 'Coffee' },
  { id: 2, name: 'Dairy' },
  { id: 3, name: 'Tea & Powder' },
  { id: 4, name: 'Syrup & Sweeteners' },
  { id: 5, name: 'Packaging' },
];

export function getMockCategories({ page, limit }) {
  const start = (page - 1) * limit;
  const total = MOCK_CATEGORIES.length;
  return Promise.resolve({
    success: true,
    message: 'Success',
    data: MOCK_CATEGORIES.slice(start, start + limit),
    meta: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  });
}
