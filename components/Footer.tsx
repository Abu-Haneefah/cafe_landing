import React from 'react';
import { Facebook, Instagram, Twitter, Croissant } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-2 text-white">
               <Croissant size={24} />
               <span className="font-serif text-xl font-bold">Golden Crumb</span>
            </div>
            <p className="text-sm text-center md:text-left max-w-xs">
              Artisan bakery crafting moments of joy through flour, water, salt, and love.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="p-2 bg-stone-800 rounded-full hover:bg-brand-500 hover:text-white transition-all duration-300">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-2 bg-stone-800 rounded-full hover:bg-brand-500 hover:text-white transition-all duration-300">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-2 bg-stone-800 rounded-full hover:bg-brand-500 hover:text-white transition-all duration-300">
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-sm gap-4">
          <p>&copy; {new Date().getFullYear()} Golden Crumb Bakery. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;