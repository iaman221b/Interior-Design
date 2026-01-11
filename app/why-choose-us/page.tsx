import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import { WhyChooseUs as WhyChooseUsSection } from "@/components/sections/WhyChooseUs";

export default function WhyChooseUsPage() {
    return (
        <>
            <Navbar />
            <main className="pt-24 min-h-screen">
                <SectionWrapper className="bg-secondary/20">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-center">Why Choose Arclume</h1>
                    <p className="text-lg md:text-xl text-muted-foreground text-center max-w-3xl mx-auto">
                        Excellence is not just a promise; it's our habit.
                    </p>
                </SectionWrapper>

                {/* Reusing the section which is quite comprehensive */}
                <WhyChooseUsSection />

                <SectionWrapper className="bg-secondary/10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-serif font-bold mb-8">Our Guarantee</h2>
                        <p className="text-lg text-muted-foreground mb-6">
                            We stand by our work. Every Arclume home comes with a 10-year warranty on modular products and a 1-year service warranty on execution.
                            We believe in building relationships that last longer than just the project duration.
                        </p>
                    </div>
                </SectionWrapper>
                <CTA />
            </main>
            <Footer />
        </>
    );
}
