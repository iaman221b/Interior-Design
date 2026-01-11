import { Hero } from "@/components/sections/Hero";
import { OverviewServices } from "@/components/sections/OverviewServices";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { DesignProcessSteps } from "@/components/sections/DesignProcessSteps";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { CTA } from "@/components/sections/CTA";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <OverviewServices />
        <WhyChooseUs />
        <FeaturedProjects />
        <DesignProcessSteps />
        <TestimonialsCarousel />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
