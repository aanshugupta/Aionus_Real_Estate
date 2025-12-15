import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&auto=format&fit=crop",
    title: "Architectural Marvel",
    subtitle: "A Masterpiece of Design",
    tag: "Exterior"
  },
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&auto=format&fit=crop",
    title: "Serene Sanctuary",
    subtitle: "Your Private Escape",
    tag: "Bedroom"
  },
  {
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&auto=format&fit=crop",
    title: "Timeless Elegance",
    subtitle: "Curated Interiors",
    tag: "Living"
  },
  {
    src: "https://images.unsplash.com/photo-1600607686527-6fb886090705?w=1600&auto=format&fit=crop",
    title: "Urban Oasis",
    subtitle: "Connect with Nature",
    tag: "Garden"
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&fit=crop",
    title: "Grand Entrance",
    subtitle: "First Impressions Matter",
    tag: "Foyer"
  },
  {
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&auto=format&fit=crop",
    title: "Skyline Views",
    subtitle: "Life Above the City",
    tag: "Terrace"
  },
  {
    src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1600&auto=format&fit=crop",
    title: "Modern Comfort",
    subtitle: "Luxury Redefined",
    tag: "Lounge"
  },
  {
    src: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1600&auto=format&fit=crop",
    title: "Vintage Charm",
    subtitle: "Classic Aesthetics",
    tag: "Interior"
  }
];

const Gallery: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      // Calculate standard scroll length
      // Because of negative margins, the scrollWidth is less than sum of widths, which is good.
      // We just need to scroll enough to see the end card.
      const scrollLength = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -scrollLength,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${track.scrollWidth}` // Dynamic end based on content width
        }
      });

      // Parallax for images inside the cards
      const images = gsap.utils.toArray('.gallery-img');
      images.forEach((img: any) => {
        gsap.fromTo(img,
          { objectPosition: "0% 50%" },
          {
            objectPosition: "100% 50%",
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=4000",
              scrub: 1
            }
          }
        )
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="gallery" ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#050505] text-white flex flex-col justify-center">
      {/* Header overlay */}
      <div className="absolute top-12 left-6 md:left-12 z-20 mix-blend-difference pointer-events-none">
        <span className="text-xs uppercase tracking-[0.4em] text-white/60">The Collection</span>
        <h2 className="text-4xl font-serif mt-2">Visual Narrative</h2>
      </div>

      <div ref={trackRef} className="flex gap-0 h-full w-max">
        {galleryItems.map((item, i) => (
          <div
            key={i}
            className={`
              relative w-[60vw] md:w-[45vw] h-[80vh] self-center shrink-0 
              transition-all duration-700 ease-out
              ${i !== 0 ? '-ml-[15vw] md:-ml-[10vw]' : ''} 
              hover:!z-50 hover:scale-110 hover:shadow-2xl grayscale hover:grayscale-0
            `}
            style={{ zIndex: 10 + i }} // Base z-index stacking
          >
            {/* Image */}
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 hover:bg-transparent transition-colors duration-500"></div>

            {/* Text Content */}
            <div className="absolute bottom-12 left-8 md:left-12 text-white pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-xs uppercase tracking-widest border border-white/30 px-3 py-1 mb-4 inline-block">{item.tag}</span>
              <h3 className="text-4xl font-serif mb-2">{item.title}</h3>
              <p className="text-sm font-light uppercase tracking-wider opacity-80">{item.subtitle}</p>
            </div>
          </div>
        ))}

        {/* End Card */}
        <div className="w-[100vw] md:w-[60vw] h-full flex flex-col items-center justify-center shrink-0 bg-white text-black relative z-[100]">
          {/* Subtle pattern background */}
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

          <div className="relative z-10 text-center p-8">
            <span className="text-xs uppercase tracking-[0.4em] mb-6 block text-gray-500">Your Future Home</span>
            <h2 className="text-5xl md:text-7xl font-serif mb-8">AIOUNS</h2>
            <a href="#bookvisit" className="inline-block px-8 py-4 border border-black hover:bg-black hover:text-white transition-all duration-300 uppercase tracking-[0.2em] text-xs">
              Book a Viewing
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;