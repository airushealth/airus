// index.js
const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.static('public')); // serves HTML/CSS/JS from /public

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