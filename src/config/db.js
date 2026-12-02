const { DatabaseSync } = require("node:sqlite");
const path = require("node:path");

const dbPath = process.env.DB_PATH || path.join(__dirname, "../../data/app.db");
const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

const countRow = db.prepare("SELECT COUNT(*) AS count FROM items").get();
if (countRow.count === 0) {
  db.prepare("INSERT INTO items (title, completed) VALUES (?, ?)").run(
    "Set up AD371 architecture baseline",
    0
  );
}

module.exports = db;
