const pool = require('../config/db');
const AppError = require('../utils/AppError');

const getCategories = async ({ search = '', page = 1, limit = 10 }) => {
  const offset = (page - 1) * limit;
  const keyword = `%${search}%`;

  const [rows] = await pool.query(
    `SELECT id, name
     FROM categories
     WHERE name LIKE ?
     ORDER BY name ASC
     LIMIT ? OFFSET ?`,
    [keyword, limit, offset]
  );

  const [[{ total }]] = await pool.query(
    'SELECT COUNT(*) AS total FROM categories WHERE name LIKE ?',
    [keyword]
  );

  return { rows, total };
};

const getCategoryById = async (id) => {
  const [rows] = await pool.query(
    `SELECT id, name
     FROM categories
     WHERE id = ?`,
    [id]
  );

  if (rows.length === 0) {
    throw new AppError('Category not found', 404);
  }

  return rows[0];
};

module.exports = { getCategories, getCategoryById };