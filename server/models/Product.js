const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  brand: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    enum: ['CPU', 'GPU', 'RAM', 'Motherboard', 'Storage', 'Power Supply', 'Case'],
    required: true,
  },
  // --- CAMPOS DE COMPATIBILIDAD (Polimórficos) ---
  // Estos campos se mantienen opcionales para flexibilidad inicial.
  
  // Crítico para: CPU, Motherboard
  socket: {
    type: String,
  },
  
  // Crítico para: Motherboard
  chipset: {
    type: String,
  },
  
  // Crítico para: Power Supply, GPU (consumo), CPU (consumo)
  wattage: {
    type: Number,
  },
  
  // Crítico para: Motherboard, Case, Power Supply
  formFactor: {
    type: String,
  },

  // Otros campos útiles dependiendo de la categoría
  imageUrl: {
    type: String,
    default: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' // Placeholder genérico de hardware
  },
  description: {
    type: String,
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
