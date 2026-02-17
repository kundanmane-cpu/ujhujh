
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Savory', 'Pastries', 'Cakes', 'Coffee'];

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold tracking-widest text-xs uppercase mb-3 block italic">The Culinary Collection</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Our Menu</h2>
          
          <div className="flex justify-center gap-4 md:gap-8 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm font-medium tracking-wide uppercase whitespace-nowrap px-4 py-2 transition-all border-b-2 ${
                  activeCategory === cat ? 'text-stone-900 border-amber-600' : 'text-stone-400 border-transparent hover:text-stone-600'
                }`}
              >
                {cat === 'Savory' ? 'Paninis & More' : cat === 'Pastries' ? 'Crepes & Waffles' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item, idx) => (
            <div 
              key={item.id} 
              className="group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6 bg-stone-100">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/0 transition-colors duration-300"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-stone-900">
                  {item.price}
                </div>
              </div>
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif text-stone-900">{item.name}</h3>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-stone-400 italic mb-8 font-serif">Seasonal specials and custom orders available in-store.</p>
          <a href="https://maps.app.goo.gl/bGZePDhKkkFdMzaN7" target="_blank" rel="noopener noreferrer" className="bg-transparent border border-stone-200 text-stone-900 px-12 py-4 rounded-full hover:bg-stone-50 transition-all font-medium inline-block">
            View Full Digital Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;
