const express = require('express');
const router = express.Router();

// Hardcoded products
const products = [
  {
    _id: "1",
    name: "Wireless Noise-Canceling Headphones",
    price: 199.99,
    description: "Premium wireless headphones with active noise cancellation, 30-hour battery life.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    stock: 25,
    featured: true,
    rating: 4.8
  },
  {
    _id: "2",
    name: "Smart Fitness Watch Pro",
    price: 299.99,
    description: "Advanced fitness tracker with heart rate monitor, GPS, and 7-day battery life.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    stock: 15,
    featured: true,
    rating: 4.7
  },
  {
    _id: "3",
    name: "Organic Cotton T-Shirt",
    price: 34.99,
    description: "Premium organic cotton t-shirt, eco-friendly, soft, and durable.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    stock: 50,
    featured: false,
    rating: 4.3
  },
  {
    _id: "4",
    name: "Classic Leather Backpack",
    price: 89.99,
    description: "Handcrafted genuine leather backpack with laptop compartment.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    stock: 20,
    featured: true,
    rating: 4.6
  },
  {
    _id: "5",
    name: "Gourmet Coffee Beans Set",
    price: 45.00,
    description: "Premium single-origin coffee beans from Ethiopia, Colombia, and Brazil.",
    category: "Food",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400",
    stock: 30,
    featured: false,
    rating: 4.9
  },
  {
    _id: "6",
    name: "Yoga Mat Premium",
    price: 49.99,
    description: "Non-slip, eco-friendly yoga mat with alignment lines.",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
    stock: 40,
    featured: false,
    rating: 4.4
  }
];

// Get all products
router.get('/', (req, res) => {
  const { search, category } = req.query;
  let result = products.map(p => ({
    ...p,
    price: typeof p.price === 'number' ? p.price : parseFloat(p.price)
  }));
  
  if (category) {
    result = result.filter(p => p.category === category);
  }
  if (search) {
    const query = search.toLowerCase();
    result = result.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }
  
  res.json(result);
});

// Get featured products
router.get('/featured', (req, res) => {
  const featured = products
    .filter(p => p.featured)
    .map(p => ({
      ...p,
      price: typeof p.price === 'number' ? p.price : parseFloat(p.price)
    }));
  res.json(featured);
});

// Get single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p._id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json({
    ...product,
    price: typeof product.price === 'number' ? product.price : parseFloat(product.price)
  });
});

// Create product (Admin)
router.post('/', (req, res) => {
  const { name, price, description, category, image, stock, featured } = req.body;
  
  const newProduct = {
    _id: Date.now().toString(),
    name,
    price: parseFloat(price) || 0,
    description,
    category,
    image,
    stock: parseInt(stock) || 0,
    featured: featured || false,
    rating: 0
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Update product (Admin)
router.put('/:id', (req, res) => {
  const index = products.findIndex(p => p._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }
  
  const updatedProduct = {
    ...products[index],
    ...req.body,
    price: parseFloat(req.body.price) || products[index].price,
    stock: parseInt(req.body.stock) || products[index].stock
  };
  products[index] = updatedProduct;
  res.json(updatedProduct);
});

// Delete product (Admin)
router.delete('/:id', (req, res) => {
  const index = products.findIndex(p => p._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }
  products.splice(index, 1);
  res.json({ message: 'Product deleted successfully' });
});

console.log('✅ Products routes loaded with hardcoded data!');

module.exports = router;