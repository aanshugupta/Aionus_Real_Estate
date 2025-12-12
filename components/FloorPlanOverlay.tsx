
import React, { useEffect, useRef } from 'react';
import { X, ArrowRight, Download } from 'lucide-react';
import gsap from 'gsap';

interface FloorPlanOverlayProps {
    residence: {
        type: string;
        price: string;
        area: string;
        amenities: string[];
        floorPlan: string;
    } | null;
    onClose: () => void;
}

const FloorPlanOverlay: React.FC<FloorPlanOverlayProps> = ({ residence, onClose }) => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const marqueeRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (residence) {
            document.body.style.overflow = 'hidden';

            const tl = gsap.timeline();

            // Entrance Animation
            tl.fromTo(overlayRef.current,
                { y: '100%', clipPath: 'circle(0% at 50% 100%)' },
                { y: '0%', clipPath: 'circle(150% at 50% 50%)', duration: 1.2, ease: 'expo.inOut' }
            )
                .fromTo(contentRef.current,
                    { opacity: 0, y: 50 },
                    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
                    "-=0.4"
                );

            // Marquee Loop
            if (marqueeRef.current) {
                gsap.to(marqueeRef.current, {
                    xPercent: -50,
                    repeat: -1,
                    duration: 20,
                    ease: "linear"
                });
            }

        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
            gsap.killTweensOf(marqueeRef.current);
        };
    }, [residence]);

    const handleClose = () => {
        // Exit Animation
        gsap.to(contentRef.current, { opacity: 0, y: -20, duration: 0.3 });
        gsap.to(overlayRef.current, {
            y: '100%',
            duration: 0.8,
            ease: 'expo.inOut',
            onComplete: onClose
        });
    };

    if (!residence) return null;

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-[60] bg-black text-white overflow-hidden flex flex-col"
        >
            {/* Marquee Header */}
            <div className="w-full h-20 border-b border-white/10 flex items-center overflow-hidden relative bg-[#111]">
                <div ref={marqueeRef} className="whitespace-nowrap flex items-center gap-12 text-3xl font-light tracking-[0.2em] font-serif opacity-50 absolute left-0">
                    <span>FLOOR PLAN VIEW</span> • <span>SPECIFICATIONS</span> • <span>{residence.type.toUpperCase()}</span> • <span>AIONUS EXCLUSIVE</span> •
                    <span>FLOOR PLAN VIEW</span> • <span>SPECIFICATIONS</span> • <span>{residence.type.toUpperCase()}</span> • <span>AIONUS EXCLUSIVE</span> •
                </div>

                <button onClick={handleClose} className="absolute right-0 top-0 h-full px-8 bg-white text-black hover:bg-gray-200 transition-colors z-20 flex items-center gap-2 text-xs uppercase tracking-widest">
                    Close <X size={16} />
                </button>
            </div>

            <div ref={contentRef} className="flex-1 flex flex-col md:flex-row p-8 md:p-12 gap-12 overflow-y-auto">
                {/* Floor Plan Visual (Placeholder for now) */}
                <div className="w-full md:w-2/3 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center relative min-h-[400px]">
                    <div className="text-center opacity-40">
                        <div className="w-32 h-32 border border-white mx-auto mb-4 flex items-center justify-center">
                            <span className="text-4xl font-serif">FP</span>
                        </div>
                        <p className="tracking-widest text-xs uppercase">Architectural Blueprint</p>
                    </div>
                    {/* Grid Lines Decoration */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                </div>

                {/* Details Sidebar */}
                <div className="w-full md:w-1/3 flex flex-col justify-center">
                    <div className="mb-12">
                        <h2 className="text-4xl md:text-5xl font-serif mb-2">{residence.type}</h2>
                        <p className="text-gray-400 text-lg">{residence.area}</p>
                    </div>

                    <div className="space-y-8 mb-12">
                        <div className="border-t border-white/20 pt-4">
                            <span className="block text-[10px] uppercase text-gray-500 mb-1 tracking-widest">Pricing</span>
                            <span className="text-2xl font-light">{residence.price}</span>
                        </div>
                        <div className="border-t border-white/20 pt-4">
                            <span className="block text-[10px] uppercase text-gray-500 mb-2 tracking-widest">Key Features</span>
                            <ul className="grid grid-cols-2 gap-2">
                                {residence.amenities.map(am => (
                                    <li key={am} className="text-sm text-gray-300 flex items-center gap-2">
                                        <span className="w-1 h-1 bg-white rounded-full"></span> {am}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <button className="w-full py-4 bg-white text-black flex items-center justify-center gap-2 uppercase tracking-[0.2em] text-xs hover:bg-gray-200 transition-colors">
                        <Download size={14} /> Download Brochure
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FloorPlanOverlay;
