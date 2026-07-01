import React from 'react';
import { Reveal } from './Reveal';

const galleryImages = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1520209268518-caa476ff0692?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1000&auto=format&fit=crop"
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-32 bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.4em] text-[11px]">The Ambiance</span>
          <h2 className="font-serif text-[40px] lg:text-[60px] leading-[0.9] tracking-tighter text-[#F5F5F0] mt-4 mb-4">A Feast for the Eyes</h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {galleryImages.map((src, idx) => (
            <Reveal 
              key={idx} 
              delay={idx * 150}
              className={`group overflow-hidden rounded-sm relative cursor-pointer ${
                idx === 0 || idx === 3 ? 'md:aspect-[4/3]' : 'md:aspect-square'
              } aspect-square`}
            >
              <img 
                src={src} 
                alt="Restaurant ambiance and food" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal-900/30 group-hover:bg-charcoal-900/10 transition-colors duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-gold/50 rounded-full p-4 bg-charcoal-900/40 backdrop-blur-sm">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
