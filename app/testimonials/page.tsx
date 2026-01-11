import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import { TestimonialCard } from "@/components/ui/TestimonialCard";

const testimonials = [
    {
        name: "Aditi Rao",
        role: "Homeowner, Bandra",
        content: "Arclume transformed our apartment into a dream home. The attention to detail and premium finish is unmatched. Highly recommended!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    {
        name: "Rajesh Malhotra",
        role: "CEO, TechSolutions",
        content: "We hired Arclume for our new office in Bangalore. They delivered a workspace that perfectly balances modern aesthetics with functionality.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
    },
    {
        name: "Sneha & Vikram",
        role: "Villa Owners, Goa",
        content: "The turnkey execution was flawless. Being in a different city, we were worried about monitoring, but their updates were transparent and timely.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
    },
    {
        name: "Priya Sharma",
        role: "Apartment, Mumbai",
        content: "I absolutely loved working with the design team. They listened to my ideas and elevated them to something I couldn't have imagined.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
    },
    {
        name: "Amit Patel",
        role: "Restaurant Owner, Pune",
        content: "Our restaurant's ambiance is the talk of the town, thanks to Arclume. They captured the vibe perfectly.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
        name: "Meera Fernandez",
        role: "Homeowner, Kochi",
        content: "Professionalism at its best. Delivered on time and within budget. The 3D designs were exactly what we got in reality.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
    }
];

export default function TestimonialsPage() {
    return (
        <>
            <Navbar />
            <main className="pt-24 min-h-screen">
                <SectionWrapper className="bg-secondary/20">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-center">Client Stories</h1>
                    <p className="text-lg md:text-xl text-muted-foreground text-center max-w-3xl mx-auto">
                        Read what our happy clients have to say about their journey with Arclume.
                    </p>
                </SectionWrapper>

                <SectionWrapper>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <TestimonialCard key={index} {...testimonial} />
                        ))}
                    </div>
                </SectionWrapper>
                <CTA />
            </main>
            <Footer />
        </>
    );
}
