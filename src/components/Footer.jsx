// src/components/Footer.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Facebook, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    { path: '/', label: 'Home' },
    { path: '/designs', label: 'Designs' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' }
  ];
  
  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com/amaracustoms', label: 'Instagram' },
    { icon: Facebook, href: 'https://facebook.com/amaracustoms', label: 'Facebook' },
    { icon: MessageCircle, href: 'https://wa.me/918100123040', label: 'WhatsApp' }
  ];
  
  const contactInfo = [
    { icon: Mail, text: 'amarawaterofficial@gmail.com' },
    { icon: Phone, text: '+91 8100123040' },
    { icon: MapPin, text: 'Mourigram Station Rd, Andul, Howrah, West Bengal, 711302' }
  ];
  
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white pt-12 sm:pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <motion.div 
            className="mb-6 md:mb-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mr-3 flex-shrink-0">
                <img src="/assets/images/Amara Logo.png" alt="Amara Customs Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-lg sm:text-xl font-bold">Amara Customs</span>
                <p className="text-xs text-gray-400 italic">Amara Gives you Aura 🔥</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">Premium customized bottled water solutions for all your needs.</p>
            <div className="flex space-x-3 sm:space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon size={16} className="sm:size-20" />
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg sm:text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center text-sm"
                  >
                    <span className="w-1 h-1 bg-cyan-500 rounded-full mr-2"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg sm:text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              {contactInfo.map((contact, index) => (
                <li key={index} className="flex items-start">
                  <contact.icon className="text-cyan-500 mr-3 mt-1 flex-shrink-0" size={16} />
                  <span className="text-gray-400 text-sm">{contact.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg sm:text-xl font-bold mb-4">Business Hours</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span>9AM - 6PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday - Sunday</span>
                <span>10AM - 4PM</span>
              </li>
            </ul>
            <div className="mt-4 sm:mt-6">
              <a 
                href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium py-2 px-4 sm:px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center text-sm"
              >
                Chat on WhatsApp
                <MessageCircle className="ml-2" size={16} />
              </a>
            </div>
          </motion.div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} Amara Customs. All rights reserved. Developed by Amara Customs</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;