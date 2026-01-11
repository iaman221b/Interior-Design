"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <>
            <Navbar />
            <main className="pt-24 min-h-screen">
                <SectionWrapper className="bg-secondary/20">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-center">Get In Touch</h1>
                    <p className="text-lg md:text-xl text-muted-foreground text-center max-w-3xl mx-auto">
                        Let's discuss your dream project. We are just a message away.
                    </p>
                </SectionWrapper>

                <SectionWrapper>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Info & Map */}
                        <div>
                            <h2 className="text-3xl font-serif font-bold mb-8">Contact Information</h2>
                            <div className="space-y-6 mb-12">
                                <div className="flex items-start space-x-4">
                                    <MapPin className="text-accent mt-1 w-6 h-6" />
                                    <div>
                                        <h3 className="font-bold text-lg">Head Office</h3>
                                        <p className="text-muted-foreground">
                                            123 Design Avenue, Luxury District,<br />
                                            Mumbai, Maharashtra - 400001
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <Phone className="text-accent w-6 h-6" />
                                    <div>
                                        <h3 className="font-bold text-lg">Phone</h3>
                                        <p className="text-muted-foreground">+91 98765 43210</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <Mail className="text-accent w-6 h-6" />
                                    <div>
                                        <h3 className="font-bold text-lg">Email</h3>
                                        <p className="text-muted-foreground">hello@arclume.in</p>
                                    </div>
                                </div>
                            </div>

                            {/* Google Map Placeholder */}
                            <div className="w-full h-[300px] bg-gray-200 rounded-sm overflow-hidden relative">
                                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-secondary">
                                    <MapPin className="mr-2" /> Google Map Placeholder
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-card border border-border p-8 rounded-sm shadow-sm">
                            <h2 className="text-2xl font-serif font-bold mb-6">Send us a Message</h2>
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Name</label>
                                        <input type="text" className="w-full p-3 bg-background border border-input rounded-sm focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Your Name" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Phone</label>
                                        <input type="tel" className="w-full p-3 bg-background border border-input rounded-sm focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Your Phone" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Email</label>
                                    <input type="email" className="w-full p-3 bg-background border border-input rounded-sm focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Your Email" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Service Interested In</label>
                                    <select className="w-full p-3 bg-background border border-input rounded-sm focus:outline-none focus:ring-1 focus:ring-primary">
                                        <option>Residential Interior</option>
                                        <option>Commercial Interior</option>
                                        <option>Modular Kitchen</option>
                                        <option>Renovation</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Message</label>
                                    <textarea className="w-full p-3 bg-background border border-input rounded-sm focus:outline-none focus:ring-1 focus:ring-primary min-h-[120px]" placeholder="Tell us about your project..."></textarea>
                                </div>
                                <Button className="w-full py-6 text-lg">Send Message</Button>
                            </form>
                        </div>
                    </div>
                </SectionWrapper>
            </main>
            <Footer />
        </>
    );
}
