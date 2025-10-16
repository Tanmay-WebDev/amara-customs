// src/components/Header.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLogoClick = () => {
    window.scrollTo(0, 0);
  };

  const handleNavClick = () => {
    toggleMobileMenu();
    window.scrollTo(0, 0);
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/designs', label: 'Designs' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' }
  ];

  // Animation variants for mobile menu items
  const mobileMenuVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 50 }
  };

  return (
    <>
      <motion.header 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${isScrolled ? 'backdrop-blur-md py-3' : 'bg-transparent py-5'}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-shrink-0"
          >
            <Link to="/" className="flex items-center" onClick={handleLogoClick}>
              <motion.div
                className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center shadow-lg flex-shrink-0 ${mobileMenuOpen ? 'w-14 h-14 sm:w-16 sm:h-16' : ''}`}
                whileHover={{ rotate: 15 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                animate={mobileMenuOpen ? {
                  scale: [1, 1.1, 1],
                  rotate: [0, 10, 0]
                } : {}}
              >
                <img src="/assets/images/Amara Logo.png" alt="Amara Customs Logo" className="w-full h-full object-contain" />
              </motion.div>
              {/* Only show "Amara Customs" when mobile menu is closed */}
              {!mobileMenuOpen && (
                <div className="ml-2 sm:ml-3">
                  <motion.span
                    className={`text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent whitespace-nowrap ${mobileMenuOpen ? 'text-xl sm:text-2xl md:text-3xl' : ''}`}
                    whileHover={{ scale: 1.05 }}
                  >
                    Amara Customs
                  </motion.span>
                  <span className="text-xs text-gray-600 italic block sm:hidden">
                    Amara Gives you Aura 🔥
                  </span>
                </div>
              )}
            </Link>
          </motion.div>

          <nav className="hidden md:flex space-x-6 lg:space-x-10">
            {navLinks.map((link) => (
              <motion.div key={link.path} whileHover={{ scale: 1.05 }}>
                <Link
                  to={link.path}
                  className={`text-base lg:text-lg font-medium transition-all duration-300 relative py-1 ${location.pathname === link.path ? 'text-cyan-600' : 'text-gray-700 hover:text-cyan-600'}`}
                >
                  {link.label}
                  <motion.span
                    className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 ${location.pathname === link.path ? 'w-full' : 'w-0'}`}
                    initial={{ width: location.pathname === link.path ? '100%' : '0%' }}
                    animate={{ width: location.pathname === link.path ? '100%' : '0%' }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  ></motion.span>
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1.5 z-50 flex-shrink-0"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.span
              className={`w-5 h-0.5 bg-gradient-to-r from-cyan-600 to-blue-700 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}
            ></motion.span>
            <motion.span
              className={`w-5 h-0.5 bg-gradient-to-r from-cyan-600 to-blue-700 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}
            ></motion.span>
            <motion.span
              className={`w-5 h-0.5 bg-gradient-to-r from-cyan-600 to-blue-700 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45' : ''}`}
            ></motion.span>
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <motion.div
        className={`fixed inset-0 z-50 ${mobileMenuOpen ? 'block' : 'hidden'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Background overlay with blur - removed black background */}
        <div className="absolute inset-0 backdrop-blur-sm" onClick={toggleMobileMenu}></div>

        {/* Menu content - changed background to solid white */}
        <motion.div
          className="absolute right-0 top-0 h-full w-4/5 max-w-md bg-white shadow-2xl"
          initial={{ x: '100%' }}
          animate={{ x: mobileMenuOpen ? 0 : '100%' }}
          transition={{ type: 'spring', damping: 25 }}
        >
          <div className="p-6 sm:p-8">
            {/* Logo and tagline in mobile menu - shown larger when menu is open */}
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center">
                <motion.div
                  className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shadow-lg"
                  animate={mobileMenuOpen ? {
                    scale: [1, 1.1, 1],
                    rotate: [0, 10, 0]
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <img src="/assets/images/Amara Logo.png" alt="Amara Customs Logo" className="w-full h-full object-contain" />
                </motion.div>
                <div className="ml-3">
                  <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">Amara Customs</span>
                  <p className="text-xs text-gray-600 italic">Amara Gives you Aura 🔥</p>
                </div>
              </div>
              <motion.button
                onClick={toggleMobileMenu}
                className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                aria-label="Close menu"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="text-gray-700" size={20} />
              </motion.button>
            </div>

            <nav className="space-y-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  variants={mobileMenuVariants}
                  initial="hidden"
                  animate={mobileMenuOpen ? "visible" : "hidden"}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.3 }}
                >
                  <Link
                    to={link.path}
                    onClick={handleNavClick}
                    className={`flex items-center text-lg font-medium p-3 sm:p-4 rounded-xl transition-all duration-300 ${location.pathname === link.path ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-200'}`}
                  >
                    <span className="mr-3">{link.label}</span>
                    {location.pathname === link.path && (
                      <motion.span
                        className="ml-auto"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        ✓
                      </motion.span>
                    )}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="mt-12 sm:mt-16 p-4 sm:p-6 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl text-white shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: mobileMenuOpen ? 1 : 0, y: mobileMenuOpen ? 0 : 20 }}
              transition={{ delay: 0.6 }}
            >
              <h3 className="text-lg sm:text-xl font-bold mb-2">Need Help?</h3>
              <p className="text-sm mb-4">Contact us for a free consultation</p>
              <a
                href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-cyan-600 font-bold py-2 px-4 sm:px-6 rounded-full text-sm"
              >
                Chat on WhatsApp
              </a>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Header;