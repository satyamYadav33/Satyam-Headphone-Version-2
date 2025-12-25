
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#hero" className="text-2xl font-black font-poppins tracking-tighter">SATYAM<span className="text-cyan-500">.</span></a>
        
        <div className="hidden md:flex gap-10 items-center">
          <a href="#about" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Story</a>
          <a href="#products" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Collection</a>
          <a href="#features" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Tech</a>
          <a href="#gallery" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Gallery</a>
        </div>

        <button className="px-6 py-2 border border-cyan-500 text-cyan-500 text-xs font-bold uppercase tracking-widest rounded-full hover:bg-cyan-500 hover:text-black transition-all">
          Experience
        </button>
      </div>
    </nav>
  );
};

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-white/10 rounded-full animate-spin border-t-cyan-500"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[10px] font-bold text-white uppercase animate-pulse">Loading</span>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <main className="bg-black text-white selection:bg-cyan-500 selection:text-black">
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Features />
      <Gallery />
      <Testimonials />
      <Footer />
    </main>
  );
};

export default App;
