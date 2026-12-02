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

function getById(id) {
  const row = db
    .prepare("SELECT id, title, completed, created_at FROM items WHERE id = ?")
    .get(id);
  return row ? mapRow(row) : null;
}

function create(title) {
  const result = db
    .prepare("INSERT INTO items (title, completed) VALUES (?, 0)")
    .run(title);
  return getById(result.lastInsertRowid);
}

function update(id, changes) {
  const existing = getById(id);
  if (!existing) {
    return null;
  }

  const nextTitle = changes.title !== undefined ? changes.title : existing.title;
  const nextCompleted =
    changes.completed !== undefined ? (changes.completed ? 1 : 0) : existing.completed ? 1 : 0;

  db.prepare("UPDATE items SET title = ?, completed = ? WHERE id = ?").run(
    nextTitle,
    nextCompleted,
    id
  );
  return getById(id);
}

function remove(id) {
  const result = db.prepare("DELETE FROM items WHERE id = ?").run(id);
  return result.changes > 0;
}

module.exports = { getAll, getById, create, update, remove };
