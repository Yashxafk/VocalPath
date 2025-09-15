const express = require('express');
const { getUserProgress } = require('../controllers/progressController');

const router = express.Router();

// GET /:username - Get user progress by username
router.get('/:username', getUserProgress);

module.exports = router;