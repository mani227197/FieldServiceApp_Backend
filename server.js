require('dotenv').config();
const express = require('express');
const connectDB = require('./src/config/db');

const app = express();

// connect DB FIRST
connectDB();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API running');
});

const authRoutes = require('./src/routes/authRoutes');
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});