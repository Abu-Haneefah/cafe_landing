import React from 'react';
import { Wheat, CakeSlice, Coffee, ShoppingBag } from 'lucide-react';

const services = [
  {
    icon: Wheat,
    title: "Artisan Breads",
    description: "Hand-kneaded sourdough, rye, and baguettes baked fresh every morning using organic locally-sourced flour.",
    image: "https://picsum.photos/id/292/400/300"
  },
  {
    icon: CakeSlice,
    title: "Custom Cakes",
    description: "Celebrate your special moments with our bespoke cakes. From birthdays to weddings, we craft edible art.",
    image: "https://picsum.photos/id/102/400/300" // Raspberry
  },
  {
    icon: Coffee,
    title: "Coffee & Pastries",
    description: "Pair our buttery croissants and danishes with our house-roasted coffee blend for the perfect start to your day.",
    image: "https://picsum.photos/id/425/400/300" // Coffee
  },
  {
    icon: ShoppingBag,
    title: "Catering",
    description: "Hosting an event? Let us handle the treats. We offer full-service catering for corporate events and parties.",
    image: "https://picsum.photos/id/488/400/300" // Picnic/Food
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-brand-600 tracking-wide uppercase">Our Specialties</h2>
          <p className="mt-2 text-3xl leading-8 font-serif font-bold tracking-tight text-stone-900 sm:text-4xl">
            Fresh from the Oven
          </p>
          <p className="mt-4 max-w-2xl text-xl text-stone-500 mx-auto">
            We believe in quality ingredients and traditional methods. Everything we make is scratch-baked daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-brand-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-brand-100"
            >
              <div className="h-48 overflow-hidden relative">
                 <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md text-brand-500">
                  <service.icon size={24} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-stone-800 mb-3 font-serif">{service.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-4 pt-4 border-t border-brand-100 flex items-center text-brand-600 font-medium text-sm cursor-pointer hover:underline">
                  View options
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;