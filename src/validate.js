function validateItem({ name, qty }) {
  if (!name || typeof name !== 'string' || !name.trim()) return 'name is required';
  if (qty !== undefined && (isNaN(qty) || qty < 0)) return 'qty must be a positive number';
  return null;
}

module.exports = { validateItem };
