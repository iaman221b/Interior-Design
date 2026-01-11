import { SectionWrapper } from "@/components/layout/SectionWrapper";

const steps = [
    {
        number: "01",
        title: "Consultation",
        description: "We meet to understand your vision, lifestyle, and requirements."
    },
    {
        number: "02",
        title: "Design Concept",
        description: "Our designers create initial layouts and mood boards for your approval."
    },
    {
        number: "03",
        title: "Visualization",
        description: "Detailed 3D renders help you visualize the final outcome before execution."
    },
    {
        number: "04",
        title: "Execution",
        description: "Our skilled team brings the design to life with precision and quality checks."
    },
    {
        number: "05",
        title: "Handover",
        description: "We deliver your dream space on time, ready for you to move in."
    }
];

export function DesignProcessSteps() {
    return (
        <SectionWrapper>
            <div className="text-center mb-16">
                <span className="text-accent font-medium tracking-widest uppercase mb-2 block">Our Process</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold">How We Work</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-[2.5rem] left-0 w-full h-0.5 bg-border -z-10" />

                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center text-center group">
                        <div className="w-20 h-20 rounded-full bg-background border-2 border-border group-hover:border-accent flex items-center justify-center mb-6 transition-colors duration-300 relative z-10">
                            <span className="text-2xl font-serif font-bold text-muted-foreground group-hover:text-accent transition-colors">
                                {step.number}
                            </span>
                        </div>
                        <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                        <p className="text-sm text-muted-foreground px-2">{step.description}</p>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
}
