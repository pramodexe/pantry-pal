const fs = require('fs');
const FILE = process.env.DATA_FILE || 'data.json';

function load() {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
}

function save(items) {
  fs.writeFileSync(FILE, JSON.stringify(items, null, 2));
}

module.exports = { load, save };
