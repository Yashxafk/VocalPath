import React, { useState, useEffect } from 'react';
import { 
  Mic, MicOff, ArrowLeft, RotateCcw, ArrowRight, 
  Volume2, User
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from './Footer';

function Practice() {
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [transcribedText, setTranscribedText] = useState('');
  const [score, setScore] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('hindi');
  const [username, setUsername] = useState<string>('');
  const [isUsernameSet, setIsUsernameSet] = useState(false);
  const [tempUsername, setTempUsername] = useState('');

  // Language data with basic words
  const languageData = {
    hindi: {
      name: 'Hindi',
      flag: '🇮🇳',
      words: [
        "नमस्ते",
        "धन्यवाद", 
        "माँ",
        "पापा",
        "पानी",
        "रोटी",
        "दूध",
        "स्कूल"
      ]
    },
    tamil: {
      name: 'Tamil',
      flag: '🇮🇳',
      words: [
        "வணக்கம்",
        "நன்றி",
        "அம்மா",
        "அப்பா", 
        "தண்ணீர்",
        "சாதம்",
        "பால்",
        "பள்ளி"
      ]
    },
    telugu: {
      name: 'Telugu',
      flag: '🇮🇳',
      words: [
        "నమస్కారం",
        "ధన్యవాదాలు",
        "అమ్మ",
        "నాన్న",
        "నీరు",
        "అన్నం",
        "పాలు",
        "పాఠశాల"
      ]
    },
    malayalam: {
      name: 'Malayalam',
      flag: '🇮🇳',
      words: [
        "നമസ്കാരം",
        "നന്ദി",
        "അമ്മ",
        "അച്ഛൻ",
        "വെള്ളം",
        "ചോറ്",
        "പാൽ",
        "സ്കൂൾ"
      ]
    },
    english: {
      name: 'English',
      flag: '🇺🇸',
      words: [
        "hello",
        "thank you",
        "mother",
        "father",
        "water",
        "food",
        "milk",
        "school"
      ]
    }
  };

  const currentLanguage = languageData[selectedLanguage as keyof typeof languageData];
  const practiceWords = currentLanguage.words;

  const currentWord = practiceWords[currentWordIndex];

  // Simulate recording process
  const startRecording = () => {
    if (!username) {
      alert('Please set a username first to track your progress!');
      return;
    }
    setIsRecording(true);
    setHasRecorded(false);
    setShowResults(false);
    
    // Simulate recording duration
    setTimeout(() => {
      stopRecording();
    }, 3000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setHasRecorded(true);
    
    // Simulate backend processing
    setTimeout(() => {
      processRecording();
    }, 1000);
  };

  const processRecording = () => {
    // Simulate transcription and scoring
    const mockTranscription = currentWord === "amma appa" ? "amma apa" : currentWord;
    const mockScore = Math.floor(Math.random() * 40) + 60; // Score between 60-100
    
    setTranscribedText(mockTranscription);
    setScore(mockScore);
    setShowResults(true);
    
    // Save progress to backend
    saveProgress(mockScore);
  };

  const saveProgress = async (newScore: number) => {
    if (!username) return;
    
    try {
      await fetch('http://localhost:5000/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          reference_text: currentWord,
          score: newScore,
          language: selectedLanguage,
          transcript: transcribedText
        }),
      });
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  const tryAgain = () => {
    setShowResults(false);
    setHasRecorded(false);
    setTranscribedText('');
    setScore(0);
  };

  const nextWord = () => {
    setCurrentWordIndex((prev) => (prev + 1) % practiceWords.length);
    setShowResults(false);
    setHasRecorded(false);
    setTranscribedText('');
    setScore(0);
  };

  const goHome = () => {
    // Reset state when going home
    setShowResults(false);
    setHasRecorded(false);
    setTranscribedText('');
    setScore(0);
  };

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setUsername(storedUsername);
      setIsUsernameSet(true);
    }
  }, []);

  const handleUsernameSubmit = () => {
    if (tempUsername.trim()) {
      setUsername(tempUsername.trim());
      setIsUsernameSet(true);
      localStorage.setItem('username', tempUsername.trim());
    }
  };

  // Highlight incorrect words
  const renderHighlightedText = () => {
    if (!showResults) return null;
    
    const words = currentWord.split(' ');
    const transcribedWords = transcribedText.split(' ');
    
    return (
      <div className="text-center">
        <h3 className="text-lg font-semibold text-white mb-4">Your Speech:</h3>
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {words.map((word: string, index: number) => {
            const isCorrect = transcribedWords[index] === word;
            return (
              <span
                key={index}
                className={`px-3 py-2 rounded-lg text-lg font-medium ${
                  isCorrect 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-300 via-purple-500 to-purple-700 flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-glass-medium backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link 
              to="/" 
              onClick={goHome}
              className="flex items-center space-x-2 text-white hover:text-purple-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-lg font-semibold">Back to Home</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              {username && (
                <div className="flex items-center space-x-2 text-white">
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">{username}</span>
                </div>
              )}
              <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl flex items-center justify-center backdrop-blur-sm bg-glass-light">
                <Volume2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">VocalPath Practice</span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-white/80">Word {currentWordIndex + 1} of {practiceWords.length}</span>
              <div className="flex items-center space-x-2">
                <span className="text-white/80">Language:</span>
                <select
                  value={selectedLanguage}
                  onChange={(e) => {
                    setSelectedLanguage(e.target.value);
                    setCurrentWordIndex(0);
                    setShowResults(false);
                    setHasRecorded(false);
                    setTranscribedText('');
                    setScore(0);
                  }}
                  className="bg-white/20 text-white rounded-lg px-3 py-1 text-sm border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  {Object.entries(languageData).map(([key, lang]) => (
                    <option key={key} value={key} className="bg-gray-800 text-white">
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Username Setup */}
      {!isUsernameSet && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center p-4">
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 border border-white/30 max-w-md w-full">
            <div className="text-center mb-6">
              <User className="w-12 h-12 text-white mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Welcome to VocalPath!</h2>
              <p className="text-white/80">Please enter your username to track your progress</p>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                value={tempUsername}
                onChange={(e) => setTempUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400"
                maxLength={20}
              />
              <button
                onClick={handleUsernameSubmit}
                disabled={!tempUsername.trim()}
                className="w-full py-3 bg-gradient-to-r from-purple-400 to-purple-600 text-white font-semibold rounded-xl hover:from-purple-500 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Start Practicing
              </button>
              <Link
                to="/signup"
                className="block text-center text-purple-300 hover:text-purple-200 transition-colors"
              >
                Or create a new account
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-glass-light backdrop-blur-xs rounded-xl p-6 shadow-lg">
          
          {/* Word Card */}
          <div className="text-center mb-12">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-white/30 shadow-2xl">
              <div className="mb-6">
                <span className="text-6xl">🎯</span>
              </div>
              <div className="flex items-center justify-center space-x-3 mb-4">
                <span className="text-3xl">{currentLanguage.flag}</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  Practice This {currentLanguage.name} Word:
                </h2>
              </div>
              <div className="text-5xl sm:text-6xl font-bold text-purple-200 mb-6 tracking-wider">
                {currentWord}
              </div>
              <p className="text-xl text-white/80">
                Speak clearly into your microphone! 🎤
              </p>
            </div>
          </div>

          {/* Microphone Button */}
          <div className="text-center mb-12">
            <button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={hasRecorded && !showResults}
              className={`w-32 h-32 rounded-full flex items-center justify-center text-white text-6xl transition-all transform hover:scale-105 shadow-2xl ${
                isRecording 
                  ? 'bg-red-500 animate-pulse' 
                  : hasRecorded && !showResults
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800'
              }`}
            >
              {isRecording ? <MicOff className="w-16 h-16" /> : <Mic className="w-16 h-16" />}
            </button>
            
            <div className="mt-6">
              {isRecording && (
                <div className="text-center">
                  <p className="text-white text-xl mb-2">🎙️ Recording...</p>
                  <div className="w-64 h-2 bg-white/20 rounded-full mx-auto">
                    <div className="h-2 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              )}
              
              {hasRecorded && !showResults && (
                <p className="text-white text-xl">⏳ Processing your speech...</p>
              )}
            </div>
          </div>

          {/* Results Section */}
          {showResults && (
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 border border-white/30 shadow-2xl mb-8">
              <div className="text-center mb-8">
                <span className="text-6xl mb-4 block">
                  {score >= 80 ? '🎉' : score >= 60 ? '👍' : '💪'}
                </span>
                <h3 className="text-3xl font-bold text-white mb-4">Great Job!</h3>
              </div>

              {/* Score Display */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white text-lg font-semibold">Your Score:</span>
                  <span className="text-3xl font-bold text-yellow-300">{score}/100</span>
                </div>
                <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden">
                  <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        score >= 80 ? 'bg-gradient-to-r from-purple-500 to-purple-700' : score >= 60 ? 'bg-gradient-to-r from-purple-300 to-purple-500' : 'bg-gradient-to-r from-red-500 to-red-600'
                      }`}
                      style={{ width: `${score}%` }}
                    ></div>
                </div>
                <p className="text-white/80 text-center mt-2">
                  {score >= 80 ? 'Excellent! 🌟' : score >= 60 ? 'Good job! 👏' : 'Keep practicing! 💪'}
                </p>
              </div>

              {/* Highlighted Text */}
              {renderHighlightedText()}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {showResults && (
              <>
                <button
                  onClick={tryAgain}
                  className="px-8 py-4 bg-gradient-to-r from-purple-300 to-purple-500 text-white text-lg font-semibold rounded-2xl hover:from-purple-400 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Try Again 🔄
                </button>
                <button
                  onClick={nextWord}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-purple-700 text-white text-lg font-semibold rounded-2xl hover:from-purple-600 hover:to-purple-800 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
                >
                  Next Word ➡️
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </>
            )}
          </div>

          {/* Progress Indicator */}
          <div className="mt-12 text-center">
            <div className="flex justify-center space-x-2 mb-4">
              {practiceWords.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentWordIndex 
                      ? 'bg-purple-400 scale-125' 
                      : index < currentWordIndex 
                        ? 'bg-purple-300' 
                        : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
            <p className="text-white/80">
              Complete all {currentLanguage.name} words to finish this session! 🏆
            </p>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Practice;
