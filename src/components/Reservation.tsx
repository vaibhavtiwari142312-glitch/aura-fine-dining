import React, { useState } from 'react';
import { Reveal } from './Reveal';

export const Reservation: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="reservation" className="py-32 bg-charcoal-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <Reveal className="flex flex-col justify-center">
            <span className="text-gold uppercase tracking-[0.4em] text-[11px] mb-4">Join Us</span>
            <h2 className="font-serif text-[40px] lg:text-[60px] leading-[0.9] tracking-tighter text-[#F5F5F0] mb-8">Reserve a Table</h2>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-10">
              Reservations are released on the 1st of each month at 10:00 AM for the following month. For parties larger than 6, please contact our private dining team.
            </p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-white/5 backdrop-blur-sm border border-white/10 text-[#F5F5F0] px-4 py-3 focus:outline-none focus:border-gold transition-colors font-light text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Time</label>
                  <select className="w-full bg-white/5 backdrop-blur-sm border border-white/10 text-[#F5F5F0] px-4 py-3 focus:outline-none focus:border-gold transition-colors font-light appearance-none text-sm">
                    <option>18:00</option>
                    <option>19:00</option>
                    <option>20:00</option>
                    <option>21:00</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Guests</label>
                <select className="w-full bg-white/5 backdrop-blur-sm border border-white/10 text-[#F5F5F0] px-4 py-3 focus:outline-none focus:border-gold transition-colors font-light appearance-none text-sm">
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5 People</option>
                  <option>6 People</option>
                </select>
              </div>

              <button 
                className="w-full relative overflow-hidden bg-gold text-black py-4 uppercase tracking-[0.2em] text-[10px] font-bold transition-all duration-300"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <span className={`absolute inset-0 bg-[#F5F5F0] transition-transform duration-500 ease-out ${isHovered ? 'scale-x-100 origin-left' : 'scale-x-0 origin-right'}`}></span>
                <span className="relative z-10 flex items-center justify-center">
                  Find Availability
                  <svg className={`w-4 h-4 ml-2 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </button>
            </form>
          </Reveal>

          <Reveal delay={200} className="bg-white/5 backdrop-blur-sm p-10 lg:p-14 flex flex-col justify-center border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-gold/10 transition-colors duration-1000"></div>
            
            <div className="relative z-10 space-y-10">
              <div>
                <h3 className="text-gold uppercase tracking-[0.4em] text-[11px] mb-3">Location</h3>
                <p className="text-[#F5F5F0] font-light text-lg">123 Culinary Avenue</p>
                <p className="text-gray-400 font-light text-sm">New York, NY 10012</p>
              </div>

              <div>
                <h3 className="text-gold uppercase tracking-[0.4em] text-[11px] mb-3">Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-400 font-light text-sm">
                    <span>Wednesday — Sunday</span>
                    <span className="text-[#F5F5F0]">17:30 — 22:30</span>
                  </div>
                  <div className="flex justify-between text-gray-400 font-light text-sm">
                    <span>Monday — Tuesday</span>
                    <span className="text-[#F5F5F0]">Closed</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-gold uppercase tracking-[0.4em] text-[11px] mb-3">Contact</h3>
                <p className="text-[#F5F5F0] font-light text-sm">info@aurafinedining.com</p>
                <p className="text-gray-400 font-light text-sm">+1 (555) 123-4567</p>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};
