let items = [
  { id: 1, title: "Set up AD371 architecture baseline", completed: false }
];

function getAll() {
  return items;
}

function create(title) {
  const newItem = { id: items.length + 1, title, completed: false };
  items.push(newItem);
  return newItem;
}

module.exports = { getAll, create };
