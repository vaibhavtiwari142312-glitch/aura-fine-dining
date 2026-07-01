import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#" className="font-serif text-3xl tracking-tighter text-gold uppercase inline-block mb-6 hover:text-[#F5F5F0] transition-colors">
              Aura
            </a>
            <p className="text-gray-400 font-light text-sm max-w-sm mb-8">
              A progressive exploration of taste and time. Join us for a culinary journey that transcends the ordinary.
            </p>
            <div className="flex space-x-4">
              {['Instagram', 'Facebook', 'Twitter'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-black hover:bg-gold hover:border-gold transition-all duration-300">
                  <span className="sr-only">{social}</span>
                  {/* Simplistic Icon Placeholder */}
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-gold uppercase tracking-[0.4em] text-[11px] mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Story', 'Menu', 'Private Dining', 'Careers', 'Gift Cards'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm font-light">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-gold uppercase tracking-[0.4em] text-[11px] mb-6">Newsletter</h4>
            <p className="text-gray-400 font-light text-sm mb-4">Subscribe for seasonal updates and exclusive event invitations.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-white/20 text-[#F5F5F0] py-2 pl-0 pr-10 focus:outline-none focus:border-gold transition-colors font-light text-sm placeholder-gray-600"
              />
              <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-gray-600 text-xs font-light tracking-wide">
          <p>&copy; {new Date().getFullYear()} AURA Fine Dining. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
