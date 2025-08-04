const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Authentication middleware
function checkAuth(req, res, next) {
  // Since we're using client-side storage, we'll redirect to login
  // In a real app, you'd check JWT tokens or session cookies here
  res.redirect('/');
}

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/login.html'));
});

app.get('/dashboard', checkAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.get('/logout', (req, res) => {
  // Clear session (in production, clear JWT or session cookie)
  res.redirect('/');
});

app.get('/scan', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/scan.html'));
});

app.post('/scan', (req, res) => {
  const { symptoms } = req.body;
  let diagnosis;

  // 🔥 Simulated AI Logic
  if (!symptoms) {
    diagnosis = "No symptoms provided.";
  } else if (symptoms.toLowerCase().includes('fever')) {
    diagnosis = "Possibly viral infection. Drink fluids and monitor temperature.";
  } else if (symptoms.toLowerCase().includes('cough')) {
    diagnosis = "Persistent cough detected. Could be respiratory issue.";
  } else {
    diagnosis = "Please provide more detailed symptoms for better analysis.";
  }

  const resultPage = `
    <html>
    <head>
      <title>Scan Result</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <h1>AI Diagnosis Result</h1>
      <p><strong>Your Input:</strong> ${symptoms}</p>
      <p><strong>Our Analysis:</strong> ${diagnosis}</p>
      <br>
      <a href="/scan">Back</a>
    </body>
    </html>
  `;
  res.send(resultPage);
});

app.listen(PORT, () => {
  console.log(`AiRus running at http://localhost:${PORT}`);
});