import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    badge: 'ALL-IN-ONE PRODUCT',
    title: 'Recipes For Athletic Performance',
    description: 'Advanced multivitamin, probiotic, fatty acids and minerals formula to support your daily needs.',
    price: '$79.99',
    image: '/src/assets/hero-product.png',
    gradient: 'radial-gradient(circle at 70% 50%, #260b3c 0%, #15032d 30%, #0d001a 70%, #030009 100%)'
  },
  {
    id: 2,
    badge: 'PRE-WORKOUT BOOST',
    title: 'Maximum Power & Endurance',
    description: 'Scientifically formulated to increase energy, focus, and endurance during your toughest sessions.',
    price: '$49.99',
    image: '/src/assets/hero-product-red.png',
    gradient: 'radial-gradient(circle at 70% 50%, #721504 0%, #580205 30%, #400205 70%, #030009 100%)'
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[600px] overflow-hidden bg-[#030009]">
      {/* Background Gradients using slide-specific colors */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
          style={{
            background: slides[current].gradient
          }}
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/20 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 h-full relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col md:flex-row items-center justify-between h-full py-12"
          >
            {/* Text Content */}
            <div className="md:w-1/2 text-white space-y-6">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block bg-blue-600 text-[10px] font-bold px-3 py-1 rounded-sm tracking-wider"
              >
                {slides[current].badge}
              </motion.span>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-black leading-tight"
              >
                {slides[current].title.split(' ').map((word, i) => (
                  <span key={i} className={i === 2 ? "block" : ""}>{word} </span>
                ))}
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-400 max-w-md text-lg"
              >
                {slides[current].description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-4"
              >
                <button className="bg-primary hover:bg-yellow-500 text-black font-bold px-10 py-4 transition-all transform hover:scale-105">
                  SHOP NOW
                </button>
              </motion.div>
            </div>

            {/* Product Image & Price Badge */}
            <div className="md:w-1/2 relative flex justify-center items-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10"
              >
                <img 
                  src={slides[current].image} 
                  alt="Product" 
                  className="max-h-[500px] w-auto drop-shadow-[0_20px_50px_rgba(255,210,0,0.2)]"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/500x500/15032d/ffffff?text=Product+Image' }}
                />
              </motion.div>

              {/* Price Circle Badge */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.8 }}
                className="absolute top-10 right-10 md:right-20 bg-red-600 w-24 h-24 rounded-full flex flex-col items-center justify-center text-white border-4 border-white/10 shadow-2xl z-20"
              >
                <span className="text-[10px] font-bold">from</span>
                <span className="text-xl font-black">{slides[current].price}</span>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-sm transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-sm transition-colors"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${current === i ? 'bg-primary w-8' : 'bg-white/20 hover:bg-white/40'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
