const express = require('express');
const router = express.Router();

// Import route files
const analyzeRoutes = require('./analyze');
const progressRoutes = require('./progress');
const userRoutes = require('./users');

// Use routes
router.use('/analyze', analyzeRoutes);
router.use('/progress', progressRoutes);
router.use('/users', userRoutes);

router.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

module.exports = router;