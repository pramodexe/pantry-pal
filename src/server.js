const express = require('express');
const { addItem, listItems } = require('./items');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));

app.get('/items', (req, res) => res.json(listItems()));
app.post('/items', (req, res) => {
  const { name, qty, expires } = req.body;
  res.status(201).json(addItem(name, qty, expires));
});

app.listen(3000, () => console.log('Pantry Pal running on 3000'));
