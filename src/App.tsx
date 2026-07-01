import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Reservation } from './components/Reservation';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-charcoal-900 text-[#F5F5F0] font-sans min-h-screen relative selection:bg-gold selection:text-charcoal-900 overflow-x-hidden">
      <div className="grain-overlay"></div>
      <div className="radial-pattern"></div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <Reservation />
      </main>
      <Footer />
    </div>
  );
}


