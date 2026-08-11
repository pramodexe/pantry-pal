const router = require('express').Router();
const { addItem, listItems } = require('../items');
const { validateItem } = require('../validate');
const { expiringSoon } = require('../expiry');

router.get('/', (req, res) => res.json(listItems()));
router.get('/expiring', (req, res) => res.json(expiringSoon(listItems())));
router.post('/', (req, res) => {
  const error = validateItem(req.body);
  if (error) return res.status(400).json({ error });
  const { name, qty, expires, category } = req.body;
  res.status(201).json(addItem(name, qty, expires, category));
});

module.exports = router;
