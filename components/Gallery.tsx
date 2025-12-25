
import React from 'react';
import { motion } from 'framer-motion';

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1545127398-14699f92334b?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1599666505327-7758b44a9985?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1520170350707-b2da59c70f0d?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop'
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-4xl font-black mb-16">Life with <span className="text-cyan-500">Satyam</span></h2>
        
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl overflow-hidden group"
            >
              <img 
                src={src} 
                alt={`Lifestyle ${i}`} 
                className="w-full grayscale hover:grayscale-0 transition-all duration-700 cursor-zoom-in"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                <span className="text-sm font-bold tracking-widest uppercase">Lifestyle Series</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
