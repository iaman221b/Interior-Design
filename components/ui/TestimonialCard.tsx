import { Star } from "lucide-react";
import Image from "next/image";

interface TestimonialCardProps {
    name: string;
    role?: string;
    content: string;
    rating?: number;
    image?: string;
}

export function TestimonialCard({ name, role, content, rating = 5, image }: TestimonialCardProps) {
    return (
        <div className="bg-card border border-border p-8 rounded-none relative h-full flex flex-col">
            <div className="flex gap-1 mb-4 text-accent">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < rating ? "currentColor" : "none"} className={i < rating ? "text-accent" : "text-muted"} />
                ))}
            </div>
            <p className="text-foreground italic font-light mb-6 leading-relaxed flex-grow">"{content}"</p>
            <div className="flex items-center gap-4 mt-auto">
                {image && (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                        <Image
                            src={image}
                            alt={name}
                            fill
                            className="object-cover"
                            sizes="48px"
                        />
                    </div>
                )}
                <div>
                    <h4 className="font-serif font-bold text-lg">{name}</h4>
                    {role && <p className="text-sm text-muted-foreground">{role}</p>}
                </div>
            </div>
        </div>
    );
}
