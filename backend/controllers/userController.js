const db = require('../config/firebase');

/**
 * User signup with unique username
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function signupHandler(req, res) {
  try {
    const { username, email, fullName, password } = req.body;

    // Validate required fields
    if (!username || !email || !fullName || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Username, email, full name, and password are required'
      });
    }

    // Validate username format
    const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
    if (!usernameRegex.test(username)) {
      return res.status(400).json({
        status: 'error',
        message: 'Username must be 3-20 characters and contain only letters, numbers, underscores, and hyphens'
      });
    }

    // Check if username already exists
    const usernameQuery = await db.collection('users')
      .where('username', '==', username)
      .get();

    if (!usernameQuery.empty) {
      return res.status(409).json({
        status: 'error',
        message: 'Username already taken'
      });
    }

    // Check if email already exists
    const emailQuery = await db.collection('users')
      .where('email', '==', email)
      .get();

    if (!emailQuery.empty) {
      return res.status(409).json({
        status: 'error',
        message: 'Email already registered'
      });
    }

    // Create user document
    const userData = {
      username: username,
      email: email,
      fullName: fullName,
      password: password, // Note: In production, hash the password
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    const docRef = await db.collection('users').add(userData);

    res.status(201).json({
      status: 'success',
      message: 'User created successfully',
      user_id: docRef.id,
      username: username
    });

  } catch (error) {
    console.error('Error in signupHandler:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error during signup'
    });
  }
}

/**
 * Get user by username
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function getUserByUsername(req, res) {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({
        status: 'error',
        message: 'Username parameter is required'
      });
    }

    const userQuery = await db.collection('users')
      .where('username', '==', username)
      .get();

    if (userQuery.empty) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    const userDoc = userQuery.docs[0];
    const userData = userDoc.data();

    // Remove password from response
    const { password, ...userResponse } = userData;

    res.json({
      status: 'success',
      data: {
        id: userDoc.id,
        ...userResponse
      }
    });

  } catch (error) {
    console.error('Error in getUserByUsername:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error while fetching user'
    });
  }
}

/**
 * Check username availability
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function checkUsernameAvailability(req, res) {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({
        status: 'error',
        message: 'Username parameter is required'
      });
    }

    const userQuery = await db.collection('users')
      .where('username', '==', username)
      .get();

    res.json({
      status: 'success',
      data: {
        username: username,
        available: userQuery.empty
      }
    });

  } catch (error) {
    console.error('Error in checkUsernameAvailability:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error while checking username'
    });
  }
}

module.exports = {
  signupHandler,
  getUserByUsername,
  checkUsernameAvailability
};