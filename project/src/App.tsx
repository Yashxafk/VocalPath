import React, { useState } from 'react';
import { 
  Menu, X, Star, 
  Mic, ArrowRight, 
  Heart, Target, Zap, ChevronLeft, ChevronRight
} from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Practice from './Practice';
import Progress from './Progress';
import About from './About';
import Signup from './Signup';
import Footer from './Footer';

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const whyVocalPath = [
    {
      icon: <Heart className="w-16 h-16 text-purple-200" />,
      title: "Fun",
      description: "Interactive games and activities that make speech practice enjoyable for kids",
      color: "from-purple-300 to-purple-500"
    },
    {
      icon: <Target className="w-16 h-16 text-purple-300" />,
      title: "Personalized",
      description: "AI adapts to each child's needs and learning pace for optimal results",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: <Zap className="w-16 h-16 text-purple-200" />,
      title: "Effective",
      description: "Proven methods with real-time feedback to accelerate speech development",
      color: "from-purple-500 to-purple-700"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Parent",
      content: "My 6-year-old son went from struggling with 'R' sounds to speaking clearly in just 3 months! He loves the games so much he asks to practice.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      name: "Dr. Michael Chen",
      role: "Speech Therapist",
      content: "VocalPath has transformed my practice. The AI feedback is incredibly accurate and the kids are so engaged they don't even realize they're doing therapy.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      name: "Emily Rodriguez",
      role: "Parent",
      content: "Finally, a speech app that actually works! My daughter's confidence has skyrocketed and her pronunciation has improved dramatically.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-300 via-purple-500 to-purple-700 flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl flex items-center justify-center">
                <Mic className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">VocalPath</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#why" className="text-white/80 hover:text-white transition-colors">Why VocalPath?</a>
              <a href="#testimonials" className="text-white/80 hover:text-white transition-colors">Reviews</a>
              <Link to="/progress" className="text-white/80 hover:text-white transition-colors">Progress</Link>
              <Link to="/about" className="text-white/80 hover:text-white transition-colors">About</Link>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
            </div>

            <div className="hidden md:flex space-x-4">
              <Link to="/signup" className="px-4 py-2 text-white/80 hover:text-white transition-colors">
                Sign In
              </Link>
              <Link 
                to="/signup" 
                className="px-6 py-2 bg-gradient-to-r from-purple-400 to-purple-600 text-white rounded-xl hover:from-purple-500 hover:to-purple-700 transition-all transform hover:scale-105"
              >
                Get Started
              </Link>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-md border-t border-white/20">
            <div className="px-4 py-4 space-y-4">
              <a href="#why" className="block text-white/80 hover:text-white transition-colors">Why VocalPath?</a>
              <a href="#testimonials" className="block text-white/80 hover:text-white transition-colors">Reviews</a>
              <Link to="/progress" className="block text-white/80 hover:text-white transition-colors">Progress</Link>
              <Link to="/about" className="block text-white/80 hover:text-white transition-colors">About</Link>
              <a href="#contact" className="block text-white/80 hover:text-white transition-colors">Contact</a>
              <div className="flex flex-col space-y-2 pt-4">
                <Link to="/signup" className="px-4 py-2 text-white/80 hover:text-white transition-colors text-left">
                  Sign In
                </Link>
                <Link 
                  to="/signup" 
                  className="px-6 py-2 bg-gradient-to-r from-purple-400 to-purple-600 text-white rounded-xl hover:from-purple-500 hover:to-purple-700 transition-all"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text */}
            <div className="text-center lg:text-left">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Practice Speech the
                <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent block">
                  Fun Way!
              </span>
            </h1>
              <p className="text-xl sm:text-2xl text-white/90 mb-8 leading-relaxed">
                Personalized speech practice for kids with real-time feedback.
              </p>
              <Link 
                to="/signup"
                className="inline-block px-8 py-4 bg-gradient-to-r from-purple-400 to-purple-600 text-white text-xl font-bold rounded-2xl hover:from-purple-500 hover:to-purple-700 transition-all transform hover:scale-105 shadow-2xl animate-bounce"
              >
                Start Practicing
                <ArrowRight className="inline ml-3 w-6 h-6" />
              </Link>
          </div>

            {/* Right side - Cartoon Illustration */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Cartoon-style illustration using CSS and icons */}
                <div className="w-80 h-80 bg-gradient-to-br from-purple-200 to-purple-400 rounded-full flex items-center justify-center shadow-2xl animate-float">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Mic className="w-16 h-16 text-white" />
                    </div>
                    <div className="flex space-x-2 justify-center">
                      <div className="w-3 h-3 bg-purple-300 rounded-full animate-pulse"></div>
                      <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                      <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                    </div>
                  </div>
                </div>
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-purple-300 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute top-1/2 -right-8 w-4 h-4 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why VocalPath Section */}
      <section id="why" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Why VocalPath?</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Three reasons why parents and kids love our speech practice platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyVocalPath.map((item, index) => (
              <div
                key={index}
                className="bg-white/20 backdrop-blur-md rounded-2xl p-8 border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105 group text-center"
              >
                <div className="mb-6 transform group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-white/90 text-lg leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">What Parents Say</h2>
            <p className="text-xl text-white/80">
              Real stories from families who've seen amazing results
            </p>
          </div>

          <div className="relative">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-white/30 min-h-64">
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-xl text-white/90 italic mb-8 leading-relaxed">
                  "{testimonials[currentTestimonial].content}"
                </p>
                <div className="flex items-center justify-center">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="text-white font-bold text-lg">{testimonials[currentTestimonial].name}</h4>
                    <p className="text-white/70">{testimonials[currentTestimonial].role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
                </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
                </button>

            {/* Dots indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentTestimonial ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;