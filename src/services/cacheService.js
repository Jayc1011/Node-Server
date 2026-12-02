const store = new Map();
let hits = 0;
let misses = 0;

function get(key) {
  if (!store.has(key)) {
    misses += 1;
    return null;
  }
  hits += 1;
  return store.get(key);
}

function set(key, value) {
  store.set(key, value);
}

function del(key) {
  return store.delete(key);
}

function clear() {
  store.clear();
}

function stats() {
  return {
    keys: store.size,
    hits,
    misses
  };
}

module.exports = { get, set, del, clear, stats };
