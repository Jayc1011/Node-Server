const itemRepository = require("../repositories/itemRepository");

function listItems() {
  return itemRepository.getAll();
}

function addItem(title) {
  if (!title || typeof title !== "string" || !title.trim()) {
    const error = new Error("Title is required");
    error.statusCode = 400;
    throw error;
  }
  return itemRepository.create(title.trim());
}

module.exports = { listItems, addItem };
