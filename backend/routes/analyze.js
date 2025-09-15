const express = require('express');
const multer = require('multer');
const { analyzeSpeechHandler } = require('../controllers/analyzeController');

const router = express.Router();

// Configure multer for file uploads (optional audio file)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow audio files or skip if no file provided
    if (!file) {
      return cb(null, true);
    }
    
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed'), false);
    }
  }
});

// POST / - Analyze speech
router.post('/', upload.single('file'), analyzeSpeechHandler);

module.exports = router;