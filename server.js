// Entry point for the REST API server
// Loads environment, connects to DB, and exposes CRUD routes for users

const express = require('express');
// Load environment variables (prefer config/.env to match project structure)
require('dotenv').config({ path: './config/.env' });

const { connectDatabase } = require('./config/db');
const User = require('./models/User');

const app = express();

// Global middlewares
app.use(express.json()); // parse JSON request bodies

// Connect to the database on startup
connectDatabase().catch((error) => {
  console.error('❌ MongoDB connection error:', error.message);
  process.exit(1); // Exit if DB connection fails
});

// Routes
// GET: RETURN ALL USERS
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
});

// POST: ADD A NEW USER TO THE DATABASE
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const newUser = await User.create({ name, email, age });
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create user', error: error.message });
  }
});

// PUT: EDIT A USER BY ID
app.put('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params; // get id from URL params
    const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update user', error: error.message });
  }
});

// DELETE: REMOVE A USER BY ID
app.delete('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted', user: deletedUser });
  } catch (error) {
    res.status(400).json({ message: 'Failed to delete user', error: error.message });
  }
});

// Health check route (optional for convenience)
app.get('/', (req, res) => {
  res.send('API is running');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server listening on port ${PORT}`);
});


