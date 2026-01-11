import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Home, Briefcase, Key, PaintBucket } from "lucide-react";

const services = [
    {
        title: "Residential Interiors",
        description: "Complete home interior solutions tailored to your lifestyle and personality.",
        icon: Home,
        href: "/services/residential"
    },
    {
        title: "Commercial Spaces",
        description: "Functional and inspiring office designs that enhance productivity and brand image.",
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
        title: "Renovation",
        description: "Transform existing spaces into modern, efficient, and beautiful environments.",
        icon: PaintBucket,
        href: "/services/renovation"
    }
];

export function OverviewServices() {
    return (
        <SectionWrapper className="bg-secondary/30">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-accent font-medium tracking-widest uppercase mb-2 block">What We Do</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Comprehensive Design Solutions</h2>
                <p className="text-muted-foreground text-lg">
                    We combine aesthetics with functionality to deliver exceptional interior experiences.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {services.map((service, index) => (
                    <ServiceCard key={index} {...service} />
                ))}
            </div>
        </SectionWrapper>
    );
}
