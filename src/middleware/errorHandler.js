export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found.",
  });
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || err.status || 500;
  const isOperational = statusCode < 500;

  if (!isOperational) {
    console.error("Internal server error:", err);
  }

  return res.status(statusCode).json({
    success: false,
    message: isOperational ? err.message : "Internal server error.",
  });
};
