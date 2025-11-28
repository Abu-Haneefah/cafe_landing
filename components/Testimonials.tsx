import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: "I've travelled all over Europe, and the sourdough here rivals anything I've had in France. Absolutely incredible crust and crumb!",
    author: "Sophie M.",
    role: "Food Blogger",
    image: "https://picsum.photos/id/64/100/100"
  },
  {
    text: "The custom birthday cake they made for my daughter was not only stunning but delicious. Not too sweet, just perfect. Highly recommended!",
    author: "David L.",
    role: "Loyal Customer",
    image: "https://picsum.photos/id/91/100/100"
  },
  {
    text: "My morning routine isn't complete without a Golden Crumb coffee and danish. The staff is always so warm and welcoming.",
    author: "Priya R.",
    role: "Local Resident",
    image: "https://picsum.photos/id/338/100/100"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900">
            What Our Customers Say
          </h2>
          <div className="w-24 h-1 bg-brand-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div 
              key={index} 
              className="bg-stone-50 p-8 rounded-2xl relative hover:bg-white hover:shadow-xl hover:shadow-brand-100 transition-all duration-300 border border-transparent hover:border-brand-100"
            >
              <Quote className="absolute top-6 left-6 text-brand-200" size={40} fill="currentColor" />
              <div className="relative z-10 pt-8">
                <p className="text-stone-700 italic mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={t.image} 
                    alt={t.author} 
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-200"
                  />
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">{t.author}</h4>
                    <span className="text-xs text-brand-500 uppercase tracking-wider font-semibold">{t.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;