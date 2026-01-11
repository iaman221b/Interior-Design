import { Home, Briefcase, Key, PaintBucket, PenTool, Sofa } from "lucide-react";

export type Project = {
    id: string;
    slug: string;
    title: string;
    category: "Residential" | "Commercial" | "Kitchen" | "Office" | "Bedroom" | "Villa" | "Apartment";
    location: string;
    image: string;
    gallery: string[];
    description: string;
    size: string;
    client: string;
    year: string;
    features: string[];
};

export const projects: Project[] = [
    {
        id: "1",
        slug: "luxury-villa-alibaug",
        title: "Seaside Luxury Villa",
        category: "Villa",
        location: "Alibaug, Maharashtra",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop"
        ],
        description: "A sprawling 5,000 sq.ft villa designed to blend seamlessly with the coastal surroundings. We used natural materials like stone and wood, complemented by large glass windows to bring the outdoors in. The color palette is earthy and serene, creating a perfect weekend retreat.",
        size: "5,000 sq.ft",
        client: "Mr. Singhania",
        year: "2024",
        features: ["Infinity Pool Deck", "Custom Teak Furniture", "Smart Home Automation", "Sustainable Materials"]
    },
    {
        id: "2",
        slug: "modern-penthouse-mumbai",
        title: "Skyline Penthouse",
        category: "Apartment",
        location: "Worli, Mumbai",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2000&auto=format&fit=crop"
        ],
        description: "Located on the 45th floor, this penthouse offers panoramic views of the Arabian Sea. The design is ultra-modern with clean lines, Italian marble flooring, and bespoke lighting fixtures. The highlight is the open-concept living area that maximizes the view.",
        size: "3,500 sq.ft",
        client: "The Kapoor Family",
        year: "2023",
        features: ["Italian Marble", "Home Theatre", "Private Terrace Garden", "Walk-in Wardrobe"]
    },
    {
        id: "3",
        slug: "tech-hub-office",
        title: "TechFlow HQ",
        category: "Office",
        location: "Whitefield, Bangalore",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2000&auto=format&fit=crop"
        ],
        description: "A vibrant workspace designed for a leading tech startup. The design fosters collaboration with open workstations, breakout zones, and soundproof pods. Biophilic elements were introduced to improve employee well-being.",
        size: "12,000 sq.ft",
        client: "TechFlow Solutions",
        year: "2023",
        features: ["Biophilic Design", "Acoustic Pods", "Collaborative Zones", "Ergonomic Furniture"]
    },
    {
        id: "4",
        slug: "minimalist-kitchen-delhi",
        title: "Nordic Minimalist Kitchen",
        category: "Kitchen",
        location: "Vasant Vihar, Delhi",
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2000&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556909172-1c251d5ff763?q=80&w=2000&auto=format&fit=crop"
        ],
        description: "A sleek, handle-less kitchen design inspired by Scandinavian aesthetics. We used matte white finishes with light oak accents. The focus was on maximizing storage and creating a clutter-free environment.",
        size: "400 sq.ft",
        client: "Mrs. Verma",
        year: "2024",
        features: ["Handle-less Cabinetry", "Quartz Countertops", "Integrated Appliances", "Breakfast Bar"]
    },
    {
        id: "5",
        slug: "cozy-bedroom-retreat",
        title: "Serene Master Suite",
        category: "Bedroom",
        location: "Pune, Maharashtra",
        image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=2000&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1616594039964-40891a909d99?q=80&w=2000&auto=format&fit=crop"
        ],
        description: "A master bedroom designed as a personal sanctuary. Soft pastel tones, plush textiles, and warm cove lighting create a relaxing atmosphere. Includes a dedicated reading nook.",
        size: "600 sq.ft",
        client: "Dr. & Mrs. Patil",
        year: "2023",
        features: ["Cove Lighting", "Reading Nook", "Soundproofing", "Custom Headboard"]
    },
    {
        id: "6",
        slug: "corporate-hq-gurgaon",
        title: "FinTech Corporate Office",
        category: "Commercial",
        location: "Cyber City, Gurgaon",
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2000&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1575312384784-5f50b2b8006e?q=80&w=2000&auto=format&fit=crop"
        ],
        description: "A high-end corporate office that exudes professionalism and trust. Dark wood panelling, leather furniture, and brass accents define the executive areas.",
        size: "8,000 sq.ft",
        client: "Global FinTech Ltd.",
        year: "2022",
        features: ["Executive Lounge", "Boardroom Automation", "Premium Materials", "Art Installations"]
    },
    {
        id: "7",
        slug: "bohemian-studio-goa",
        title: "Boho-Chic Studio",
        category: "Apartment",
        location: "Anjuna, Goa",
        image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=2000&auto=format&fit=crop",
        gallery: ["https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=2000&auto=format&fit=crop"],
        description: "A vibrant vacation home with eclectic decor, macrame hangings, and colorful textiles.",
        size: "800 sq.ft",
        client: "Ms. Desai",
        year: "2023",
        features: ["Eclectic Decor", "Open Plan", "Balcony Garden", "Vibrant Colors"]
    },
    {
        id: "8",
        slug: "industrial-loft-bangalore",
        title: "Industrial Loft",
        category: "Apartment",
        location: "Koramangala, Bangalore",
        image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2000&auto=format&fit=crop",
        gallery: ["https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2000&auto=format&fit=crop"],
        description: "Exposed brick walls, metal pipes, and high ceilings give this loft a raw, New York-style industrial vibe.",
        size: "1,800 sq.ft",
        client: "Mr. Reddy",
        year: "2024",
        features: ["Exposed Brick", "Metal Accents", "High Ceilings", "Open Kitchen"]
    },
    {
        id: "9",
        slug: "classic-villa-jaipur",
        title: "Heritage Villa",
        category: "Villa",
        location: "Jaipur, Rajasthan",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop",
        gallery: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop"],
        description: "A modern interpretation of Rajasthani heritage. Jali work, courtyard planning, and sandstone cladding.",
        size: "6,500 sq.ft",
        client: "The Singh Family",
        year: "2022",
        features: ["Courtyard", "Jali Work", "Sandstone", "Traditional Decor"]
    },
    {
        id: "10",
        slug: "cafe-interiors-mumbai",
        title: "The Green Bean Cafe",
        category: "Commercial",
        location: "Bandra, Mumbai",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000&auto=format&fit=crop",
        gallery: ["https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000&auto=format&fit=crop"],
        description: "A cozy, instagrammable cafe with pastel interiors, terrazzo flooring, and abundant indoor plants.",
        size: "1,200 sq.ft",
        client: "Green Bean Co.",
        year: "2024",
        features: ["Terrazzo Flooring", "Indoor Plants", "Pastel Themes", "Custom Seating"]
    },
    {
        id: "11",
        slug: "kids-room-hyderabad",
        title: "Space-Themed Kids Room",
        category: "Bedroom",
        location: "Jubilee Hills, Hyderabad",
        image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=2000&auto=format&fit=crop",
        gallery: ["https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=2000&auto=format&fit=crop"],
        description: "A playful room designed to spark imagination. Features a bunk bed, study corner, and galaxy ceiling wallpaper.",
        size: "300 sq.ft",
        client: "Private Residence",
        year: "2023",
        features: ["Theme Wallpaper", "Bunk Bed", "Safe Materials", "Study Nook"]
    },
    {
        id: "12",
        slug: "luxury-gym-delhi",
        title: "Elite Fitness Studio",
        category: "Commercial",
        location: "South Delhi",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop",
        gallery: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"],
        description: "A premium fitness center with dark interiors, neon lighting, and high-end equipment.",
        size: "3,000 sq.ft",
        client: "Elite Fitness",
        year: "2024",
        features: ["Neon Lighting", "Acoustic Treatment", "Premium Flooring", "Locker Rooms"]
    }
];

export const services = [
    {
        title: "Residential Interiors",
        description: "Complete home interior solutions tailored to your lifestyle and personality.",
        icon: Home,
        href: "/services/residential"
    },
    {
        title: "Modular Kitchens & Wardrobes",
        description: "Ergonomic, stylish, and durable modular solutions customized to your storage needs and cooking style.",
        icon: Key,
        href: "/services/modular"
    },
    {
        title: "Commercial Interiors",
        description: "Office spaces, retail stores, and hospitality projects designed to reflect your brand identity.",
        icon: Briefcase,
        href: "/services/commercial"
    },
    {
        title: "Turnkey Execution",
        description: "End-to-end management from design to handover, ensuring a hassle-free experience.",
        icon: Key,
        href: "/services/turnkey"
    },
    {
        title: "3D Design & Visualization",
        description: "High-quality 3D renders and walkthroughs to help you visualize your space before we build it.",
        icon: PenTool,
        href: "/services/design"
    },
    {
        title: "Renovation & Remodeling",
        description: "Give your old space a new life with our expert renovation services.",
        icon: PaintBucket,
        href: "/services/renovation"
    }
];
