const { analyzeSpeech } = require('../services/geminiService');
const db = require('../config/firebase');

/**
 * Analyze speech accuracy and fluency handler
 * Accepts multipart form-data with optional audio file, reference text, and username
 */
async function analyzeSpeechHandler(req, res) {
  try {
    // Extract data from request
    const { reference_text, username } = req.body;
    
    // Validate required fields
    if (!reference_text) {
      return res.status(400).json({
        status: 'error',
        message: 'reference_text is required'
      });
    }

    if (!username) {
      return res.status(400).json({
        status: 'error',
        message: 'username is required'
      });
    }

    // Validate username exists
    const userQuery = await db.collection('users')
      .where('username', '==', username)
      .get();

    if (userQuery.empty) {
      return res.status(404).json({
        status: 'error',
        message: 'Username not found'
      });
    }

    // For demo purposes: use reference_text as transcript (mock transcription)
    // In production, this would be replaced with actual audio transcription
    const transcript = reference_text;

    // Analyze speech using Gemini (now includes fluency analysis)
    const analysisResult = await analyzeSpeech(reference_text, transcript);

    // Prepare data for Firebase with username
    const analysisData = {
      username: username,
      text: reference_text,
      transcript: transcript,
      score: analysisResult.score,
      fluency_score: analysisResult.fluency_score,
      hesitations: analysisResult.hesitations,
      pacing: analysisResult.pacing,
      feedback: analysisResult.feedback,
      timestamp: new Date().toISOString()
    };

    // Save to Firebase Firestore
    const docRef = await db.collection('speech_analyses').add(analysisData);

    // Return success response with username
    res.json({
      status: 'success',
      username: username,
      score: analysisResult.score,
      fluency_score: analysisResult.fluency_score,
      hesitations: analysisResult.hesitations,
      pacing: analysisResult.pacing,
      feedback: analysisResult.feedback,
      analysis_id: docRef.id
    });

  } catch (error) {
    console.error('Error in analyzeSpeechHandler:', error);
    
    // Handle specific error types
    if (error.message.includes('Invalid response')) {
      return res.status(500).json({
        status: 'error',
        message: 'Error processing speech analysis. Please try again.'
      });
    }

    // General error response
    res.status(500).json({
      status: 'error',
      message: 'Internal server error while analyzing speech'
    });
  }
}

module.exports = {
  analyzeSpeechHandler
};