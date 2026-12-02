const authService = require("../services/authService");

function register(req, res, next) {
  try {
    const result = authService.register(req.body.username, req.body.password);
    res.status(201).json({ data: result });
  } catch (err) {
    next(err);
  }
}

function login(req, res, next) {
  try {
    const result = authService.login(req.body.username, req.body.password);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
