import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FloorPlanOverlay from './FloorPlanOverlay';

gsap.registerPlugin(ScrollTrigger);

interface Residence {
  id: string; type: string; price: string; area: string;
  status: 'Available' | 'Booked' | 'Waitlist'; amenities: string[]; image: string; floorPlan: string;
}

const residences: Residence[] = [
  {
    id: 'R1',
    type: 'The Atelier (1 BHK)',
    price: '$1.2M - $1.4M',
    area: '1,200 sq ft',
    status: 'Available',
    amenities: ['Smart Home', 'City View', 'Private Balcony'],
    image: 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&auto=format&fit=crop',
    floorPlan: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: 'R2',
    type: 'The Heritage (2 BHK)',
    price: '$2.5M - $2.8M',
    area: '2,400 sq ft',
    status: 'Waitlist',
    amenities: ['Chef\'s Kitchen', 'Marble Bath', 'Study'],
    image: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=800&auto=format&fit=crop',
    floorPlan: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: 'R3',
    type: 'The Sovereign (3 BHK)',
    price: '$4.1M - $4.5M',
    area: '3,800 sq ft',
    status: 'Available',
    amenities: ['Private Elevator', 'Dual Vanity', 'Lounge'],
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop',
    floorPlan: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: 'R4',
    type: 'Sky Villa Duplex',
    price: '$8.5M',
    area: '5,200 sq ft',
    status: 'Available',
    amenities: ['Double Height Ceiling', 'Private Pool', 'Terrace'],
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop',
    floorPlan: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: 'R5',
    type: 'The Crown Penthouse',
    price: 'Price on Request',
    area: '8,500 sq ft',
    status: 'Booked',
    amenities: ['360° View', 'Helipad Access', 'Private Cinema'],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop',
    floorPlan: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?w=800&auto=format&fit=crop&q=60'
  }
];

const Residences: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedResidence, setSelectedResidence] = useState<Residence | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Floorplan animation (kept)
      const paths = document.querySelectorAll('.floorplan-path');
      gsap.set(paths, { strokeDasharray: 1000, strokeDashoffset: 1000 });
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 4,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
        }
      });

      // Stacking Cards Animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        // Animate content inside the card when it enters
        const content = card.querySelector('.residence-content');
        const image = card.querySelector('.residence-image');

        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onEnter: () => {
            gsap.to(content, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
            gsap.to(image, { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" });
          },
          onLeave: () => {
            // Fade out slightly when the next card slides over
            gsap.to(card, { scale: 0.95, filter: "brightness(0.8)", duration: 0.5 });
          },
          onEnterBack: () => {
            gsap.to(card, { scale: 1, filter: "brightness(1)", duration: 0.5 });
          },
        });
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div id="residences" ref={containerRef} className="w-full bg-black relative">
      {/* Title Section pinned or just at the top */}
      <div className="py-24 px-6 container mx-auto text-white">
        <h4 className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">The Collection</h4>
        <h2 className="text-5xl md:text-7xl font-serif">Curated Residences</h2>
      </div>

      <div className="flex flex-col">
        {residences.map((item, index) => (
          <div
            key={item.id}
            ref={el => cardsRef.current[index] = el}
            className="sticky top-0 h-screen flex flex-col md:flex-row overflow-hidden bg-white text-black border-t border-gray-200"
          >
            {/* Image Section */}
            <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden bg-gray-100">
              <div className="absolute inset-0 residence-image scale-110 opacity-0 transition-transform duration-1000">
                <img src={item.image} alt={item.type} className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Content Section */}
            <div className="w-full md:w-1/2 h-1/2 md:h-full p-8 md:p-16 flex flex-col justify-center bg-white relative z-10">
              {/* Floorplan decoration repeated subtly for each card or kept global */}
              <div className="absolute top-10 right-10 opacity-[0.05] pointer-events-none w-32 h-32">
                <svg viewBox="0 0 500 500" className="w-full h-full stroke-black fill-none" strokeWidth="2">
                  <rect x="50" y="50" width="400" height="400" />
                  <path d="M50 250 H 450" />
                  <path d="M250 50 V 450" />
                </svg>
              </div>

              <div className="residence-content opacity-0 translate-y-10">
                <div className="flex items-center gap-4 mb-6">
                  <span className={`text-[10px] uppercase tracking-wider px-3 py-1 border ${item.status === 'Available' ? 'border-green-800 text-green-800' : 'border-gray-400 text-gray-400'}`}>
                    {item.status}
                  </span>
                  <div className="h-px w-12 bg-black/20"></div>
                </div>

                <h3 className="text-4xl md:text-5xl font-serif mb-8">{item.type}</h3>

                <div className="grid grid-cols-2 gap-y-8 gap-x-12 mb-12">
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Price</span>
                    <span className="text-2xl font-light">{item.price}</span>
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Total Area</span>
                    <span className="text-2xl font-light">{item.area}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-12">
                  <span className="block text-xs uppercase tracking-widest text-gray-400">Highlights</span>
                  <div className="flex flex-wrap gap-3">
                    {item.amenities.map((amenity, idx) => (
                      <span key={idx} className="px-4 py-2 bg-gray-100 rounded-full text-xs uppercase tracking-wide">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedResidence(item)}
                  className="group flex items-center gap-4 text-xs uppercase tracking-[0.2em] hover:text-gray-600 transition-colors"
                >
                  View Floor Plan
                  <span className="w-8 h-8 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                    <ArrowRight size={14} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floor Plan Overlay */}
      <FloorPlanOverlay
        residence={selectedResidence}
        onClose={() => setSelectedResidence(null)}
      />
    </div>
  );
};

export default Residences;