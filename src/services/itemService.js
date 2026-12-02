const itemRepository = require("../repositories/itemRepository");
const cacheService = require("./cacheService");

const ITEMS_CACHE_KEY = "items:all";

function parseItemId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Item id must be a positive integer");
    error.statusCode = 400;
    throw error;
  }
  return id;
}

function listItems(filters = {}) {
  const cached = cacheService.get(ITEMS_CACHE_KEY);
  const items = cached || itemRepository.getAll();
  if (!cached) {
    cacheService.set(ITEMS_CACHE_KEY, items);
  }

  return items.filter((item) => {
    if (filters.completed !== undefined) {
      const targetCompleted = filters.completed === "true";
      if (Boolean(item.completed) !== targetCompleted) {
        return false;
      }
    }
    if (filters.q && typeof filters.q === "string" && filters.q.trim()) {
      const needle = filters.q.trim().toLowerCase();
      if (!String(item.title || "").toLowerCase().includes(needle)) {
        return false;
      }
    }
    return true;
  });
}

function addItem(title) {
  if (!title || typeof title !== "string" || title.trim().length < 2) {
    const error = new Error("Title must be a string with at least 2 characters");
    error.statusCode = 400;
    throw error;
  }
  const created = itemRepository.create(title.trim());
  cacheService.del(ITEMS_CACHE_KEY);
  return created;
}

function updateItem(rawId, payload = {}) {
  const id = parseItemId(rawId);
  const changes = {};

  if (payload.title !== undefined) {
    if (typeof payload.title !== "string" || payload.title.trim().length < 2) {
      const error = new Error("Title must be a string with at least 2 characters");
      error.statusCode = 400;
      throw error;
    }
    changes.title = payload.title.trim();
  }

  if (payload.completed !== undefined) {
    if (typeof payload.completed !== "boolean") {
      const error = new Error("Completed must be a boolean");
      error.statusCode = 400;
      throw error;
    }
    changes.completed = payload.completed;
  }

  if (changes.title === undefined && changes.completed === undefined) {
    const error = new Error("Provide at least one field to update: title or completed");
    error.statusCode = 400;
    throw error;
  }

  const updated = itemRepository.update(id, changes);
  if (!updated) {
    const error = new Error("Item not found");
    error.statusCode = 404;
    throw error;
  }

  cacheService.del(ITEMS_CACHE_KEY);
  return updated;
}

function deleteItem(rawId) {
  const id = parseItemId(rawId);
  const deleted = itemRepository.remove(id);
  if (!deleted) {
    const error = new Error("Item not found");
    error.statusCode = 404;
    throw error;
  }

  cacheService.del(ITEMS_CACHE_KEY);
}

module.exports = { listItems, addItem, updateItem, deleteItem };
