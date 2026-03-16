import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, ArrowRight, Loader2 } from "lucide-react";
import api from "../../../api/axios";
import toast from "react-hot-toast";

gsap.registerPlugin(ScrollTrigger);

export default function SpecialOffer() {
    const containerRef = useRef(null);
    const contentRef = useRef(null);
    const inputRef = useRef(null);
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Banner slide up
            gsap.from(containerRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                },
                y: 60,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
            });

            // Content pop
            gsap.from(contentRef.current.children, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                },
                scale: 0.9,
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "back.out(1.5)",
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const handleInputFocus = () => {
        gsap.to(inputRef.current, {
            scale: 1.02,
            boxShadow: "0 0 0 4px rgba(59, 130, 246, 0.3)",
            duration: 0.3,
            ease: "power2.out",
        });
    };

    const handleInputBlur = () => {
        gsap.to(inputRef.current, {
            scale: 1,
            boxShadow: "none",
            duration: 0.3,
            ease: "power2.out",
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        try {
            const response = await api.post("/api/newsletter/subscribe", { email });
            toast.success(response.data.message || "Successfully subscribed! Check your email for your 10% discount.");
            setEmail("");
        } catch (error) {
            if (error.response?.status === 429) {
                toast.error("Rate limit exceeded. Please try again later.");
            } else {
                toast.error(error.response?.data?.message || "This email is already subscribed.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-24 px-6 lg:px-8 bg-white dark:bg-gray-900">
            <div
                ref={containerRef}
                className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 p-1 relative overflow-hidden shadow-2xl"
            >
                {/* Animated background gradient layer */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 opacity-50 blur-xl animate-pulse mix-blend-overlay"></div>

                <div className="bg-white dark:bg-gray-900 rounded-[2.85rem] p-10 md:p-16 relative z-10 flex flex-col items-center text-center">
                    <div ref={contentRef} className="w-full max-w-2xl">
                        <div className="inline-flex items-center justify-center p-3 bg-blue-50 dark:bg-blue-900/30 rounded-full mb-6 text-blue-600 dark:text-cyan-400">
                            <Mail className="w-8 h-8" />
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                            Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">10% Off</span> Your First Pair
                        </h2>

                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
                            Subscribe to our newsletter for exclusive offers, early access to new collections, and eye health tips.
                        </p>

                        <form
                            className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto w-full"
                            onSubmit={handleSubmit}
                        >
                            <div
                                ref={inputRef}
                                className="flex-1 relative rounded-full overflow-hidden bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                            >
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    className="w-full h-full px-6 py-4 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400"
                                    onFocus={handleInputFocus}
                                    onBlur={handleInputBlur}
                                    required
                                    disabled={loading}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center justify-between shadow-lg shadow-blue-500/30 disabled:opacity-75 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        Subscribing...
                                        <Loader2 className="ml-2 w-5 h-5 animate-spin" />
                                    </>
                                ) : (
                                    <>
                                        Subscribe
                                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                        <p className="text-xs text-gray-500 mt-4">
                            By subscribing, you agree to our Terms of Service and Privacy Policy. Unsubscribe anytime.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
