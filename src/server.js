const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));
app.use('/items', require('./routes/items'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Pantry Pal running on ${PORT}`));
