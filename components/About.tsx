import React from 'react';
import { Star, Award, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-brand-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Collage */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://picsum.photos/id/429/800/600" 
                alt="Baker working on dough" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-10 -right-6 md:-right-10 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-brand-100 rounded-full text-brand-600">
                  <Award size={24} />
                </div>
                <div>
                  <p className="text-xs text-stone-500 uppercase font-bold">Award Winning</p>
                  <p className="font-bold text-stone-900">Best Bakery 2023</p>
                </div>
              </div>
              <p className="text-sm text-stone-600 italic">"Voted #1 by local food critics for our signature almond croissant."</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-base font-semibold text-brand-600 tracking-wide uppercase mb-2">Our Story</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">
              Baking the World a Better Place, <br/> One Loaf at a Time.
            </h3>
            <p className="text-lg text-stone-600 mb-6 leading-relaxed">
              Founded in 2010 by master baker Elena Rossi, Golden Crumb started as a small home kitchen project. Elena wanted to bring the slow-food movement back to our busy lives, focusing on fermentation and flavor over speed.
            </p>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              Today, we are a family of 15 passionate bakers, but our philosophy remains the same: <strong>Simple ingredients, time-honored techniques, and a whole lot of heart.</strong>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Heart className="text-brand-500 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-bold text-stone-900">Made with Love</h4>
                  <p className="text-sm text-stone-600">Handcrafted daily with passion.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Star className="text-brand-500 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-bold text-stone-900">Organic Ingredients</h4>
                  <p className="text-sm text-stone-600">Sourced from local farmers.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <a href="#testimonials" className="text-brand-600 font-semibold hover:text-brand-700 hover:underline">
                Read what our neighbors say &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;