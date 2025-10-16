// src/components/LeadGeneratingCTA.jsx
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const LeadGeneratingCTA = () => {
  return (
    <div className="fixed bottom-4 left-4 z-50 sm:bottom-6 sm:left-6">
      <motion.a
        href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
        <span className="ml-2 font-medium text-base">Message Us</span>
      </motion.a>
    </div>
  );
};

export default LeadGeneratingCTA;