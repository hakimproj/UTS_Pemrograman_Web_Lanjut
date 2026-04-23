const express = require('express');
const cors = require('cors');
require('dotenv').config();

const resepRoutes = require('./routes/resepRoutes');

const app = express();

// Middleware global
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', resepRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: '🍜 API Resep Nusantara berjalan!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
});