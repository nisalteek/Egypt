// middleware/errorMiddleware.js

/**
 * notFound — catch-all for requests to routes that don't exist.
 */
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

/**
 * errorHandler — centralised Express error handler.
 * Formats Mongoose validation errors, duplicate key errors, and JWT errors
 * into consistent JSON responses.
 */
const errorHandler = (err, req, res, _next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message    = err.message || 'Internal Server Error';
  let errors     = null;

  // ── Mongoose Validation Error ──────────────────────────────────────────────
  if (err.name === 'ValidationError') {
    statusCode = 422;
    errors = Object.values(err.errors).map((e) => ({
      field:   e.path,
      message: e.message,
    }));
    message = 'Validation failed.';
  }

  // ── Mongoose Duplicate Key (E11000) ────────────────────────────────────────
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    message = `An account with that ${field} already exists.`;
  }

  // ── Mongoose Cast Error (invalid ObjectId) ─────────────────────────────────
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid value for field "${err.path}".`;
  }

  // ── JWT Errors (already handled in middleware, but catch any stragglers) ───
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token.';
  }
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Session expired. Please log in again.';
  }

  // Don't leak stack traces to clients in production
  const stack = process.env.NODE_ENV === 'development' ? err.stack : undefined;

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
    ...(stack  && { stack }),
  });
};

module.exports = { notFound, errorHandler };
