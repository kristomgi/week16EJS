const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Load CV data
const cvData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'cv.json'), 'utf8'));

// Routes
app.get('/', (req, res) => {
  res.render('index', { data: cvData });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Lehekülg ei leitud' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Midagi läks valesti!');
});

app.listen(PORT, () => {
  console.log(`Server jookseb aadressil http://localhost:${PORT}`);
});
