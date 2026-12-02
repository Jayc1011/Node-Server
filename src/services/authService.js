const crypto = require("node:crypto");
const { JWT_SECRET, TOKEN_TTL_SECONDS } = require("../config/auth");
const userRepository = require("../repositories/userRepository");

function base64UrlEncode(input) {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecode(input) {
  return Buffer.from(input, "base64url").toString("utf8");
}

function signToken(payload) {
  const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const exp = Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS;
  const body = base64UrlEncode(JSON.stringify({ ...payload, exp }));
  const signature = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${header}.${body}`)
    .digest("base64url");
  return `${header}.${body}.${signature}`;
}

function verifyToken(token) {
  const parts = token.split(".");
  if (parts.length !== 3) {
    const error = new Error("Malformed token");
    error.statusCode = 401;
    throw error;
  }
  const [header, body, signature] = parts;
  const expectedSig = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${header}.${body}`)
    .digest("base64url");

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    const error = new Error("Invalid token signature");
    error.statusCode = 401;
    throw error;
  }

  const parsed = JSON.parse(base64UrlDecode(body));
  if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
    const error = new Error("Token expired");
    error.statusCode = 401;
    throw error;
  }
  return parsed;
}

function register(username, password) {
  if (!username || typeof username !== "string" || username.trim().length < 3) {
    const error = new Error("Username must be at least 3 characters");
    error.statusCode = 400;
    throw error;
  }
  if (!password || typeof password !== "string" || password.length < 6) {
    const error = new Error("Password must be at least 6 characters");
    error.statusCode = 400;
    throw error;
  }
  const cleanUsername = username.trim();
  if (userRepository.findByUsername(cleanUsername)) {
    const error = new Error("Username already exists");
    error.statusCode = 409;
    throw error;
  }
  const user = userRepository.createUser(cleanUsername, password, "user");
  const token = signToken({ sub: user.id, username: user.username, role: user.role });
  return { user, token };
}

function login(username, password) {
  const user = userRepository.findByUsername(username);
  if (!user || !userRepository.verifyPassword(password || "", user.password_hash)) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }
  const safeUser = { id: user.id, username: user.username, role: user.role };
  const token = signToken({ sub: safeUser.id, username: safeUser.username, role: safeUser.role });
  return { user: safeUser, token };
}

module.exports = { register, login, verifyToken };
