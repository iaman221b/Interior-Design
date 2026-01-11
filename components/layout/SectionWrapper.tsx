import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionWrapperProps {
    children: ReactNode;
    className?: string; // Additional classes
    id?: string;
}

export function SectionWrapper({ children, className, id }: SectionWrapperProps) {
    return (
        <section id={id} className={cn("py-16 md:py-24", className)}>
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {children}
            </div>
        </section>
    );
}
