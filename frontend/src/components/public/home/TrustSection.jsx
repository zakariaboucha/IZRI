import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Glasses, Star, Stethoscope, Microscope } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
    {
        id: 1,
        icon: Glasses,
        value: "12,000+",
        label: "Glasses Sold",
        color: "text-blue-500",
        bg: "bg-blue-500/10",
    },
    {
        id: 2,
        icon: Star,
        value: "4.9",
        label: "Customer Rating",
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
    },
    {
        id: 3,
        icon: Stethoscope,
        value: "15+",
        label: "Certified Specialists",
        color: "text-cyan-500",
        bg: "bg-cyan-500/10",
    },
    {
        id: 4,
        icon: Microscope,
        value: "100%",
        label: "Advanced Equipment",
        color: "text-purple-500",
        bg: "bg-purple-500/10",
    },
];

export default function TrustSection() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered fade and slide-in for cards
            gsap.from(cardsRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-16 bg-white dark:bg-gray-900 relative z-20"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={stat.id}
                                ref={(el) => (cardsRef.current[index] = el)}
                                className="group relative bg-gray-50/50 dark:bg-gray-800/40 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                            >
                                {/* Hover gradient background effect */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-transparent to-blue-500/5 pointer-events-none"></div>

                                <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                                    <div className={`p-4 rounded-full ${stat.bg} ${stat.color} mb-2 transform group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                                        {stat.value}
                                    </h3>
                                    <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 font-medium">
                                        {stat.label}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
