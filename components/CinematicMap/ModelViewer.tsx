import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Stage, Float, Grid } from '@react-three/drei';
import { Project } from './data';
import * as THREE from 'three';
import gsap from 'gsap';
import { X } from 'lucide-react';

interface ModelViewerProps {
    project: Project;
    onClose: () => void;
}

// Model Loader Component with Fallback
const Model: React.FC<{ path: string }> = ({ path }) => {
    // In a real scenario, we handle loading errors. 
    // For this demo, let's assume valid paths or use a primitive fallback if gltf load fails (simulated here by just rotating a box if we wanted, but let's try to load)

    // Note: Since we don't have actual GLB files in the user's workspace, this might error if we strictly use useGLTF.
    // To make this robust for the DEMO without assets, I will render a placeholder structure.

    const meshRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.005;
        }
    });

    return (
        <group ref={meshRef}>
            {/* Fallback Abstract Building Shape since we don't have the GLBs */}
            <mesh position={[0, 0.5, 0]}>
                <boxGeometry args={[1, 2, 1]} />
                <meshStandardMaterial color="#D4AF37" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[1.2, 0.3, 0]}>
                <boxGeometry args={[0.8, 1.5, 0.8]} />
                <meshStandardMaterial color="#222" metalness={0.5} roughness={0.5} />
            </mesh>
            <mesh position={[-1.2, 0.3, 0]}>
                <boxGeometry args={[0.8, 1.5, 0.8]} />
                <meshStandardMaterial color="#222" metalness={0.5} roughness={0.5} />
            </mesh>
        </group>
    );
};

const ModelViewer: React.FC<ModelViewerProps> = ({ project, onClose }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Reveal Animation
        const tl = gsap.timeline();

        tl.to(containerRef.current, {
            opacity: 1,
            duration: 0.5,
            pointerEvents: 'all'
        })
            .to(overlayRef.current, {
                scaleY: 0,
                transformOrigin: 'top',
                duration: 0.8,
                ease: 'power4.inOut',
                delay: 0.2
            });

        return () => {
            // Cleanup if needed
        };
    }, []);

    const handleClose = () => {
        gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.5,
            onComplete: onClose
        });
    };

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 bg-black/90 opacity-0 pointer-events-none flex items-center justify-center p-10"
        >
            {/* Blueprint Overlay Effect */}
            <div
                ref={overlayRef}
                className="absolute inset-0 bg-[#0a0a0a] z-20 flex items-center justify-center border-b-2 border-amber-500/50"
            >
                <div className="text-amber-500/20 font-mono text-xl tracking-[0.5em] animate-pulse">
                    LOADING ARCHITECTURAL DATA...
                </div>
            </div>

            {/* Close Button */}
            <button className="close-3d-btn" onClick={handleClose}>
                <X size={20} />
            </button>

            <div className="w-full h-full relative">
                <div className="absolute top-0 left-0 z-10">
                    <h1 className="text-6xl text-white/10 font-bold uppercase pointer-events-none select-none">
                        {project.name}
                    </h1>
                    <div className="w-32 h-1 bg-amber-500 mt-4"></div>
                </div>

                <Canvas shadows dpr={[1, 2]} camera={{ position: [5, 5, 5], fov: 45 }}>
                    <Suspense fallback={null}>
                        <Stage environment="city" intensity={0.5}>
                            <Model path={project.modelPath} />
                        </Stage>
                        <Grid infiniteGrid fadeDistance={30} sectionColor="#D4AF37" cellColor="#333" />
                    </Suspense>
                    <OrbitControls autoRotate autoRotateSpeed={0.5} makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
                </Canvas>
            </div>

            {/* Footer Data */}
            <div className="absolute bottom-10 right-10 z-10 text-right text-white/50 font-mono text-sm">
                <p>LAT: {project.coordinates[1]}</p>
                <p>LNG: {project.coordinates[0]}</p>
                <p>ELEVATION: 450FT</p>
            </div>
        </div>
    );
};

export default ModelViewer;
