import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Check, ArrowRight, RefreshCcw, X, Sun, Moon, Sunset, ChevronLeft, ZoomIn, Clock, ShieldCheck, Palette } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- Data Types ---
type Category = 'Living' | 'Bedroom' | 'Kitchen' | 'Office' | 'Bathroom' | 'Kids Room';
type ItemType = 'Flooring' | 'Wall' | 'Ceiling' | 'Furniture' | 'Lighting';
type LightingMode = 'Morning' | 'Day' | 'Evening' | 'Night';

interface ProductSpec { label: string; value: string; }
interface CustomizableItem {
  id: string; name: string; type: ItemType; price: number; image: string;
  description: string; specs: ProductSpec[]; rating: number; installationTime: string;
}

const categories: Category[] = ['Living', 'Bedroom', 'Kitchen', 'Office', 'Bathroom', 'Kids Room'];

const videoSources: Record<Category, string> = {
  Living: "https://assets.mixkit.co/videos/preview/mixkit-modern-living-room-with-a-fireplace-4280-large.mp4",
  Bedroom: "https://assets.mixkit.co/videos/preview/mixkit-modern-bedroom-interior-4286-large.mp4",
  Kitchen: "https://assets.mixkit.co/videos/preview/mixkit-modern-kitchen-with-white-cabinets-4282-large.mp4",
  Office: "https://assets.mixkit.co/videos/preview/mixkit-working-from-home-in-a-modern-office-4290-large.mp4",
  Bathroom: "https://assets.mixkit.co/videos/preview/mixkit-modern-bathroom-interior-4286-large.mp4", 
  "Kids Room": "https://assets.mixkit.co/videos/preview/mixkit-modern-bedroom-interior-4286-large.mp4" 
};

