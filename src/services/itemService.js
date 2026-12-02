const itemRepository = require("../repositories/itemRepository");
const cacheService = require("./cacheService");

const ITEMS_CACHE_KEY = "items:all";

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

module.exports = { listItems, addItem };
