// src/components/Products.jsx
import { motion } from 'framer-motion';

const Products = () => {
  const products = [
    { 
      size: "250ml", 
      price: "₹270/Box (30pcs)", 
      img: "250ml", 
      color: "from-blue-400 to-cyan-500",
      description: "Perfect for events and small gatherings",
      badge: "BESTSELLER",
      features: ["Custom Label", "Fast Delivery", "Premium Quality"]
    },
    { 
      size: "500ml", 
      price: "₹240/Box (24pcs)", 
      img: "500ml", 
      color: "from-green-400 to-emerald-500",
      description: "Ideal for restaurants and offices",
      badge: "POPULAR",
      features: ["Custom Label", "Fast Delivery", "Premium Quality"]
    },
    { 
      size: "1 Litre", 
      price: "₹190/Box (12pcs)", 
      img: "1L", 
      color: "from-orange-400 to-amber-500",
      description: "Great for large events and functions",
      badge: "VALUE PACK",
      features: ["Custom Label", "Fast Delivery", "Premium Quality"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-blue-200 to-cyan-200 opacity-20"
            style={{
              width: Math.random() * 30 + 10,
              height: Math.random() * 30 + 10,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            className="mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white text-sm font-semibold px-4 py-1 rounded-full">
              OUR PRODUCTS
            </span>
          </motion.div>
          
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent">Premium</span> 
            <span className="bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent"> Bottled Water</span> 
            <span className="bg-gradient-to-r from-orange-600 to-amber-700 bg-clip-text text-transparent"> Solutions</span>
          </motion.h2>
          
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Choose from our range of high-quality bottled water options, all customizable to your brand.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div 
              key={index} 
              className="bg-white rounded-2xl shadow-xl overflow-hidden group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -15 }}
            >
              {/* Hover Effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300 z-0"
                style={{ background: `linear-gradient(to right, ${product.color.split(' ')[0]}, ${product.color.split(' ')[1]})` }}
              />
              
              {/* Badge */}
              <motion.div 
                className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {product.badge}
              </motion.div>
              
              <div className={`h-48 flex items-center justify-center bg-gradient-to-r ${product.color} bg-opacity-10 relative overflow-hidden z-10`}>
                {/* Floating Particles */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full bg-white opacity-30"
                    style={{
                      width: Math.random() * 6 + 2,
                      height: Math.random() * 6 + 2,
                    }}
                    animate={{
                      x: [0, Math.random() * 20 - 10],
                      y: [0, Math.random() * 20 - 10],
                    }}
                    transition={{
                      duration: Math.random() * 4 + 3,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                  />
                ))}
                
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ background: `linear-gradient(to right, ${product.color.split(' ')[0]}, ${product.color.split(' ')[1]})` }}
                ></div>
                
                <motion.img 
                  src={`/assets/images/${product.img}.png`} 
                  alt={`${product.size} Bottle`} 
                  className="max-h-32 z-10"
                  animate={{ 
                    y: [0, -10, 0],
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  whileHover={{ scale: 1.1 }}
                />
              </div>
              
              <div className="p-6 relative z-10">
                <motion.h3 
                  className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-cyan-700 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
                >
                  {product.size}
                </motion.h3>
                <motion.p 
                  className="text-gray-600 mb-4"
                  whileHover={{ scale: 1.02 }}
                >
                  {product.description}
                </motion.p>
                
                <div className="mb-4">
                  <ul className="space-y-2">
                    {product.features.map((feature, i) => (
                      <motion.li 
                        key={i} 
                        className="flex items-center text-sm text-gray-600"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <motion.span 
                          className="w-2 h-2 bg-green-500 rounded-full mr-2"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                
                <motion.div 
                  className="flex items-center justify-between mb-6"
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-gray-700 font-semibold text-lg">{product.price}</p>
                  <motion.span 
                    className="text-sm text-green-600 font-medium flex items-center"
                    whileHover={{ scale: 1.1 }}
                  >
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                    In Stock
                  </motion.span>
                </motion.div>
                
                <div className="mt-4 flex flex-col space-y-3">
                  <motion.a
                    href="https://wa.me/918100123040?text=I'm%20interested%20to%20Customise%20my%20Bottle" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`bg-gradient-to-r ${product.color} text-white font-medium py-3 px-6 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-center relative overflow-hidden group`}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10">Order Now</span>
                    <motion.div 
                      className="absolute inset-0 bg-white"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ transformOrigin: "left" }}
                    />
                  </motion.a>
                  
                  <motion.button 
                    className="text-blue-600 font-medium hover:text-blue-800 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    Request Sample →
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Bulk order CTA */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-700 rounded-2xl p-8 text-white text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* Floating Particles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white opacity-20"
              style={{
                width: Math.random() * 8 + 3,
                height: Math.random() * 8 + 3,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 30 - 15],
                y: [0, Math.random() * 30 - 15],
              }}
              transition={{
                duration: Math.random() * 6 + 4,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          ))}
          
          <motion.h3 
            className="text-2xl font-bold mb-4 relative z-10"
            whileHover={{ scale: 1.03 }}
          >
            Need Bulk Orders?
          </motion.h3>
          <motion.p 
            className="mb-6 max-w-2xl mx-auto relative z-10"
            whileHover={{ scale: 1.01 }}
          >
            Get special discounts on bulk orders. Contact us for customized pricing for large events and businesses.
          </motion.p>
          <motion.a 
            href="https://wa.me/918100123040?text=I'm%20interested%20in%20bulk%20orders" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300 inline-block relative overflow-hidden group z-10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Get Bulk Pricing</span>
            <motion.div 
              className="absolute inset-0 bg-blue-100"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
              style={{ transformOrigin: "left" }}
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;