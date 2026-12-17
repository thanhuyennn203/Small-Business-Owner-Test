const AppError = require("../utils/AppError");

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const isAppError = err instanceof AppError;

  const statusCode = isAppError ? err.statusCode : 500;

  const message = isAppError ? err.message : "Internal server error";

  const errors = isAppError ? err.errors : [];

  if (statusCode >= 500) {
    console.error(err);
  } else {
    console.warn(`${req.method} ${req.originalUrl}: ${statusCode}`);
  }

  return res.status(statusCode).json({
    success: false,
    message: message,
    errors: errors,
  });
}

module.exports = errorHandler;
