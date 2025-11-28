import React, { useState, useEffect } from 'react';
import { Menu, X, Croissant } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#services' },
    { name: 'Our Story', href: '#about' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className={`p-2 rounded-full ${scrolled ? 'bg-brand-100 text-brand-600' : 'bg-white text-brand-500'}`}>
              <Croissant size={24} strokeWidth={2.5} />
            </div>
            <span className={`font-serif text-2xl font-bold ${scrolled ? 'text-stone-800' : 'text-stone-800 lg:text-white'}`}>
              Golden Crumb
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-brand-500 ${
                  scrolled ? 'text-stone-600' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-transform hover:scale-105 ${
                scrolled 
                  ? 'bg-brand-500 text-white shadow-brand-200 shadow-lg' 
                  : 'bg-white text-brand-600 shadow-lg'
              }`}
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md focus:outline-none ${
                scrolled ? 'text-stone-800' : 'text-stone-800 lg:text-white'
              }`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 ease-in-out transform origin-top ${
          isOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 h-0'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col items-center text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block w-full px-3 py-3 text-base font-medium text-stone-600 hover:text-brand-500 hover:bg-brand-50 rounded-md"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 w-full px-3">
             <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-5 py-3 rounded-xl bg-brand-500 text-white font-bold shadow-lg active:scale-95 transition-transform"
            >
              Order Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;