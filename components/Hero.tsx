import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/431/1920/1080" 
          alt="Freshly baked bread and pastries" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-brand-100 text-sm font-semibold tracking-wider mb-6 border border-white/30 animate-fade-in-up">
          EST. 2010 • ARTISAN BAKERY
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
          Baked with Love, <br/>
          <span className="text-brand-300">Fresh Every Morning</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-brand-50/90 mb-10 font-light">
          Experience the warmth of traditional baking. From crispy sourdoughs to delicate pastries, we bring the authentic taste of Paris to your neighborhood.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#contact" 
            className="group px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white text-lg font-semibold rounded-full shadow-xl shadow-brand-900/30 transition-all hover:scale-105 flex items-center gap-2"
          >
            Order Online
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#services" 
            className="px-8 py-4 bg-white hover:bg-brand-50 text-stone-900 text-lg font-semibold rounded-full shadow-lg transition-all hover:scale-105"
          >
            View Menu
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/70 animate-bounce hidden sm:block">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;