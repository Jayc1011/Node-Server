const authService = require("../services/authService");

function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const [scheme, token] = authHeader.split(" ");
    if (scheme !== "Bearer" || !token) {
      const error = new Error("Missing or invalid Authorization header");
      error.statusCode = 401;
      throw error;
    }
    req.user = authService.verifyToken(token);
    next();
  } catch (err) {
    next(err);
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      const error = new Error("Forbidden: insufficient permissions");
      error.statusCode = 403;
      return next(error);
    }
    next();
  };
}

module.exports = { requireAuth, requireRole };
