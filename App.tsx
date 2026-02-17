
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import ChatConcierge from './components/ChatConcierge';
import { TESTIMONIALS, BUSINESS_INFO, GALLERY_IMAGES } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FDF2F0]">
      <Navbar />
      
      <main>
        <Hero />

        {/* Brand Intro Section with Arch Theme */}
        <section id="about" className="py-32 relative overflow-hidden">
          <div className="herringbone-pattern absolute inset-0 opacity-5 pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4">
                <span className="text-[#D4A39C] font-bold tracking-[0.3em] text-[10px] uppercase block">Florence's Signature Space</span>
                <h2 className="text-5xl md:text-6xl font-serif text-stone-900 leading-tight">
                  Where <span className="italic text-[#D4A39C] font-light">Elegance</span> <br />
                  meets the Oven.
                </h2>
              </div>
              
              <div className="space-y-6 text-stone-600 text-lg leading-relaxed font-light">
                <p>
                  Stepping into Amiel Arte is a transition from the everyday to the extraordinary. Our boutique space is designed to be as comforting as our fresh-baked sourdough and as vibrant as our rose-gold lattes.
                </p>
                <p className="italic text-[#8E6A66]">
                  "We believe that the environment where you enjoy your morning coffee should be as meticulously crafted as the espresso itself."
                </p>
              </div>

              <div className="flex gap-12 pt-6">
                <div>
                  <span className="text-4xl font-serif text-[#D4A39C] block mb-1">178</span>
                  <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Community Voices</span>
                </div>
                <div className="w-px h-12 bg-[#E5D3C8]"></div>
                <div>
                  <span className="text-4xl font-serif text-[#D4A39C] block mb-1">4.6</span>
                  <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Mastery Rating</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              {/* Arch-inspired layout */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-t-full overflow-hidden h-[400px] border-4 border-white shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Boutique Pastry" />
                  </div>
                </div>
                <div className="space-y-4 pt-12">
                   <div className="rounded-t-full overflow-hidden h-[300px] border-4 border-white shadow-xl">
                    <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Artisan Process" />
                  </div>
                  <div className="bg-[#D4A39C] rounded-2xl p-8 text-white shadow-xl">
                    <p className="font-serif italic text-xl">"Love never fails."</p>
                    <p className="text-[10px] uppercase tracking-widest mt-2 opacity-70">— Our Philosophy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Menu />

        {/* Gallery Slider - High Contrast Rose & Black */}
        <section className="py-24 bg-[#D4A39C] overflow-hidden">
          <div className="px-6 mb-12 text-center">
            <span className="text-white/60 font-bold tracking-[0.4em] text-[10px] uppercase block mb-4">Visual Delights</span>
            <h2 className="text-4xl font-serif text-white mb-4 italic">The Arte Gallery</h2>
          </div>
          <div className="flex gap-6 animate-scroll whitespace-nowrap">
            {[...GALLERY_IMAGES, ...GALLERY_IMAGES].map((img, i) => (
              <div key={i} className="inline-block w-80 h-96 shrink-0 rounded-[40px] overflow-hidden group border-4 border-white/20">
                <img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Gallery item" />
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials in Blush Cards */}
        <section id="reviews" className="py-32 bg-[#FDF2F0]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 space-y-4">
              <span className="text-[#D4A39C] font-bold tracking-[0.3em] text-[10px] uppercase">Reflections</span>
              <h2 className="text-5xl font-serif text-stone-900 leading-tight">Gilded <span className="italic text-[#D4A39C]">Testimonials</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="group relative bg-white p-12 rounded-[50px] shadow-sm border border-[#E5D3C8]/30 transition-all hover:-translate-y-2 hover:shadow-2xl">
                  <div className="absolute top-0 left-12 -translate-y-1/2 w-16 h-16 bg-[#D4A39C] rounded-full flex items-center justify-center text-white shadow-lg">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  </div>
                  <p className="text-stone-700 italic mb-10 leading-relaxed font-serif text-xl pt-4">"{t.text}"</p>
                  <div className="flex flex-col border-t border-[#FDF2F0] pt-8">
                    <span className="font-bold text-stone-900 tracking-wide text-sm">{t.author}</span>
                    <span className="text-[10px] text-[#D4A39C] uppercase tracking-widest font-bold mt-1">{t.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact with Rose Gold theme */}
        <section id="contact" className="py-32 bg-[#D4A39C] text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-5 space-y-16">
              <div className="space-y-6">
                <span className="text-white/60 font-bold tracking-[0.3em] text-[10px] uppercase block">Visit The Boutique</span>
                <h2 className="text-5xl md:text-7xl font-serif italic leading-tight">A Blush-Hued <br /><span className="text-white text-6xl font-light not-italic">Sanctuary.</span></h2>
              </div>
              
              <div className="space-y-10">
                <div className="group cursor-pointer">
                  <h4 className="text-white/40 uppercase text-[10px] tracking-widest font-bold mb-3 group-hover:text-white transition-colors">Our Home</h4>
                  <p className="text-2xl font-serif group-hover:translate-x-2 transition-transform">{BUSINESS_INFO.address}</p>
                </div>

                <div className="group cursor-pointer">
                  <h4 className="text-white/40 uppercase text-[10px] tracking-widest font-bold mb-3 group-hover:text-white transition-colors">Boutique Hours</h4>
                  <div className="text-xl font-light space-y-2 group-hover:translate-x-2 transition-transform">
                    <p className="flex justify-between max-w-xs"><span>Mon – Fri</span> <span className="text-white/60">{BUSINESS_INFO.hours.weekdays}</span></p>
                    <p className="flex justify-between max-w-xs"><span>Sat – Sun</span> <span className="text-white/60">{BUSINESS_INFO.hours.weekends}</span></p>
                  </div>
                </div>

                <div className="group cursor-pointer">
                  <h4 className="text-white/40 uppercase text-[10px] tracking-widest font-bold mb-3 group-hover:text-white transition-colors">Connect</h4>
                  <p className="text-2xl font-serif mb-6 group-hover:translate-x-2 transition-transform">{BUSINESS_INFO.phone}</p>
                  <div className="flex gap-8">
                    {['Instagram', 'Facebook', 'Email'].map(social => (
                      <span key={social} className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors cursor-pointer border-b border-white/20 pb-1 hover:border-white">{social}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative h-[600px] rounded-t-full border-[12px] border-white/10 overflow-hidden group shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1549440394-2195858d33a0?auto=format&fit=crop&q=80&w=1200" 
                alt="Bakery Interior" 
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center p-12">
                 <div className="bg-white/10 backdrop-blur-2xl p-16 rounded-[40px] border border-white/20 text-center max-w-md shadow-2xl">
                   <h5 className="font-serif text-4xl mb-6 text-white">Experience it Yourself</h5>
                   <p className="text-white/80 leading-relaxed mb-10 font-light italic">"Love Never Fails" — It's written on our walls and baked into every crepe.</p>
                   <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address)}`} 
                    target="_blank" 
                    className="inline-block bg-white text-[#D4A39C] px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-[#FDF2F0] transition-colors shadow-lg"
                   >
                    Get Directions
                   </a>
                 </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer in Dusty Rose */}
      <footer className="py-20 bg-[#FDF2F0] text-center border-t border-[#D4A39C]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center gap-12">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-serif font-bold tracking-tight text-[#D4A39C] uppercase">
                AMIEL ARTE
              </span>
              <div className="w-2 h-2 rounded-full bg-[#8E6A66]"></div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400">
              <a href="#about" className="hover:text-[#D4A39C] transition-colors">Our Boutique</a>
              <a href="#menu" className="hover:text-[#D4A39C] transition-colors">Menu</a>
              <a href="#reviews" className="hover:text-[#D4A39C] transition-colors">Reflections</a>
              <a href="#contact" className="hover:text-[#D4A39C] transition-colors">Connect</a>
            </div>

            <p className="text-stone-300 text-[10px] uppercase tracking-[0.2em]">© {new Date().getFullYear()} Amiel Arte Bakery Boutique. Florence, KY.</p>
          </div>
        </div>
      </footer>

      {/* AI Assistant */}
      <ChatConcierge />

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        @keyframes slowZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slowZoom 20s ease-in-out infinite alternate;
        }
      `}</style>
    </div>
  );
};

export default App;
