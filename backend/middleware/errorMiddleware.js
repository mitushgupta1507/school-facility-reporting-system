class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;

    Error.captureStackTrace(this, this.constructor);
  }
}

const errorMiddleware = (err, req, res, next) => {
  let error = { ...err };

  error.message = err.message;

  // Wrong MongoDB ObjectId
  if (err.name === "CastError") {
    error = new ErrorHandler("Resource not found.", 404);
  }

  // Duplicate Key
  if (err.code === 11000) {
    const message = `${Object.keys(err.keyValue)} already exists.`;
    error = new ErrorHandler(message, 400);
  }

  // Validation Error
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");

    error = new ErrorHandler(message, 400);
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Internal Server Error",
  });
};

module.exports = {
  ErrorHandler,
  errorMiddleware,
};