import React, { useEffect, useState } from 'react';
import { Calendar, Star, User, Mail, Phone, MessageSquare, Clock } from 'lucide-react';
import { useSpring, animated } from '@react-spring/web';
import { Link } from "react-router-dom";

const CTA = () => {
  const [inView, setInView] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });

  useEffect(() => {
    setIsClient(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, rootMargin: '-50px 0px' }
    );

    const element = document.getElementById('cta-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Animations
  const imageSpring = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'scale(1)' : 'scale(1.05)',
    config: { tension: 280, friction: 20 },
  });

  const formSpring = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateX(0)' : 'translateX(20px)',
    delay: 200,
    config: { tension: 280, friction: 20 },
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically handle the form submission
  };

  return (
    <section
      id="cta-section"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: '#3b1c59' }} // Added background color for mobile view
    >
      {/* Full Width Background Image - Hidden on small devices */}
      <animated.div style={imageSpring} className="relative w-full hidden sm:block">
        {/* Responsive Image - Full Width without Cropping */}
        <img
          src="/cta0.png"
          alt="Astrology consultation"
          className="w-full h-auto object-contain"
        />

        {/* Form Overlay - Responsive positioning */}
        <animated.div style={formSpring} className="absolute inset-0 flex items-center justify-center p-2 sm:p-4 md:p-5 lg:p-6 lg:justify-end">
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
            {/* Glassmorphism Form Container */}
            <div 
              className="rounded-xl p-2 sm:p-3 md:p-4 lg:p-5 backdrop-blur-md shadow-xl"
              style={{
                background: 'rgba(59, 28, 89, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                boxShadow: '0 8px 32px 0 rgba(59, 28, 89, 0.37)'
              }}
            >
              <h2 className="text-base sm:text-lg md:text-xl font-bold text-white mb-1 text-center">Book Consultation</h2>
              <p className="text-white/80 text-xs sm:text-sm text-center mb-2 sm:mb-3 md:mb-4">Get insights into your future</p>
              
              <form onSubmit={handleSubmit} className="space-y-2 sm:space-y-2.5 md:space-y-3">
                <div className="relative">
                  <User className="absolute left-2 top-2 h-3 w-3 sm:h-4 sm:w-4 text-white/70" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="w-full pl-7 pr-2 py-1.5 sm:pl-8 sm:pr-3 sm:py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-xs sm:text-sm"
                    required
                  />
                </div>
                
                <div className="relative">
                  <Mail className="absolute left-2 top-2 h-3 w-3 sm:h-4 sm:w-4 text-white/70" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    className="w-full pl-7 pr-2 py-1.5 sm:pl-8 sm:pr-3 sm:py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-xs sm:text-sm"
                    required
                  />
                </div>
                
                <div className="relative">
                  <Phone className="absolute left-2 top-2 h-3 w-3 sm:h-4 sm:w-4 text-white/70" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Your Phone"
                    className="w-full pl-7 pr-2 py-1.5 sm:pl-8 sm:pr-3 sm:py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-xs sm:text-sm"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2 md:gap-3">
                  <div className="relative">
                    <Calendar className="absolute left-2 top-2 h-3 w-3 sm:h-4 sm:w-4 text-white/70" />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full pl-7 pr-1 py-1.5 sm:pl-8 sm:pr-1 sm:py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-xs sm:text-sm"
                      required
                    />
                  </div>
                  
                  <div className="relative">
                    <Clock className="absolute left-2 top-2 h-3 w-3 sm:h-4 sm:w-4 text-white/70" />
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full pl-7 pr-1 py-1.5 sm:pl-8 sm:pr-1 sm:py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-xs sm:text-sm"
                      required
                    >
                      <option value="" disabled className="bg-purple-900">Time</option>
                      <option value="9:00 AM" className="bg-purple-900">9 AM</option>
                      <option value="10:00 AM" className="bg-purple-900">10 AM</option>
                      <option value="11:00 AM" className="bg-purple-900">11 AM</option>
                      <option value="2:00 PM" className="bg-purple-900">2 PM</option>
                      <option value="3:00 PM" className="bg-purple-900">3 PM</option>
                      <option value="4:00 PM" className="bg-purple-900">4 PM</option>
                    </select>
                  </div>
                </div>
                
                <div className="relative">
                  <MessageSquare className="absolute left-2 top-2 h-3 w-3 sm:h-4 sm:w-4 text-white/70" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Birth details or questions"
                    rows="2"
                    className="w-full pl-7 pr-2 py-1.5 sm:pl-8 sm:pr-3 sm:py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none text-xs sm:text-sm"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full py-1.5 sm:py-2 md:py-2.5 bg-white text-[#3b1c59] font-semibold rounded-lg hover:bg-gray-200 transition-colors duration-300 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm"
                >
                  <Star className="w-3 h-3 sm:w-4 sm:h-4" />
                  Book Now
                </button>
              </form>
              
              <div className="mt-2 sm:mt-3 md:mt-4 text-center">
                <p className="text-white/70 text-xs">
                  Free birth chart with first consultation!
                </p>
              </div>
            </div>
          </div>
        </animated.div>
      </animated.div>

      {/* Mobile Form Only - Visible on small devices */}
      <animated.div style={formSpring} className="sm:hidden p-4 flex items-center justify-center">
        <div className="w-full max-w-sm">
          {/* Glassmorphism Form Container */}
          <div 
            className="rounded-xl p-4 backdrop-blur-md shadow-xl"
            style={{
              background: 'rgba(59, 28, 89, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              boxShadow: '0 8px 32px 0 rgba(59, 28, 89, 0.37)'
            }}
          >
            <h2 className="text-lg font-bold text-white mb-1 text-center">Book Consultation</h2>
            <p className="text-white/80 text-sm text-center mb-4">Get insights into your future</p>
            
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-white/70" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  className="w-full pl-10 pr-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
                  required
                />
              </div>
              
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-white/70" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your Email"
                  className="w-full pl-10 pr-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
                  required
                />
              </div>
              
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-white/70" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Your Phone"
                  className="w-full pl-10 pr-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-white/70" />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-1 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
                    required
                  />
                </div>
                
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-white/70" />
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-1 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
                    required
                  >
                    <option value="" disabled className="bg-purple-900">Time</option>
                    <option value="9:00 AM" className="bg-purple-900">9 AM</option>
                    <option value="10:00 AM" className="bg-purple-900">10 AM</option>
                    <option value="11:00 AM" className="bg-purple-900">11 AM</option>
                    <option value="2:00 PM" className="bg-purple-900">2 PM</option>
                    <option value="3:00 PM" className="bg-purple-900">3 PM</option>
                    <option value="4:00 PM" className="bg-purple-900">4 PM</option>
                  </select>
                </div>
              </div>
              
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-white/70" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Birth details or questions"
                  rows="3"
                  className="w-full pl-10 pr-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none text-sm"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full py-3 bg-white text-[#3b1c59] font-semibold rounded-lg hover:bg-gray-200 transition-colors duration-300 flex items-center justify-center gap-2 text-sm"
              >
                <Star className="w-4 h-4" />
                Book Now
              </button>
            </form>
            
            <div className="mt-4 text-center">
              <p className="text-white/70 text-sm">
                Free birth chart with first consultation!
              </p>
            </div>
          </div>
        </div>
      </animated.div>
    </section>
  );
};

export default CTA;