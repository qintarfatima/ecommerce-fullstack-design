const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  {
    name: 'Wireless Noise-Canceling Headphones',
    price: 199.99,
    description: 'Premium wireless headphones with active noise cancellation.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    stock: 25,
    featured: true,
    rating: 4.8
  },
  {
    name: 'Smart Fitness Watch Pro',
    price: 299.99,
    description: 'Advanced fitness tracker with heart rate monitor and GPS.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    stock: 15,
    featured: true,
    rating: 4.7
  },
  {
    name: 'Organic Cotton T-Shirt',
    price: 34.99,
    description: 'Premium organic cotton t-shirt, eco-friendly and durable.',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    stock: 50,
    featured: false,
    rating: 4.3
  },
  {
    name: 'Classic Leather Backpack',
    price: 89.99,
    description: 'Handcrafted genuine leather backpack with laptop compartment.',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    stock: 20,
    featured: true,
    rating: 4.6
  },
  {
    name: 'Gourmet Coffee Beans Set',
    price: 45.00,
    description: 'Premium single-origin coffee beans from 3 different regions.',
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400',
    stock: 30,
    featured: false,
    rating: 4.9
  },
  {
    name: 'Yoga Mat Premium',
    price: 49.99,
    description: 'Non-slip, eco-friendly yoga mat with alignment lines.',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
    stock: 40,
    featured: false,
    rating: 4.4
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    await Product.deleteMany({});
    console.log('Existing products deleted');
    
    await Product.insertMany(products);
    console.log(`✅ ${products.length} products seeded successfully`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();