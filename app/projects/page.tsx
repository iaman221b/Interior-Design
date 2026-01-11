"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/button";
import { CTA } from "@/components/sections/CTA";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";

const categories = ["All", "Residential", "Commercial", "Office", "Kitchen", "Bedroom", "Villa", "Apartment"];

export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <>
            <Navbar />
            <main className="pt-24 min-h-screen">
                <SectionWrapper className="bg-secondary/20">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-center">Our Projects</h1>
                    <p className="text-lg md:text-xl text-muted-foreground text-center max-w-3xl mx-auto">
                        A showcase of our finest work, delivering luxury and comfort across India.
                    </p>
                </SectionWrapper>

                <SectionWrapper>
                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                variant={activeCategory === category ? "default" : "outline"}
                                onClick={() => setActiveCategory(category)}
                                className="rounded-full px-6"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredProjects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ProjectCard {...project} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredProjects.length === 0 && (
                        <div className="text-center py-12 text-muted-foreground">
                            No projects found in this category.
                        </div>
                    )}
                </SectionWrapper>
                <CTA />
            </main>
            <Footer />
        </>
    );
}
