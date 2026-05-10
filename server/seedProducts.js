const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  // --- CPUs ---
  {
    name: 'AMD Ryzen 5 5600X',
    brand: 'AMD',
    price: 159,
    category: 'CPU',
    socket: 'AM4',
    wattage: 65,
    imageUrl: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Excelente rendimiento 6-core para gaming.'
  },
  {
    name: 'AMD Ryzen 7 5800X3D',
    brand: 'AMD',
    price: 329,
    category: 'CPU',
    socket: 'AM4',
    wattage: 105,
    imageUrl: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'El rey del gaming en AM4 gracias a su 3D V-Cache.'
  },
  {
    name: 'Intel Core i5-12400F',
    brand: 'Intel',
    price: 149,
    category: 'CPU',
    socket: 'LGA1700',
    wattage: 65,
    imageUrl: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Procesador de 12va generación con gran relación calidad-precio.'
  },
  {
    name: 'Intel Core i7-13700K',
    brand: 'Intel',
    price: 409,
    category: 'CPU',
    socket: 'LGA1700',
    wattage: 125,
    imageUrl: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Potencia bestial para gaming y productividad.'
  },
  
  // --- Motherboards ---
  {
    name: 'ASUS ROG Strix B550-F Gaming',
    brand: 'ASUS',
    price: 189,
    category: 'Motherboard',
    socket: 'AM4',
    chipset: 'B550',
    formFactor: 'ATX',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Placa base robusta para procesadores Ryzen con PCIe 4.0.'
  },
  {
    name: 'MSI MAG X570S TOMAHAWK MAX',
    brand: 'MSI',
    price: 229,
    category: 'Motherboard',
    socket: 'AM4',
    chipset: 'X570',
    formFactor: 'ATX',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Gama alta pasiva para AM4, lista para overclock.'
  },
  {
    name: 'GIGABYTE Z690 AORUS ELITE AX',
    brand: 'GIGABYTE',
    price: 259,
    category: 'Motherboard',
    socket: 'LGA1700',
    chipset: 'Z690',
    formFactor: 'ATX',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Alta gama para Intel de 12va/13va generación con WiFi 6.'
  },
  {
    name: 'ASRock B660M Pro RS',
    brand: 'ASRock',
    price: 119,
    category: 'Motherboard',
    socket: 'LGA1700',
    chipset: 'B660',
    formFactor: 'Micro-ATX',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Opción económica y eficiente para procesadores Intel.'
  },

  // --- GPUs ---
  {
    name: 'NVIDIA GeForce RTX 3060',
    brand: 'NVIDIA',
    price: 289,
    category: 'GPU',
    wattage: 170,
    imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Excelente rendimiento para 1080p con Ray Tracing.'
  },
  {
    name: 'NVIDIA GeForce RTX 4070',
    brand: 'NVIDIA',
    price: 599,
    category: 'GPU',
    wattage: 200,
    imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Poderosa tarjeta para jugar a 1440p con DLSS 3.'
  },
  {
    name: 'AMD Radeon RX 6700 XT',
    brand: 'AMD',
    price: 329,
    category: 'GPU',
    wattage: 230,
    imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Rendimiento sólido y competitivo para 1440p.'
  },
  {
    name: 'AMD Radeon RX 7900 XTX',
    brand: 'AMD',
    price: 999,
    category: 'GPU',
    wattage: 355,
    imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'El tope de gama de AMD, ideal para 4K.'
  },

  // --- Power Supplies ---
  {
    name: 'Corsair RM750e',
    brand: 'Corsair',
    price: 99,
    category: 'Power Supply',
    wattage: 750,
    formFactor: 'ATX',
    imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Fuente modular 80 Plus Gold de 750W.'
  },
  {
    name: 'EVGA SuperNOVA 850 GT',
    brand: 'EVGA',
    price: 129,
    category: 'Power Supply',
    wattage: 850,
    formFactor: 'ATX',
    imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Fuente totalmente modular 80 Plus Gold de 850W.'
  },
  {
    name: 'SeaSonic FOCUS GX-1000',
    brand: 'Seasonic',
    price: 169,
    category: 'Power Supply',
    wattage: 1000,
    formFactor: 'ATX',
    imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Poder absoluto de 1000W para builds entusiastas.'
  },

  // --- RAM ---
  {
    name: 'Corsair Vengeance LPX 16GB (2x8GB) 3200MHz',
    brand: 'Corsair',
    price: 49,
    category: 'RAM',
    wattage: 5,
    imageUrl: 'https://images.unsplash.com/photo-1562976540-1502c2145186?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Memoria DDR4 confiable y de bajo perfil.'
  },
  {
    name: 'G.Skill Trident Z RGB 32GB (2x16GB) 3600MHz',
    brand: 'G.Skill',
    price: 95,
    category: 'RAM',
    wattage: 10,
    imageUrl: 'https://images.unsplash.com/photo-1562976540-1502c2145186?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Alta capacidad con excelente iluminación RGB.'
  },

  // --- Storage ---
  {
    name: 'Samsung 980 PRO 1TB NVMe M.2',
    brand: 'Samsung',
    price: 89,
    category: 'Storage',
    wattage: 5,
    imageUrl: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Velocidades PCIe 4.0 ultrarrápidas.'
  },
  {
    name: 'Crucial MX500 1TB SATA',
    brand: 'Crucial',
    price: 55,
    category: 'Storage',
    wattage: 3,
    imageUrl: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'SSD SATA confiable para almacenamiento masivo.'
  },
  {
    name: 'WD Black SN850X 2TB NVMe M.2',
    brand: 'Western Digital',
    price: 159,
    category: 'Storage',
    wattage: 6,
    imageUrl: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: '2TB de almacenamiento para gamers entusiastas.'
  },

  // --- Cases ---
  {
    name: 'NZXT H510 Flow',
    brand: 'NZXT',
    price: 89,
    category: 'Case',
    formFactor: 'ATX',
    imageUrl: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Excelente flujo de aire y diseño minimalista. Soporta ATX.'
  },
  {
    name: 'Cooler Master MasterBox Q300L',
    brand: 'Cooler Master',
    price: 49,
    category: 'Case',
    formFactor: 'Micro-ATX',
    imageUrl: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Gabinete compacto y versátil. Solo soporta Micro-ATX.'
  },
  {
    name: 'Fractal Design Meshify C',
    brand: 'Fractal',
    price: 109,
    category: 'Case',
    formFactor: 'ATX',
    imageUrl: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Panel frontal tipo malla y diseño elegante para ATX.'
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding');

    await Product.deleteMany({});
    console.log('Existing products removed');

    await Product.insertMany(products);
    console.log('Seed data inserted successfully (22 products)');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedDB();
