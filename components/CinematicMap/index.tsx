import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Project, projects } from './data';
import Markers from './Markers';
import ProjectCard from './ProjectCard';
import ModelViewer from './ModelViewer';
import './styles.css';

const CinematicMap: React.FC = () => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maplibregl.Map | null>(null);
    const sectionRef = useRef<HTMLDivElement>(null);

    // State
    const [activeProject, setActiveProject] = useState<Project | null>(null);
    const [is3DView, setIs3DView] = useState(false);
    const [mapLoaded, setMapLoaded] = useState(false);

    // Initialize Map with MapLibre (Free, No Token)
    useEffect(() => {
        if (map.current || !mapContainer.current) return;

        map.current = new maplibregl.Map({
            container: mapContainer.current,
            style: {
                version: 8,
                sources: {
                    'carto-dark': {
                        type: 'raster',
                        tiles: [
                            'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
                            'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
                            'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
                            'https://d.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png'
                        ],
                        tileSize: 256,
                        attribution: '&copy; CartoDB &copy; OpenStreetMap contributors'
                    }
                },
                layers: [
                    {
                        id: 'carto-dark-layer',
                        type: 'raster',
                        source: 'carto-dark',
                        minzoom: 0,
                        maxzoom: 22
                    }
                ]
            },
            center: [78.9629, 20.5937], // India Center
            zoom: 4,
            pitch: 0,
            bearing: 0,
            attributionControl: false
        });

        map.current.on('load', () => {
            setMapLoaded(true);
        });

        // Cleanup
        return () => {
            map.current?.remove();
            map.current = null;
        };
    }, []);

    // Scroll Storytelling interaction - DISABLED to allow manual exploration
    // useEffect(() => {
    //     // Removed to fulfill user request: "show all location... click to show property"
    // }, [mapLoaded]);

    const flyToProject = (project: Project) => {
        if (!map.current) return;

        setActiveProject(project);

        map.current.flyTo({
            center: project.coordinates,
            zoom: 14,
            pitch: 60,
            bearing: Math.random() * 30 - 15, // Slight random rotation
            speed: 0.8,
            curve: 1.5,
            easing: (t) => t
        });
    };

    const handleMarkerClick = (project: Project) => {
        flyToProject(project);
    };

    const handleCloseCard = () => {
        setActiveProject(null);
        // Zoom out to India view
        map.current?.flyTo({
            center: [78.9629, 20.5937],
            zoom: 4,
            pitch: 0,
            bearing: 0,
            speed: 1.2
        });
    };

    return (
        <section ref={sectionRef} className="cinematic-map-container relative">
            {/* 3D Model Overlay */}
            {is3DView && activeProject && (
                <ModelViewer
                    project={activeProject}
                    onClose={() => setIs3DView(false)}
                />
            )}

            {/* Map Element */}
            <div ref={mapContainer} className="w-full h-full" />

            {/* Cinematic Gradient Overlay */}
            <div className="map-overlay-gradient" />

            {/* Custom Markers Layer */}
            {mapLoaded && map.current && (
                <Markers
                    map={map.current}
                    projects={projects}
                    activeProjectId={activeProject?.id || null}
                    onMarkerClick={handleMarkerClick}
                />
            )}

            {/* Project Details Overlay */}
            <ProjectCard
                project={activeProject}
                onClose={handleCloseCard}
                onView3D={() => setIs3DView(true)}
            />

            {/* HUD / Controls */}
            <div className="absolute bottom-8 left-8 z-20 pointer-events-none">
                <h3 className="text-white text-lg tracking-widest uppercase mb-2 font-medium">Interactive Map</h3>
                <div className="flex gap-2">
                    {projects.map(p => (
                        <div
                            key={p.id}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${activeProject?.id === p.id ? 'bg-amber-400 scale-150' : 'bg-white/20'}`}
                        />
                    ))}
                </div>
            </div>

            <div className="absolute top-8 left-8 z-20 mix-blend-difference text-white pointer-events-none">
                <h2 className="text-6xl font-serif mb-2 text-amber-500">Our Presence</h2>
                <p className="text-sm opacity-90 tracking-widest uppercase font-bold">Select a location to explore</p>
            </div>

        </section>
    );
};

export default CinematicMap;
