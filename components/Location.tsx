import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const locations = [
  { name: 'Intl. School of Excellence', distance: '5 min' },
  { name: 'Western Highway Access', distance: '8 min' },
  { name: 'City Center Metro', distance: '10 min' },
  { name: 'Grand Palladium Mall', distance: '12 min' },
  { name: 'Apollo Specialty Hospital', distance: '15 min' },
];

const Location: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Road Paths
      const roads = document.querySelectorAll('.road-path');
      gsap.set(roads, { strokeDasharray: 1000, strokeDashoffset: 1000 });
      
      gsap.to(roads, {
        strokeDashoffset: 0,
        duration: 3,
        ease: "power2.inOut",
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%"
        }
      });

      // Animate Pin Pulse
      gsap.to('.map-pulse', {
        scale: 2,
        opacity: 0,
        duration: 2,
        repeat: -1,
        ease: "power1.out"
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div id="location" ref={containerRef} className="relative w-full h-[80vh] overflow-hidden bg-gray-900">
      {/* Background Map Image */}
      <div className="absolute inset-0 opacity-30 mix-blend-luminosity">
         <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop" 
            alt="Map"
            className="w-full h-full object-cover grayscale" 
         />
      </div>

      {/* SVG Map Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
        <svg viewBox="0 0 800 600" className="w-full h-full stroke-amber-500/50 fill-none" strokeWidth="2">
            <path className="road-path" d="M0,300 C200,300 300,400 400,300 C500,200 600,300 800,300" strokeWidth="3" />
            <path className="road-path" d="M400,0 L400,600" strokeWidth="3" />
            <path className="road-path" d="M200,0 C200,200 100,400 200,600" strokeWidth="1" opacity="0.5" />
            <path className="road-path" d="M600,0 C600,200 700,400 600,600" strokeWidth="1" opacity="0.5" />
            <circle cx="400" cy="300" r="10" className="fill-amber-500" />
            <circle cx="400" cy="300" r="10" className="map-pulse fill-none stroke-amber-500 stroke-2" />
        </svg>
      </div>
      
      <div className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
         <div className="bg-black/90 p-12 max-w-lg w-full backdrop-blur-sm pointer-events-auto border border-white/10 shadow-2xl">
            <div className="flex items-center gap-2 mb-6">
               <MapPin className="text-amber-500" size={24} />
               <span className="text-xs uppercase tracking-[0.3em] text-white">Connectivity</span>
            </div>
            <h2 className="text-3xl font-serif text-white mb-8">Strategically Located</h2>
            
            <ul className="space-y-6">
               {locations.map((loc, i) => (
                  <li key={i} className="flex justify-between items-center text-gray-400 border-b border-white/10 pb-2 hover:text-white transition-colors group">
                     <span className="group-hover:translate-x-2 transition-transform duration-300">{loc.name}</span>
                     <span className="text-white font-mono text-sm">{loc.distance}</span>
                  </li>
               ))}
            </ul>

            <button className="mt-8 w-full py-4 border border-white/30 text-white uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300 hover:border-white">
               View on Google Maps
            </button>
         </div>
      </div>
    </div>
  );
};

export default Location;