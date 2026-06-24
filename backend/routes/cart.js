const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');

// Simple in-memory cart
let carts = {};

// Get cart
router.get('/', auth, (req, res) => {
  res.json(carts[req.user._id] || []);
});

// Add to cart
router.post('/add', auth, (req, res) => {
  const { productId, name, price, image, quantity = 1 } = req.body;
  
  if (!carts[req.user._id]) {
    carts[req.user._id] = [];
  }
  
  const existing = carts[req.user._id].find(item => item.productId === productId);
  
  if (existing) {
    existing.quantity += quantity;
  } else {
    carts[req.user._id].push({ productId, name, price, image, quantity });
  }
  
  res.json(carts[req.user._id]);
});

// Update quantity
router.put('/update', auth, (req, res) => {
  const { productId, quantity } = req.body;
  const cart = carts[req.user._id];
  
  if (!cart) return res.status(404).json({ message: 'Cart not found' });
  
  const item = cart.find(i => i.productId === productId);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  
  if (quantity <= 0) {
    carts[req.user._id] = cart.filter(i => i.productId !== productId);
  } else {
    item.quantity = quantity;
  }
  
  res.json(carts[req.user._id]);
});

// Remove from cart
router.delete('/remove/:productId', auth, (req, res) => {
  if (carts[req.user._id]) {
    carts[req.user._id] = carts[req.user._id].filter(
      item => item.productId !== req.params.productId
    );
  }
  res.json(carts[req.user._id] || []);
});

module.exports = router;