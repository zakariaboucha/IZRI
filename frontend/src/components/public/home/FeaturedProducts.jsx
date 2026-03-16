import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { ShoppingBag, Star, Eye } from "lucide-react";
import useFeaturedProducts from "../../../hooks/useFeaturedProducts";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProducts() {
    const { featuredProducts, loading, error } = useFeaturedProducts();
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        if (featuredProducts.length > 0) {
            const ctx = gsap.context(() => {
                // Header animation
                gsap.from(headerRef.current, {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    },
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                });

                // Cards staggered animation (Premium stagger + ease)
                gsap.from(cardsRef.current, {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    },
                    y: 60,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.15,
                    ease: "power3.out",
                });
            }, sectionRef);

            return () => ctx.revert();
        }
    }, [featuredProducts]);

    const handleCardHover = (e, index) => {
        gsap.to(cardsRef.current[index], {
            y: -15, // Increased lift
            scale: 1.02, // Added hover scale
            rotationX: 2,
            rotationY: e.clientX > window.innerWidth / 2 ? 2 : -2,
            boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.25)", // Better premium shadow
            duration: 0.5,
            ease: "power3.out", // Smoother ease
        });
    };

    const handleCardLeave = (index) => {
        gsap.to(cardsRef.current[index], {
            y: 0,
            scale: 1,
            rotationX: 0,
            rotationY: 0,
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
            duration: 0.5,
            ease: "power3.out",
        });
    };

    return (
        <section ref={sectionRef} className="py-24 bg-gray-50/50 dark:bg-gray-900/50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div ref={headerRef} className="text-center mb-16">
                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
                        Featured Collections
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Discover our premium selection of masterfully crafted eyewear,
                        combining advanced optical technology with timeless design.
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[...Array(4)].map((_, index) => (
                            <div key={index} className="animate-pulse">
                                <div className="bg-gray-200 dark:bg-gray-700 aspect-square rounded-3xl mb-4"></div>
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="text-center py-12">
                        <p className="text-red-600 dark:text-red-400">{error}</p>
                    </div>
                ) : featuredProducts.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 dark:text-gray-400">No featured products available at the moment.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
                        {featuredProducts.slice(0, 4).map((product, index) => (
                            <div
                                key={product.id}
                                ref={(el) => (cardsRef.current[index] = el)}
                                onMouseEnter={(e) => handleCardHover(e, index)}
                                onMouseLeave={() => handleCardLeave(index)}
                                className="group bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm transition-all duration-300 relative flex flex-col h-full transform-style-3d"
                            >
                                <div className="absolute top-4 left-4 z-10 bg-black/80 dark:bg-white/90 backdrop-blur-md text-white dark:text-black text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                                    Featured
                                </div>

                                <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                                    <button className="p-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md text-gray-600 dark:text-gray-300 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/50 hover:text-blue-600 transition-colors shadow-sm opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 duration-300">
                                        <Eye className="w-4 h-4" />
                                    </button>
                                </div>

                                <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-900 p-8 flex items-center justify-center">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="object-contain w-full h-full transform group-hover:scale-110 transition-transform duration-700 mix-blend-multiply dark:mix-blend-normal"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-2xl flex items-center justify-center">
                                            <Eye className="w-12 h-12 text-gray-400" />
                                        </div>
                                    )}
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate pr-2">
                                            {product.name}
                                        </h3>
                                        <div className="flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                            4.8
                                        </div>
                                    </div>

                                    <p className="text-2xl font-semibold text-blue-600 dark:text-cyan-400 mb-6 mt-auto">
                                        ${product.price}
                                    </p>

                                    <Link 
                                        to={`/product/${product.id}`}
                                        className="w-full py-3 px-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white hover:scale-[1.03] transition-all duration-300 flex items-center justify-center gap-2"
                                    >
                                        <ShoppingBag className="w-5 h-5" />
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-16 text-center">
                    <Link
                        to="/shop"
                        className="inline-flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-semibold text-lg hover:underline underline-offset-4 decoration-2"
                    >
                        View All Products
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}

// Ensure ArrowRight is imported globally or locally if missed above
function ArrowRight({ className }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
        </svg>
    );
}
