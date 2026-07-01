import React, { useEffect, useRef } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    
    // Graceful fallback for browsers without animation-timeline support
    const isSupported = typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()');
    
    // Only apply IntersectionObserver if scroll-driven animation isn't supported
    // AND prefers-reduced-motion isn't active
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!isSupported && !prefersReducedMotion) {
      const el = ref.current;
      el.classList.add('js-reveal');
      el.style.transitionDelay = `${delay}ms`;
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
      
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, [delay]);

  return (
    <div ref={ref} className={`sda-reveal ${className}`}>
      {children}
    </div>
  );
};
