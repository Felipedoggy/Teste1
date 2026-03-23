const express = require('express');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(express.json());

// rota teste
app.get('/', (req, res) => {
  res.json({ message: 'API rodando 🚀' });
});

// rota que busca dados do banco
app.get('/dados', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 as teste');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});