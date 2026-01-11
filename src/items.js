const items = [];

function addItem(name, qty, expires) {
  const item = { id: items.length + 1, name, qty, expires };
  items.push(item);
  return item;
}

function listItems() {
  return items;
}

module.exports = { addItem, listItems };
