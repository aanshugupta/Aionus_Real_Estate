import React from 'react';
import { Instagram, Linkedin, Youtube, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-20 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <h2 className="text-4xl font-bold tracking-[0.2em] mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500">
          AIONUS
        </h2>

        <div className="flex space-x-8 mb-12">
          <a href="#" className="hover:text-gray-400 transition-colors"><Instagram strokeWidth={1} /></a>
          <a href="#" className="hover:text-gray-400 transition-colors"><Youtube strokeWidth={1} /></a>
          <a href="#" className="hover:text-gray-400 transition-colors"><Linkedin strokeWidth={1} /></a>
          <a href="#" className="hover:text-gray-400 transition-colors"><Facebook strokeWidth={1} /></a>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-xs uppercase tracking-widest text-gray-500">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          <a href="#" className="hover:text-white transition-colors">Press Kit</a>
        </div>

        <div className="mt-12 text-xs text-gray-700">
          &copy; {new Date().getFullYear()} Aether Real Estate. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;