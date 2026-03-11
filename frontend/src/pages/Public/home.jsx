import React, { useEffect, useRef } from "react";
import HeroSection from "../../components/public/home/HeroSection";
import TrustSection from "../../components/public/home/TrustSection";
import FeaturedProducts from "../../components/public/home/FeaturedProducts";
import EyeTestServices from "../../components/public/home/EyeTestServices";
import BookAppointmentCTA from "../../components/public/home/BookAppointmentCTA";
import BestSellingCarousel from "../../components/public/home/BestSellingCarousel";
import WhyChooseUs from "../../components/public/home/WhyChooseUs";
import CustomerReviews from "../../components/public/home/CustomerReviews";
import SpecialOffer from "../../components/public/home/SpecialOffer";
import OffersSection from "../../components/public/home/OffersSection";
import Footer from "../../components/public/Footer";
import { useDarkMode } from "../../context/DarkModeContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { isDarkMode } = useDarkMode();
  const lenisRef = useRef(null);

  useEffect(() => {
    // Create Lenis smooth scroll instance
    lenisRef.current = new Lenis({
      lerp: 0.08,
      duration: 1.4,
      smoothTouch: false,
    });

    const lenis = lenisRef.current;

    // ✅ Correct integration: use gsap.ticker instead of requestAnimationFrame
    // This keeps Lenis and GSAP ScrollTrigger perfectly in sync
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Disable GSAP's lagSmoothing to avoid fighting with Lenis
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    // ✅ Removed overflow-hidden — it breaks GSAP's pin: true for horizontal scroll
    <div className={`min-h-screen ${isDarkMode ? "bg-gray-900" : "bg-white"} font-sans`}>
      <main>
        <HeroSection />
        <TrustSection />
        <FeaturedProducts />
        <OffersSection />
        <EyeTestServices />
        <BookAppointmentCTA />
        <BestSellingCarousel />
        <WhyChooseUs />
        <CustomerReviews />
        <SpecialOffer />
      </main>
      <Footer />
    </div>
  );
}