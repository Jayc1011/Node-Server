const db = require("../config/db");

function mapRow(row) {
  return {
    id: row.id,
    title: row.title,
    completed: Boolean(row.completed),
    createdAt: row.created_at
  };
}

function getAll() {
  const rows = db
    .prepare("SELECT id, title, completed, created_at FROM items ORDER BY id ASC")
    .all();
  return rows.map(mapRow);
}

function create(title) {
  const result = db
    .prepare("INSERT INTO items (title, completed) VALUES (?, 0)")
    .run(title);
  const row = db
    .prepare("SELECT id, title, completed, created_at FROM items WHERE id = ?")
    .get(result.lastInsertRowid);
  return mapRow(row);
}

module.exports = { getAll, create };
