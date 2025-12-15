import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Custom Animated Icon Components
const PoolIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 stroke-current fill-none" strokeWidth="2">
    <path className="draw-path" d="M4 48 Q 18 36, 32 48 T 60 48" />
    <path className="draw-path" d="M4 36 Q 18 24, 32 36 T 60 36" />
    <path className="draw-path" d="M54 20 L 54 10 L 10 10 L 10 30" />
    <path className="draw-path" d="M16 10 L 16 25" />
  </svg>
);

const GymIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 stroke-current fill-none" strokeWidth="2">
    <line className="draw-path" x1="12" y1="32" x2="52" y2="32" strokeWidth="4" />
    <rect className="draw-path" x="4" y="24" width="8" height="16" rx="2" />
    <rect className="draw-path" x="52" y="24" width="8" height="16" rx="2" />
    <rect className="draw-path" x="16" y="20" width="4" height="24" rx="1" />
    <rect className="draw-path" x="44" y="20" width="4" height="24" rx="1" />
  </svg>
);

const LoungeIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 stroke-current fill-none" strokeWidth="2">
    <path className="draw-path" d="M16 48 L 48 48 L 48 16 L 32 16 L 32 48" />
    <path className="draw-path" d="M16 48 L 16 32 L 32 32" />
    <circle className="draw-path" cx="52" cy="12" r="4" />
    <path className="draw-path" d="M8 56 L 56 56" />
  </svg>
);

const GardenIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 stroke-current fill-none" strokeWidth="2">
    <path className="draw-path" d="M32 56 L 32 36" />
    <path className="draw-path" d="M32 36 Q 48 24, 48 12 Q 32 12, 32 36" />
    <path className="draw-path" d="M32 36 Q 16 24, 16 12 Q 32 12, 32 36" />
    <path className="draw-path" d="M20 56 L 44 56" />
  </svg>
);

const KidsIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 stroke-current fill-none" strokeWidth="2">
    <circle className="draw-path" cx="32" cy="24" r="16" />
    <path className="draw-path" d="M32 40 L 32 60" />
    <path className="draw-path" d="M12 24 Q 8 4, 32 4 Q 56 4, 52 24" strokeDasharray="4 4" />
  </svg>
);

const EVIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 stroke-current fill-none" strokeWidth="2">
    <rect className="draw-path" x="16" y="12" width="32" height="40" rx="4" />
    <path className="draw-path" d="M36 24 L 28 32 L 34 32 L 26 40" />
    <path className="draw-path" d="M22 60 L 22 64 L 42 64 L 42 60" />
  </svg>
);

// Enhanced Smart Home Icon with Lightbulb Glow
const SmartIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 stroke-current fill-none" strokeWidth="2">
    {/* Bulb */}
    <path className="draw-path" d="M32 48 V 56" />
    <path className="draw-path" d="M24 48 H 40" />
    <path className="draw-path" d="M22 36 C 22 42, 28 48, 28 48 H 36 C 36 48, 42 42, 42 36 C 42 28, 32 24, 32 24 C 32 24, 22 28, 22 36 Z" />

    {/* Glow Rays - Animated class 'glow-ray' */}
    <line className="draw-path glow-ray" x1="32" y1="16" x2="32" y2="8" />
    <line className="draw-path glow-ray" x1="48" y1="24" x2="54" y2="20" />
    <line className="draw-path glow-ray" x1="16" y1="24" x2="10" y2="20" />
    <line className="draw-path glow-ray" x1="50" y1="40" x2="58" y2="40" />
    <line className="draw-path glow-ray" x1="14" y1="40" x2="6" y2="40" />

    {/* Wi-Fi Waves */}
    <path className="draw-path" d="M20 12 Q 32 4, 44 12" />
    <path className="draw-path" d="M24 16 Q 32 10, 40 16" />
  </svg>
);

const SecurityIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 stroke-current fill-none" strokeWidth="2">
    <path className="draw-path" d="M32 4 L 12 12 V 28 Q 12 48, 32 60 Q 52 48, 52 28 V 12 Z" />
    <path className="draw-path" d="M24 30 L 30 36 L 40 24" />
  </svg>
);

const amenitiesList = [
  { name: 'Infinity Pool', icon: PoolIcon },
  { name: 'World Class Gym', icon: GymIcon },
  { name: 'Sky Lounge', icon: LoungeIcon },
  { name: 'Zen Gardens', icon: GardenIcon },
  { name: 'Kids Zone', icon: KidsIcon },
  { name: 'EV Charging', icon: EVIcon },
  { name: 'Smart Home', icon: SmartIcon },
  { name: '24/7 Security', icon: SecurityIcon },
];

const Amenities: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Card Stagger
      gsap.fromTo('.amenity-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );

      // Icon Drawing Animation
      const paths = document.querySelectorAll('.draw-path');
      gsap.set(paths, { strokeDasharray: 100, strokeDashoffset: 100 });

      ScrollTrigger.batch('.amenity-card', {
        onEnter: (batch) => {
          batch.forEach((card) => {
            const cardPaths = card.querySelectorAll('.draw-path');
            gsap.to(cardPaths, {
              strokeDashoffset: 0,
              duration: 1.5,
              ease: "power2.out",
              stagger: 0.2
            });

            // Specific Glow Animation for Smart Home
            const rays = card.querySelectorAll('.glow-ray');
            if (rays.length > 0) {
              gsap.to(rays, {
                opacity: 0.3,
                yoyo: true,
                repeat: -1,
                duration: 0.8,
                stagger: 0.1
              });
            }
          });
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="amenities" ref={containerRef} className="w-full py-32 bg-white text-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-xs font-bold tracking-[0.4em] text-gray-400 uppercase">Lifestyle</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4">Unrivaled Amenities</h2>
        </div>

        <div className="relative">
          {amenitiesList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="amenity-card sticky top-32 mb-12 bg-[#111] border-t border-white/20 p-12 md:p-16 shadow-2xl overflow-hidden group transition-transform duration-500"
                style={{ top: `${150 + idx * 20}px` }} // Progressive sticky offset
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none"></div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 relative z-10">
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                      <span className="text-4xl text-white/10 font-serif font-bold">0{idx + 1}</span>
                      <div className="w-12 h-[1px] bg-amber-500"></div>
                    </div>
                    <h3 className="text-4xl md:text-6xl font-serif text-white mb-6 group-hover:text-amber-400 transition-colors">{item.name}</h3>
                    <p className="text-gray-400 font-light max-w-md leading-relaxed">
                      Experience luxury redefined with our world-class {item.name.toLowerCase()} facilities designed for your comfort.
                    </p>
                  </div>

                  <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center bg-black/50 rounded-full border border-white/10 group-hover:scale-110 group-hover:border-amber-500/50 transition-all duration-700">
                    <div className="text-amber-500 transform scale-150 group-hover:scale-[1.8] transition-transform duration-700">
                      <Icon />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Amenities;