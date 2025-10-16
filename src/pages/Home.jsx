// src/pages/Home.jsx
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star, Shield, Zap, Award, CheckCircle, Users, TrendingUp } from 'lucide-react';
import CustomCursor from '../components/CustomCursor';
import ScrollToTop from '../components/ScrollToTop';

const Home = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const containerRef = useRef(null);
  
  const words = [
    { text: 'Magic', color: 'from-purple-600 to-pink-600' },
    { text: 'Creativity', color: 'from-blue-600 to-cyan-600' },
    { text: 'Innovation', color: 'from-green-600 to-emerald-600' },
    { text: 'Luxury', color: 'from-yellow-600 to-amber-600' },
    { text: 'Excellence', color: 'from-red-600 to-rose-600' },
    { text: 'Perfection', color: 'from-indigo-600 to-purple-600' }
  ];

  useEffect(() => {
    const animateOnScroll = () => {
      const elements = document.querySelectorAll('.animate-on-scroll');
      elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
          element.classList.add('animated');
        }
      });
    };

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();
    
    return () => window.removeEventListener('scroll', animateOnScroll);
  }, []);
  
  // Word animation with upward deletion effect
  useEffect(() => {
    // Start deletion after 3 seconds
    const deletionTimer = setTimeout(() => {
      setIsDeleting(true);
      
      // After deletion animation completes, move to next word
      const nextWordTimer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
      }, 500); // Duration of deletion animation
      
      return () => clearTimeout(nextWordTimer);
    }, 3000);
    
    return () => clearTimeout(deletionTimer);
  }, [currentWordIndex, words.length]);

  // Enhanced features with more engaging content
  const features = [
    { 
      icon: <Award className="w-8 h-8" />, 
      title: "Premium Design", 
      desc: "Stunning custom designs that make your brand stand out from the competition",
      color: "from-cyan-500 to-blue-600",
      detail: "Our design team creates unique, eye-catching labels that reflect your brand identity"
    },
    { 
      icon: <Zap className="w-8 h-8" />, 
      title: "Fast Delivery", 
      desc: "Quick turnaround times without compromising on quality",
      color: "from-purple-500 to-indigo-600",
      detail: "Get your customized bottles delivered in record time, even for urgent orders"
    },
    { 
      icon: <Shield className="w-8 h-8" />, 
      title: "Quality Materials", 
      desc: "Only the finest materials for your custom bottles",
      color: "from-pink-500 to-rose-600",
      detail: "We use high-grade plastics and premium printing techniques for lasting quality"
    },
    { 
      icon: <Users className="w-8 h-8" />, 
      title: "Dedicated Support", 
      desc: "Personal assistance from start to finish",
      color: "from-amber-500 to-orange-600",
      detail: "Our team is always available to guide you through the customization process"
    },
    { 
      icon: <Star className="w-8 h-8" />, 
      title: "Exceptional Service", 
      desc: "Going above and beyond to exceed your expectations",
      color: "from-emerald-500 to-teal-600",
      detail: "We pride ourselves on providing a seamless, enjoyable customer experience"
    },
    { 
      icon: <TrendingUp className="w-8 h-8" />, 
      title: "Brand Growth", 
      desc: "Elevate your brand with every bottle",
      color: "from-green-500 to-emerald-600",
      detail: "Custom bottled water is a powerful marketing tool that increases brand recognition"
    }
  ];

  const products = [
    { size: "250ml", price: "₹270/Box (30pcs)", img: "250ml", color: "from-cyan-400 to-blue-500" },
    { size: "500ml", price: "₹240/Box (24pcs)", img: "500ml", color: "from-purple-400 to-indigo-500" },
    { size: "1 Litre", price: "₹190/Box (12pcs)", img: "1L", color: "from-pink-400 to-rose-500" }
  ];

  return (
    <div className="home-page relative overflow-hidden" ref={containerRef}>
      <CustomCursor />
      <ScrollToTop />
      
      {/* Hero Section */}
      <motion.section 
        className="relative min-h-screen flex items-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        {/* Enhanced Animated Background Elements */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-10"
              style={{
                width: Math.random() * 80 + 20,
                height: Math.random() * 80 + 20,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 30 - 15],
                y: [0, Math.random() * 30 - 15],
              }}
              transition={{
                duration: Math.random() * 8 + 8,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          ))}
        </div>
        
        <motion.div 
          className="absolute top-20 left-10 w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-20"
          animate={{ 
            y: [0, -20, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-24 h-24 rounded-full bg-gradient-to-r from-purple-400 to-indigo-500 opacity-20"
          animate={{ 
            y: [0, -30, 0],
            x: [0, -15, 0]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            repeatType: "reverse",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/4 w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 opacity-20"
          animate={{ 
            y: [0, -25, 0],
            x: [0, 20, 0]
          }}
          transition={{ 
            duration: 7, 
            repeat: Infinity,
            repeatType: "reverse",
            delay: 2
          }}
        />
        
        <div className="container mx-auto px-4 py-20 flex flex-col md:flex-row items-center relative z-10">
          <motion.div 
            className="md:w-1/2 mb-10 md:mb-0"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Word Animation Effect */}
            <motion.div 
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.h1 
                className="text-4xl md:text-5xl font-bold mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-gray-800">You Bring The </span>
                <motion.span 
                  className="text-cyan-600 inline-block"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  Idea
                </motion.span>
                <span className="text-gray-800">, We'll Bring The</span>
              </motion.h1>
              <div className="flex items-center h-16"> {/* Fixed height to prevent layout shift */}
                <motion.span 
                  className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${words[currentWordIndex].color} bg-clip-text text-transparent`}
                  key={currentWordIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: isDeleting ? 0 : 1,
                    y: isDeleting ? -30 : 0
                  }}
                  transition={{
                    duration: isDeleting ? 0.5 : 0.3,
                    ease: isDeleting ? "easeIn" : "easeOut"
                  }}
                >
                  {words[currentWordIndex].text}
                </motion.span>
              </div>
            </motion.div>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              Elevate your brand with our premium customized bottled water solutions. Perfect for events, businesses, and special occasions.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 }}
              >
                <Link to="/designs" className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center">
                  Explore Designs
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 }}
              >
                <a href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center">
                  Get Quote
                  <Sparkles className="ml-2" size={18} />
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Enhanced Bottle Container with Larger Size */}
              <motion.div 
                className="absolute -inset-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-30 blur-xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              <div className="relative w-96 h-96 md:w-[28rem] md:h-[28rem] bg-gradient-to-br from-white to-gray-100 rounded-full shadow-2xl flex items-center justify-center overflow-hidden border-8 border-white">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-100 opacity-50"></div>
                
                {/* Enhanced Floating Particles */}
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-30"
                    style={{
                      width: Math.random() * 10 + 5,
                      height: Math.random() * 10 + 5,
                    }}
                    animate={{
                      x: [0, Math.random() * 50 - 25],
                      y: [0, Math.random() * 50 - 25],
                    }}
                    transition={{
                      duration: Math.random() * 6 + 6,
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
                    rotate: [0, 5, 0, -5, 0]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  whileHover={{ scale: 1.05 }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Enhanced Features Section */}
      <motion.section 
        className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[url('/path/to/pattern.svg')] bg-repeat"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center mb-16 animate-on-scroll"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">Why Choose</span> 
              <span className="bg-gradient-to-r from-purple-600 to-indigo-700 bg-clip-text text-transparent"> Amara Customs?</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">We combine innovation, quality, and exceptional service to deliver the best customized bottled water solutions.</p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 overflow-hidden group animate-on-scroll"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 15 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-3">{feature.desc}</p>
                <p className="text-sm text-gray-500 mb-4">{feature.detail}</p>
                <div className={`h-1 w-full bg-gradient-to-r ${feature.color} mt-4 rounded-full`}></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

     <motion.section 
        className="py-20 bg-gradient-to-b from-gray-50 to-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16 animate-on-scroll"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">Our</span> 
              <span className="bg-gradient-to-r from-purple-600 to-indigo-700 bg-clip-text text-transparent"> Products</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Choose from our range of high-quality bottled water options, all customizable to your brand.</p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.2 }}
            viewport={{ once: true }}
          >
            {products.map((product, index) => (
              <motion.div 
                key={index} 
                className="bg-white rounded-2xl shadow-xl overflow-hidden group animate-on-scroll"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -15, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                viewport={{ once: true }}
              >
                {/* Product Image Container - Same size as Designs page */}
                <div className={`h-96 flex items-center justify-center bg-gradient-to-r ${product.color} bg-opacity-10 relative overflow-hidden`}>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r ${product.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                  />
                  {/* Product Image - Same size as Designs page */}
                  <img 
                    src={`/assets/images/${product.img}.png`} 
                    alt={`${product.size} Bottle`} 
                    className="max-h-80 z-10 transform group-hover:scale-110 transition-transform duration-500 rounded-lg" 
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">{product.size}</h3>
                  <p className="text-gray-700 font-semibold text-lg">{product.price}</p>
                  <div className="mt-4 flex justify-center">
                    <motion.a 
                      href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`bg-gradient-to-r ${product.color} text-white font-medium py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Order Now
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Enhanced CTA Section */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-cyan-600 to-blue-700 text-white relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes-brick.png')] opacity-10"></div>
        
        {/* Enhanced Floating elements */}
        <motion.div 
          className="absolute top-10 right-20 w-24 h-24 rounded-full bg-white opacity-10"
          animate={{ 
            y: [0, -20, 0],
            x: [0, 15, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <motion.div 
          className="absolute bottom-10 left-20 w-20 h-20 rounded-full bg-white opacity-10"
          animate={{ 
            y: [0, -25, 0],
            x: [0, -10, 0]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            repeatType: "reverse",
            delay: 1
          }}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Elevate Your Brand?</h2>
            <p className="text-xl mb-10 opacity-90">Get in touch with our team today to start your customization journey</p>
            <motion.div 
              className="inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <a href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="bg-white text-cyan-700 font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center mx-auto">
                Chat on WhatsApp
                <Sparkles className="ml-2" size={20} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;