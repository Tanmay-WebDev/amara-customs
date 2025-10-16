// src/components/Hero.jsx
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star, Zap, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  
  const words = [
    { text: 'Magic', color: 'from-purple-600 to-pink-600' },
    { text: 'Creativity', color: 'from-blue-600 to-cyan-600' },
    { text: 'Innovation', color: 'from-green-600 to-emerald-600' },
    { text: 'Luxury', color: 'from-yellow-600 to-amber-600' },
    { text: 'Excellence', color: 'from-red-600 to-rose-600' },
    { text: 'Perfection', color: 'from-indigo-600 to-purple-600' }
  ];
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Typewriter effect with normal speed and 3-second pause
  useEffect(() => {
    const type = () => {
      const currentWord = words[currentWordIndex];
      
      if (isDeleting) {
        // Deleting text
        setCurrentText(currentWord.text.substring(0, currentText.length - 1));
        
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
          setTimeout(type, 500); // Pause before typing next word
        } else {
          setTimeout(type, 100); // Normal deletion speed
        }
      } else {
        // Typing text
        setCurrentText(currentWord.text.substring(0, currentText.length + 1));
        
        if (currentText === currentWord.text) {
          // Pause at the end of typing - 3 seconds
          setTimeout(() => setIsDeleting(true), 3000);
        } else {
          setTimeout(type, 120); // Normal typing speed
        }
      }
    };
    
    type();
    
    return () => {
      // Clean up any pending timeouts when component unmounts
    };
  }, [currentText, currentWordIndex, isDeleting, words]);

  // Cursor blinking effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-green-50"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      {/* Enhanced Background Elements with Animations */}
      <div className="absolute inset-0">
        {/* Animated Gradient Circles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(${Math.random() > 0.5 ? '6, 182, 212' : '14, 165, 233'}, ${Math.random() * 0.2 + 0.05}) 0%, rgba(255,255,255,0) 70%)`,
            }}
            animate={{
              scale: [1, Math.random() * 0.5 + 1.2, 1],
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              opacity: [0.1, Math.random() * 0.3 + 0.2, 0.1],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              repeatType: "reverse",
              delay: Math.random() * 5,
            }}
          />
        ))}
        
        {/* Animated Floating Shapes */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`shape-${i}`}
            className="absolute"
            style={{
              width: Math.random() * 40 + 10,
              height: Math.random() * 40 + 10,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              borderRadius: Math.random() > 0.5 ? '50%' : '10%',
              background: `linear-gradient(45deg, rgba(${Math.random() > 0.5 ? '6, 182, 212' : '14, 165, 233'}, ${Math.random() * 0.3 + 0.1}), rgba(${Math.random() > 0.5 ? '103, 232, 249' : '125, 211, 252'}, ${Math.random() * 0.3 + 0.1}))`,
            }}
            animate={{
              rotate: [0, Math.random() * 360],
              scale: [1, Math.random() * 0.5 + 0.8, 1],
              x: [0, Math.random() * 80 - 40, 0],
              y: [0, Math.random() * 80 - 40, 0],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse",
              delay: Math.random() * 3,
            }}
          />
        ))}
        
        {/* Animated Light Beams */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`beam-${i}`}
            className="absolute"
            style={{
              width: Math.random() * 4 + 1,
              height: Math.random() * 200 + 100,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: `linear-gradient(to bottom, rgba(255,255,255,${Math.random() * 0.3 + 0.1}), rgba(255,255,255,0))`,
              transformOrigin: 'top center',
            }}
            animate={{
              rotate: [0, Math.random() * 20 - 10],
              height: [Math.random() * 200 + 100, Math.random() * 300 + 150, Math.random() * 200 + 100],
              opacity: [0.2, Math.random() * 0.5 + 0.3, 0.2],
            }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Infinity,
              repeatType: "reverse",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      {/* Simple Cursor Effect - Light blue background */}
      <motion.div
        className="fixed w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-20 pointer-events-none z-50"
        style={{
          left: mousePosition.x - 16,
          top: mousePosition.y - 16,
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      
      {/* Floating Elements */}
      <motion.div 
        className="absolute top-20 left-10 w-16 h-16 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 opacity-20"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-24 h-24 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 opacity-20"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.35, 0.2]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1
        }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/4 w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-amber-500 opacity-20"
        animate={{
          y: [0, -25, 0],
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 2
        }}
      />
      
      {/* Bursting Aura Effects */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + i * 5}%`,
          }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0.8, 0.3, 0],
            y: [0, Math.random() * 20 - 10, 0],
            x: [0, Math.random() * 20 - 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}
      
      <div className="container mx-auto px-4 py-20 flex flex-col md:flex-row items-center relative z-10">
        <motion.div 
          className="md:w-1/2 mb-10 md:mb-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6">
            <div className="flex items-center mb-4">
              <motion.div 
                className="w-16 h-16 flex items-center justify-center mr-4"
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <img src="/assets/images/Amara Logo.png" alt="Amara Customs Logo" className="w-full h-full object-contain" />
              </motion.div>
              <div>
                <motion.span 
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold px-4 py-1 rounded-full inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  PREMIUM CUSTOMIZATION
                </motion.span>
                <motion.p 
                  className="text-gray-600 italic mt-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Amara Gives you Aura 🔥
                </motion.p>
              </div>
            </div>
          </div>
          
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.span 
              className="bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent inline-block"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Transform Your Brand
            </motion.span> 
            <br />
            <motion.span 
              className="bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent inline-block"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              With Custom Bottled Water
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Stand out from the competition with premium customized bottled water solutions. Perfect for events, businesses, and special occasions.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <motion.div 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <Link to="/designs" className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center relative overflow-hidden group">
                <span className="relative z-10 flex items-center">
                  View Designs
                  <ArrowRight className="ml-2" size={18} />
                </span>
                <motion.div 
                  className="absolute inset-0 bg-white"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformOrigin: "left" }}
                />
              </Link>
              {/* Click Effect */}
              <motion.div 
                className="absolute inset-0 rounded-full border-2 border-blue-400 opacity-0"
                whileTap={{ scale: [1, 1.2, 1.5], opacity: [0.7, 0.3, 0] }}
              />
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <a href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center">
                  Get Free Quote
                  <Sparkles className="ml-2" size={18} />
                </span>
                <motion.div 
                  className="absolute inset-0 bg-white"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformOrigin: "left" }}
                />
              </a>
              {/* Click Effect */}
              <motion.div 
                className="absolute inset-0 rounded-full border-2 border-green-400 opacity-0"
                whileTap={{ scale: [1, 1.2, 1.5], opacity: [0.7, 0.3, 0] }}
              />
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div 
              className="flex items-center"
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <motion.div 
                className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3"
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Sparkles className="text-green-500" size={20} />
              </motion.div>
              <span className="font-medium">Premium Quality</span>
            </motion.div>
            
            <motion.div 
              className="flex items-center"
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <motion.div 
                className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3"
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Zap className="text-blue-500" size={20} />
              </motion.div>
              <span className="font-medium">Fast Delivery</span>
            </motion.div>
          </motion.div>
        </motion.div>
        
        {/* Typewriter Section - Upper Center */}
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl text-center z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100">
            <div className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
              You Bring The <span className="text-cyan-600">Idea</span>, We'll Bring The
            </div>
            <div className="flex items-center justify-center">
              <motion.span 
                className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${words[currentWordIndex].color} bg-clip-text text-transparent mr-2`}
                key={currentWordIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {currentText}
              </motion.span>
              {showCursor && (
                <motion.span 
                  className="inline-block w-1 h-8 bg-cyan-600"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                ></motion.span>
              )}
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="md:w-1/2 flex justify-center mt-16 md:mt-0"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            {/* Pulsing Aura - Enhanced */}
            <motion.div 
              className="absolute -inset-12 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full opacity-30 blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.2, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
            
            {/* Rotating Ring - Enhanced */}
            <motion.div 
              className="absolute -inset-6 border-4 border-dashed border-blue-300 rounded-full"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            
            {/* Larger Bottle Container */}
            <div className="relative w-96 h-96 md:w-[28rem] md:h-[28rem] bg-gradient-to-br from-white to-gray-100 rounded-full shadow-2xl flex items-center justify-center overflow-hidden border-8 border-white">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-100 opacity-50"></div>
              
              {/* Enhanced Floating Particles Inside Circle */}
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 opacity-30"
                  style={{
                    width: Math.random() * 12 + 6,
                    height: Math.random() * 12 + 6,
                  }}
                  animate={{
                    x: [0, Math.random() * 60 - 30],
                    y: [0, Math.random() * 60 - 30],
                    scale: [1, Math.random() * 0.5 + 0.8, 1],
                    opacity: [0.3, Math.random() * 0.3 + 0.2, 0.3],
                  }}
                  transition={{
                    duration: Math.random() * 7 + 7,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
              ))}
              
              {/* Larger Bottle Image */}
              <motion.img 
                src="/assets/images/Empty Bottle.png" 
                alt="Custom Water Bottle" 
                className="relative z-10 w-80 md:w-96 h-auto"
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 3, 0, -3, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                whileHover={{ scale: 1.05 }}
              />
              
              {/* Enhanced Floating Badges */}
              <motion.div 
                className="absolute top-4 right-4 bg-green-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg"
                animate={{
                  y: [0, -8, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                PREMIUM QUALITY
              </motion.div>
              
              <motion.div 
                className="absolute bottom-4 left-4 bg-blue-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg"
                animate={{
                  y: [0, -8, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 1.5,
                }}
              >
                FAST DELIVERY
              </motion.div>
              
              {/* Enhanced Star Bursts */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-yellow-400"
                  style={{
                    top: `${15 + i * 15}%`,
                    left: `${10 + i * 12}%`,
                  }}
                  animate={{
                    scale: [0, 1.8, 0],
                    opacity: [0, 0.8, 0],
                    rotate: [0, 180, 360],
                    y: [0, Math.random() * 20 - 10, 0],
                    x: [0, Math.random() * 20 - 10, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.7,
                  }}
                >
                  <Star size={20} fill="currentColor" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Enhanced Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-8 h-12 border-2 border-blue-500 rounded-full flex justify-center">
          <motion.div 
            className="w-1.5 h-4 bg-blue-500 rounded-full mt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;