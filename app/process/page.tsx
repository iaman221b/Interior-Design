"use client";

import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import NextImage from "next/image";

const steps = [
    {
        number: "01",
        title: "Consultation & Discovery",
        description: "We begin with a deep-dive session to understand your lifestyle, preferences, and budget. Our designers visit the site to assess the space and potential.",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop"
    },
    {
        number: "02",
        title: "Concept & Layout",
        description: "Based on our discussions, we present initial mood boards and 2D layout options. This stage focuses on space planning and defining the design direction.",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1000&auto=format&fit=crop"
    },
    {
        number: "03",
        title: "3D Visualisation",
        description: "See your home come to life with photorealistic 3D renders. We finalized materials, textures, lighting, and furniture details.",
        image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1000&auto=format&fit=crop"
    },
    {
        number: "04",
        title: "Technical Drawings & Material Selection",
        description: "Detailed working drawings are prepared for execution. We guide you through selecting the finest materials from our partner showrooms.",
        image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?q=80&w=1000&auto=format&fit=crop"
    },
    {
        number: "05",
        title: "Execution & Management",
        description: "Our project managers take over to ensure flawless execution. We coordinate with contractors and vendors, keeping you updated every step of the way.",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop"
    },
    {
        number: "06",
        title: "Final Styling & Handover",
        description: "The final touch. We style your space with decor and soft furnishings, clean up, and hand over the keys to your dream home.",
        image: "https://images.unsplash.com/photo-1560448075-bb485b067938?q=80&w=1000&auto=format&fit=crop"
    }
];

export default function ProcessPage() {
    return (
        <>
            <Navbar />
            <main className="pt-24 min-h-screen">
                <SectionWrapper className="bg-secondary/20">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-center">Our Design Process</h1>
                    <p className="text-lg md:text-xl text-muted-foreground text-center max-w-3xl mx-auto">
                        A structured, transparent journey from concept to reality.
                    </p>
                </SectionWrapper>

                <SectionWrapper>
                    <div className="space-y-16 md:space-y-24 relative">
                        {/* Vertical Line */}
                        <div className="hidden md:block absolute top-[50px] left-1/2 w-0.5 h-[90%] bg-border -translate-x-1/2 -z-10" />

                        {steps.map((step, index) => (
                            <div key={index} className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                                <div className="flex-1 w-full text-center md:text-left">
                                    <div className={`flex flex-col ${index % 2 === 1 ? 'md:items-end md:text-right' : 'md:items-start'}`}>
                                        <span className="text-6xl font-serif font-bold text-secondary-foreground/10 mb-2 block">{step.number}</span>
                                        <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                                        <p className="text-muted-foreground text-lg leading-relaxed max-w-md">{step.description}</p>
                                    </div>
                                </div>

                                <div className="relative z-10 w-12 h-12 rounded-full bg-accent border-4 border-background flex-shrink-0 hidden md:block" />

                                <div className="flex-1 w-full">
                                    <div className="relative w-full h-[300px] md:h-[400px] rounded-sm shadow-md overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                                        <NextImage
                                            src={step.image}
                                            alt={step.title}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </SectionWrapper>
                <CTA />
            </main>
            <Footer />
        </>
    );
}
