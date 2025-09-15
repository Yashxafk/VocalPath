const db = require('../config/firebase');

/**
 * Get user progress including all speech analyses and practice sessions
 * Uses username to retrieve progress data
 */
async function getUserProgress(req, res) {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({
        status: 'error',
        message: 'Username is required'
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

    // Get all speech analyses for this username
    const analysesSnapshot = await db.collection('speech_analyses')
      .where('username', '==', username)
      .get();

    if (analysesSnapshot.empty) {
      return res.json({
        status: 'success',
        username: username,
        message: 'No practice results found for this user',
        total_sessions: 0,
        average_score: 0,
        average_fluency_score: 0,
        practice_results: []
      });
    }

    // Process the results
    const allResults = [];
    analysesSnapshot.forEach(doc => {
      let data;
      let id;
      
      // Handle both Firebase and mock database formats
      if (typeof doc.data === 'function') {
        // Firebase format
        data = doc.data();
        id = doc.id;
      } else {
        // Mock database format
        data = doc;
        id = doc.id;
      }
      
      allResults.push({
        id: id,
        text: data.text,
        transcript: data.transcript,
        score: data.score || 0,
        fluency_score: data.fluency_score || 0,
        hesitations: data.hesitations,
        pacing: data.pacing,
        feedback: data.feedback,
        timestamp: data.timestamp,
        date: new Date(data.timestamp).toLocaleDateString()
      });
    });

    // Sort by timestamp desc and limit to 10 most recent for frontend
    allResults.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const practiceResults = allResults.slice(0, 10);

    let totalScore = 0;
    let totalFluencyScore = 0;
    allResults.forEach(result => {
      totalScore += result.score;
      totalFluencyScore += result.fluency_score;
    });

    const totalSessions = practiceResults.length;
    const averageScore = totalSessions > 0 ? Math.round(totalScore / totalSessions) : 0;
    const averageFluencyScore = totalSessions > 0 ? Math.round(totalFluencyScore / totalSessions) : 0;

    // Return comprehensive progress data
    res.json({
      status: 'success',
      username: username,
      total_sessions: totalSessions,
      average_score: averageScore,
      average_fluency_score: averageFluencyScore,
      practice_results: practiceResults
    });

  } catch (error) {
    console.error('Error in getUserProgress:', error);
    
    res.status(500).json({
      status: 'error',
      message: 'Internal server error while retrieving progress'
    });
  }
}

module.exports = {
  getUserProgress
};