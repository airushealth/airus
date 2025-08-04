const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// Route for "/"
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Route for "/scan"
app.get('/scan', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/scan.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`AiRus is running at http://localhost:${PORT}`);
});