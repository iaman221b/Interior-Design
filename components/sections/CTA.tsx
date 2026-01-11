import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import Link from "next/link";

export function CTA() {
    return (
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
            {/* Abstract background element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform translate-x-1/2" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10 text-center">
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Ready to Transform Your Space?</h2>
                <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                    Book a free consultation with our design experts and take the first step towards your dream home.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact">
                        <Button size="lg" className="bg-white text-primary hover:bg-gray-100 w-full sm:w-auto text-lg px-8">
                            Book Free Consultation
                        </Button>
                    </Link>
                    <Link href="/services">
                        <Button size="lg" variant="outline" className="text-white border-white hover:bg-primary-foreground/10 hover:text-white w-full sm:w-auto text-lg px-8">
                            Explore Services
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
