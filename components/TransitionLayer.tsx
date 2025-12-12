import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface TransitionLayerProps {
  isActive: boolean;
  onComplete: () => void;
}

const TransitionLayer: React.FC<TransitionLayerProps> = ({ isActive, onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive) {
      const tl = gsap.timeline({
        onComplete: onComplete
      });

      // Wipe In
      tl.to(overlayRef.current, {
        height: '100%',
        duration: 0.8,
        ease: 'power4.inOut'
      })
        .to(textRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out'
        })
        .to(textRef.current, {
          opacity: 0,
          y: -20,
          duration: 0.4,
          delay: 0.3
        })
        // Wipe Out (We keep the overlay full until the parent tells us to reverse, but here we just animate in. 
        // The parent will reset state which will trigger the 'out' logic ideally, 
        // but for this simple implementation we'll just wipe out automatically after scroll logic usually)
        .to(overlayRef.current, {
          height: '0%',
          top: 0, // stick to top
          bottom: 'auto',
          duration: 0.8,
          ease: 'power4.inOut',
          clearProps: 'all' // clear so next time it can grow from bottom if needed, or just standard wipe
        });

    }
  }, [isActive, onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed bottom-0 left-0 w-full h-0 bg-black z-[100] flex items-center justify-center overflow-hidden"
    >
      <h2 ref={textRef} className="text-white font-serif text-3xl tracking-[0.3em] opacity-0 translate-y-10">
        AIONUS
      </h2>
    </div>
  );
};

export default TransitionLayer;