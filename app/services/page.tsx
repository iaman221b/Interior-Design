import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Home, Briefcase, Key, PaintBucket, PenTool, Sofa } from "lucide-react";

const allServices = [
    {
        title: "Residential Interiors",
        description: "From cozy apartments to sprawling villas, we design homes that tell your story. Living rooms, bedrooms, kid's rooms, and more.",
        icon: Home,
        href: "/services/residential"
    },
    {
        title: "Modular Kitchens & Wardrobes",
        description: "Ergonomic, stylish, and durable modular solutions customized to your storage needs and cooking style.",
        icon: Key, // Using Key as placeholder or maybe another icon like 'Grid' if available. Key represents Turnkey usually but fine here.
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
        description: "Complete project management including civil work, electrical, plumbing, false ceiling, and flooring.",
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

export default function ServicesPage() {
    return (
        <>
            <Navbar />
            <main className="pt-24 min-h-screen">
                <SectionWrapper className="bg-secondary/20">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-center">Our Services</h1>
                    <p className="text-lg md:text-xl text-muted-foreground text-center max-w-3xl mx-auto">
                        Comprehensive interior design and execution solutions tailored to your unique requirements.
                    </p>
                </SectionWrapper>

                <SectionWrapper>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {allServices.map((service, index) => (
                            <ServiceCard key={index} {...service} />
                        ))}
                    </div>
                </SectionWrapper>

                <SectionWrapper className="bg-secondary/10">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif font-bold mb-4">Why Our Services Stand Out</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-4">
                        <div>
                            <h3 className="font-bold text-xl mb-2">Personalized Approach</h3>
                            <p className="text-muted-foreground">Every design is custom-made to fit your specific needs and preferences.</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-xl mb-2">Premium Quality</h3>
                            <p className="text-muted-foreground">We use only the best materials and finishings for a long-lasting result.</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-xl mb-2">Warranty Protection</h3>
                            <p className="text-muted-foreground">Enjoy peace of mind with up to 10 years of warranty on our products.</p>
                        </div>
                    </div>
                </SectionWrapper>
                <CTA />
            </main>
            <Footer />
        </>
    );
}
