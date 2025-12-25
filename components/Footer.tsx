
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-black font-poppins mb-6">SATYAM<span className="text-cyan-500">.</span></h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Premium audio engineering for the modern audiophile. Designed with passion, crafted with precision.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">Products</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Over-Ear Headphones</a></li>
              <li><a href="#" className="hover:text-cyan-500 transition-colors">True Wireless Buds</a></li>
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Sports Neckbands</a></li>
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Pro Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Press Kit</a></li>
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">Newsletter</h4>
            <p className="text-gray-500 text-xs mb-4">Join 50k+ sound lovers. No spam, only sound.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 w-full text-sm focus:outline-none focus:border-cyan-500/50" 
              />
              <button className="bg-cyan-500 text-black px-4 py-2 rounded-r-lg font-bold hover:bg-cyan-400 transition-colors">→</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-xs text-gray-600">
          <p>© 2025 Satyam Headphones. Made in Ludhiana, India.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="mailto:info@satyamheadphones.com" className="hover:text-white transition-colors">info@satyamheadphones.com</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
