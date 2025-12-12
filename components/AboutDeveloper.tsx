import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const AboutDeveloper: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Stats Frames
      const frames = document.querySelectorAll('.stat-frame');
      gsap.set(frames, { strokeDasharray: 400, strokeDashoffset: 400 });

      ScrollTrigger.batch('.stat-item', {
        onEnter: (batch) => {
          batch.forEach((item) => {
            const frame = item.querySelector('.stat-frame');
            const num = item.querySelector('.stat-num');

            gsap.to(frame, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.out' });
            gsap.from(num, { opacity: 0, y: 20, duration: 1, delay: 0.5 });
          });
        }
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div id="about-developer" ref={containerRef} className="w-full py-32 bg-[#0a0a0a] text-white border-t border-white/5 relative overflow-hidden">
      {/* Decorative Background SVG */}
      <svg className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none z-0">
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-bold tracking-[0.4em] text-gray-500 uppercase block mb-6">The Developers</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">
              Legacy of <br /> Excellence
            </h2>
            <p className="text-gray-400 font-light leading-relaxed mb-8 max-w-lg text-lg">
              For over three decades, AIOUNS Developers has been synonymous with architectural innovation and uncompromising quality. We don't just build structures; we craft landmarks that redefine city skylines.
            </p>

            <div className="grid grid-cols-2 gap-8 mt-12">
              {[
                { val: "35+", label: "Years Experience" },
                { val: "50+", label: "Luxury Projects" },
                { val: "12M", label: "Sq Ft Delivered" },
                { val: "20+", label: "Global Awards" }
              ].map((stat, i) => (
                <div key={i} className="stat-item relative p-6">
                  {/* SVG Frame */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <rect className="stat-frame stroke-white/20 fill-none" x="0.5" y="0.5" width="99%" height="99%" rx="4" strokeWidth="1" />
                    <line className="stat-frame stroke-amber-500" x1="0" y1="0" x2="40" y2="0" strokeWidth="2" />
                    <line className="stat-frame stroke-amber-500" x1="0" y1="0" x2="0" y2="40" strokeWidth="2" />
                  </svg>

                  <h4 className="stat-num text-4xl font-serif text-white mb-2">{stat.val}</h4>
                  <p className="text-xs uppercase tracking-widest text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute top-0 right-0 w-full h-full border border-white/10 translate-x-4 translate-y-4 z-0"></div>
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop"
              alt="Developer Building"
              className="w-full h-full object-cover relative z-10 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
            />

            <div className="absolute -bottom-8 -left-8 bg-white text-black p-8 z-20 max-w-xs shadow-xl hidden md:block border-l-4 border-amber-500">
              <div className="flex items-center gap-4 mb-4">
                <Award size={24} className="text-amber-600" />
                <span className="font-serif text-lg">Best Luxury Developer</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Awarded by the International Property Awards for excellence in design and sustainability.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutDeveloper;