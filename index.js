// index.js
const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.static('public')); // serves HTML/CSS/JS from /public

// Set view engine for EJS templates
app.set('view engine', 'ejs');
app.set('views', './views');

// Main routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
  res.render('about');
});

app.get('/health', (req, res) => {
  res.render('health');
});

// Route for symptom checker
app.get('/scan', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'scan.html'));
});

// Routes for wellness features
app.get('/diet-planner.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'diet-planner.html'));
});

app.get('/fitness-coach.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'fitness-coach.html'));
});

app.get('/mental-wellness.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'mental-wellness.html'));
});

app.get('/sleep-analyzer.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'sleep-analyzer.html'));
});

app.post('/api/get-diet', (req, res) => {
  const { age, weight, goal } = req.body;

  let diet;
  switch (goal) {
    case 'weight_loss':
      diet = 'Eat high-protein foods, reduce carbs and sugar, include more veggies.';
      break;
    case 'muscle_gain':
      diet = 'High protein (chicken, eggs), complex carbs (brown rice), good fats.';
      break;
    case 'maintain':
      diet = 'Balanced diet: fruits, veggies, lean meat, dairy, and good hydration.';
      break;
    default:
      diet = 'No recommendation found.';
  }

  res.json({ diet });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));