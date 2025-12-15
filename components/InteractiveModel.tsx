import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Cast the custom element tag to any to avoid TypeScript errors
const ModelViewer = 'model-viewer' as any;

const models = [
  {
    id: 1,
    title: "Luxury Modern Villa",
    description: "A grand villa design with modern architectural influences.",
    src: "/models/modern_luxury_villa_house_building.glb",
    fallbackSrc: "https://threejs.org/examples/models/gltf/LittlestTokyo.glb",
    poster: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop",
    alt: "Luxury Modern Villa 3D Model"
  },
  {
    id: 2,
    title: "Modern Designer House",
    description: "Contemporary two-story home with sleek lines.",
    src: "/models/modern_luxury_villa_house_building_with_pool.glb",
    fallbackSrc: "https://threejs.org/examples/models/gltf/LittlestTokyo.glb",
    poster: "https://images.unsplash.com/photo-1600596542815-e32c14e39f94?q=80&w=1600&auto=format&fit=crop",
    alt: "Modern Designer House 3D Model"
  },
  {
    id: 3,
    title: "Minimalist Bungalow",
    description: "Compact luxury with emphasis on natural light.",
    src: "/models/modern_wooden_luxury_villa_house_building_home.glb",
    fallbackSrc: "https://threejs.org/examples/models/gltf/LittlestTokyo.glb",
    poster: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    alt: "Minimalist Bungalow 3D Model"
  },
  {
    id: 4,
    title: "Eco-Friendly Estate",
    description: "Sustainable luxury living with integrated green spaces.",
    src: "/models/residential_complex_modern_apartment_building.glb",
    fallbackSrc: "https://threejs.org/examples/models/gltf/LittlestTokyo.glb",
    poster: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
    alt: "Eco-Friendly Estate 3D Model"
  },
  {
    id: 5,
    title: "Urban Sky Villa",
    description: "Vertical luxury architecture for the modern metropolis.",
    src: "/models/modern_luxury_villa_house_building.glb", // Reuse Model 1
    fallbackSrc: "https://threejs.org/examples/models/gltf/LittlestTokyo.glb",
    poster: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    alt: "Urban Sky Villa 3D Model"
  },
  {
    id: 6,
    title: "Coastal Retreat",
    description: "Open-plan design maximizing ocean views and breeze.",
    src: "/models/modern_wooden_luxury_villa_house_building_home.glb", // Reuse Model 3
    fallbackSrc: "https://threejs.org/examples/models/gltf/LittlestTokyo.glb",
    poster: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    alt: "Coastal Retreat 3D Model"
  }
];

const ModelCard = React.forwardRef<HTMLDivElement, { model: typeof models[0], index: number, onClick: () => void }>(({ model, index, onClick }, ref) => {
  const [currentSrc, setCurrentSrc] = useState(model.src);
  const viewerRef = useRef<any>(null);

  useLayoutEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const handleError = () => {
      if (currentSrc !== model.fallbackSrc) {
        console.log("Failed to load local model, switching to fallback.");
        setCurrentSrc(model.fallbackSrc);
      }
    };
    viewer.addEventListener('error', handleError);
    return () => viewer.removeEventListener('error', handleError);
  }, [currentSrc, model.fallbackSrc]);

  return (
    <div
      ref={ref}
      className="group relative bg-[#1a1a1a] border border-white/5 rounded-lg overflow-hidden hover:border-white/20 transition-colors duration-500 flex flex-col"
    >
      <div className="h-[300px] w-full bg-[#222] relative overflow-hidden cursor-pointer" onClick={onClick}>
        <ModelViewer
          ref={viewerRef}
          src={currentSrc}
          poster={model.poster}
          loading="lazy"
          shadow-intensity="1"
          interaction-prompt="none"
          auto-rotate
          rotation-per-second="30deg"
          camera-orbit="45deg 55deg 20m"
          style={{ width: '100%', height: '100%', backgroundColor: '#222', pointerEvents: 'none' }}
          alt={model.alt}
        ></ModelViewer>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent pointer-events-none opacity-50"></div>
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-xs uppercase tracking-widest border border-white/50 px-4 py-2 hover:bg-white hover:text-black transition-colors">Expand View</span>
        </div>
      </div>

      <div className="p-8 text-center flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-serif mb-4 uppercase tracking-widest">{model.title}</h3>
          <p className="text-gray-400 text-sm font-light leading-relaxed mb-8">{model.description}</p>
        </div>
        <div className="flex justify-center">
          <button onClick={onClick} className="group/btn flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-all">
            View Details
            <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
});

const InteractiveModel: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedModel, setSelectedModel] = useState<typeof models[0] | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
            }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const openModel = (model: typeof models[0]) => {
    setSelectedModel(model);
    document.body.style.overflow = 'hidden'; // Lock scroll
  };

  const closeModel = () => {
    setSelectedModel(null);
    document.body.style.overflow = ''; // Unlock scroll
  };

  return (
    <div id="model" ref={containerRef} className="w-full min-h-screen bg-[#111] text-white py-24 relative overflow-hidden">
      {/* Header */}
      <div className="container mx-auto px-6 mb-20 text-center relative z-10">
        <span className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4 block">Future Living</span>
        <h2 className="text-4xl md:text-6xl font-serif text-amber-500">Architectural Vision</h2>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {models.map((model, index) => (
          <ModelCard
            key={model.id}
            model={model}
            index={index}
            onClick={() => openModel(model)}
            ref={el => cardsRef.current[index] = el}
          />
        ))}
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-black to-transparent pointer-events-none"></div>

      {/* Modal Overlay for Detail View */}
      {selectedModel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-12 animate-in fade-in duration-300">
          <button onClick={closeModel} className="absolute top-6 right-6 z-50 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white">
            <X size={24} />
          </button>

          <div className="w-full h-full max-w-7xl bg-[#1a1a1a] rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative animate-in zoom-in-95 duration-300">
            <div className="w-full md:w-3/4 h-1/2 md:h-full bg-[#222] relative">
              <ModelViewer
                src={selectedModel.src}
                poster={selectedModel.poster}
                shadow-intensity="1"
                camera-controls
                auto-rotate
                style={{ width: '100%', height: '100%', backgroundColor: '#000' }}
                alt={selectedModel.alt}
              ></ModelViewer>
            </div>

            <div className="w-full md:w-1/4 h-1/2 md:h-full p-8 md:p-12 overflow-y-auto border-l border-white/5 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-[0.3em] text-amber-500 mb-4 block">Interactive Model</span>
              <h2 className="text-3xl font-serif mb-6">{selectedModel.title}</h2>
              <p className="text-gray-400 font-light leading-relaxed mb-8">{selectedModel.description}</p>

              <div className="space-y-6">
                <div className="border-t border-white/10 pt-4">
                  <span className="block text-xs uppercase text-gray-500 mb-1">Dimensions</span>
                  <span className="text-lg">4,500 sq ft</span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <span className="block text-xs uppercase text-gray-500 mb-1">Floors</span>
                  <span className="text-lg">Duplex (G+1)</span>
                </div>
              </div>

              <button className="mt-12 w-full py-4 bg-white text-black uppercase tracking-widest text-xs hover:bg-gray-200 transition-colors">
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveModel;