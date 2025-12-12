import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { MapPin, Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    unitType: 'Select Unit Type',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Animate Form Out
    if (formRef.current) {
      gsap.to(formRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        onComplete: () => {
          setIsSubmitted(true);
          // Animate Success In (needs small delay to allow render)
          setTimeout(() => {
            if (successRef.current) {
              gsap.fromTo(successRef.current,
                { opacity: 0, scale: 0.9, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" }
              );
            }
          }, 50);
        }
      });
    } else {
      setIsSubmitted(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div id="contact" className="w-full bg-white text-black">
      {/* Scroll Anchor for Booking */}
      <div id="bookvisit" className="pt-24 md:pt-32 pb-16 px-6 container mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.4em] text-gray-400 uppercase">Enquire</span>
          <h2 className="text-5xl md:text-6xl font-serif mt-4 mb-6">Book a Private Tour</h2>
          <p className="text-gray-500 max-w-xl mx-auto font-light">
            Experience the epitome of luxury. Schedule your exclusive viewing of AIONUS residences today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Booking Form Card */}
          <div className="bg-gray-50 p-8 md:p-12 relative overflow-hidden min-h-[600px]">
            {isSubmitted ? (
              <div ref={successRef} className="absolute inset-0 flex flex-col justify-center items-center text-center p-12 bg-gray-50 z-10">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <h3 className="text-3xl font-serif mb-4">Request Confirmed</h3>
                <p className="text-gray-500 font-light mb-8">
                  Thank you, <span className="text-black font-medium">{formState.name || 'Guest'}</span>. We have received your request for a private tour. Our concierge will contact you shortly at <span className="text-black font-medium">{formState.phone}</span> to finalize the details.
                </p>
                <button onClick={() => { setIsSubmitted(false); setFormState({ ...formState, name: '', phone: '', email: '' }); }} className="px-8 py-3 bg-black text-white text-xs uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">
                  Book Another
                </button>
              </div>
            ) : (
              <div ref={formRef}>
                <h3 className="text-2xl font-serif mb-8">Reservation Details</h3>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                      required
                      type="text" name="name" placeholder="Full Name" value={formState.name} onChange={handleChange}
                      className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-black transition-colors placeholder-gray-400"
                    />
                    <input
                      required
                      type="text" name="phone" placeholder="Phone Number" value={formState.phone} onChange={handleChange}
                      className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-black transition-colors placeholder-gray-400"
                    />
                  </div>
                  <input
                    required
                    type="email" name="email" placeholder="Email Address" value={formState.email} onChange={handleChange}
                    className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-black transition-colors placeholder-gray-400"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <span className="text-[10px] uppercase text-gray-400 absolute -top-2 left-0">Preferred Date</span>
                      <input
                        type="date" name="date" value={formState.date} onChange={handleChange}
                        className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-black transition-colors text-black"
                      />
                    </div>
                    <div className="relative">
                      <span className="text-[10px] uppercase text-gray-400 absolute -top-2 left-0">Preferred Time</span>
                      <input
                        type="time" name="time" value={formState.time} onChange={handleChange}
                        className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-black transition-colors text-black"
                      />
                    </div>
                  </div>

                  <div className="relative pt-2">
                    <select
                      name="unitType"
                      value={formState.unitType}
                      onChange={handleChange}
                      className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-black transition-colors text-gray-700"
                    >
                      <option disabled>Select Unit Type</option>
                      <option>1 BHK - The Atelier</option>
                      <option>2 BHK - The Heritage</option>
                      <option>3 BHK - The Sovereign</option>
                      <option>Sky Villa Duplex</option>
                      <option>Penthouse</option>
                    </select>
                  </div>

                  <textarea
                    name="message" rows={3} placeholder="Additional Requests (Optional)" value={formState.message} onChange={handleChange}
                    className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-black transition-colors placeholder-gray-400 resize-none"
                  ></textarea>

                  <button type="submit" className="w-full bg-black text-white py-5 text-xs uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors flex justify-center items-center gap-2 mt-4">
                    Confirm Booking <ArrowRight size={14} />
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Contact Information */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif mb-8">Get in Touch</h3>

              <div className="space-y-8">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="p-3 bg-gray-100 rounded-full group-hover:bg-black group-hover:text-white transition-colors">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg mb-1">Experience Center</h4>
                    <p className="text-gray-500 font-light text-sm leading-relaxed">
                      AIOUNS Tower, Bandra Kurla Complex,<br />
                      Mumbai, Maharashtra 400051, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="p-3 bg-gray-100 rounded-full group-hover:bg-black group-hover:text-white transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg mb-1">Call Us</h4>
                    <p className="text-gray-500 font-light text-sm">+91 98765 43210</p>
                    <p className="text-gray-500 font-light text-sm text-[10px] uppercase tracking-wider mt-1">Available 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="p-3 bg-gray-100 rounded-full group-hover:bg-black group-hover:text-white transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg mb-1">Email</h4>
                    <p className="text-gray-500 font-light text-sm">concierge@aiouns-luxury.com</p>
                    <p className="text-gray-500 font-light text-sm">sales@aiouns-luxury.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <button className="flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 rounded-full hover:bg-[#20bd5a] transition-colors text-sm font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all">
                  <MessageCircle size={18} /> Chat on WhatsApp
                </button>
              </div>
            </div>

            {/* Map & RERA */}
            <div className="mt-12 pt-8 border-t border-gray-100">
              <div className="w-full h-64 bg-gray-200 mb-6 grayscale hover:grayscale-0 transition-all duration-500 rounded-lg overflow-hidden relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120644.02672332635!2d72.82779836528751!3d19.08865620937517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1709280000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="AIOUNS Location Map"
                  className="absolute inset-0"
                ></iframe>
              </div>
              <div className="flex justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest">
                <span>RERA No: P51800001234</span>
                <div className="flex gap-4">
                  <a href="#" className="hover:text-black">Privacy</a>
                  <a href="#" className="hover:text-black">Terms</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;