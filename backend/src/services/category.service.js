import pool from '../config/db.js';

export const getAll = async () => {
  const [rows] = await pool.query('SELECT id, name FROM categories ORDER BY name ASC');
  return rows;
};