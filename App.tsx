import React, { useEffect, useState, useLayoutEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StoryScenes from './components/StoryScenes';
import Residences from './components/Residences';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import CinematicMap from './components/CinematicMap';
import InteractiveModel from './components/InteractiveModel';
import Amenities from './components/Amenities';
import AboutDeveloper from './components/AboutDeveloper';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TransitionLayer from './components/TransitionLayer';
import SectionDivider from './components/SectionDivider';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BrochureModal from './components/BrochureModal';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [targetSection, setTargetSection] = useState<string | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(lenis.raf);
      lenis.destroy();
    };
  }, []);

  const handleNavigation = (target: string) => {
    if (target === targetSection) return;
    setTargetSection(target);
    setIsTransitioning(true);
  };

  const handleTransitionComplete = () => {
    if (targetSection) {
      const element = document.querySelector(targetSection);
      if (element) element.scrollIntoView({ behavior: 'auto' });
    }
    setIsTransitioning(false);
    setTargetSection(null);
  };

  return (
    <div className="bg-white min-h-screen selection:bg-black selection:text-white">
      <CustomCursor />

      <BrochureModal />
      <Navbar onNavigate={handleNavigation} />
      <TransitionLayer isActive={isTransitioning} onComplete={handleTransitionComplete} />

      <main>
        <Hero />
        <StoryScenes />

        <Residences />
        <SectionDivider />
        <Gallery />
        <CinematicMap /> {/* Correctly placed after Gallery */}
        <SectionDivider />
        <InteractiveModel />
        <Amenities />
        <Reviews />
        <AboutDeveloper />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;