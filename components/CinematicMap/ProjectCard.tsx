import React, { useEffect, useRef } from 'react';
import { Project } from './data';
import { X, ArrowRight, Box } from 'lucide-react';
import gsap from 'gsap';

interface ProjectCardProps {
    project: Project | null;
    onClose: () => void;
    onView3D: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClose, onView3D }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (project && cardRef.current) {
            // Slide in
            gsap.fromTo(cardRef.current,
                { x: '100%' },
                { x: '0%', duration: 0.8, ease: 'power3.out' }
            );

            // Stagger content fade in
            if (contentRef.current) {
                gsap.fromTo(contentRef.current.children,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.3 }
                );
            }
        }
    }, [project]);

    if (!project) return null;

    return (
        <div ref={cardRef} className="project-card active">
            <button
                onClick={onClose}
                className="absolute top-6 left-6 text-white/50 hover:text-white transition-colors"
            >
                <X size={24} />
            </button>

            <div ref={contentRef} className="flex flex-col h-full justify-between pt-12">
                <div>
                    <span className="text-amber-400 text-sm font-medium tracking-widest uppercase mb-2 block">
                        {project.status}
                    </span>
                    <h2 className="text-4xl font-light text-white mb-1 font-serif">{project.name}</h2>
                    <p className="text-white/60 mb-6 flex items-center gap-2">
                        {project.city} <span className="w-1 h-1 bg-amber-400 rounded-full"></span> {project.type}
                    </p>

                    <div className="w-full h-48 bg-gray-800 rounded-lg overflow-hidden mb-6 relative group">
                        <img
                            src={project.image}
                            alt={project.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    </div>

                    <p className="text-gray-300 leading-relaxed mb-6 font-light">
                        {project.description}
                    </p>

                    <div className="mb-6 overflow-hidden w-full relative">
                        <div className="flex gap-4 animate-scroll whitespace-nowrap">
                            {[...project.features, ...project.features].map((feat, i) => (
                                <div key={i} className="text-xs text-white/90 border border-white/20 px-4 py-2 rounded-full uppercase tracking-wider bg-white/5">
                                    {feat}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="text-2xl text-amber-500 font-serif border-b border-white/10 pb-4 mb-2">
                        {project.price}
                    </div>

                    <button
                        onClick={onView3D}
                        className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white flex items-center justify-center gap-2 transition-all group"
                    >
                        <Box size={18} className="group-hover:text-amber-400 transition-colors" />
                        <span>View 3D Model</span>
                    </button>

                    <button className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white flex items-center justify-center gap-2 transition-all">
                        <span>Enquire Now</span>
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
