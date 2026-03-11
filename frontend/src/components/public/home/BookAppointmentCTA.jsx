import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { CalendarCheck, Beaker } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function BookAppointmentCTA() {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const buttonRef = useRef(null);
    const illustrationRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Reveal the CTA banner
            gsap.from(containerRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
            });

            // Stagger text and button
            gsap.from([textRef.current, buttonRef.current], {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                },
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
            });

            // Floating illustration animation
            gsap.to(illustrationRef.current, {
                y: -20,
                rotationZ: 2,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const handleButtonHover = () => {
        gsap.to(buttonRef.current, {
            scale: 1.05,
            boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
            duration: 0.3,
            ease: "power2.out",
        });
    };

    const handleButtonLeave = () => {
        gsap.to(buttonRef.current, {
            scale: 1,
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            duration: 0.3,
            ease: "power2.out",
        });
    };

    return (
        <section className="py-24 px-6 lg:px-8 bg-gray-50/50 dark:bg-gray-900/50">
            <div
                ref={containerRef}
                className="max-w-6xl mx-auto rounded-[3rem] bg-gradient-to-br from-blue-900 via-gray-900 to-black overflow-hidden relative shadow-2xl"
            >
                {/* Abstract shapes for background */}
                <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[70%] bg-blue-600/30 rounded-full blur-[80px]"></div>
                    <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[70%] bg-cyan-600/30 rounded-full blur-[80px]"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-10 md:p-16 lg:p-20 relative z-10 items-center">
                    <div className="text-center lg:text-left">
                        <div ref={textRef}>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                                Prioritize Your <br className="hidden md:block" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                                    Vision Health
                                </span>
                            </h2>
                            <p className="text-lg text-blue-100/80 mb-10 max-w-lg mx-auto lg:mx-0 font-light">
                                Don't wait for your vision to blur. Book a comprehensive eye test today with our clinical experts using industry-leading diagnostic equipment.
                            </p>
                        </div>

                        <div ref={buttonRef} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave} className="inline-block">
                            <Link
                                to="/appointments"
                                className="flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-900 rounded-full font-bold text-lg hover:bg-gray-50 transition-colors"
                            >
                                <CalendarCheck className="w-6 h-6" />
                                Book Your Eye Test
                            </Link>
                        </div>
                    </div>

                    <div
                        ref={illustrationRef}
                        className="hidden lg:flex justify-center items-center h-full perspective-1000"
                    >
                        {/* Using an abstract tech visual instead of a literal machine to keep it clean */}
                        <div className="relative w-64 h-64 transform-style-3d drop-shadow-[0_0_30px_rgba(56,189,248,0.3)]">
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full opacity-20 blur-2xl"></div>
                            <div className="absolute inset-4 border-2 border-white/20 rounded-full border-dashed animate-[spin_20s_linear_infinite]"></div>
                            <div className="absolute inset-10 border border-white/10 rounded-full border-solid animate-[spin_15s_reverse_linear_infinite]"></div>

                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-24 h-24 bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl shadow-2xl flex items-center justify-center rotate-12 transform-gpu">
                                    <Beaker className="w-10 h-10 text-cyan-300" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
