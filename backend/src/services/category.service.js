async function getCategories(pool, page, limit) {
  const offset = (page - 1) * limit;

  // Count total categories
  const [countRows] = await pool.query(
    "SELECT COUNT(*) AS total FROM categories",
  );

  const total = Number(countRows[0].total);

  // Get categories by page
  const [rows] = await pool.query(
    `SELECT id, name FROM categories
         ORDER BY id
         LIMIT ? OFFSET ?`,
    [limit, offset],
  );

  return {
    data: rows,
    meta: {
      page: page,
      limit: limit,
      total: total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

module.exports = { getCategories };
