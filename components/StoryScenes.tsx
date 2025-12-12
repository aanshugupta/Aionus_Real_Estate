import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  {
    id: 1,
    title: "A vision of modern luxury.",
    sub: "Vision",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Crafted with precision.",
    sub: "Architecture",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Designed for timeless living.",
    sub: "Lifestyle",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Your private sanctuary.",
    sub: "Sanctuary",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Spaces crafted for wellbeing.",
    sub: "Wellness",
    img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Life above the skyline.",
    sub: "Elevation",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop"
  }
];

const StoryScenes: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      panelsRef.current.forEach((panel, i) => {
        if (!panel) return;
        
        ScrollTrigger.create({
          trigger: panel,
          start: "top top",
          pin: true,
          pinSpacing: false,
          snap: {
             snapTo: 1,
             duration: { min: 0.4, max: 0.7 },
             delay: 0,
             ease: "power1.inOut"
          }
        });

        // Cinematic Parallax Zoom on Image
        const img = panel.querySelector('.bg-image');
        if (img) {
            gsap.fromTo(img, 
                { scale: 1, filter: 'brightness(0.9)' },
                { 
                    scale: 1.15, 
                    filter: 'brightness(0.7)', // Slightly darkened on scroll but brighter overall
                    ease: "none",
                    scrollTrigger: {
                        trigger: panel,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    }
                }
            );
        }

        // Timeline for Content Animations
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: panel,
                start: "top center",
                end: "bottom center",
                toggleActions: "play reverse play reverse"
            }
        });

        // 1. Number Fade + Slide from Left
        const num = panel.querySelector('.scene-num');
        if (num) {
            tl.fromTo(num, 
                { x: -150, opacity: 0 }, 
                { x: 0, opacity: 0.15, duration: 1.5, ease: "power4.out" }
            );
        }

        // 2. Label Slide Up with Gold Line expansion
        const label = panel.querySelector('.scene-label');
        const line = panel.querySelector('.scene-line');
        
        if (label) {
            tl.fromTo(label,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
                "-=1.0"
            );
        }
        if (line) {
            tl.fromTo(line,
                { width: 0, opacity: 0 },
                { width: '3rem', opacity: 1, duration: 1, ease: "power3.out" },
                "-=0.8"
            );
        }

        // 3. Title Reveal (Blur + Slide up)
        const title = panel.querySelector('.scene-title');
        if (title) {
            tl.fromTo(title,
                { y: 60, opacity: 0, filter: 'blur(15px)' },
                { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: "power4.out" },
                "-=0.8"
            );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="vision" ref={containerRef} className="relative w-full bg-black">
      {scenes.map((scene, i) => (
        <div 
          key={scene.id}
          ref={(el) => { panelsRef.current[i] = el; }}
          className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black"
          style={{ zIndex: i + 1 }}
        >
          {/* Fullscreen Cinematic Background Image */}
          <div className="absolute inset-0 w-full h-full">
            {/* Reduced Dark Overlay for better visibility */}
            <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 z-10 pointer-events-none" />
            
            <img 
              src={scene.img} 
              alt={scene.sub} 
              className="bg-image w-full h-full object-cover"
              style={{ objectPosition: 'center' }}
            />
          </div>

          {/* Content */}
          <div className="relative z-20 container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 h-full items-center">
            {/* Left Side: Big Number */}
            <div className="hidden md:flex justify-start items-center h-full">
              <div className="scene-num text-white font-serif text-[12rem] xl:text-[16rem] leading-none tracking-tighter opacity-0 select-none font-thin mix-blend-overlay">
                0{i + 1}
              </div>
            </div>
            
            {/* Right Side: Vision Title + Label */}
            <div className="scene-text max-w-xl flex flex-col justify-center pl-0 md:pl-12">
              <div className="flex items-center gap-4 mb-6">
                 <span className="scene-line h-[1px] bg-amber-400 w-0 block box-shadow-glow"></span>
                 <span className="scene-label text-xs uppercase tracking-[0.4em] text-amber-200 font-medium">
                    {scene.sub}
                 </span>
              </div>
              
              <h2 className="scene-title text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.1] drop-shadow-2xl">
                {scene.title}
              </h2>
            </div>
          </div>
        </div>
      ))}
      <style>{`
        .box-shadow-glow {
            box-shadow: 0 0 10px rgba(251, 191, 36, 0.4);
        }
      `}</style>
    </div>
  );
};

export default StoryScenes;