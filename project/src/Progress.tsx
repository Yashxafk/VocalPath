import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Flame, Trophy, Star, Medal, Target, 
  TrendingUp, Calendar, Zap, Crown, Gem, User
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Footer from './Footer';

function Progress() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [username, setUsername] = useState<string>('');
  const [userStats, setUserStats] = useState({
    dailyStreak: 0,
    totalWordsPracticed: 0,
    weeklyAccuracy: 0,
    monthlyAccuracy: 0,
    totalSessions: 0,
    languageProgress: {
      hindi: { wordsPracticed: 0, accuracy: 0, sessions: 0 },
      tamil: { wordsPracticed: 0, accuracy: 0, sessions: 0 },
      telugu: { wordsPracticed: 0, accuracy: 0, sessions: 0 },
      malayalam: { wordsPracticed: 0, accuracy: 0, sessions: 0 },
      english: { wordsPracticed: 0, accuracy: 0, sessions: 0 }
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setUsername(storedUsername);
      fetchUserProgress(storedUsername);
    } else {
      setIsLoading(false);
    }
  }, []);

  const fetchUserProgress = async (user: string) => {
    try {
      const response = await fetch(`http://localhost:5000/progress/${user}`);
      if (response.ok) {
        const data = await response.json();
        setUserStats(data);
      }
    } catch (error) {
      console.error('Error fetching progress:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-blue via-primary-purple to-primary-lavender flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading your progress...</p>
        </div>
      </div>
    );
  }

  if (!username) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-blue via-primary-purple to-primary-lavender flex items-center justify-center">
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 border border-white/30 max-w-md w-full mx-4">
          <div className="text-center">
            <User className="w-16 h-16 text-white mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-4">No Username Found</h2>
            <p className="text-white/80 mb-6">
              Please set a username to track your progress and view your achievements.
            </p>
            <Link
              to="/practice"
              className="inline-block px-6 py-3 bg-gradient-to-r from-purple-400 to-purple-600 text-white font-semibold rounded-xl hover:from-purple-500 hover:to-purple-700 transition-all"
            >
              Start Practicing
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Mock accuracy data for the chart
  const accuracyData = [
    { day: 'Mon', accuracy: 75 },
    { day: 'Tue', accuracy: 82 },
    { day: 'Wed', accuracy: 78 },
    { day: 'Thu', accuracy: 89 },
    { day: 'Fri', accuracy: 91 },
    { day: 'Sat', accuracy: 85 },
    { day: 'Sun', accuracy: 87 }
  ];

  // Achievement badges
  const achievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first practice session",
      icon: <Star className="w-8 h-8 text-yellow-400" />,
      earned: true,
      date: "2025-01-15",
      rarity: "common"
    },
    {
      id: 2,
      title: "Streak Master",
      description: "Maintain a 7-day practice streak",
      icon: <Flame className="w-8 h-8 text-orange-400" />,
      earned: true,
      date: "2025-01-20",
      rarity: "rare"
    },
    {
      id: 3,
      title: "Word Wizard",
      description: "Practice 100+ words",
      icon: <Trophy className="w-8 h-8 text-purple-400" />,
      earned: true,
      date: "2025-01-18",
      rarity: "epic"
    },
    {
      id: 4,
      title: "Accuracy Ace",
      description: "Achieve 90%+ accuracy",
      icon: <Target className="w-8 h-8 text-green-400" />,
      earned: false,
      date: null,
      rarity: "legendary"
    },
    {
      id: 5,
      title: "Consistency Champion",
      description: "Complete 20+ sessions",
      icon: <Medal className="w-8 h-8 text-blue-400" />,
      earned: true,
      date: "2025-01-22",
      rarity: "rare"
    },
    {
      id: 6,
      title: "Speed Demon",
      description: "Complete 10 sessions in one day",
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      earned: false,
      date: null,
      rarity: "epic"
    }
  ];

  const earnedAchievements = achievements.filter(a => a.earned);
  const lockedAchievements = achievements.filter(a => !a.earned);

  const getRarityColor = (rarity: 'common' | 'rare' | 'epic' | 'legendary'): string => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50';
      case 'rare': return 'border-blue-300 bg-blue-50';
      case 'epic': return 'border-purple-300 bg-purple-50';
      case 'legendary': return 'border-yellow-300 bg-yellow-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  const getRarityGlow = (rarity: 'common' | 'rare' | 'epic' | 'legendary'): string => {
    switch (rarity) {
      case 'common': return 'shadow-lg';
      case 'rare': return 'shadow-blue-200 shadow-lg';
      case 'epic': return 'shadow-purple-200 shadow-lg';
      case 'legendary': return 'shadow-yellow-200 shadow-xl';
      default: return 'shadow-lg';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-blue via-primary-purple to-primary-lavender flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-glass-medium backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-white hover:text-primary-lavender transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-lg font-semibold">Back to Home</span>
            </Link>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-blue to-primary-purple rounded-lg flex items-center justify-center backdrop-blur-sm bg-glass-light">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">My Progress</span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-white/80">Level 3 Explorer</span>
              <Crown className="w-5 h-5 text-primary-lavender" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-glass-light backdrop-blur-xs rounded-xl p-6 shadow-lg">
          
          {/* Welcome Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Your Speech Journey 🚀
            </h1>
            <p className="text-xl text-white/80">
              Keep up the amazing work! Every practice session brings you closer to your goals.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Daily Streak */}
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105">
              <div className="flex items-center justify-between mb-4">
                <Flame className="w-8 h-8 text-orange-400" />
                <span className="text-2xl">🔥</span>
              </div>
              <h3 className="text-white font-bold text-2xl mb-2">{userStats.dailyStreak}</h3>
              <p className="text-white/80 text-sm">Day Streak</p>
              <div className="mt-2 text-xs text-green-300">+2 this week!</div>
            </div>

            {/* Total Words */}
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105">
              <div className="flex items-center justify-between mb-4">
                <Target className="w-8 h-8 text-blue-400" />
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-white font-bold text-2xl mb-2">{userStats.totalWordsPracticed}</h3>
              <p className="text-white/80 text-sm">Words Practiced</p>
              <div className="mt-2 text-xs text-blue-300">+12 this week!</div>
            </div>

            {/* Weekly Accuracy */}
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105">
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="w-8 h-8 text-green-400" />
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-white font-bold text-2xl mb-2">{userStats.weeklyAccuracy}%</h3>
              <p className="text-white/80 text-sm">Weekly Accuracy</p>
              <div className="mt-2 text-xs text-green-300">+5% this week!</div>
            </div>

            {/* Total Sessions */}
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105">
              <div className="flex items-center justify-between mb-4">
                <Calendar className="w-8 h-8 text-purple-400" />
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-white font-bold text-2xl mb-2">{userStats.totalSessions}</h3>
              <p className="text-white/80 text-sm">Total Sessions</p>
              <div className="mt-2 text-xs text-purple-300">+3 this week!</div>
            </div>
          </div>

          {/* Language Progress Section */}
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 mb-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Language Progress 🌍</h2>
              <p className="text-white/80">Track your progress across different languages</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {Object.entries(userStats.languageProgress).map(([lang, stats]) => (
                <div key={lang} className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
                  <div className="text-center">
                    <div className="text-2xl mb-2">
                      {lang === 'hindi' ? '🇮🇳' : 
                       lang === 'tamil' ? '🇮🇳' : 
                       lang === 'telugu' ? '🇮🇳' : 
                       lang === 'malayalam' ? '🇮🇳' : '🇺🇸'}
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2 capitalize">{lang}</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-white/80">
                        <span>Words:</span>
                        <span className="font-semibold">{stats.wordsPracticed}</span>
                      </div>
                      <div className="flex justify-between text-white/80">
                        <span>Accuracy:</span>
                        <span className="font-semibold text-green-300">{stats.accuracy}%</span>
                      </div>
                      <div className="flex justify-between text-white/80">
                        <span>Sessions:</span>
                        <span className="font-semibold">{stats.sessions}</span>
                      </div>
                    </div>
                    <div className="mt-3 w-full bg-white/20 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${stats.accuracy}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Accuracy Over Time 📊</h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedPeriod('week')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedPeriod === 'week'
                      ? 'bg-white text-purple-600'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  Week
                </button>
                <button
                  onClick={() => setSelectedPeriod('month')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedPeriod === 'month'
                      ? 'bg-white text-purple-600'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  Month
                </button>
              </div>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={accuracyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />
                  <XAxis 
                    dataKey="day" 
                    stroke="white"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="white"
                    fontSize={12}
                    domain={[0, 100]}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: 'none',
                      borderRadius: '8px',
                      color: 'white'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="accuracy" 
                    stroke="#10B981" 
                    strokeWidth={3}
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: '#10B981', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Earned Achievements */}
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30">
              <div className="flex items-center mb-6">
                <Trophy className="w-6 h-6 text-yellow-400 mr-2" />
                <h2 className="text-2xl font-bold text-white">Earned Achievements 🏆</h2>
              </div>
              
              <div className="space-y-4">
                {earnedAchievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-xl border-2 ${getRarityColor(achievement.rarity as 'common' | 'rare' | 'epic' | 'legendary')} ${getRarityGlow(achievement.rarity as 'common' | 'rare' | 'epic' | 'legendary')} transition-all hover:scale-105`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800">{achievement.title}</h3>
                        <p className="text-gray-600 text-sm">{achievement.description}</p>
                        <p className="text-gray-500 text-xs mt-1">Earned on {achievement.date}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <span className="text-2xl">✨</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Locked Achievements */}
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30">
              <div className="flex items-center mb-6">
                <Gem className="w-6 h-6 text-gray-400 mr-2" />
                <h2 className="text-2xl font-bold text-white">Upcoming Goals 🎯</h2>
              </div>
              
              <div className="space-y-4">
                {lockedAchievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className="p-4 rounded-xl border-2 border-gray-300 bg-gray-100 opacity-60"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-gray-500">🔒</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-600">{achievement.title}</h3>
                        <p className="text-gray-500 text-sm">{achievement.description}</p>
                        <p className="text-gray-400 text-xs mt-1">Keep practicing to unlock!</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/practice"
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white text-lg font-semibold rounded-2xl hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
              >
                Continue Practicing 🚀
              </Link>
              <button className="px-8 py-4 bg-white/20 text-white text-lg font-semibold rounded-2xl hover:bg-white/30 transition-all border border-white/30 flex items-center justify-center">
                Share Progress 📤
              </button>
            </div>
          </div>
          </div>
        </div>
      </div>
  );
      {/* Footer Component */}


      <Footer />

{/* Remove duplicate Footer component since it's already included above */}
  
      

  



}

export default Progress;
