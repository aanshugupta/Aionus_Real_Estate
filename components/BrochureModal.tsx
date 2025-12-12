import React, { useState, useRef, useEffect } from 'react';
import { Download, X, Check } from 'lucide-react';
import gsap from 'gsap';

const BrochureModal: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);
    const backdropRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            const tl = gsap.timeline();

            // Backdrop
            tl.to(backdropRef.current, {
                opacity: 1,
                duration: 0.5,
                pointerEvents: 'auto',
                ease: 'power2.out'
            });

            // Modal Scale/Fade
            tl.fromTo(modalRef.current,
                { y: 50, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
                "-=0.3"
            );

            // Content Stagger
            tl.fromTo(contentRef.current?.children || [],
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.4 },
                "-=0.4"
            );

        } else {
            const tl = gsap.timeline();

            tl.to(modalRef.current, {
                y: 50,
                opacity: 0,
                scale: 0.95,
                duration: 0.4,
                ease: 'power2.in'
            });

            tl.to(backdropRef.current, {
                opacity: 0,
                duration: 0.4,
                pointerEvents: 'none',
                ease: 'power2.in'
            }, "-=0.2");
        }
    }, [isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // Simulate download
        setTimeout(() => {
            setIsOpen(false);
            setTimeout(() => setIsSubmitted(false), 500); // Reset for next time
        }, 2000);
    };

    return (
        <>
            {/* Floating Trigger Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 z-40 bg-white text-black p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group flex items-center gap-0 hover:gap-3 overflow-hidden"
            >
                <Download size={20} />
                <span className="max-w-0 group-hover:max-w-xs transition-all duration-300 opacity-0 group-hover:opacity-100 whitespace-nowrap text-xs font-bold tracking-widest uppercase ml-1">
                    Brochure
                </span>
            </button>

            {/* Modal Backdrop */}
            <div
                ref={backdropRef}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] opacity-0 pointer-events-none flex items-center justify-center p-4"
                onClick={() => setIsOpen(false)}
            >
                {/* Modal Container */}
                <div
                    ref={modalRef}
                    className="bg-zinc-900 border border-white/10 w-full max-w-md p-8 md:p-12 relative overflow-hidden"
                    onClick={e => e.stopPropagation()}
                >
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>

                    <div ref={contentRef}>
                        {!isSubmitted ? (
                            <>
                                <h3 className="text-2xl font-serif text-white mb-2">Download Brochure</h3>
                                <p className="text-white/60 text-sm mb-8 font-light">
                                    Get the comprehensive guide to AIONUS residences, floor plans, and investment privileges.
                                </p>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            required
                                            className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-amber-500 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            required
                                            className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-amber-500 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <button
                                            type="submit"
                                            className="w-full bg-white text-black py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-amber-400 transition-colors mt-4"
                                        >
                                            Get Access
                                        </button>
                                    </div>
                                </form>
                                <p className="text-white/20 text-[10px] mt-6 text-center">
                                    Your privacy is exclusive. No spam.
                                </p>
                            </>
                        ) : (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Check size={32} />
                                </div>
                                <h3 className="text-xl font-serif text-white mb-2">Success</h3>
                                <p className="text-white/60 text-sm">
                                    The brochure has been sent to your email.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default BrochureModal;
