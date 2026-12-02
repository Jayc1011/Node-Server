function errorHandler(err, req, res, next) {
  const status = err.statusCode || err.status || 500;
  const payload = {
    error: err.message || "Internal Server Error",
    status
  };

  if (err.details !== undefined) {
    payload.details = err.details;
  }

  res.status(status).json(payload);
}

module.exports = errorHandler;
