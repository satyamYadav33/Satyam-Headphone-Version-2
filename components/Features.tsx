
import React from 'react';
import { motion } from 'framer-motion';

const FeatureItem = ({ title, description, icon, delay }: { title: string, description: string, icon: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="p-8 rounded-3xl bg-glass border border-white/5 hover:border-cyan-500/40 transition-all group"
  >
    <div className="text-4xl mb-6 group-hover:scale-125 transition-transform duration-500">{icon}</div>
    <h4 className="text-xl font-bold mb-3">{title}</h4>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const Features = () => {
  return (
    <section id="features" className="py-24 px-6 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-cyan-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-blue-500/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Innovation in Every <span className="text-cyan-500">Decibel</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">We don't just follow trends. We set them with industry-leading audio tech.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureItem 
            title="Hybrid ANC" 
            description="Block out up to 50dB of ambient noise with our dual-mic cancellation system."
            icon="🔇"
            delay={0.1}
          />
          <FeatureItem 
            title="360° Spatial Audio" 
            description="Experience theater-like sound that moves around you for total immersion."
            icon="🌐"
            delay={0.2}
          />
          <FeatureItem 
            title="60H Battery Life" 
            description="Music that lasts as long as you do. Fast charging gives 5 hours in just 10 mins."
            icon="🔋"
            delay={0.3}
          />
          <FeatureItem 
            title="Custom EQ Engine" 
            description="Fine-tune your audio profile with our dedicated companion app available on iOS & Android."
            icon="🎛️"
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
