import React from 'react';
import { Reveal } from './Reveal';

const menuItems = [
  {
    name: "Truffle Wagyu Tartare",
    price: "$42",
    desc: "Hand-cut A5 wagyu, cured quail egg, shaved black truffle, smoked sea salt.",
    img: "https://images.unsplash.com/photo-1544025162-8315ea0762bd?q=80&w=1000&auto=format&fit=crop"
  },
  {
    name: "Hokkaido Scallops",
    price: "$38",
    desc: "Pan-seared scallops, cauliflower silk, sustainable caviar, yuzu beurre blanc.",
    img: "https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=1000&auto=format&fit=crop"
  },
  {
    name: "Dry-Aged Duck Breast",
    price: "$55",
    desc: "Lavender honey glaze, ember-roasted root vegetables, cherry demi-glace.",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1000&auto=format&fit=crop"
  },
  {
    name: "Ethereal Chocolate",
    price: "$24",
    desc: "Single-origin dark chocolate dome, espresso mousse, edible gold leaf.",
    img: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1000&auto=format&fit=crop"
  }
];

export const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-32 bg-charcoal-800 relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <Reveal>
            <span className="text-gold uppercase tracking-[0.4em] text-[11px]">Signature Collection</span>
            <h2 className="font-serif text-[40px] lg:text-[60px] leading-[0.9] tracking-tighter text-[#F5F5F0] mt-4 mb-4">Tasting Menu</h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {menuItems.map((item, index) => (
            <Reveal key={index} delay={index * 150} className="group cursor-pointer">
              <div className="flex flex-col sm:flex-row gap-6 p-6 bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-500 rounded-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)] transform hover:-translate-y-1">
                <div className="w-full sm:w-1/3 aspect-square overflow-hidden rounded-sm relative">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-charcoal-900/20 group-hover:bg-transparent transition-colors duration-500 border border-white/10"></div>
                </div>
                
                <div className="w-full sm:w-2/3 flex flex-col justify-center">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-serif text-2xl text-[#F5F5F0] tracking-wide">{item.name}</h3>
                    <span className="text-gold font-sans tracking-wider ml-4 text-sm">{item.price}</span>
                  </div>
                  <div className="w-full h-[1px] bg-white/10 my-3"></div>
                  <p className="text-gray-400 font-light text-[13px] leading-relaxed italic">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 text-center">
          <p className="text-gray-500 italic font-serif mb-6">Full wine pairing and seasonal a la carte options available.</p>
          <button className="bg-gold text-black font-bold px-10 py-4 uppercase tracking-[0.2em] text-[10px] hover:bg-[#F5F5F0] hover:text-black transition-all duration-300">
            View Full Menu
          </button>
        </Reveal>
      </div>
    </section>
  );
};
