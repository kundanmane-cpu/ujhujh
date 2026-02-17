
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className={`text-2xl font-serif font-bold tracking-tight uppercase transition-colors ${isScrolled ? 'text-[#D4A39C]' : 'text-white'}`}>
            AMIEL ARTE
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-[#8E6A66] mb-1"></div>
        </div>
        
        <div className={`hidden md:flex items-center gap-10 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors ${isScrolled ? 'text-stone-700' : 'text-white/80'}`}>
          <a href="#about" className="hover:text-[#D4A39C] transition-colors">Boutique</a>
          <a href="#menu" className="hover:text-[#D4A39C] transition-colors">Menu</a>
          <a href="#reviews" className="hover:text-[#D4A39C] transition-colors">Reflections</a>
          <a href="#contact" className="hover:text-[#D4A39C] transition-colors">Visit</a>
          <button className={`px-8 py-2.5 rounded-full transition-all shadow-lg ${isScrolled ? 'bg-[#D4A39C] text-white hover:bg-[#8E6A66]' : 'bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/40'}`}>
            Order
          </button>
        </div>

        <button className={`${isScrolled ? 'text-stone-900' : 'text-white'} md:hidden`}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
