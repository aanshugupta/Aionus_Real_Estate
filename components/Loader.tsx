import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoaderProps {
    onLoadingComplete?: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onLoadingComplete }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLSpanElement>(null);
    const [count, setCount] = useState(0);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    if (onLoadingComplete) onLoadingComplete();
                }
            });

            // Counter Animation
            tl.to(counterRef.current, {
                innerText: 100,
                duration: 2.5,
                snap: { innerText: 1 },
                ease: "power2.out",
                onUpdate: function () {
                    if (counterRef.current) {
                        counterRef.current.innerText = Math.round(this.targets()[0].innerText) + "%";
                    }
                }
            });

            // Curtain Reveal
            tl.to(containerRef.current, {
                yPercent: -100,
                duration: 1.2,
                ease: "power4.inOut",
                delay: 0.2
            });

            // Hide completely
            tl.set(containerRef.current, { display: "none" });

        }, containerRef);

        return () => ctx.revert();
    }, [onLoadingComplete]);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center text-amber-500 font-serif overflow-hidden">
            <div className="relative overflow-hidden">
                <span ref={counterRef} className="text-9xl md:text-[12rem] font-bold tracking-tighter block leading-none">
                    0%
                </span>
            </div>

            {/* Horizontal Line Animation */}
            <div className="absolute bottom-12 left-0 w-full px-12">
                <div className="w-full h-[1px] bg-white/10 overflow-hidden">
                    <div className="w-full h-full bg-amber-500 origin-left animate-progress"></div>
                </div>
                <div className="flex justify-between mt-2 text-xs uppercase tracking-widest text-white/40 font-sans">
                    <span>Loading Experience</span>
                    <span>AIONUS Living</span>
                </div>
            </div>

            <style>{`
                @keyframes progress {
                    0% { transform: scaleX(0); }
                    100% { transform: scaleX(1); }
                }
                .animate-progress {
                    animation: progress 2.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default Loader;
