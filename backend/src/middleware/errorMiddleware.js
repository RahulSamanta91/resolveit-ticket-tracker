
export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;

  next(error);
};

// Handle unexpected errors consistently across the application.
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || err.status || 500;

  // Keep detailed error information in the server logs.
  console.error(err);

  res.status(statusCode).json({
    success: false,
    message: err.message || "Something went wrong on the server.",
  });
};
