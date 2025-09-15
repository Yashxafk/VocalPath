require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Get the generative model
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

/**
 * Analyze speech accuracy and fluency by comparing transcript with reference text
 * @param {string} referenceText - The correct text that should be spoken
 * @param {string} transcript - The actual spoken text from user
 * @returns {Promise<Object>} - Object with accuracy score, fluency score, and detailed feedback
 */
async function analyzeSpeech(referenceText, transcript) {
  try {
    if (!referenceText || !transcript) {
      throw new Error('Both referenceText and transcript are required');
    }

    const prompt = `
      Analyze the speech for both accuracy and fluency by comparing the reference text with the user's spoken transcript.
      
      REFERENCE TEXT: "${referenceText}"
      USER TRANSCRIPT: "${transcript}"
      
      Please provide a comprehensive analysis including:
      
      1. **Accuracy Analysis (0-100):**
         - Word accuracy (correct words/total words)
         - Pronunciation accuracy (how close the transcript matches)
         - Missing or extra words
      
      2. **Fluency Analysis (0-100):**
         - Natural flow and rhythm
         - Smoothness of delivery
         - Natural intonation patterns
      
      3. **Hesitation Detection:**
         - Identify specific hesitations like "um", "uh", "er"
         - Detect pauses and repetitions
         - Note any filler words or stuttering
      
      4. **Pacing Assessment:**
         - Evaluate if speech is: natural, too_fast, or too_slow
         - Consider appropriate pausing between words/phrases
      
      5. **Detailed Feedback:**
         - Specific pronunciation issues
         - Fluency improvements needed (hesitations, pacing)
         - Natural rhythm suggestions
         - Areas for improvement
      
      Return ONLY a valid JSON object in this exact format:
      {
        "score": <number 0-100 for overall accuracy>,
        "fluency_score": <number 0-100 for fluency>,
        "hesitations": ["list", "of", "detected", "hesitations"],
        "pacing": "natural|too_fast|too_slow",
        "feedback": "<detailed feedback string>"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean the response to extract JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from Gemini');
    }
    
    const parsedResponse = JSON.parse(jsonMatch[0]);
    
    // Validate response structure
    if (typeof parsedResponse.score !== 'number' || 
        typeof parsedResponse.fluency_score !== 'number' || 
        !Array.isArray(parsedResponse.hesitations) || 
        typeof parsedResponse.pacing !== 'string' || 
        typeof parsedResponse.feedback !== 'string') {
      throw new Error('Invalid response structure from Gemini');
    }
    
    // Ensure scores are within valid range
    parsedResponse.score = Math.max(0, Math.min(100, Math.round(parsedResponse.score)));
    parsedResponse.fluency_score = Math.max(0, Math.min(100, Math.round(parsedResponse.fluency_score)));
    
    return parsedResponse;
    
  } catch (error) {
    console.error('Error in analyzeSpeech:', error.message);
    
    // Return fallback response for errors
    return {
      score: 0,
      fluency_score: 0,
      hesitations: [],
      pacing: "natural",
      feedback: "Unable to analyze speech. Please try again."
    };
  }
}

module.exports = {
  analyzeSpeech
};