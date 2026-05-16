const DAY = 24 * 60 * 60 * 1000;

function expiringSoon(items, days = 3) {
  const limit = Date.now() + days * DAY;
  return items.filter((it) => it.expires && new Date(it.expires + 'T23:59:59').getTime() <= limit);
}

module.exports = { expiringSoon };
