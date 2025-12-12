import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Initial Reveal
      const tl = gsap.timeline();

      tl.fromTo(textRef.current,
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.5 }
      );

      // SVG Drawing Animation
      if (svgRef.current) {
        const paths = svgRef.current.querySelectorAll('path, line, rect');

        // Reset stroke
        gsap.set(paths, { strokeDasharray: 2000, strokeDashoffset: 2000 });

        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 3,
          ease: 'power2.inOut',
          stagger: 0.1,
          delay: 0.5
        });

        // Glow effect
        gsap.to(svgRef.current, {
          filter: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.5))',
          repeat: -1,
          yoyo: true,
          duration: 3,
          ease: 'sine.inOut'
        });
      }

      // Scroll Parallax & Zoom
      gsap.to(videoRef.current, {
        scale: 1.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      gsap.to(textRef.current, {
        y: -150,
        opacity: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "40% top",
          scrub: true
        }
      });

      // Fade out SVG on scroll
      gsap.to(svgRef.current, {
        opacity: 0,
        y: -50,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "30% top",
          scrub: true
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="home" ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-60"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-luxury-mansion-exterior-4324-large.mp4" type="video/mp4" />
        </video>
        {/* Grain Overlay */}
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none mix-blend-overlay"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
        </div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80"></div>
      </div>

      {/* Architectural SVG Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center opacity-40">
        <svg
          ref={svgRef}
          viewBox="0 0 800 600"
          className="w-full h-full max-w-4xl stroke-amber-200/50 fill-none"
          style={{ strokeWidth: 0.5 }}
        >
          {/* Abstract Tower/Building Lines */}
          <path d="M200,600 L200,200 L300,150 L400,200 L400,600" />
          <path d="M400,600 L400,100 L500,50 L600,100 L600,600" />
          <line x1="200" y1="200" x2="400" y2="200" />
          <line x1="400" y1="100" x2="600" y2="100" />
          <line x1="300" y1="150" x2="300" y2="600" />
          <line x1="500" y1="50" x2="500" y2="600" />

          {/* Windows/Details */}
          <rect x="220" y="220" width="40" height="60" />
          <rect x="220" y="300" width="40" height="60" />
          <rect x="220" y="380" width="40" height="60" />
          <rect x="320" y="220" width="40" height="60" />
          <rect x="320" y="300" width="40" height="60" />
          <rect x="320" y="380" width="40" height="60" />

          <rect x="420" y="120" width="40" height="60" />
          <rect x="420" y="200" width="40" height="60" />
          <rect x="420" y="280" width="40" height="60" />
          <rect x="520" y="120" width="40" height="60" />
          <rect x="520" y="200" width="40" height="60" />
          <rect x="520" y="280" width="40" height="60" />

          {/* Decorative Lines */}
          <path d="M100,600 C150,550 650,550 700,600" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center text-center px-4">
        <div ref={textRef} className="space-y-6">
          <h2 className="text-white/80 text-sm md:text-base uppercase tracking-[0.4em] font-light mb-4">
            The Pinnacle of Living
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif text-white tracking-wide leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500">
              AIONUS
            </span> <br />
            <span className="text-2xl md:text-4xl italic font-light tracking-normal block mt-4 text-white/90">
              Where Luxury Meets Future
            </span>
          </h1>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50 z-20">
        <span className="text-[10px] uppercase tracking-widest text-white">Explore</span>
        <ArrowDown className="text-white w-4 h-4" />
      </div>
    </div>
  );
};

export default Hero;