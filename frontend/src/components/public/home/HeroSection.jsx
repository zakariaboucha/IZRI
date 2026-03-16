import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

export default function HeroSection() {
    const heroRef = useRef(null);
    const headlineRef = useRef(null);
    const subheadRef = useRef(null);
    const buttonsRef = useRef(null);
    const imageContainerRef = useRef(null);
    const glassesRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            // Initial fade-in animations
            tl.from(headlineRef.current, {
                y: 30,
                opacity: 0,
                duration: 1.2,
            })
                .from(
                    subheadRef.current,
                    {
                        y: 30,
                        opacity: 0,
                        duration: 1,
                    },
                    "-=0.8"
                )
                .from(
                    buttonsRef.current.children,
                    {
                        scale: 0.8,
                        opacity: 0,
                        y: 20,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: "back.out(1.7)",
                    },
                    "-=0.6"
                );
        }, heroRef);

        return () => ctx.revert();
    }, []);



    return (
        <section
            ref={heroRef}
            className="relative min-h-screen flex items-center justify-center pt-28 pb-12 overflow-hidden"
        >
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="/hero/heropage.jpg" 
                    alt="Hero Background" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 dark:bg-black/70"></div>
                
                {/* Subtle animated blobs */}
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-400/20 mix-blend-screen filter blur-[100px] animate-blob transition-colors"></div>
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000 transition-colors"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full text-center">
                <div className="max-w-4xl mx-auto">
                    {/* Content */}
                    <div className="z-10">
                        <h1
                            ref={headlineRef}
                            className="text-5xl md:text-6xl lg:text-8xl font-extrabold tracking-tight text-white mb-6 leading-tight"
                        >
                            See the World{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                                Clearly
                            </span>
                        </h1>
                        <p
                            ref={subheadRef}
                            className="mt-4 text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light mb-10"
                        >
                            Premium eyewear and professional eye care designed for modern
                            lifestyles. Experience visionary design.
                        </p>

                        <div
                            ref={buttonsRef}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link
                                to="/shop"
                                className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-700 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] focus:outline-none focus:ring-2 focus:ring-blue-500 overflow-hidden"
                            >
                                <span className="relative flex items-center gap-2">
                                    Shop Glasses
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>
                            <Link
                                to="/appointments"
                                className="group inline-flex items-center justify-center px-10 py-4 font-bold text-white bg-white/10 backdrop-blur-md transition-all duration-300 border border-white/30 rounded-full hover:bg-white hover:text-blue-600 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-white"
                            >
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5" />
                                    Book Eye Test
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
