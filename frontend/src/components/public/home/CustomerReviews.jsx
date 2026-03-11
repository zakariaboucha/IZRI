import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Verified Customer",
        rating: 5,
        text: "The most seamless experience I've ever had getting new glasses. The eye exam was thorough, and the frames are stunning and lightweight.",
        avatar: "https://i.pravatar.cc/150?img=47",
    },
    {
        id: 2,
        name: "David Chen",
        role: "Verified Customer",
        rating: 5,
        text: "Incredible attention to detail. The 3D scan ensured a perfect fit for my progressive lenses. I've never seen clearer.",
        avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        role: "Verified Customer",
        rating: 5,
        text: "The selection of premium frames is unmatched. The customer service team helped me find the perfect pair for my face shape.",
        avatar: "https://i.pravatar.cc/150?img=5",
    },
];

export default function CustomerReviews() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered fade and slide for review cards (Premium stagger + ease)
            gsap.from(cardsRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
                y: 60,
                opacity: 0,
                rotationX: 10,
                duration: 1.2,
                stagger: 0.2,
                ease: "back.out(1.2)",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleCardHover = (index) => {
        gsap.to(cardsRef.current[index], {
            y: -15, // Increased lift
            scale: 1.03, // Added scale
            boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.25)", // Premium colored shadow
            duration: 0.5,
            ease: "power3.out",
        });
    };

    const handleCardLeave = (index) => {
        gsap.to(cardsRef.current[index], {
            y: 0,
            scale: 1,
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
            duration: 0.5,
            ease: "power3.out",
        });
    };

    return (
        <section ref={sectionRef} className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
            {/* Decorative background blurs */}
            <div className="absolute top-[20%] right-[10%] w-[30%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[20%] left-[10%] w-[30%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
                        Hear From Our Clients
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Thousands experience the Optique standard every month.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-1000">
                    {reviews.map((review, index) => (
                        <div
                            key={review.id}
                            ref={(el) => (cardsRef.current[index] = el)}
                            onMouseEnter={() => handleCardHover(index)}
                            onMouseLeave={() => handleCardLeave(index)}
                            className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 p-8 rounded-[2rem] shadow-lg transform-style-3d relative"
                        >
                            <Quote className="absolute top-6 right-6 w-10 h-10 text-gray-200 dark:text-gray-700/50 transform -scale-x-100" />

                            <div className="flex items-center gap-1 mb-6">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <p className="text-gray-700 dark:text-gray-300 text-lg mb-8 italic leading-relaxed font-light">
                                "{review.text}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <img
                                    src={review.avatar}
                                    alt={review.name}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-700 shadow-sm"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white">
                                        {review.name}
                                    </h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {review.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
