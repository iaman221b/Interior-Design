import { projects, Project } from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CTA } from "@/components/sections/CTA";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, User, Maximize } from "lucide-react";

export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen flex items-center justify-center pt-24">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                        <Link href="/projects">
                            <Button>Back to Projects</Button>
                        </Link>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen">
                {/* Project Hero */}
                <div className="relative h-[60vh] md:h-[80vh] w-full">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute inset-0 flex flex-col justify-end pb-12 md:pb-24 container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl text-white">
                        <Link href="/projects" className="inline-flex items-center text-sm mb-6 hover:text-accent transition-colors w-fit">
                            <ArrowLeft size={16} className="mr-2" /> Back to Projects
                        </Link>
                        <span className="text-accent uppercase tracking-widest font-medium mb-2">{project.category}</span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6">{project.title}</h1>
                        <div className="flex items-center space-x-2 text-lg">
                            <MapPin size={20} className="text-accent" />
                            <span>{project.location}</span>
                        </div>
                    </div>
                </div>

                {/* Project Details */}
                <SectionWrapper>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
                        {/* Info Sidebar */}
                        <div className="lg:col-span-1 space-y-8">
                            <div>
                                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Client</h3>
                                <p className="text-xl font-serif">{project.client}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Year</h3>
                                <p className="text-xl font-serif">{project.year}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Size</h3>
                                <p className="text-xl font-serif">{project.size}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Key Features</h3>
                                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                    {project.features.map((feature, i) => (
                                        <li key={i}>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            <h2 className="text-3xl font-serif font-bold mb-6">About the Project</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                {project.description}
                            </p>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Every detail was meticulously planned to ensure a perfect balance of aesthetics and functionality.
                                From the choice of materials to the lighting design, the goal was to create a space that feels both luxurious and inviting.
                            </p>
                        </div>
                    </div>
                </SectionWrapper>

                {/* Gallery */}
                <section className="py-12 bg-secondary/20">
                    <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                        <h2 className="text-3xl font-serif font-bold mb-12 text-center">Project Gallery</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                            {project.gallery.map((img, index) => (
                                <div key={index} className={`relative h-[300px] md:h-[400px] w-full rounded-sm overflow-hidden ${index === 0 ? 'md:col-span-2 md:h-[500px]' : ''}`}>
                                    <Image
                                        src={img}
                                        alt={`${project.title} - Image ${index + 1}`}
                                        fill
                                        className="object-cover hover:scale-105 transition-transform duration-700"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <CTA />
            </main>
            <Footer />
        </>
    );
}
