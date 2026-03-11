import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Zap, Clock, ShieldCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        title: "Certified Specialists",
        description: "Our team includes board-certified optometrists and experienced optical dispensers.",
        icon: Award,
        color: "from-blue-500 to-cyan-400",
    },
    {
        title: "Premium Lenses",
        description: "We use only top-tier lens materials with advanced anti-reflective and scratch-resistant coatings.",
        icon: Zap,
        color: "from-purple-500 to-indigo-400",
    },
    {
        title: "Fast Appointments",
        description: "Seamless online booking system with minimal wait times when you visit our clinic.",
        icon: Clock,
        color: "from-emerald-500 to-teal-400",
    },
    {
        title: "Guaranteed Quality",
        description: "Comprehensive warranties on all frames and lenses ensuring long-term peace of mind.",
        icon: ShieldCheck,
        color: "from-orange-500 to-yellow-400",
    },
];

export default function WhyChooseUs() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered fade-up for features
            gsap.from(cardsRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
                        The Optique Difference
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        We blend healthcare and premium retail to offer an unparalleled eye care experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                ref={(el) => (cardsRef.current[index] = el)}
                                className="group p-8 rounded-3xl bg-white dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700/50 text-center relative overflow-hidden"
                            >
                                {/* Minimal top border gradient highlight */}
                                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                                <div className="relative z-10">
                                    <div className="mx-auto w-16 h-16 mb-6 rounded-2xl bg-gray-50 dark:bg-gray-700/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <Icon className="w-8 h-8 text-gray-700 dark:text-gray-300 group-hover:text-blue-500 dark:group-hover:text-cyan-400 transition-colors duration-300" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">
                                        {feature.description}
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
