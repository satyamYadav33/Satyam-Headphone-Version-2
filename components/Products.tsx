
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

const ProductCard = ({ product }: { product: Product }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      layout
      className="relative h-[450px] w-full group perspective-1000 cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-500 preserve-3d"
        style={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front Face */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded-3xl bg-glass p-6 flex flex-col overflow-hidden">
          <div className="h-64 mb-4 overflow-hidden rounded-2xl">
             <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
          <div className="mt-auto">
            <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase">{product.category}</span>
            <h4 className="text-2xl font-bold mt-1">{product.name}</h4>
            <p className="text-gray-400 text-sm mt-2 line-clamp-2">{product.tagline}</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-xl font-bold text-white">{product.price}</span>
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                +
              </div>
            </div>
          </div>
        </div>

        {/* Back Face (Specs) */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded-3xl bg-gradient-to-br from-[#111] to-[#000] border border-cyan-500/30 p-8 flex flex-col transform rotate-y-180">
          <h4 className="text-2xl font-bold mb-6">Specifications</h4>
          <div className="space-y-6">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-500 uppercase text-xs tracking-widest">{key}</span>
                <span className="text-white font-medium text-sm">{value}</span>
              </div>
            ))}
          </div>
          <button className="mt-auto w-full py-4 bg-cyan-500 text-black font-bold rounded-xl hover:bg-cyan-400 transition-colors">
            View Details
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Products = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Over-Ear', 'TWS', 'Neckband', 'Accessories'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-4">Our <span className="text-cyan-500">Masterpieces</span></h2>
            <p className="text-gray-400 max-w-lg">Designed for those who hear every detail. Choose from our range of premium audio gear.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? 'bg-cyan-500 text-black' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </section>
  );
};

export default Products;
