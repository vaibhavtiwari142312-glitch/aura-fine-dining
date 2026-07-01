import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0 h-[130vh] -top-[15vh]">
        <div className="w-full h-full sda-parallax">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" 
            alt="Fine dining restaurant interior" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/80 via-charcoal-900/60 to-charcoal-900"></div>
        </div>
      </div>
      
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <span className="text-gold tracking-[0.4em] uppercase text-[11px] mb-8">Experience the Ethereal</span>
        <h1 className="font-serif text-[90px] md:text-[110px] lg:text-[140px] text-white tracking-tighter leading-[0.9] font-light drop-shadow-2xl">
          Aura
        </h1>
        <p className="mt-8 text-gray-400 max-w-md mx-auto font-light text-sm leading-relaxed">
          An exploration of the senses through progressive culinary artistry.
        </p>
        
        <a 
          href="#reservation" 
          className="mt-12 group relative inline-flex items-center justify-center px-8 py-4 bg-transparent border border-gold/50 text-gold uppercase tracking-[0.2em] text-[10px] font-bold overflow-hidden transition-all duration-500 hover:border-gold hover:text-black hover:shadow-[0_0_20px_0_rgba(212,175,55,0.3)] hover:scale-105"
        >
          <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"></span>
          <span className="relative z-10">Make a Reservation</span>
        </a>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center animate-bounce opacity-70">
        <span className="text-[10px] tracking-widest uppercase text-gold mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent"></div>
      </div>
    </section>
  );
};
