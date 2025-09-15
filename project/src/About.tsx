import React from 'react';
import { 
  ArrowLeft, Brain, Heart,
  Star, CheckCircle,
  MessageCircle, Smile, XCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Footer from './Footer';

function About() {
  const teamMembers = [
    {
      name: "Dr. Sarah Chen",
      role: "Speech-Language Pathologist",
      expertise: "Pediatric Speech Therapy",
      avatar: "👩‍⚕️",
      description: "15+ years helping children overcome speech challenges with evidence-based techniques.",
      achievements: ["PhD in Speech Pathology", "Certified SLP", "500+ Kids Helped"]
    },
    {
      name: "Alex Rodriguez",
      role: "AI Research Lead",
      expertise: "Machine Learning & NLP",
      avatar: "👨‍💻",
      description: "Passionate about using cutting-edge AI to make speech therapy accessible and effective.",
      achievements: ["PhD in Computer Science", "AI Research Papers", "Speech Recognition Expert"]
    },
    {
      name: "Emily Johnson",
      role: "Child Development Specialist",
      expertise: "Educational Psychology",
      avatar: "👩‍🏫",
      description: "Creating engaging learning experiences that make speech practice fun for kids.",
      achievements: ["Masters in Child Psychology", "Gamification Expert", "Kids Love Her"]
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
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
              <div className="w-8 h-8 bg-gradient-to-r from-primary-blue to-primary-purple rounded-xl flex items-center justify-center backdrop-blur-sm bg-glass-light">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">About VocalPath</span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-white/80">Making Speech Fun</span>
              <Smile className="w-5 h-5 text-primary-lavender" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-glass-light backdrop-blur-xs rounded-xl p-6 shadow-lg">
          
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              Our Story 📖
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to make speech therapy fun, accessible, and effective for every child.
            </p>
          </motion.div>

          {/* Section 1: The Problem */}
          <motion.section 
            className="mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-white/30 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="text-center lg:text-left">
                    <div className="mb-6">
                      <span className="text-6xl">😟</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                      The Problem
                    </h2>
                    <div className="space-y-4 text-lg text-white/90">
                      <div className="flex items-start space-x-3">
                        <XCircle className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                        <p><strong>1 in 12 children</strong> struggle with speech clarity</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <XCircle className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                        <p><strong>Limited access</strong> to qualified speech therapists</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <XCircle className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                        <p><strong>Traditional therapy</strong> can be boring and repetitive</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <XCircle className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                        <p><strong>High costs</strong> make therapy inaccessible for many families</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="flex justify-center"
                >
                  <div className="relative">
                    <div className="w-80 h-80 bg-gradient-to-br from-red-200 to-orange-200 rounded-full flex items-center justify-center shadow-2xl">
                      <div className="text-center">
                        <div className="w-32 h-32 bg-gradient-to-br from-red-400 to-pink-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                          <MessageCircle className="w-16 h-16 text-white" />
                        </div>
                        <div className="text-red-600 font-bold text-lg">Speech Challenges</div>
                      </div>
                    </div>
                    {/* Floating problem elements */}
                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-red-300 rounded-full animate-bounce"></div>
                    <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-orange-300 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                    <div className="absolute top-1/2 -right-8 w-4 h-4 bg-pink-300 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* Section 2: Our Solution */}
          <motion.section 
            className="mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-white/30 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex justify-center lg:order-2"
                >
                  <div className="relative">
                    <div className="w-80 h-80 bg-gradient-to-br from-green-200 to-blue-200 rounded-full flex items-center justify-center shadow-2xl">
                      <div className="text-center">
                        <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-blue-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                          <Brain className="w-16 h-16 text-white" />
                        </div>
                        <div className="text-green-600 font-bold text-lg">AI-Powered Fun</div>
                      </div>
                    </div>
                    {/* Floating solution elements */}
                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-300 rounded-full animate-bounce"></div>
                    <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-300 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                    <div className="absolute top-1/2 -right-8 w-4 h-4 bg-purple-300 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
                  </div>
                </motion.div>

                <motion.div
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="lg:order-1"
                >
                  <div className="text-center lg:text-left">
                    <div className="mb-6">
                      <span className="text-6xl">✨</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                      Our Solution
                    </h2>
                    <div className="space-y-4 text-lg text-white/90">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                        <p><strong>AI-powered</strong> speech recognition for instant feedback</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                        <p><strong>Gamified experience</strong> that makes practice fun</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                        <p><strong>Personalized</strong> exercises adapted to each child</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                        <p><strong>Accessible</strong> from anywhere, anytime</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* Section 3: The Team */}
          <motion.section 
            className="mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-16">
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6">
                  <span className="text-6xl">👥</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                  Meet Our Team
                </h2>
                <p className="text-xl text-white/80 max-w-3xl mx-auto">
                  Passionate experts working together to revolutionize speech therapy for children.
                </p>
              </motion.div>
            </div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={staggerChildren}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105 group"
                >
                  <div className="text-center">
                    <div className="mb-6">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full mx-auto flex items-center justify-center text-4xl shadow-lg group-hover:scale-110 transition-transform">
                        {member.avatar}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                    <p className="text-blue-300 font-semibold mb-2">{member.role}</p>
                    <p className="text-yellow-300 text-sm mb-4">{member.expertise}</p>
                    
                    <p className="text-white/90 text-sm mb-6 leading-relaxed">
                      {member.description}
                    </p>
                    
                    <div className="space-y-2">
                      {member.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-xs text-white/80">
                          <Star className="w-3 h-3 text-yellow-400" />
                          <span>{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>

          {/* Call to Action */}
          <motion.div 
            className="text-center"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-white/30 shadow-2xl">
              <div className="mb-8">
                <span className="text-6xl">🚀</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Ready to Start Your Speech Journey?
              </h2>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                Join thousands of families who've transformed their children's communication skills with VocalPath.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/practice"
                  className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white text-lg font-semibold rounded-2xl hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
                >
                  Start Practicing Now 🎯
                </Link>
                <Link
                  to="/progress"
                  className="px-8 py-4 bg-white/20 text-white text-lg font-semibold rounded-2xl hover:bg-white/30 transition-all border border-white/30 flex items-center justify-center"
                >
                  View Progress 📊
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default About;
