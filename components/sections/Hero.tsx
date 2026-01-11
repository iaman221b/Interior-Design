"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
                    alt="Luxury Interior"
                    fill
                    className="object-cover grayscale-[20%]"
                    priority
                />
                <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay */}
            </div>

            <div className="container relative z-20 px-4 md:px-6 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif mb-6 tracking-tight drop-shadow-lg">
                        Arclume Interiors
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    <p className="text-lg md:text-xl lg:text-2xl text-gray-100 mb-8 max-w-2xl mx-auto font-light drop-shadow-md">
                        Crafting luxurious, personalized sanctuaries that reflect your unique essence.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link href="/contact">
                        <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 rounded-none shadow-lg hover:shadow-xl transition-all">
                            Book Free Consultation
                        </Button>
                    </Link>
                    <Link href="/projects">
                        <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 rounded-none bg-transparent text-white border-white hover:bg-white hover:text-black hover:border-white shadow-lg">
                            View Portfolio
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
