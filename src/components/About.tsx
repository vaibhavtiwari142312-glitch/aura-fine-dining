import React from 'react';
import { Reveal } from './Reveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-charcoal-900 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <Reveal className="order-2 lg:order-1 relative group">
            <div className="aspect-[3/4] overflow-hidden rounded-sm relative">
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop" 
                alt="Chef preparing fine dining dish" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gold/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-700"></div>
            </div>
            
            <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-white/5 backdrop-blur-md p-8 hidden md:flex flex-col justify-center border border-white/10 shadow-2xl">
              <span className="text-gold font-serif text-5xl mb-4">"</span>
              <p className="font-serif italic text-[#F5F5F0] text-lg leading-relaxed">
                We believe that food should not merely sustain, but evoke memories and stir emotions.
              </p>
              <span className="mt-6 text-[10px] tracking-[0.3em] uppercase text-gray-400">— Chef Elias Vance</span>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <Reveal>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-[1px] bg-gold"></div>
                <span className="text-gold uppercase tracking-[0.4em] text-[11px]">Our Story</span>
              </div>
            </Reveal>
            
            <Reveal delay={100}>
              <h2 className="font-serif text-[50px] lg:text-[70px] leading-[0.9] tracking-tighter text-[#F5F5F0] mb-8">
                A Symphony of <br/>
                <span className="italic text-gold-light">Flavor & Art</span>
              </h2>
            </Reveal>
            
            <Reveal delay={200}>
              <p className="text-gray-400 text-sm leading-relaxed font-light mb-6">
                Nestled in the heart of the historic district, AURA is a sanctuary for those who seek culinary transcendence. Our philosophy is rooted in a deep reverence for seasonal, hyper-local ingredients, transformed through modern techniques and timeless intuition.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed font-light mb-10">
                Every dish tells a story of the soil, the sea, and the seasons. The dining room, cloaked in charcoal and illuminated by warm embers of gold, sets the stage for an intimate, unhurried journey.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <a href="#menu" className="inline-flex items-center text-[#F5F5F0] tracking-[0.3em] uppercase text-[11px] hover:text-gold transition-colors group">
                <span className="nav-link">Discover the Menu</span>
                <svg className="w-4 h-4 ml-3 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </Reveal>
          </div>
          
        </div>
      </div>
    </section>
  );
};
