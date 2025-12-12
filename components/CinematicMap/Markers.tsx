import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import { Project } from './data';
import gsap from 'gsap';

interface MarkersProps {
    map: maplibregl.Map | null;
    projects: Project[];
    activeProjectId: number | null;
    onMarkerClick: (project: Project) => void;
}

const Markers: React.FC<MarkersProps> = ({ map, projects, activeProjectId, onMarkerClick }) => {
    const markersRef = useRef<{ [key: number]: maplibregl.Marker }>({});

    useEffect(() => {
        if (!map) return;

        // Clear existing markers if any
        Object.values(markersRef.current).forEach(marker => marker.remove());
        markersRef.current = {};

        projects.forEach((project) => {
            // Create DOM element for the marker
            const el = document.createElement('div');
            el.className = 'map-marker';

            // Add a tooltip label
            const label = document.createElement('div');
            label.className = 'marker-label';
            label.innerText = project.city;
            el.appendChild(label);

            el.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent map click
                onMarkerClick(project);
            });

            // Add to map
            const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
                .setLngLat(project.coordinates)
                .addTo(map);

            markersRef.current[project.id] = marker;
        });

        return () => {
            Object.values(markersRef.current).forEach(marker => marker.remove());
            markersRef.current = {};
        };
    }, [map, projects]);

    // Effect to handle active state pulse or highlight
    useEffect(() => {
        projects.forEach((project) => {
            const marker = markersRef.current[project.id];
            if (!marker) return;

            const el = marker.getElement();

            if (project.id === activeProjectId) {
                gsap.to(el, { scale: 1.5, duration: 0.5, ease: 'back.out(1.7)' });
                el.style.zIndex = '10';
            } else {
                gsap.to(el, { scale: 1, duration: 0.5, ease: 'power2.out' });
                el.style.zIndex = '1';
            }
        });

    }, [activeProjectId, projects]);

    return null; // Markers are rendered into the map DOM
};

export default Markers;
