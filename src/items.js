const { load, save } = require('./storage');
const items = load();

function addItem(name, qty, expires, category = 'other') {
  const nextId = items.reduce((max, it) => Math.max(max, it.id), 0) + 1;
  const item = { id: nextId, name, qty, expires, category };
  items.push(item);
  save(items);
  return item;
}

function listItems() {
  return items;
}

module.exports = { addItem, listItems };

function removeItem(id) {
  const i = items.findIndex((it) => it.id === id);
  if (i !== -1) items.splice(i, 1);
}

module.exports.removeItem = removeItem;

function byCategory(category) {
  return items.filter((it) => it.category === category);
}

module.exports.byCategory = byCategory;
