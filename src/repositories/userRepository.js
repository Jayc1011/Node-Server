const crypto = require("node:crypto");
const db = require("../config/db");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const [salt, originalHex] = storedHash.split(":");
  if (!salt || !originalHex) return false;
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  const originalBuf = Buffer.from(originalHex, "hex");
  if (derivedBuf.length !== originalBuf.length) return false;
  return crypto.timingSafeEqual(derivedBuf, originalBuf);
}

function findByUsername(username) {
  return db
    .prepare("SELECT id, username, password_hash, role, created_at FROM users WHERE username = ?")
    .get(username);
}

function createUser(username, password, role = "user") {
  const passwordHash = hashPassword(password);
  const result = db
    .prepare("INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)")
    .run(username, passwordHash, role);
  return db
    .prepare("SELECT id, username, role, created_at FROM users WHERE id = ?")
    .get(result.lastInsertRowid);
}

function seedDefaultUsers() {
  if (!findByUsername("admin")) {
    createUser("admin", "AdminPass123!", "admin");
  }
  if (!findByUsername("member")) {
    createUser("member", "MemberPass123!", "user");
  }
}

seedDefaultUsers();

module.exports = { findByUsername, createUser, verifyPassword };
