import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full sda-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="font-serif text-3xl tracking-tighter font-light text-gold uppercase hover:text-[#F5F5F0] transition-colors duration-300">
          Aura
        </a>
        
        <nav className="hidden md:flex items-center space-x-10 text-[11px] uppercase tracking-[0.3em] font-medium text-gray-300">
          <a href="#about" className="nav-link hover:text-gold transition-colors">Story</a>
          <a href="#menu" className="nav-link hover:text-gold transition-colors">Menu</a>
          <a href="#gallery" className="nav-link hover:text-gold transition-colors">Gallery</a>
          <a href="#reservation" className="border border-gold text-gold px-5 py-2 hover:bg-gold hover:text-black transition-all duration-300 transform hover:scale-105 shadow-[0_0_0_0_rgba(212,175,55,0)] hover:shadow-[0_0_15px_0_rgba(212,175,55,0.4)]">
            Reserve
          </a>
        </nav>

        <button className="md:hidden text-gray-300 hover:text-gold focus:outline-none">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
};
