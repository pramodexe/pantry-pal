function shoppingList(items) {
  return items.filter((it) => Number(it.qty) === 0).map((it) => it.name);
}

module.exports = { shoppingList };
