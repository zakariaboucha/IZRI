import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import productService from "../../../services/productService";
import { getImageUrl } from "../../../api/utils";

gsap.registerPlugin(ScrollTrigger);

// ── Skeleton loader card ──────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="w-[280px] md:w-[340px] flex-shrink-0 px-3 animate-pulse">
      <div className="bg-zinc-200/50 dark:bg-zinc-800/50 rounded-3xl aspect-[4/5] mb-6 backdrop-blur-md" />
      <div className="space-y-4 px-2">
        <div className="h-4 bg-zinc-200/50 dark:bg-zinc-800/50 rounded w-1/4" />
        <div className="h-6 bg-zinc-200/50 dark:bg-zinc-800/50 rounded w-3/4" />
        <div className="h-6 bg-zinc-200/50 dark:bg-zinc-800/50 rounded w-1/2" />
      </div>
    </div>
  );
}

// ── Product card ──────────────────────────────────────────────────────────────
function ProductCard({ product, index, cardRef }) {
  const cardElementRef = useRef(null);
  const imageRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    // Floating animation for glasses images
    gsap.to(imageRef.current, {
      y: -15,
      duration: 3 + index * 0.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: index * 0.1,
    });
  }, [index]);

  const handleMouseMove = (e) => {
    if (!cardElementRef.current) return;
    const rect = cardElementRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // 3D tilt effect on card hover
    gsap.to(cardElementRef.current, {
      rotateX: ((y - centerY) / centerY) * -10,
      rotateY: ((x - centerX) / centerX) * 10,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 1000,
      transformOrigin: "center center",
    });
    
    // Smooth hover glow tracking mouse
    gsap.to(glowRef.current, {
      x: x - rect.width / 2,
      y: y - rect.height / 2,
      opacity: 1,
      duration: 0.4,
      ease: "power2.out",
    });

    // Image slight perspective shift
    gsap.to(imageRef.current, {
      x: ((x - centerX) / centerX) * 15,
      y: ((y - centerY) / centerY) * 15,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardElementRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.8,
      ease: "power3.out",
    });
    gsap.to(glowRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    });
    gsap.to(imageRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  };

  const setRefs = (el) => {
    cardElementRef.current = el;
    if (typeof cardRef === 'function') {
      cardRef(el);
    } else if (cardRef) {
      cardRef.current = el;
    }
  };

  return (
    <div
      ref={setRefs}
      className="w-[280px] md:w-[340px] flex-shrink-0 px-3 group perspective-1000 pb-10 pt-4"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative bg-white/40 dark:bg-white/[0.02] backdrop-blur-3xl rounded-3xl border border-white/50 dark:border-white/10 transition-shadow duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.4)] overflow-hidden h-full flex flex-col will-change-transform">
        
        {/* Glow Effect */}
        <div ref={glowRef} className="absolute inset-0 z-0 pointer-events-none opacity-0 mix-blend-overlay dark:mix-blend-screen transition-opacity duration-300">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-tr from-black/5 to-transparent dark:from-white/15 dark:to-transparent rounded-full blur-[80px]" />
        </div>

        {/* Image Container */}
        <div className="relative aspect-square overflow-visible flex items-center justify-center p-6 z-10 w-full flex-grow mt-2">
          <div className="absolute top-4 left-6 z-20">
            <span className="bg-black/80 dark:bg-white/90 text-white dark:text-black text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.2em] backdrop-blur-md shadow-lg">
              Bestseller
            </span>
          </div>
          
          <img
            ref={imageRef}
            src={product.image}
            alt={product.name}
            className="w-[110%] h-[110%] object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_30px_30px_rgba(255,255,255,0.05)] pointer-events-none product-image will-change-transform"
          />

          <button className="absolute top-4 right-6 p-3.5 bg-white/60 dark:bg-black/40 backdrop-blur-xl rounded-full text-zinc-500 dark:text-zinc-400 hover:text-red-500 hover:bg-white dark:hover:bg-zinc-800 transition-all shadow-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 duration-500 z-20 border border-white/20 dark:border-white/5">
            <Heart size={18} className="hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 pb-6 z-10 bg-gradient-to-t from-white/90 via-white/80 to-transparent dark:from-black/80 dark:via-black/60 dark:to-transparent relative">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1 pr-3">
              <p className="text-[9px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.25em] mb-2 opacity-90">
                {product.category?.name || "Premium Collection"}
              </p>
              <h3 className="text-xl font-medium text-black dark:text-white leading-tight tracking-tight">
                {product.name}
              </h3>
            </div>
            <div className="text-right">
              <p className="text-xl font-light tracking-tight text-zinc-900 dark:text-zinc-100">
                ${parseFloat(product.price).toFixed(0)}
              </p>
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-black/5 dark:border-white/5 mt-2">
            <Link
              to={`/product/${product.id}`}
              className="flex-1 py-3 bg-zinc-100/80 dark:bg-white/5 text-black dark:text-white rounded-xl font-medium text-sm text-center transition-all hover:bg-black hover:text-white dark:hover:bg-transparent dark:hover:text-white border border-transparent dark:border-white/10 dark:hover:border-white/30 hover:shadow-xl duration-500"
            >
              Discover
            </Link>
            <button className="w-12 h-12 bg-black text-white dark:bg-white dark:text-black rounded-xl flex items-center justify-center hover:scale-105 transition-all duration-500 group/btn shrink-0">
              <ShoppingBag size={16} className="group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main carousel ─────────────────────────────────────────────────────────────
