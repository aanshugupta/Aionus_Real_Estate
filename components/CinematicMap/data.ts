export interface Project {
    id: number;
    name: string;
    city: string;
    coordinates: [number, number]; // [lng, lat] for Mapbox
    type: string;
    status: 'Ready' | 'Under Construction' | 'Launching Soon';
    price: string;
    image: string;
    description: string;
    modelPath: string; // Path to .glb file
    features: string[];
}

export const projects: Project[] = [
    {
        id: 1,
        name: "The Obsidian Tower",
        city: "Mumbai",
        coordinates: [72.8258, 18.9750], // South Mumbai Approx
        type: "Ultra-Luxury Residential",
        status: "Under Construction",
        price: "₹12 Cr Onwards",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop",
        description: "A monolith of black glass and gold rising above the Arabian Sea. Redefining the skyline with 80 stories of pure opulence.",
        modelPath: "/models/tower.glb",
        features: ["Infinity Pool", "Private Helipad", "Sea View"]
    },
    {
        id: 2,
        name: "Aurelia Estates",
        city: "Bangalore",
        coordinates: [77.5946, 12.9716],
        type: "Villa Township",
        status: "Ready",
        price: "₹8.5 Cr Onwards",
        image: "https://images.unsplash.com/photo-1600596542815-22b8c153bd30?q=80&w=1000&auto=format&fit=crop",
        description: "Sprawling colonial-style estates nestled in the heart of the Garden City. Where heritage meets modern luxury.",
        modelPath: "/models/villa.glb",
        features: ["Golf Course", "Private Gardens", "Clubhouse"]
    },
    {
        id: 3,
        name: "Elysium Heights",
        city: "Gurgaon",
        coordinates: [77.0266, 28.4595],
        type: "Commercial & Residential",
        status: "Launching Soon",
        price: "₹5 Cr Onwards",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
        description: "The future of work and living. A smart-city integrated vertical village designed for the global citizen.",
        modelPath: "/models/city.glb",
        features: ["Smart Automation", "Co-working Hubs", "Sky Park"]
    },
    {
        id: 4,
        name: "The Azure Coast",
        city: "Goa",
        coordinates: [73.80, 15.50], // North Goa, visible location
        type: "Beachfront Villas",
        status: "Ready",
        price: "₹15 Cr Onwards",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
        description: "Barefoot luxury on the white sands. Private beachfront access with architecture inspired by Portuguese heritage.",
        modelPath: "/models/beachhouse.glb",
        features: ["Beach Access", "Private Dock", "Sunset Deck"]
    },
    {
        id: 5,
        name: "Palazzo Royale",
        city: "Hyderabad",
        coordinates: [78.4867, 17.3850],
        type: "Palatial Residences",
        status: "Under Construction",
        price: "₹9 Cr Onwards",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop",
        description: "Inspired by the Nizams, built for the modern royalty. A fusion of classical architecture and cutting-edge tech.",
        modelPath: "/models/palace.glb",
        features: ["Concierge", "Royal Spa", "Ballroom"]
    }
];
