
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with the Actual Interior reference or similar vibe */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2400" 
          alt="Elegant blush bakery interior" 
          className="w-full h-full object-cover animate-slow-zoom brightness-[0.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4A39C]/40 via-transparent to-[#FDF2F0]"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="animate-fade-in space-y-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="h-px w-12 bg-white/50"></div>
            <span className="text-white font-medium tracking-[0.4em] text-[10px] uppercase neon-glow">
              A Boutique Experience
            </span>
            <div className="h-px w-12 bg-white/50"></div>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-serif leading-tight text-white mb-4 drop-shadow-2xl">
            Amiel <span className="italic font-light text-[#FDF2F0]">Arte</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white font-light tracking-wide max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            Savour the artisan craft within our blush-toned sanctuary.
          </p>
          
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#menu" className="group relative px-12 py-5 overflow-hidden rounded-full bg-[#D4A39C] text-white font-semibold tracking-widest uppercase text-xs transition-all hover:bg-[#8E6A66] shadow-xl">
              <span className="relative z-10">The Collection</span>
            </a>
            <a href="#contact" className="px-12 py-5 rounded-full border-2 border-white text-white font-semibold tracking-widest uppercase text-xs hover:bg-white hover:text-[#D4A39C] transition-all backdrop-blur-sm shadow-lg">
              Visit The Boutique
            </a>
          </div>
        </div>
      </div>

      {/* Hero Accent: Pampas Grass Visual Reference */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-[#D4A39C]/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-white/20 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce opacity-80">
        <span className="text-[10px] text-white uppercase tracking-[0.3em] font-bold">Scroll to Enter</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
