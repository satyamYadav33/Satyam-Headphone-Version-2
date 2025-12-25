
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '../constants';

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 px-6 bg-[#050505]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-black mb-16">Voice of the <span className="text-cyan-500">Community</span></h2>
        
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-glass p-10 rounded-3xl border border-white/5"
            >
              <div className="flex justify-center mb-6">
                {[...Array(TESTIMONIALS[index].rating)].map((_, i) => (
                  <span key={i} className="text-gold-accent mx-1 text-xl">★</span>
                ))}
              </div>
              <p className="text-xl italic text-gray-300 mb-8 leading-relaxed">
                "{TESTIMONIALS[index].content}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <img src={TESTIMONIALS[index].avatar} alt={TESTIMONIALS[index].name} className="w-12 h-12 rounded-full border-2 border-cyan-500" />
                <div className="text-left">
                  <h5 className="font-bold">{TESTIMONIALS[index].name}</h5>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">{TESTIMONIALS[index].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <button onClick={prev} className="absolute left-0 lg:-left-20 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all">←</button>
          <button onClick={next} className="absolute right-0 lg:-right-20 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all">→</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
