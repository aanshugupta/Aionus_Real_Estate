import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SectionDivider: React.FC = () => {
  const lineRef = useRef<SVGLineElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        if(lineRef.current) {
            gsap.fromTo(lineRef.current, 
                { strokeDasharray: 2000, strokeDashoffset: 2000 },
                { 
                    strokeDashoffset: 0, 
                    duration: 2, 
                    ease: "power2.inOut",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%",
                    }
                }
            );
        }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-24 flex items-center justify-center overflow-hidden bg-black/50">
        <svg viewBox="0 0 1000 20" className="w-full max-w-4xl stroke-amber-500/30 fill-none" preserveAspectRatio="none">
            <line ref={lineRef} x1="0" y1="10" x2="1000" y2="10" strokeWidth="1" />
            <circle cx="500" cy="10" r="3" className="fill-amber-500" />
        </svg>
    </div>
  );
};

export default SectionDivider;