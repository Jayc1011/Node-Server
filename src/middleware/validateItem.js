function validateCreateItem(req, res, next) {
  const { title, completed } = req.body || {};

  if (typeof title !== "string" || title.trim().length < 2) {
    const error = new Error("Title must be a string with at least 2 characters");
    error.statusCode = 400;
    return next(error);
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    const error = new Error("Completed must be a boolean when provided");
    error.statusCode = 400;
    return next(error);
  }

  req.body.title = title.trim();
  next();
}

function validateItemQuery(req, res, next) {
  const { completed, q } = req.query;

  if (completed !== undefined && completed !== "true" && completed !== "false") {
    const error = new Error("Query param 'completed' must be 'true' or 'false'");
    error.statusCode = 400;
    return next(error);
  }

  if (q !== undefined && typeof q !== "string") {
    const error = new Error("Query param 'q' must be a string");
    error.statusCode = 400;
    return next(error);
  }

  next();
}

module.exports = { validateCreateItem, validateItemQuery };
