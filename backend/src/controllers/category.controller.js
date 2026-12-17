const categoryService = require("../services/category.service");
const AppError = require("../utils/AppError");

async function getCategories(req, res, next) {
  try {
    // Get query parameters
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    // Validate query parameters
    const errors = [];

    if (!Number.isSafeInteger(page) || page < 1) {
      errors.push({
        field: "page",
        message: "Page must be a positive integer",
      });
    }

    if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
      errors.push({
        field: "limit",
        message: "Limit must be between 1 and 100",
      });
    }

    if (!errors.length && !Number.isSafeInteger((page - 1) * limit)) {
      errors.push({
        field: "page",
        message: "Page is too large",
      });
    }

    if (errors.length > 0) {
      throw new AppError(400, "Invalid query parameters", errors);
    }

    const pool = req.app.locals.pool;

    const result = await categoryService.getCategories(pool, page, limit);

    return res.status(200).json({
      success: true,
      message: "Success",
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getCategories };
