import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

interface NavbarProps {
  onNavigate: (target: string) => void;
}

const navItems = [
  { name: 'Home', id: '#home' },
  { name: 'Vision', id: '#vision' },
  { name: 'Residences', id: '#residences' },
  { name: 'Gallery', id: '#gallery' },
  { name: 'Model', id: '#model' },
  { name: 'Amenities', id: '#amenities' },
  { name: 'Location', id: '#location' },
  { name: 'About Developer', id: '#about-developer' },
  { name: 'Contact', id: '#contact' },
];

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  useEffect(() => {
    if (isOpen) {
      gsap.to('.mobile-menu', { x: 0, duration: 0.8, ease: 'power4.out' });
      gsap.fromTo('.mobile-link',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.2 }
      );
    } else {
      gsap.to('.mobile-menu', { x: '100%', duration: 0.8, ease: 'power4.inOut' });
    }
  }, [isOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-black/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleLinkClick('#home'); }} className="text-2xl md:text-3xl font-bold tracking-widest z-50 relative">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500">
              AIONUS
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleLinkClick(item.id)}
                className="text-[10px] xl:text-xs uppercase tracking-[0.15em] text-gray-300 hover:text-white transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            <button
              onClick={() => handleLinkClick('#bookvisit')}
              className="border border-white/30 px-6 py-2 text-[10px] uppercase tracking-[0.15em] hover:bg-white hover:text-black transition-all duration-500"
            >
              Book a Visit
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden z-50 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className="mobile-menu fixed inset-0 z-40 bg-black translate-x-full flex flex-col justify-center items-center">
        <div className="flex flex-col space-y-6 text-center">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleLinkClick(item.id)}
              className="mobile-link text-2xl font-serif text-white/80 hover:text-white transition-colors"
            >
              {item.name}
            </button>
          ))}
          <button
            onClick={() => handleLinkClick('#bookvisit')}
            className="mobile-link mt-8 border border-white/30 px-8 py-3 text-sm uppercase tracking-[0.15em] text-white hover:bg-white hover:text-black transition-all duration-500"
          >
            Book a Visit
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;