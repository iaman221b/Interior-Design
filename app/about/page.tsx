import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import Image from "next/image";

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main className="pt-24 min-h-screen">
                <SectionWrapper className="bg-secondary/20">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-center">About Arclume</h1>
                    <p className="text-lg md:text-xl text-muted-foreground text-center max-w-3xl mx-auto">
                        Redefining luxury interiors with a blend of innovation, elegance, and timeless design.
                    </p>
                </SectionWrapper>

                <SectionWrapper>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="relative h-[400px] w-full rounded-sm overflow-hidden">
                            <Image
                                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1000&auto=format&fit=crop"
                                alt="Our Story"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl font-serif font-bold mb-6">Our Story</h2>
                            <p className="text-muted-foreground mb-4">
                                Founded in 2015, Arclume Interiors began with a simple mission: to make luxury interior design accessible, transparent, and personalized.
                                We believe that a home is more than just a physical space; it's a reflection of the people who inhabit it.
                            </p>
                            <p className="text-muted-foreground mb-4">
                                Over the last decade, we have grown from a boutique studio in Mumbai to a PAN-India brand, delivering over 500+ homes and 50+ commercial spaces.
                                Our philosophy is rooted in "Design Thinking" — where aesthetics meet functionality.
                            </p>
                            <div className="grid grid-cols-3 gap-6 mt-8 border-t border-border pt-8">
                                <div>
                                    <span className="block text-3xl font-bold text-accent">10+</span>
                                    <span className="text-sm text-muted-foreground">Years Experience</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-bold text-accent">500+</span>
                                    <span className="text-sm text-muted-foreground">Projects Completed</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-bold text-accent">12</span>
                                    <span className="text-sm text-muted-foreground">Cities Served</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>

                <SectionWrapper className="bg-secondary/10">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl font-serif font-bold mb-8">Our Vision & Mission</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                            <div className="p-8 bg-background border border-border">
                                <h3 className="font-bold text-xl mb-3">Our Vision</h3>
                                <p className="text-muted-foreground">
                                    To be India's most trusted and admired interior design brand, setting global standards in creativity and execution.
                                </p>
                            </div>
                            <div className="p-8 bg-background border border-border">
                                <h3 className="font-bold text-xl mb-3">Our Mission</h3>
                                <p className="text-muted-foreground">
                                    To deliver joyful living experiences through personalized design, leveraging technology and craftsmanship.
                                </p>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>
                <CTA />
            </main>
            <Footer />
        </>
    );
}
