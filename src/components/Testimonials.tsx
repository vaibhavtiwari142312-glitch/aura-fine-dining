import React, { useState, useEffect } from 'react';
import { Reveal } from './Reveal';

const testimonials = [
  {
    quote: "An ethereal experience. The attention to detail is unmatched in the city.",
    author: "The Culinary Review",
    rating: 5
  },
  {
    quote: "Every bite was a revelation. AURA has set a new standard for fine dining.",
    author: "Jonathan Hayes",
    rating: 5
  },
  {
    quote: "The ambiance, the service, the culinary artistry—flawless from start to finish.",
    author: "Elise Montgomery",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-charcoal-800 border-y border-white/5 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <svg className="w-10 h-10 mx-auto text-gold/30 mb-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>

          <div className="relative h-48 md:h-32">
            {testimonials.map((t, idx) => (
              <div 
                key={idx}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out flex flex-col items-center justify-center ${
                  idx === current ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
                }`}
              >
                <div className="flex space-x-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="font-serif text-xl md:text-2xl text-[#F5F5F0] italic leading-relaxed mb-6">
                  {t.quote}
                </p>
                <span className="text-gray-400 tracking-[0.3em] uppercase text-[10px]">— {t.author}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-center space-x-3 mt-12">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === current ? 'bg-gold w-6' : 'bg-gray-600 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
