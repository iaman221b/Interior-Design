import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CheckCircle2, Clock, BadgeIndianRupee, ShieldCheck } from "lucide-react";
import Image from "next/image";

const benefits = [
    {
        icon: BadgeIndianRupee,
        title: "Transparent Pricing",
        description: "No hidden costs. We provide detailed estimates and stick to the budget."
    },
    {
        icon: ShieldCheck,
        title: "Quality Materials",
        description: "We use only premium, branded materials backed by manufacturer warranties."
    },
    {
        icon: Clock,
        title: "On-Time Delivery",
        description: "We respect your time. Our project management ensures 45-day guaranteed delivery."
    },
    {
        icon: CheckCircle2,
        title: "Expert Team",
        description: "Designers with 10+ years of experience leading your project execution."
    }
];

export function WhyChooseUs() {
    return (
        <SectionWrapper>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="relative h-[400px] lg:h-[500px] w-full bg-gray-200 overflow-hidden rounded-sm order-2 lg:order-1">
                    <Image
                        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop"
                        alt="Why Choose Arclume"
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                </div>

                <div className="order-1 lg:order-2">
                    <span className="text-accent font-medium tracking-widest uppercase mb-2 block">Why Arclume</span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Experience the Arclume Difference</h2>
                    <p className="text-muted-foreground text-lg mb-8">
                        We don't just design spaces; we curate lifestyles. Our commitment to excellence sets us apart in the crowded interior design market.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            return (
                                <div key={index} className="flex flex-col">
                                    <div className="mb-4 text-primary bg-secondary/50 p-3 w-fit rounded-full">
                                        <Icon size={24} />
                                    </div>
                                    <h3 className="font-serif font-bold text-lg mb-2">{benefit.title}</h3>
                                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