// --- Full Data Set (Kept for detail view references if needed) ---
const itemsData: Record<Category, CustomizableItem[]> = {
  Living: [
    { id: 'l1', name: 'Italian Statuario Marble', type: 'Flooring', price: 12500, image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80', description: "Premium grade Italian Statuario marble with distinctive grey veining. Imported directly from Carrara, Italy.", specs: [{ label: 'Finish', value: 'High Gloss' }, { label: 'Thickness', value: '18mm' }], rating: 5, installationTime: '5-7 Days' },
    { id: 'l2', name: 'Venetian Plaster', type: 'Wall', price: 8200, image: 'https://images.unsplash.com/photo-1596230529625-7ee5413617a2?w=800&q=80', description: "Authentic lime-based Venetian plaster finish creating a depth and texture that paint cannot achieve.", specs: [{ label: 'Texture', value: 'Smooth' }, { label: 'Washable', value: 'Yes' }], rating: 4, installationTime: '3-4 Days' },
    { id: 'l3', name: 'Roche Bobois Mah Jong', type: 'Furniture', price: 18500, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80', description: "Iconic modular sofa system designed by Hans Hopfer. Upholstered in Missoni fabrics.", specs: [{ label: 'Material', value: 'Velvet/Silk' }, { label: 'Seating', value: '6-8 Persons' }], rating: 5, installationTime: '1 Day' },
    { id: 'l4', name: 'Baccarat Zenith', type: 'Lighting', price: 25400, image: 'https://images.unsplash.com/photo-1513506003011-3b3215099b83?w=800&q=80', description: "A masterpiece of crystal lighting. The Zenith chandelier is the ultimate symbol of luxury.", specs: [{ label: 'Crystals', value: '48' }, { label: 'Diameter', value: '110cm' }], rating: 5, installationTime: '1 Day' },
    { id: 'l5', name: 'Walnut Coffee Table', type: 'Furniture', price: 3200, image: 'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?w=800&q=80', description: "Solid walnut wood coffee table with organic edges and brass legs.", specs: [{ label: 'Wood', value: 'American Walnut' }, { label: 'Finish', value: 'Matte Oil' }], rating: 4, installationTime: '1 Day' },
    { id: 'l6', name: 'Silk Persian Rug', type: 'Flooring', price: 4100, image: 'https://images.unsplash.com/photo-1575936123452-b67c3203c357?w=800&q=80', description: "Hand-knotted silk rug featuring traditional medallion patterns in soft muted tones.", specs: [{ label: 'Knot Count', value: '400 KPSI' }, { label: 'Material', value: '100% Silk' }], rating: 5, installationTime: 'Instant' },
  ],
  Bedroom: [
    { id: 'b1', name: 'Minotti Powell Bed', type: 'Furniture', price: 12800, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80', description: "Low profile luxury bed with saddle-hide headboard details.", specs: [{label: 'Size', value: 'King'}, {label: 'Material', value: 'Leather/Fabric'}], rating: 5, installationTime: '1 Day' },
    { id: 'b2', name: 'Hand-Tufted Wool Carpet', type: 'Flooring', price: 3500, image: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?w=800&q=80', description: "Soft, dense pile wool carpet for maximum comfort.", specs: [{label: 'Material', value: 'New Zealand Wool'}, {label: 'Pile Height', value: '12mm'}], rating: 4, installationTime: '2 Days' },
    { id: 'b3', name: 'Silk Wall Paneling', type: 'Wall', price: 6200, image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80', description: "Acoustic wall paneling upholstered in raw silk.", specs: [{label: 'Material', value: 'Raw Silk'}, {label: 'Soundproofing', value: 'High'}], rating: 5, installationTime: '3 Days' },
  ],
  Kitchen: [
    { id: 'k1', name: 'Calacatta Gold Quartz', type: 'Furniture', price: 15000, image: 'https://images.unsplash.com/photo-1556912172-45b7abe8d7e1?w=800&q=80', description: "Durable quartz with dramatic gold veining.", specs: [{label: 'Thickness', value: '20mm'}, {label: 'Finish', value: 'Polished'}], rating: 5, installationTime: '3 Days' },
    { id: 'k2', name: 'Miele Smart Appliances', type: 'Furniture', price: 22000, image: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&q=80', description: "Fully integrated smart kitchen suite.", specs: [{label: 'Connectivity', value: 'WiFi'}, {label: 'Finish', value: 'Obsidian Black'}], rating: 5, installationTime: '2 Days' },
  ],
  Office: [
    { id: 'o1', name: 'Herman Miller Eames', type: 'Furniture', price: 6800, image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80', description: "The classic lounge chair and ottoman.", specs: [{label: 'Leather', value: 'Premium Grade'}, {label: 'Wood', value: 'Palisander'}], rating: 5, installationTime: 'Instant' },
  ],
  Bathroom: [
    { id: 'ba1', name: 'Freestanding Stone Tub', type: 'Furniture', price: 8500, image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80', description: "Carved from a single block of limestone.", specs: [{label: 'Material', value: 'Limestone'}, {label: 'Weight', value: '350kg'}], rating: 5, installationTime: '2 Days' },
    { id: 'ba2', name: 'Rain Shower System', type: 'Furniture', price: 3200, image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80', description: "Ceiling mounted digital rain shower.", specs: [{label: 'Flow Rate', value: '2.5 GPM'}, {label: 'Control', value: 'Touch Panel'}], rating: 4, installationTime: '1 Day' },
  ],
  "Kids Room": [
    { id: 'kr1', name: 'Modular Bunk Bed', type: 'Furniture', price: 4500, image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800&q=80', description: "Space saving design with integrated storage.", specs: [{label: 'Material', value: 'Solid Oak'}, {label: 'Safety', value: 'Certified'}], rating: 5, installationTime: '1 Day' },
    { id: 'kr2', name: 'Interactive Wall Art', type: 'Wall', price: 2100, image: 'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?w=800&q=80', description: "Magnetic wall system for creative play.", specs: [{label: 'Surface', value: 'Magnetic Chalkboard'}, {label: 'Size', value: 'Full Wall'}], rating: 4, installationTime: '1 Day' },
  ]
};

const InteriorCustomizer: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('Living');
  const [selectedItems, setSelectedItems] = useState<CustomizableItem[]>([]);
  const [totalCost, setTotalCost] = useState(0);
  const [videoUrl, setVideoUrl] = useState(videoSources['Living']);
  const [lightingMode, setLightingMode] = useState<LightingMode>('Day');
  const [activeDetailItem, setActiveDetailItem] = useState<CustomizableItem | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const priceRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const detailPanelRef = useRef<HTMLDivElement>(null);

  // --- Calculate Cost ---
  useEffect(() => {
    const newTotal = selectedItems.reduce((acc, item) => acc + item.price, 0);
    
    // Animate Price Counter
    gsap.to({ val: totalCost }, {
      val: newTotal,
      duration: 1.5,
      ease: 'power3.out',
      onUpdate: function() {
        if(priceRef.current) {
          priceRef.current.innerText = '$' + Math.round(this.targets()[0].val).toLocaleString();
        }
      }
    });
    
    setTotalCost(newTotal);
  }, [selectedItems]);

  const handleCategoryChange = (cat: Category) => {
    if (activeCategory === cat) return;
    setActiveCategory(cat);
    setVideoUrl(videoSources[cat] || videoSources['Living']);
  };

  useLayoutEffect(() => {
    // Video transition effect
    if(videoRef.current) {
        gsap.fromTo(videoRef.current, { filter: 'blur(10px)', opacity: 0.4 }, { filter: getLightingFilter(), opacity: 0.6, duration: 1.5 });
    }
  }, [activeCategory, lightingMode]);

  const getLightingFilter = () => {
      switch(lightingMode) {
          case 'Morning': return 'brightness(1.1) sepia(0.1) contrast(1.05) saturate(1.1)';
          case 'Day': return 'brightness(1.05) contrast(1.05) saturate(1.05)';
          case 'Evening': return 'brightness(0.95) sepia(0.3) contrast(1.1) hue-rotate(-5deg)';
          case 'Night': return 'brightness(0.7) contrast(1.2) hue-rotate(200deg) saturate(0.8)';
          default: return 'none';
      }
  };

  const getOverlayGradient = () => {
      switch(lightingMode) {
        case 'Morning': return 'bg-gradient-to-r from-orange-100/5 via-transparent to-transparent';
        case 'Evening': return 'bg-gradient-to-r from-orange-500/10 via-purple-900/5 to-transparent';
        case 'Night': return 'bg-blue-900/10';
        default: return '';
      }
  };

  const openDetailView = (item: CustomizableItem) => {
    setActiveDetailItem(item);
    gsap.to(videoRef.current, { filter: 'blur(5px)', duration: 0.8 });
  };

  const closeDetailView = (callback?: () => void) => {
      gsap.to(detailPanelRef.current, {
          opacity: 0,
          x: 50,
          duration: 0.4,
          onComplete: () => {
              setActiveDetailItem(null);
              if (callback) callback();
              gsap.to(videoRef.current, { filter: getLightingFilter(), duration: 0.8 });
          }
      });
  };

  useEffect(() => {
      if (activeDetailItem && detailPanelRef.current) {
          gsap.fromTo(detailPanelRef.current,
              { opacity: 0, x: 100 },
              { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }
          );
      }
  }, [activeDetailItem]);

  const toggleItem = (item: CustomizableItem) => {
    const exists = selectedItems.find(i => i.id === item.id);
    if (exists) {
      setSelectedItems(prev => prev.filter(i => i.id !== item.id));
    } else {
      setSelectedItems(prev => [...prev, item]);
    }
  };

  const isSelected = (id: string) => selectedItems.some(i => i.id === id);

  return (
    <div id="customizer" ref={containerRef} className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col pt-24 pb-12">
      
      {/* Cinematic Background Video Layer */}
      <div className="absolute inset-0 w-full h-full z-0 transition-all duration-1000">
        <video
          ref={videoRef}
          key={videoUrl}
          className="w-full h-full object-cover opacity-80 transition-all duration-1000" 
          autoPlay
          muted
          loop
          playsInline
          style={{ filter: getLightingFilter() }}
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
        {/* Cinematic Overlays */}
        <div className={`absolute inset-0 z-10 mix-blend-overlay transition-colors duration-1000 ${getOverlayGradient()}`} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent z-10" />
      </div>

      <div className="container mx-auto px-6 relative z-20 flex flex-col lg:flex-row h-full gap-8 lg:gap-12 flex-1">
        
        {/* LEFT COLUMN */}
        <div className="lg:w-2/3 flex flex-col h-full">
          {/* Header */}
          <div className="customizer-title mb-8 overflow-hidden flex justify-between items-end">
            <div>
                {/* Design Studio H4 removed */}
                <h2 className="text-4xl md:text-5xl font-serif text-white flex flex-wrap gap-x-3">
                {"Instant Project Estimation".split(" ").map((word, i) => (
                    <span key={i} className="inline-block">{word}</span>
                ))}
                </h2>
            </div>
            
            {/* Lighting Controls */}
            <div className="flex bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
                {(['Morning', 'Day', 'Evening', 'Night'] as LightingMode[]).map((mode) => (
                    <button 
                        key={mode}
                        onClick={() => setLightingMode(mode)}
                        className={`p-2 rounded-full transition-all duration-300 ${lightingMode === mode ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        title={mode}
                    >
                        {mode === 'Morning' && <Sun size={16} />}
                        {mode === 'Day' && <Sun size={16} className="rotate-90" />}
                        {mode === 'Evening' && <Sunset size={16} />}
                        {mode === 'Night' && <Moon size={16} />}
                    </button>
                ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-8 mb-8 overflow-x-auto pb-4 border-b border-white/10 no-scrollbar transition-opacity duration-500">
            {categories.map((cat) => (
              <button
                key={cat}
                data-category={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`text-xs uppercase tracking-widest pb-2 transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'text-white border-b border-amber-400' 
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* EMPTY CONTENT AREA REMOVED - Layout collapses here */}
        </div>

        {/* RIGHT COLUMN: Sticky Estimate Panel */}
        <div className="lg:w-1/3 relative z-40 hidden lg:block h-full">
          <div ref={panelRef} className="sticky top-32 w-full">
            {/* Glassmorphism Card */}
            <div className="bg-[#111]/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden flex flex-col max-h-[75vh]">
              {/* Subtle Golden Glow Effect */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-500/10 blur-[80px] rounded-full pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500/50 to-transparent"></div>

              <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4 shrink-0">
                <div>
                    <h3 className="text-xl font-serif text-white">Project Estimate</h3>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Real-time Calculation</p>
                </div>
                <button className="text-gray-500 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full" onClick={() => { setSelectedItems([]); setTotalCost(0); }}>
                    <RefreshCcw size={14} />
                </button>
              </div>

              {/* Scrollable List of Selected Items */}
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3 min-h-[150px]">
                {selectedItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-600 space-y-4 opacity-60 min-h-[200px]">
                      <div className="w-16 h-16 rounded-full border border-dashed border-gray-700 flex items-center justify-center bg-white/5">
                          <Plus size={24} />
                      </div>
                      <p className="text-xs italic tracking-wide">Select items to populate...</p>
                  </div>
                ) : (
                  selectedItems.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="flex justify-between items-center animate-fadeIn group p-3 hover:bg-white/5 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-white/5" onClick={() => openDetailView(item)}>
                       <div className="flex items-center gap-3">
                           <img src={item.image} alt="thumb" className="w-10 h-10 rounded-md object-cover border border-white/10" />
                           <div>
                                <p className="text-white text-sm font-medium leading-none mb-1 group-hover:text-amber-400 transition-colors line-clamp-1">{item.name}</p>
                                <p className="text-[10px] uppercase text-gray-500">{item.type}</p>
                           </div>
                       </div>
                       <div className="flex items-center gap-3 pl-2">
                           <span className="text-gray-300 font-mono text-xs">${item.price.toLocaleString()}</span>
                           <button onClick={(e) => { e.stopPropagation(); toggleItem(item); }} className="text-gray-600 hover:text-red-400 p-1 hover:bg-red-400/10 rounded opacity-0 group-hover:opacity-100 transition-all">
                               <X size={14} />
                           </button>
                       </div>
                    </div>
                  ))
                )}
              </div>

              {/* Breakdown Section */}
              <div className="shrink-0 pt-6 mt-4 border-t border-white/10 bg-gradient-to-t from-black/20 to-transparent">
                  {selectedItems.length > 0 && (
                    <div className="space-y-2 mb-6">
                        <div className="flex justify-between text-[10px] uppercase tracking-wider text-gray-400">
                            <span>Materials Subtotal</span>
                            <span>${(totalCost * 0.85).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-[10px] uppercase tracking-wider text-gray-400">
                            <span>Labor & Install (15%)</span>
                            <span>${(totalCost * 0.15).toLocaleString()}</span>
                        </div>
                         <div className="flex justify-between text-[10px] uppercase tracking-wider text-amber-500/80">
                            <span>Est. Completion</span>
                            <span>4-6 Weeks</span>
                        </div>
                    </div>
                  )}

                  {/* Total Price */}
                  <div className="mb-6 relative">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-1 block">Total Estimated Cost</span>
                    <div className="flex items-baseline gap-1 relative z-10">
                        <span ref={priceRef} className="text-5xl font-serif text-white tracking-tight text-shadow-glow">$0</span>
                        <span className="text-gray-500 text-sm font-light">USD</span>
                    </div>
                    {/* Glow behind number */}
                    <div className="absolute left-0 bottom-0 w-32 h-16 bg-amber-500/10 blur-xl -z-0"></div>
                  </div>

                  <button className="w-full bg-white text-black py-4 rounded-lg text-xs uppercase tracking-[0.2em] font-bold hover:bg-amber-400 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex justify-center items-center gap-2 group shadow-lg">
                    Download Official Quote <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
              </div>
            </div>
            
             <p className="text-[10px] text-center text-gray-600 mt-4 leading-relaxed opacity-60">
                *Prices are indicative. Final quote subject to site survey.
             </p>

          </div>
        </div>
      </div>

      {/* DETAIL PANEL OVERLAY (Moved to root level) */}
      {activeDetailItem && (
          <div ref={detailPanelRef} className="absolute inset-0 w-full h-full bg-[#0a0a0a]/95 backdrop-blur-xl z-50 flex flex-col md:flex-row shadow-2xl">
              <button 
                  onClick={() => closeDetailView()} 
                  className="absolute top-4 left-4 z-50 bg-black/60 hover:bg-white hover:text-black text-white p-2 rounded-full transition-all duration-300 border border-white/20 flex items-center gap-2 pr-4 pl-2 group backdrop-blur-md"
              >
                  <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
                  <span className="text-xs uppercase tracking-widest">Back</span>
              </button>

              {/* Left Half: Image */}
              <div className="w-full md:w-1/2 h-64 md:h-full relative overflow-hidden group">
                   <img src={activeDetailItem.image} alt={activeDetailItem.name} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent md:hidden"></div>
              </div>

              {/* Right Half: Content */}
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between overflow-y-auto detail-content relative bg-gradient-to-br from-[#111] to-black">
                  <div>
                       <div className="flex justify-between items-start mb-6 pt-8 md:pt-0">
                          <div>
                              <h3 className="text-3xl md:text-5xl font-serif text-white mb-2 leading-tight">{activeDetailItem.name}</h3>
                              <span className="text-xs text-amber-500 uppercase tracking-[0.2em] font-medium">{activeDetailItem.type} Collection</span>
                          </div>
                       </div>

                       <div className="flex items-center gap-2 mb-8">
                          <span className="text-3xl font-light text-white font-mono">${activeDetailItem.price.toLocaleString()}</span>
                          <span className="text-xs text-gray-500 uppercase tracking-wide">/ unit</span>
                       </div>

                       <p className="text-gray-400 font-light leading-relaxed mb-10 text-base border-l-2 border-amber-500/30 pl-6">
                           {activeDetailItem.description}
                       </p>

                       <div className="grid grid-cols-2 gap-6 mb-8">
                           {activeDetailItem.specs.map((spec, i) => (
                               <div key={i} className="bg-white/5 p-4 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                                   <span className="block text-[10px] uppercase text-gray-500 mb-1 tracking-widest">{spec.label}</span>
                                   <span className="block text-sm text-white font-medium">{spec.value}</span>
                               </div>
                           ))}
                           <div className="bg-white/5 p-4 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                               <span className="block text-[10px] uppercase text-gray-500 mb-1 tracking-widest">Install Time</span>
                               <span className="block text-sm text-white font-medium flex items-center gap-2"><Clock size={14} className="text-amber-500" /> {activeDetailItem.installationTime}</span>
                           </div>
                       </div>
                  </div>

                  <div className="space-y-4 pt-8 border-t border-white/10">
                      <button 
                          onClick={() => {
                              toggleItem(activeDetailItem);
                              if(!isSelected(activeDetailItem.id)) closeDetailView();
                          }}
                          className={`w-full py-4 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 flex justify-center items-center gap-3 rounded-lg shadow-lg ${
                              isSelected(activeDetailItem.id) 
                              ? 'bg-amber-500 text-black hover:bg-amber-400' 
                              : 'bg-white text-black hover:bg-gray-200'
                          }`}
                      >
                          {isSelected(activeDetailItem.id) ? (
                              <>
                                 <Check size={16} /> Added to Project
                              </>
                          ) : (
                              <>
                                 <Plus size={16} /> Add to Estimate
                              </>
                          )}
                      </button>
                  </div>
              </div>
          </div>
      )}
      
      <style>{`
        .text-shadow-glow {
            text-shadow: 0 0 20px rgba(255,255,255,0.1);
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.15);
          border-radius: 2px;
        }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateX(-10px); }
            to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeIn {
            animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default InteriorCustomizer;