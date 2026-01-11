"use client";

import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
    }
];

export function TestimonialsCarousel() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = direction === 'left' ? -400 : 400;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <SectionWrapper className="bg-secondary/20">
            <div className="flex justify-between items-end mb-12">
                <div className="max-w-2xl">
                    <span className="text-accent font-medium tracking-widest uppercase mb-2 block">Testimonials</span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold">What Our Clients Say</h2>
                </div>
                <div className="hidden md:flex gap-2">
                    <button onClick={() => scroll('left')} className="p-3 rounded-full border border-border hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Scroll left">
                        <ChevronLeft size={20} />
                    </button>
                    <button onClick={() => scroll('right')} className="p-3 rounded-full border border-border hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Scroll right">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="min-w-[300px] md:min-w-[400px] snap-center">
                        <TestimonialCard {...testimonial} />
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
}
