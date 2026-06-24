const express = require('express');
const router = express.Router();

// Simple in-memory user storage (no MongoDB needed)
const users = [];

// Create default admin user
users.push({
  id: 'admin_' + Date.now(),
  name: 'Admin',
  email: 'admin@admin.com',
  password: 'admin123',
  role: 'admin'
});
console.log('✅ Admin user created: admin@admin.com / admin123');

router.post('/register', (req, res) => {
  console.log('📝 Register request:', req.body);
  
  const { name, email, password } = req.body;
  
  // Validate
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }
  
  // Check if user exists
  const existing = users.find(u => u.email === email);
  if (existing) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  // Create user
  const user = {
    id: Date.now().toString(),
    name,
    email,
    password,
    role: 'user'
  };
  users.push(user);
  
  console.log('✅ User registered:', user);
  console.log('Total users:', users.length);
  
  // Return success
  res.json({
    success: true,
    token: 'fake_token_' + Date.now(),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

router.post('/login', (req, res) => {
  console.log('🔐 Login request:', req.body.email);
  
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  
  res.json({
    success: true,
    token: 'fake_token_' + Date.now(),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

// Get current user (for debugging)
router.get('/me', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  if (users.length > 0) {
    const user = users[0];
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } else {
    res.status(404).json({ message: 'No users found' });
  }
});

console.log('✅ Auth routes loaded with in-memory storage!');

module.exports = router;