const categoryService = require('../services/category.service');

const getCategories = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const search = (req.query.search || '').trim();

    const { rows, total } = await categoryService.getCategories({ search, page, limit });

    return res.json({
      success: true,
      message: 'Get categories successfully',
      data: rows,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
      errors: null,
    });
  } catch (err) {
    return next(err);
  }
};

const getCategoryById = async (req, res, next) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id);

    return res.json({
      success: true,
      message: 'Get category successfully',
      data: category,
      meta: null,
      errors: null,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { getCategories, getCategoryById };