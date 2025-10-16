// src/pages/Designs.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown } from 'lucide-react';
import CustomCursor from '../components/CustomCursor';
import ScrollToTop from '../components/ScrollToTop';

const Designs = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [filteredDesigns, setFilteredDesigns] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  
  const designCategories = [
    'all', 'restaurants', 'weddings', 'corporates', 
    'events', 'birthdays', 'showrooms', 'amara'
  ];
  
  const designs = [
    { id: 1, name: 'Hero Showroom', category: 'showrooms', img: '250ml' },
    { id: 2, name: 'Abishek Momo', category: 'restaurants', img: '500ml' },
    { id: 3, name: 'Moghal Empire', category: 'restaurants', img: '1L' },
    { id: 4, name: 'Aditya & Mahi', category: 'weddings', img: 'Aditya Mahi' },
    { id: 5, name: 'Velocity Honda', category: 'showrooms', img: 'Velocity Honda' },
    { id: 6, name: 'Susmita Suzuki', category: 'showrooms', img: 'Susmita Suzuki' },
    { id: 7, name: 'Speed Kawasaki', category: 'showrooms', img: 'Speed Kawasaki' },
    { id: 8, name: 'Shubh Auto', category: 'showrooms', img: 'Shubh Auto' },
    { id: 9, name: 'Das Restaurant', category: 'restaurants', img: 'Das Restaurant' },
    { id: 10, name: 'Chowdhury Kitchen', category: 'restaurants', img: 'Chowdhury Kitchen' },
    { id: 11, name: 'Chicken Hut', category: 'restaurants', img: 'Chicken Hut' },
    { id: 12, name: 'Blue Heaven', category: 'restaurants', img: 'Blue Heaven' },
    { id: 13, name: 'Advine 360', category: 'corporates', img: 'Advine 360' },
    { id: 14, name: 'Amara Bottle', category: 'amara', img: 'Amara Bottle' }
  ];
  
  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredDesigns(designs);
    } else {
      setFilteredDesigns(designs.filter(design => design.category === activeFilter));
    }
  }, [activeFilter]);
  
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
  
  return (
    <div className="designs-page py-20 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <CustomCursor />
      <ScrollToTop />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-on-scroll">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">Our</span> 
            <span className="bg-gradient-to-r from-purple-600 to-indigo-700 bg-clip-text text-transparent"> Bottle Designs</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Explore our collection of customized bottle designs for various occasions and businesses</p>
        </div>
        
        {/* Mobile Filter Dropdown */}
        <div className="md:hidden mb-8 animate-on-scroll relative z-20">
          <div className="relative">
            <button 
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-full flex items-center justify-between bg-white rounded-full shadow-md px-6 py-3 relative z-10"
            >
              <div className="flex items-center">
                <Filter className="text-cyan-600 mr-2" size={18} />
                <span className="text-gray-700 font-medium">
                  {activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)}
                </span>
              </div>
              <ChevronDown className={`text-gray-500 transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} size={20} />
            </button>
            
            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="absolute z-20 w-full mt-2 bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  {designCategories.map((category, index) => (
                    <motion.button
                      key={category}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      className={`w-full text-left px-6 py-3 transition-colors duration-200 ${activeFilter === category ? 'bg-cyan-50 text-cyan-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                      onClick={() => {
                        setActiveFilter(category);
                        setShowDropdown(false);
                      }}
                    >
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Desktop Filter Buttons */}
        <div className="hidden md:flex flex-wrap justify-center gap-4 mb-12 animate-on-scroll">
          <div className="flex items-center bg-white rounded-full shadow-md px-4 py-2">
            <Filter className="text-cyan-600 mr-2" size={18} />
            <span className="text-gray-700 font-medium mr-2">Filter:</span>
          </div>
          {designCategories.map(category => (
            <motion.button
              key={category}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeFilter === category ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
              onClick={() => setActiveFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredDesigns.map((design, index) => (
            <motion.div 
              key={design.id} 
              className="bg-white rounded-2xl shadow-xl overflow-hidden group animate-on-scroll"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15 }}
            >
              <div className="h-96 flex items-center justify-center bg-gradient-to-br from-cyan-50 to-blue-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <img 
                  src={`/assets/images/${design.img}.png`} 
                  alt={design.name} 
                  className="max-h-80 z-10 transform group-hover:scale-110 transition-transform duration-500 rounded-lg" 
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{design.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="inline-block px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full text-sm">
                    {design.category}
                  </span>
                  <a href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="text-cyan-600 hover:text-cyan-800 font-medium"
                  >
                    Get This Design
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Designs;