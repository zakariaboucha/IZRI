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
                y: -50,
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
                )
                .from(
                    imageContainerRef.current,
                    {
                        x: 50,
                        opacity: 0,
                        duration: 1.2,
                    },
                    "-=1"
                );

            // Continuous floating animation for glasses (Premium yoyo + ease)
            gsap.to(glassesRef.current, {
                y: -25,
                rotationZ: 3,
                rotationY: -8,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "power2.inOut",
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    // Hover parallax effect for the right side
    const handleMouseMove = (e) => {
        if (!imageContainerRef.current) return;
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        // Calculate mouse position relative to center (-1 to 1)
        const xPos = (clientX / innerWidth - 0.5) * 2;
        const yPos = (clientY / innerHeight - 0.5) * 2;

        gsap.to(glassesRef.current, {
            x: xPos * -20,
            y: yPos * -20,
            rotationY: xPos * 10,
            rotationX: yPos * -10,
            duration: 1,
            ease: "power2.out",
        });
    };

    const handleMouseLeave = () => {
        gsap.to(glassesRef.current, {
            x: 0,
            y: 0,
            rotationY: 0,
            rotationX: 0,
            duration: 1,
            ease: "power2.out",
        });
    };

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen flex items-center pt-28 pb-12 overflow-hidden bg-gradient-to-br from-white via-blue-50/50 to-white dark:from-gray-900 dark:via-gray-900 dark:to-gray-800"
        >
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-400/20 mix-blend-multiply filter blur-[100px] animate-blob"></div>
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 mix-blend-multiply filter blur-[100px] animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[-20%] left-[20%] w-[40%] h-[40%] rounded-full bg-purple-400/20 mix-blend-multiply filter blur-[100px] animate-blob animation-delay-4000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    {/* Left Content */}
                    <div className="text-center lg:text-left z-10">
                        <h1
                            ref={headlineRef}
                            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight"
                        >
                            See the World{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                                Clearly
                            </span>
                        </h1>
                        <p
                            ref={subheadRef}
                            className="mt-4 text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 font-light mb-10"
                        >
                            Premium eyewear and professional eye care designed for modern
                            lifestyles. Experience visionary design.
                        </p>

                        <div
                            ref={buttonsRef}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <Link
                                to="/products"
                                className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 overflow-hidden"
                            >
                                <div className="absolute inset-0 h-full w-0 bg-white/20 transition-all duration-300 ease-out group-hover:w-full"></div>
                                <span className="relative flex items-center gap-2">
                                    Shop Glasses
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>
                            <Link
                                to="/appointments"
                                className="group inline-flex items-center justify-center px-8 py-4 font-semibold text-gray-900 bg-white/80 dark:bg-gray-800/80 dark:text-white backdrop-blur-md transition-all duration-300 border border-gray-200 dark:border-gray-700 rounded-full hover:bg-white dark:hover:bg-gray-700 hover:shadow-lg hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-gray-200"
                            >
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-blue-500" />
                                    Book Eye Test
                                </span>
                            </Link>
                        </div>
                    </div>

                    {/* Right Content - 3D Floating Area */}
                    <div
                        className="relative h-[400px] lg:h-[600px] w-full flex items-center justify-center perspective-1000 z-10"
                        ref={imageContainerRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        {/* Glassmorphism backing card */}
                        <div className="absolute w-[80%] h-[80%] rounded-[3rem] bg-white/10 dark:bg-black/10 backdrop-blur-2xl border border-white/20 shadow-2xl rotate-6 transform-gpu transition-transform duration-700"></div>

                        <div
                            ref={glassesRef}
                            className="relative w-full h-full flex items-center justify-center transform-style-3d drop-shadow-2xl"
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3"
                                alt="Premium Glasses"
                                className="w-4/5 object-contain filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.3)] pointer-events-none"
                            />
                            {/* Subtle tech overlays */}
                            <div className="absolute top-[20%] right-[10%] bg-white/80 dark:bg-gray-800/80 backdrop-blur-md text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-white/20 text-gray-800 dark:text-white transform translate-z-12 hover:scale-110 transition-transform cursor-default">
                                Anti-Reflective
                            </div>
                            <div className="absolute bottom-[30%] left-[5%] bg-blue-600/90 backdrop-blur-md text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-white/20 text-white transform translate-z-12 hover:scale-110 transition-transform cursor-default">
                                Blue Light Filter
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
