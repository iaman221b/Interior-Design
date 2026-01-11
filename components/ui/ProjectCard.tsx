import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
    title: string;
    category: string;
    image: string;
    href?: string;
    slug?: string;
}

export function ProjectCard({ title, category, image, href, slug }: ProjectCardProps) {
    // Determine link target: prefer href if given, otherwise construct from slug
    const linkTarget = href || (slug ? `/projects/${slug}` : "#");

    return (
        <Link href={linkTarget} className="group block relative overflow-hidden aspect-[4/3] md:aspect-[3/4] lg:aspect-[4/3] rounded-sm">
            <Image
                src={image}
                alt={title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <span className="text-sm font-medium uppercase tracking-wider text-accent border-b border-accent pb-1 mb-2 inline-block">{category}</span>
                </div>
                <div className="flex justify-between items-end">
                    <h3 className="text-2xl font-serif font-bold">{title}</h3>
                    <div className="bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
                        <ArrowUpRight size={20} />
                    </div>
                </div>
            </div>
        </Link>
    );
}
