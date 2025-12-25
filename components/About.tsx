
import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-gold-accent text-sm font-bold tracking-[0.3em] uppercase mb-4">Mastering Audio Since 2015</h2>
          <h3 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            Crafted in India for <span className="text-cyan-500">Global Audiophiles</span>.
          </h3>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            Born in Ludhiana, Punjab, Satyam Headphones was founded on a simple belief: high-fidelity sound shouldn't be a luxury. We combine precision engineering with a passion for Indian craftsmanship to deliver an auditory experience that rivals the world's best.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed">
            Every curve, every driver, and every stitch is meticulously tested in our state-of-the-art labs to ensure you don't just hear the music—you live it.
          </p>
          
          <div className="mt-12 grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-white mb-1">500k+</div>
              <div className="text-xs text-gray-500 uppercase tracking-tighter">Units Sold</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">4.8/5</div>
              <div className="text-xs text-gray-500 uppercase tracking-tighter">User Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">12</div>
              <div className="text-xs text-gray-500 uppercase tracking-tighter">Design Awards</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1590658006244-8392576b2512?q=80&w=1000&auto=format&fit=crop" 
              alt="Manufacturing" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-cyan-500/10 rounded-3xl backdrop-blur-xl border border-white/10 p-6 flex flex-col justify-center">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Quality First</p>
            <p className="text-sm font-bold text-white leading-tight">100% In-House Quality Testing</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
