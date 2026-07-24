const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const USE_MOCK = process.env.USE_MOCK === 'true';

// Middleware
app.use(cors());
app.use(express.json());

// ── Modo Mock (sin MongoDB) ─────────────────────────────────────────────────
if (USE_MOCK) {
  const { filterProducts } = require('./mockData');
  console.log('⚠️  Modo MOCK activado — sin conexión a MongoDB');

  app.get('/api/products', (req, res) => {
    try {
      const products = filterProducts(req.query);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: 'Error al filtrar productos mock', error: error.message });
    }
  });

// ── Modo Producción (con MongoDB Atlas) ────────────────────────────────────
} else {
  const mongoose = require('mongoose');

  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB conectado correctamente'))
    .catch((err) => console.error('❌ Error al conectar MongoDB:', err));

  const Product = require('./models/Product');

  app.get('/api/products', async (req, res) => {
    try {
      const filters = {};
      if (req.query.category)   filters.category   = req.query.category;
      if (req.query.socket)     filters.socket      = req.query.socket;
      if (req.query.minWattage) filters.wattage     = { $gte: Number(req.query.minWattage) };
      if (req.query.formFactor) filters.formFactor  = req.query.formFactor;

      const products = await Product.find(filters);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: 'Error al obtener productos', error: error.message });
    }
  });
}

// ── Rutas comunes ──────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'API funcionando',
    mode: USE_MOCK ? 'mock' : 'mongodb',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
