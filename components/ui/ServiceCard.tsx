import { LucideIcon, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    href: string;
}

export function ServiceCard({ title, description, icon: Icon, href }: ServiceCardProps) {
    return (
        <div className="group p-8 border border-border bg-card hover:bg-muted/50 transition-all duration-300 rounded-none flex flex-col h-full">
            <div className="mb-6 mx-auto md:mx-0 p-4 bg-secondary inline-block rounded-full group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3 text-center md:text-left">{title}</h3>
            <p className="text-muted-foreground mb-6 flex-grow text-center md:text-left">{description}</p>
            <Link
                href={href}
                className="inline-flex items-center justify-center md:justify-start text-sm font-medium text-primary hover:text-accent transition-colors mt-auto group-hover:translate-x-1 duration-300"
            >
                Learn More <ArrowRight size={16} className="ml-2" />
            </Link>
        </div>
    );
}
