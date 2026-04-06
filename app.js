const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 8080;
const API_URL = process.env.API_URL || 'https://tickeredge2026-production.up.railway.app';

app.use(express.static(path.join(__dirname, 'public')));

// Proxy API calls to scoring engine
app.get('/api/:endpoint', async (req, res) => {
  try {
    const fetch = (await import('node-fetch')).default;
    const resp = await fetch(`${API_URL}/api/${req.params.endpoint}`);
    const data = await resp.json();
    res.json(data);
  } catch (e) {
    res.json({ error: e.message });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`TickerEdge Website running on port ${PORT}`);
});
