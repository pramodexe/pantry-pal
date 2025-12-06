const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));

app.listen(3000, () => console.log('Pantry Pal running on 3000'));
