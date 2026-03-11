import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { ChevronRight, Heart, ShoppingBag, ArrowRight } from "lucide-react";
import productService from "../../../services/productService";
import { getImageUrl } from "../../../api/utils";

gsap.registerPlugin(ScrollTrigger);

// ── Skeleton loader card ──────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="w-[300px] md:w-[350px] lg:w-[420px] flex-shrink-0 animate-pulse">
      <div className="bg-gray-200 dark:bg-gray-800 rounded-[2.5rem] aspect-[4/5] mb-6" />
      <div className="px-4 space-y-4">
        <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded-full w-1/4" />
        <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-full w-3/4" />
        <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-full w-1/3" />
      </div>
    </div>
  );
}

// ── Product card ──────────────────────────────────────────────────────────────
function ProductCard({ product, index, cardRef }) {
  const innerRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!innerRef.current) return;

    // Subtle hover animation using GSAP
    const hoverEl = innerRef.current;

    const onMouseEnter = () => {
      gsap.to(imageRef.current, {
        scale: 1.1,
        rotate: 2,
        duration: 0.8,
        ease: "power2.out"
      });
      gsap.to(hoverEl, {
        y: -10,
        boxShadow: "0 30px 60px -12px rgba(59, 130, 246, 0.25)",
        duration: 0.5,
        ease: "power2.out"
      });
    };

    const onMouseLeave = () => {
      gsap.to(imageRef.current, {
        scale: 1,
        rotate: 0,
        duration: 0.8,
        ease: "power2.out"
      });
      gsap.to(hoverEl, {
        y: 0,
        boxShadow: "0 10px 30px -15px rgba(0, 0, 0, 0.1)",
        duration: 0.5,
        ease: "power2.out"
      });
    };

    hoverEl.addEventListener("mouseenter", onMouseEnter);
    hoverEl.addEventListener("mouseleave", onMouseLeave);

    return () => {
      hoverEl.removeEventListener("mouseenter", onMouseEnter);
      hoverEl.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="w-[300px] md:w-[380px] lg:w-[450px] flex-shrink-0 px-4 mb-10"
    >
      <div
        ref={innerRef}
        className="relative bg-white dark:bg-gray-800/40 backdrop-blur-sm rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-white/5 transition-colors duration-500 group"
      >
        {/* Image wrapper */}
        <div className="relative aspect-[4/5] overflow-hidden flex items-center justify-center p-8 lg:p-12">
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent dark:from-blue-500/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          {/* Wishlist btn */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute top-6 right-6 z-20 p-3 bg-white/80 dark:bg-black/40 backdrop-blur-xl rounded-full text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-all duration-300 shadow-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
          >
            <Heart className="w-5 h-5" />
          </button>

          {/* Sales badge */}
          {product.sales_count > 0 && (
            <div className="absolute top-6 left-6 z-20 bg-blue-600/90 dark:bg-cyan-500/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
              Bestseller
            </div>
          )}

          {/* Product Image */}
          <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
            {product.image ? (
              <img
                ref={imageRef}
                src={product.image}
                alt={product.name}
                className="object-contain w-full h-full drop-shadow-2xl transition-transform duration-700 will-change-transform"
              />
            ) : (
              <div className="w-full h-full bg-gray-100 dark:bg-gray-800 rounded-3xl flex items-center justify-center">
                <ShoppingBag className="w-16 h-16 text-gray-300 dark:text-gray-700" />
              </div>
            )}
          </div>

          {/* Quick Add Overlay */}
          <div className="absolute bottom-0 inset-x-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
            <button className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-2xl flex items-center justify-center gap-2 shadow-2xl hover:scale-[1.02] active:scale-95 transition-all">
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-8 pt-0">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-500 dark:text-cyan-400 mb-1">
                {product.category?.name || "Eyewear Collection"}
              </p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                {product.name}
              </h3>
            </div>
            <p className="text-2xl font-light text-gray-900 dark:text-white">
              ${parseFloat(product.price).toFixed(0)}
            </p>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group/link"
          >
            View Details
            <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Main carousel ─────────────────────────────────────────────────────────────
export default function BestSellingCarousel() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const scrollRef = useRef(null);
  const triggerRef = useRef(null);
  const cardsRef = useRef([]);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ── Fetch Data ──────────────────────────────────────────────────────────────
  useEffect(() => {
    let isMounted = true;
    productService.getBestsellers()
      .then((res) => {
        if (isMounted) {
          const productsWithImages = Array.isArray(res.data)
            ? res.data.map(p => ({ ...p, image: getImageUrl(p.image) }))
            : [];
          setProducts(productsWithImages);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to load bestsellers:", err);
        setLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  // ── GSAP Animations ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (loading || products.length === 0) return;

    const ctx = gsap.context(() => {
      // 1. Staggered Entrance
      gsap.from(cardsRef.current, {
        y: 100,
        opacity: 0,
        rotate: 5,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top 85%",
        }
      });

      // 2. Horizontal Scroll Section (PC Only)
      const isDesktop = window.innerWidth >= 1024;

      if (isDesktop && scrollRef.current) {
        const scrollWidth = scrollRef.current.offsetWidth;
        const totalScroll = scrollWidth - window.innerWidth + 100;

        gsap.to(scrollRef.current, {
          x: -totalScroll,
          ease: "none",
          scrollTrigger: {
            trigger: triggerRef.current,
            pin: true,
            scrub: 1,
            start: "top 15%",
            end: () => `+=${totalScroll}`,
            invalidateOnRefresh: true,
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [loading, products]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-[#FAFAFA] dark:bg-[#0A0A0B] overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-black tracking-tight leading-[0.9] text-gray-900 dark:text-white mb-8">
              THE SEASON'S <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">BEST SELLERS.</span>
            </h2>
            <p className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-lg">
              Curated precision meet modern aesthetics. Discover our most sought-after eyewear pieces.
            </p>
          </div>
          <Link
            to="/products"
            className="group flex items-center gap-4 py-4 px-8 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl font-bold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-300"
          >
            Explore Catalog
            <div className="w-10 h-10 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </div>

      <div ref={triggerRef} className="relative w-full">
        <div
          ref={scrollRef}
          className="flex lg:flex-nowrap overflow-x-auto lg:overflow-visible no-scrollbar px-6 lg:px-12 pb-20 w-max"
        >
          {loading ? (
            [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
          ) : (
            products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                cardRef={(el) => (cardsRef.current[index] = el)}
              />
            ))
          )}

          {/* Catalog CTA Card */}
          {!loading && products.length > 0 && (
            <div className="w-[300px] md:w-[380px] lg:w-[450px] flex-shrink-0 px-4 flex items-center justify-center">
              <Link
                to="/products"
                className="group relative w-full aspect-[4/5] rounded-[2.5rem] border-2 border-dashed border-gray-200 dark:border-white/10 flex flex-col items-center justify-center gap-6 hover:border-blue-500 dark:hover:border-cyan-400 transition-colors duration-500"
              >
                <div className="w-24 h-24 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  <ArrowRight className="w-10 h-10 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-900 dark:text-white">View Entire</p>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">2026 Collection</p>
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </section>
  );
}
