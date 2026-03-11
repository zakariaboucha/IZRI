import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { Eye, Stethoscope, Microscope, MonitorSmartphone, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        id: 1,
        title: "Comprehensive Vision Test",
        description: "A complete assessment of your visual acuity and prescription needs using state-of-the-art digital phoropters.",
        icon: Eye,
        delay: 0,
    },
    {
        id: 2,
        title: "Advanced Eye Health Check",
        description: "Deep screening for glaucoma, macular degeneration, and other conditions using OCT 3D scanning technology.",
        icon: Stethoscope,
        delay: 0.2,
    },
    {
        id: 3,
        title: "Contact Lens Fitting",
        description: "Precise corneal mapping to find the perfect contact lenses for your eyes, including specialty fits.",
        icon: Microscope,
        delay: 0.4,
    },
    {
        id: 4,
        title: "Digital Eye Strain Test",
        description: "Specialized assessment for computer vision syndrome, providing tailored solutions for screen fatigue.",
        icon: MonitorSmartphone,
        delay: 0.6,
    },
];

export default function EyeTestServices() {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header Animation
            gsap.from(headerRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
            });

            // Cards slide in animation (Premium stagger + ease)
            cardsRef.current.forEach((card, index) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                    x: index % 2 === 0 ? -100 : 100, // Slide from left for evens, right for odds
                    opacity: 0,
                    duration: 1.2,
                    ease: "back.out(1.2)",
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 bg-white dark:bg-gray-900 relative overflow-hidden">
            {/* Background ambient light */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
                        Professional Eye Care
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Beyond premium eyewear, we provide clinical-grade eye examinations
                        using the latest diagnostic imaging technology.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={service.id}
                                ref={(el) => (cardsRef.current[index] = el)}
                                className="group p-8 rounded-3xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 hover:bg-white dark:hover:bg-gray-800 flex flex-col sm:flex-row gap-6 items-start"
                            >
                                <div className="p-4 rounded-2xl bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-cyan-400 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 flex-shrink-0">
                                    <Icon className="w-8 h-8" />
                                </div>

                                <div className="flex-1 flex flex-col h-full">
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">
                                        {service.description}
                                    </p>

                                    <Link
                                        to="/appointments"
                                        className="inline-flex items-center text-blue-600 dark:text-cyan-400 font-medium group/link mt-auto w-fit"
                                    >
                                        <span>Book Appointment</span>
                                        <ArrowRight className="ml-2 w-4 h-4 transform group-hover/link:translate-x-2 transition-transform duration-300" />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
