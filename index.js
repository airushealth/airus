const express = require('express');
const path = require('path');
const app = express();
const PORT = 5000;

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/about', (req, res) => {
  res.render('about');
});

app.get('/health', (req, res) => {
  res.render('health');
});

app.get('/scan', (req, res) => {
  res.render('scan');
});

// Start server
app.listen(PORT, () => {
  console.log(`AiRus is running at http://localhost:${PORT}`);
});