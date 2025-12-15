import React, { useRef, useState, useLayoutEffect } from 'react';
import { Star, Quote, X, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Review {
    id: number;
    name: string;
    location: string;
    rating: number;
    text: string;
    date: string;
}

const reviews: Review[] = [
    { id: 1, name: "Alexander V.", location: "London, UK", rating: 5, text: "AIONUS isn't just a residence; it's a sanctuary. The attention to detail in 'The Sovereign' unit is unlike anything I've seen in Dubai or New York.", date: "Oct 2024" },
    { id: 2, name: "Priya & Rahul M.", location: "Mumbai, India", rating: 5, text: "Living at AIONUS has elevated our lifestyle completely. The concierge service is intuitive, anticipating needs we didn't know we had.", date: "Sep 2024" },
    { id: 3, name: "Jonathan C.", location: "Singapore", rating: 5, text: "As an architect, I am critical of construction quality. AIONUS is flawless. The materials, the finish, the acoustics—everything is perfection.", date: "Nov 2024" },
    { id: 4, name: "Sarah L.", location: "New York, USA", rating: 5, text: "The Sky Villa Duplex is a masterpiece. Watching the Mumbai sunset from my private pool is a daily ritual I cherish.", date: "Aug 2024" },
    { id: 5, name: "The Kapoor Family", location: "Delhi, India", rating: 5, text: "We wanted a home that offered privacy and luxury for our extended family. The 4 BHK configuration offered exactly that.", date: "Jul 2024" },
    { id: 6, name: "Michael B.", location: "Berlin, Germany", rating: 4, text: "Exceptional design. The smart home integration is the best I've experienced. Truly future-ready living.", date: "Dec 2024" },
    // Duplicated reviews to demonstrate scrolling
    { id: 7, name: "Alexander V.", location: "London, UK", rating: 5, text: "AIONUS isn't just a residence; it's a sanctuary. The attention to detail in 'The Sovereign' unit is unlike anything I've seen.", date: "Oct 2024" },
    { id: 8, name: "Priya & Rahul M.", location: "Mumbai, India", rating: 5, text: "Living at AIONUS has elevated our lifestyle completely. The concierge service is intuitive, anticipating needs we didn't know we had.", date: "Sep 2024" },
    { id: 9, name: "Jonathan C.", location: "Singapore", rating: 5, text: "As an architect, I am critical of construction quality. AIONUS is flawless. The materials, the finish, the acoustics—everything is perfection.", date: "Nov 2024" },
    { id: 10, name: "Sarah L.", location: "New York, USA", rating: 5, text: "The Sky Villa Duplex is a masterpiece. Watching the Mumbai sunset from my private pool is a daily ritual I cherish.", date: "Aug 2024" },
    { id: 11, name: "The Kapoor Family", location: "Delhi, India", rating: 5, text: "We wanted a home that offered privacy and luxury for our extended family.", date: "Jul 2024" },
    { id: 12, name: "Michael B.", location: "Berlin, Germany", rating: 4, text: "Exceptional design. The smart home integration is the best I've experienced. Truly future-ready living.", date: "Dec 2024" },
    { id: 13, name: "Emma W.", location: "Sydney, Australia", rating: 5, text: "The infinity pool view is simply breathtaking. I've never seen such a perfect blend of luxury and nature.", date: "Jan 2025" },
    { id: 14, name: "David K.", location: "Toronto, Canada", rating: 5, text: "Security and privacy were my top concerns. AIONUS exceeds all expectations in this regard.", date: "Feb 2025" },
    { id: 15, name: "Sofia R.", location: "Madrid, Spain", rating: 5, text: "The interior finishes are world-class. Every corner speaks of elegance.", date: "Mar 2025" },
];

const Reviews: React.FC = () => {
    const [isOverlayOpen, setIsOverlayOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const overlayContentRef = useRef<HTMLDivElement>(null);

    // Animation for the main section
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".review-card-main",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    // Animation for Opening Overlay
    useLayoutEffect(() => {
        if (isOverlayOpen && overlayRef.current) {
            document.body.style.overflow = 'hidden';
            const ctx = gsap.context(() => {
                const tl = gsap.timeline();
                tl.fromTo(overlayRef.current,
                    { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
                    { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", duration: 0.8, ease: "power4.inOut" }
                )
                    .fromTo(overlayContentRef.current,
                        { y: 50, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.5 },
                        "-=0.2"
                    );
            }, overlayRef);
            return () => ctx.revert();
        } else {
            document.body.style.overflow = '';
        }
    }, [isOverlayOpen]);

    const closeOverlay = () => {
        if (overlayRef.current) {
            gsap.to(overlayRef.current, {
                clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
                duration: 0.6,
                ease: "power4.inOut",
                onComplete: () => setIsOverlayOpen(false)
            });
        }
    };

    const handleInquire = () => {
        closeOverlay();
        // Wait for overlay close animation to start/finish before scrolling
        setTimeout(() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    };

    return (
        <section ref={containerRef} className="py-32 bg-gray-50 text-black relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-xs font-bold tracking-[0.4em] text-gray-400 uppercase">Testimonials</span>
                    <h2 className="text-4xl md:text-6xl font-serif mt-4 mb-6">Guest Experiences</h2>
                </div>

                {/* Featured Review (Slider-like) */}
                <div className="review-card-main max-w-4xl mx-auto bg-white p-12 md:p-16 shadow-sm border border-gray-100 text-center relative">
                    <Quote className="absolute top-8 left-8 text-gray-200 w-16 h-16 -z-10" />

                    <div className="flex justify-center gap-1 mb-8 text-amber-500">
                        {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                    </div>

                    <p className="text-xl md:text-2xl font-light italic leading-relaxed mb-8 text-gray-700">
                        "{reviews[0].text}"
                    </p>

                    <div>
                        <h4 className="font-serif text-lg">{reviews[0].name}</h4>
                        <p className="text-xs uppercase tracking-widest text-gray-400 mt-2">{reviews[0].location}</p>
                    </div>

                    <div className="mt-12">
                        <button
                            onClick={() => setIsOverlayOpen(true)}
                            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] hover:text-gray-600 transition-colors"
                        >
                            Read All Reviews <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Full Screen Overlay */}
            {isOverlayOpen && (
                <div ref={overlayRef} className="fixed inset-0 z-[100] bg-black text-white flex flex-col">
                    <div className="flex justify-between items-center p-8 md:p-12 border-b border-white/10">
                        <h2 className="text-2xl font-serif tracking-widest">AIONUS STORIES</h2>
                        <button onClick={closeOverlay} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                            <X size={32} />
                        </button>
                    </div>

                    <div ref={overlayContentRef} className="flex-1 overflow-y-auto p-6 md:p-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                            {reviews.map((review) => (
                                <div key={review.id} className="bg-[#111] p-8 border border-white/10 hover:border-white/30 transition-colors group">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex gap-1 text-amber-500">
                                            {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                        </div>
                                        <span className="text-xs text-gray-500">{review.date}</span>
                                    </div>
                                    <p className="text-gray-300 font-light mb-8 leading-relaxed">
                                        "{review.text}"
                                    </p>
                                    <div className="pt-6 border-t border-white/5">
                                        <h4 className="font-serif text-white group-hover:text-amber-500 transition-colors">{review.name}</h4>
                                        <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">{review.location}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-center mt-20 pb-12">
                            <p className="text-gray-500 mb-6">Join our exclusive community</p>
                            <button onClick={handleInquire} className="px-8 py-4 bg-white text-black text-xs uppercase tracking-[0.2em] hover:bg-gray-200 transition-colors">
                                Inquire for Residence
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Reviews;
