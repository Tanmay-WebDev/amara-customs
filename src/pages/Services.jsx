// src/pages/Services.jsx
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import CustomCursor from '../components/CustomCursor';
import ScrollToTop from '../components/ScrollToTop';

const Services = () => {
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
  
  const services = [
    {
      icon: "🎨",
      title: "Custom Bottle Designs",
      description: "Get bottles designed with your brand name, logo, or event theme just the way you want.",
      features: ["Brand Logo", "Image Integration", "Gradient Background", "QR Code Integration", "Advertisement"],
      color: "from-cyan-500 to-blue-600",
      lightColor: "from-cyan-100 to-blue-200"
    },
    {
      icon: "📏",
      title: "Flexible Bottle Sizes",
      description: "Choose from 250ml, 500ml & 1L which is perfect for any need or occasion.",
      features: ["250ml", "500ml", "1 Litre", "Custom Sizes"],
      color: "from-purple-500 to-indigo-600",
      lightColor: "from-purple-100 to-indigo-200"
    },
    {
      icon: "⚙️",
      title: "Easy Customization",
      description: "Customizing your water bottles is quick and simple with our step-by-step support system.",
      features: ["DM us on WhatsApp", "Explain your requirement", "We'll start designing", "Verify your Design"],
      color: "from-pink-500 to-rose-600",
      lightColor: "from-pink-100 to-rose-200"
    },
    {
      icon: "💧",
      title: "Pure Quality Water",
      description: "Enjoy safe, clean, Alkaline water that meets the highest quality and hygiene standards.",
      features: ["Alkaline in Nature", "pH Value: 8", "TDS: 100-150 only", "12 months shelf-life", "FSSAI+BIS Certified"],
      color: "from-emerald-500 to-teal-600",
      lightColor: "from-emerald-100 to-teal-200"
    },
    {
      icon: "🎉",
      title: "Fits Every Occasion",
      description: "Ideal for weddings, corporates, restaurants, or birthdays – we serve all events and businesses.",
      features: ["Marriage, Birthday, Aiburobhaat", "Restaurant, Cafe, Hotel, Resort", "NGO, GYMS, College", "Corporate Offices & MNCs", "Showrooms, Hospitals, Travel Agencies", "Government Events/Campaigns"],
      color: "from-amber-500 to-orange-600",
      lightColor: "from-amber-100 to-orange-200"
    },
    {
      icon: "📞",
      title: "24/7 Support",
      description: "Have questions or urgent needs? Our team is always available to assist you anytime.",
      features: ["Languages: Hindi, Bengali & English", "WhatsApp support", "Call support", "Email support"],
      color: "from-green-500 to-emerald-600",
      lightColor: "from-green-100 to-emerald-200"
    }
  ];
  
  return (
    <div className="services-page py-20 bg-gradient-to-b from-white to-gray-50 min-h-screen">
      <CustomCursor />
      <ScrollToTop />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-on-scroll">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">Our</span> 
            <span className="bg-gradient-to-r from-purple-600 to-indigo-700 bg-clip-text text-transparent"> Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Custom Bottles | Healthy Water | Delivered Fresh</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="bg-white rounded-2xl shadow-xl overflow-hidden group animate-on-scroll"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15 }}
            >
              <div className={`p-6 bg-gradient-to-r ${service.lightColor}`}>
                <div className="flex items-center mb-4">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center text-white text-2xl mr-4`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
                </div>
                <p className="text-gray-600">{service.description}</p>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="text-cyan-500 mr-2 mt-0.5 flex-shrink-0" size={18} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <a href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className={`inline-flex items-center bg-gradient-to-r ${service.color} text-white font-medium py-2 px-4 rounded-full shadow-md hover:shadow-lg transition-all duration-300`}
                  >
                    Learn More
                    <ArrowRight className="ml-2" size={16} />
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

export default Services;