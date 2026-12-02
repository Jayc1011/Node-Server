const itemRepository = require("../repositories/itemRepository");
const cacheService = require("./cacheService");

const ITEMS_CACHE_KEY = "items:all";

function listItems() {
  const cached = cacheService.get(ITEMS_CACHE_KEY);
  if (cached) {
    return cached;
  }
  const items = itemRepository.getAll();
  cacheService.set(ITEMS_CACHE_KEY, items);
  return items;
}

function addItem(title) {
  if (!title || typeof title !== "string" || !title.trim()) {
    const error = new Error("Title is required");
    error.statusCode = 400;
    throw error;
  }
  const created = itemRepository.create(title.trim());
  cacheService.del(ITEMS_CACHE_KEY);
  return created;
}

module.exports = { listItems, addItem };
