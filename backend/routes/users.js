const express = require('express');
const { signupHandler, getUserByUsername, checkUsernameAvailability } = require('../controllers/userController');

const router = express.Router();

// POST /signup - User signup with unique username
router.post('/signup', signupHandler);

// GET /:username - Get user by username
router.get('/:username', getUserByUsername);

// GET /check-username/:username - Check username availability
router.get('/check-username/:username', checkUsernameAvailability);

module.exports = router;