export default function BestSellingCarousel() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const subtitleRef = useRef(null);
  const carouselContainerRef = useRef(null);
  const scrollRef = useRef(null);
  const cardsRef = useRef([]);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getBestsellers()
      .then((res) => {
        const productsWithImages = Array.isArray(res.data)
          ? res.data.map(p => ({ ...p, image: getImageUrl(p.image) }))
          : [];
        setProducts(productsWithImages.slice(0, 8)); // Limit to top 8
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (loading || products.length === 0) return;

    let ctx = gsap.context(() => {
      // 1. Scroll Reveal Animation for Section background blobs
      gsap.fromTo(".bg-blob",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 2.5,
          stagger: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );

      // Section Title Reveal
      const titleLines = gsap.utils.toArray(".title-line");
      gsap.fromTo(titleLines, 
        { y: 100, opacity: 0, rotateX: -40 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.6,
          stagger: 0.2,
          ease: "power4.out",
          transformOrigin: "bottom center",
          scrollTrigger: {
            trigger: headlineRef.current,
            start: "top 85%",
          }
        }
      );
      
      gsap.fromTo(subtitleRef.current, 
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          delay: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headlineRef.current,
            start: "top 85%",
          }
        }
      );

      // 2. Card Stagger Animation & Parallax Image
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        
        // Card entry
        gsap.fromTo(card, 
          { x: 120, opacity: 0, rotateY: 15 },
          {
            x: 0,
            opacity: 1,
            rotateY: 0,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: carouselContainerRef.current,
              start: "top 80%",
              delay: i * 0.15,
            }
          }
        );

        // Parallax movement for product images during native horizontal scroll
        const img = card.querySelector('.product-image');
        if (img && scrollRef.current) {
          gsap.fromTo(img, 
            { x: -40 },
            {
              x: 40,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                scroller: scrollRef.current, // Attach to the horizontal scroll container
                horizontal: true,
                start: "left right", 
                end: "right left",
                scrub: true,
              }
            }
          );
        }
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, [loading, products]);

  // Magnetic button effect hook
  const useMagnetic = () => {
    const magneticRef = useRef(null);
    useEffect(() => {
      const el = magneticRef.current;
      if (!el) return;
      const xTo = gsap.quickTo(el, "x", {duration: 1, ease: "elastic.out(1, 0.3)"});
      const yTo = gsap.quickTo(el, "y", {duration: 1, ease: "elastic.out(1, 0.3)"});
      
      const mouseMove = (e) => {
        const { clientX, clientY } = e;
        const {height, width, left, top} = el.getBoundingClientRect();
        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);
        xTo(x * 0.4);
        yTo(y * 0.4);
      };
      const mouseLeave = () => {
        xTo(0);
        yTo(0);
      };
      
      el.addEventListener("mousemove", mouseMove);
      el.addEventListener("mouseleave", mouseLeave);
      return () => {
        el.removeEventListener("mousemove", mouseMove);
        el.removeEventListener("mouseleave", mouseLeave);
      };
    }, []);
    return magneticRef;
  };

  const ViewAllMagnetic = () => {
    const ref = useMagnetic();
    return (
      <Link
        to="/shop"
        ref={ref}
        className="group relative w-full h-[calc(100%-3rem)] rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 flex flex-col items-center justify-center gap-8 hover:border-black dark:hover:border-white transition-colors duration-700 bg-white/10 dark:bg-black/10 backdrop-blur-xl overflow-hidden mt-6"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/[0.02] to-transparent dark:from-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="w-20 h-20 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center group-hover:scale-110 transition-transform duration-700 shadow-2xl relative z-10">
          <ArrowRight size={28} className="-rotate-45 group-hover:rotate-0 transition-transform duration-700" />
        </div>
        <div className="text-center relative z-10 px-6">
          <span className="block text-xl font-light text-black dark:text-white mb-2 font-serif italic">View All Products</span>
          <span className="text-zinc-400 dark:text-zinc-500 text-[10px] tracking-[0.2em] uppercase font-semibold">Explore Collection</span>
        </div>
      </Link>
    );
  };

  return (
    <section ref={sectionRef} className="py-32 relative bg-zinc-50 dark:bg-[#050505] overflow-hidden selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Soft gradient background & Blur light blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="bg-blob absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-indigo-200/20 to-purple-200/20 dark:from-indigo-600/10 dark:to-purple-600/10 blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
        <div className="bg-blob absolute bottom-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-tr from-amber-100/30 to-rose-100/30 dark:from-amber-600/5 dark:to-rose-600/5 blur-[150px] mix-blend-multiply dark:mix-blend-screen" />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-16 mb-24 relative z-10 w-full">
        <div ref={headlineRef} className="flex flex-col items-start xl:items-end xl:flex-row xl:justify-between gap-10 w-full">
          <div className="max-w-4xl perspective-1000">
            <h2 className="text-[clamp(3.5rem,8vw,7rem)] font-light tracking-tighter leading-[0.9] text-black dark:text-white">
              <div className="overflow-hidden pb-2">
                <span className="block title-line font-serif italic pr-4 text-zinc-400 dark:text-zinc-500">Iconic</span>
              </div>
              <div className="overflow-hidden pb-4">
                <span className="block title-line font-medium pr-4">Bestsellers</span>
              </div>
            </h2>
          </div>
          <div ref={subtitleRef} className="xl:pb-6 max-w-sm">
            <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
              The frames everyone is talking about.
            </p>
          </div>
        </div>
      </div>

      <div ref={carouselContainerRef} className="relative w-full z-10">
        <div
          ref={scrollRef}
          className="flex overflow-x-auto no-scrollbar px-6 lg:px-16 pb-32 w-full gap-8 snap-x snap-mandatory items-stretch"
          style={{ scrollBehavior: 'smooth' }}
        >
          {loading ? (
            [...Array(6)].map((_, i) => <SkeletonCard key={i} />)
          ) : (
            products.map((product, index) => (
              <div key={product.id} className="snap-center h-auto flex pt-4">
                 <ProductCard
                   product={product}
                   index={index}
                   cardRef={(el) => (cardsRef.current[index] = el)}
                 />
              </div>
            ))
          )}

          {!loading && products.length > 0 && (
            <div className="w-[280px] md:w-[340px] flex-shrink-0 px-3 snap-center h-auto flex pb-10 pt-4">
              <ViewAllMagnetic />
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .perspective-1000 { perspective: 1000px; }
      `}} />
    </section>
  );
}
