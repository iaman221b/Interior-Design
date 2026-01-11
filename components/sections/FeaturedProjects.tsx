import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const projects = [
    {
        title: "Luxury Villa, Alibaug",
        category: "Residential",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
        href: "/projects/villa-alibaug"
    },
    {
        title: "Modern Penthouse, Mumbai",
        category: "Apartment",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2000&auto=format&fit=crop",
        href: "/projects/penthouse-mumbai"
    },
    {
        title: "Tech Hub Office, Bangalore",
        category: "Commercial",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
        href: "/projects/tech-hub"
    },
    {
        title: "Minimalist Kitchen, Delhi",
        category: "Kitchen",
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2000&auto=format&fit=crop",
        href: "/projects/kitchen-delhi"
    }
];

export function FeaturedProjects() {
    return (
        <SectionWrapper>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div className="max-w-2xl">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Featured Projects</h2>
                    <p className="text-muted-foreground text-lg">
                        Explore our portfolio of award-winning residential and commercial spaces across India.
                    </p>
                </div>
                <Link href="/projects" className="hidden md:block">
                    <Button variant="outline">View All Projects</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                ))}
            </div>

            <div className="mt-12 text-center md:hidden">
                <Link href="/projects">
                    <Button variant="outline" className="w-full">View All Projects</Button>
                </Link>
            </div>
        </SectionWrapper>
    );
}
