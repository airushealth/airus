const express = require('express');
const path = require('path');
const app = express();
const PORT = 5000;

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Parse form data
app.use(express.urlencoded({ extended: true }));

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

app.post('/scan', (req, res) => {
  const symptoms = req.body.symptoms;
  const result = `Based on your symptoms: "${symptoms}", we recommend consulting with a healthcare professional. This is a demo response.`;
  res.render('scan', { symptoms, result });
});

// Start server
app.listen(PORT, () => {
  console.log(`AiRus is running at http://localhost:${PORT}`);
});