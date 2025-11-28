import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-brand-500 relative">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Contact Info Side */}
          <div className="p-10 lg:p-14 bg-stone-900 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6 text-brand-400">Visit Us</h2>
              <p className="text-stone-300 mb-10 text-lg">
                Come smell the fresh bread! We're located in the heart of the downtown district.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-brand-500 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Address</h4>
                    <p className="text-stone-400">123 Baker Street<br/>Artisan District, FL 32000</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="text-brand-500 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Phone</h4>
                    <p className="text-stone-400">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="text-brand-500 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Email</h4>
                    <p className="text-stone-400">hello@goldencrumb.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="text-brand-500 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Hours</h4>
                    <p className="text-stone-400">Mon - Fri: 7am - 7pm<br/>Sat - Sun: 8am - 5pm</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-stone-800">
              <a 
                href="#" 
                className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-xl font-bold transition-colors w-full sm:w-auto"
              >
                <MessageCircle size={20} />
                Order via WhatsApp
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-10 lg:p-14 bg-white">
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-2">Get in Touch</h2>
            <p className="text-stone-500 mb-8">Have a question or want to place a custom order? Drop us a line.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">Email</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">Message</label>
                <textarea 
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Tell us about your custom cake needs..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${
                  submitted 
                    ? 'bg-green-500 text-white' 
                    : 'bg-brand-500 hover:bg-brand-600 text-white shadow-lg hover:shadow-brand-200'
                }`}
                disabled={submitted}
              >
                {submitted ? (
                  'Message Sent!'
                ) : (
                  <>Send Message <Send size={20} /></>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;