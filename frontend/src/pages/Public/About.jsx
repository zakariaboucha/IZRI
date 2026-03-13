import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Eye,
  Award,
  Clock,
  Users,
  Shield,
  Star,
  ShoppingBag,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  CheckCircle,
  Zap,
  Heart,
  TrendingUp
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const missionRef = useRef(null);
  const featuresRef = useRef(null);
  const techRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    // Hero animations
    gsap.fromTo('.hero-title',
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );

    gsap.fromTo('.hero-subtitle',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: 'power3.out' }
    );

    gsap.fromTo('.floating-glasses',
      { opacity: 0, scale: 0.8, rotation: -10 },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.2,
        delay: 0.5,
        ease: 'back.out(1.7)'
      }
    );

    // Continuous floating animation
    gsap.to('.floating-glasses', {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });

    // Story section animations
    ScrollTrigger.create({
      trigger: '.story-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.story-image',
          { opacity: 0, x: -100 },
          { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
        );
        gsap.fromTo('.story-text',
          { opacity: 0, x: 100 },
          { opacity: 1, x: 0, duration: 1, delay: 0.3, ease: 'power3.out' }
        );
      }
    });

    // Mission section animations
    ScrollTrigger.create({
      trigger: '.mission-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.mission-title',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );
        gsap.fromTo('.mission-text',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
        );
        gsap.fromTo('.mission-icon',
          { opacity: 0, scale: 0.5 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: 0.4,
            stagger: 0.1,
            ease: 'back.out(1.7)'
          }
        );
      }
    });

    // Features cards animation
    ScrollTrigger.create({
      trigger: '.features-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.feature-card',
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
          }
        );
      }
    });

    // Technology section animation
    ScrollTrigger.create({
      trigger: '.tech-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.tech-illustration',
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
        );
        gsap.fromTo('.tech-text',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' }
        );
      }
    });

    // Stats section animation
    ScrollTrigger.create({
      trigger: '.stats-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.stat-card',
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.7)'
          }
        );
      }
    });

    // CTA section animation
    ScrollTrigger.create({
      trigger: '.cta-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.cta-content',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );
        gsap.fromTo('.cta-button',
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: 0.3,
            stagger: 0.1,
            ease: 'back.out(1.7)'
          }
        );
      }
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Certified Specialists",
      description: "Expert optometrists and opticians with years of experience"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Premium Lenses",
      description: "High-quality lenses with advanced coatings and materials"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Modern Eye Equipment",
      description: "State-of-the-art diagnostic tools for accurate vision testing"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Fast Online Appointments",
      description: "Quick and convenient booking system for eye examinations"
    }
  ];

  const stats = [
    { icon: <Eye className="w-6 h-6" />, number: "12,000+", label: "Glasses Sold" },
    { icon: <Star className="w-6 h-6" />, number: "4.9", label: "Customer Rating" },
    { icon: <Users className="w-6 h-6" />, number: "50+", label: "Certified Specialists" },
    { icon: <Shield className="w-6 h-6" />, number: "100%", label: "Satisfaction" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-black transition-colors duration-500">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-cyan-600/10 dark:from-blue-900/20 dark:via-transparent dark:to-cyan-900/20 transition-colors duration-500" />
        
        {/* Animated background shapes */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-400 dark:bg-blue-600/20 rounded-full blur-3xl opacity-20 animate-pulse transition-colors duration-500" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400 dark:bg-cyan-600/20 rounded-full blur-3xl opacity-20 animate-pulse delay-1000 transition-colors duration-500" />
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="hero-title text-7xl md:text-9xl font-bold text-gray-900 dark:text-white mb-8 tracking-tight transition-colors duration-500">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Optique</span>
          </h1>
          <p className="hero-subtitle text-2xl md:text-3xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed font-light transition-colors duration-500">
            Crafting the future of vision with style, luxury, and precision.
          </p>

          {/* 3D Glasses Model */}
          <div className="floating-glasses relative w-64 h-32 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl opacity-80 transform rotate-3" />
            <div className="absolute inset-2 bg-white rounded-2xl flex items-center justify-center">
              <Eye className="w-16 h-16 text-blue-600" />
            </div>
            <div className="absolute -left-8 -right-8 top-1/2 -translate-y-1/2 h-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full" />
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section ref={storyRef} className="story-section py-24 px-6 bg-white dark:bg-gray-950 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="story-image">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop"
                  alt="Optical Store"
                  className="rounded-3xl shadow-2xl w-full"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl opacity-20 blur-2xl" />
              </div>
            </div>
            <div className="story-text">
              <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6 transition-colors duration-500">Who We Are</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-6 transition-colors duration-500">
                “We are an Optique store specializing in stylish and luxury eyewear, aiming to provide the highest quality and clear vision for every customer.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section ref={missionRef} className="mission-section py-24 px-6 bg-white/50 dark:bg-gray-900/30 backdrop-blur-sm transition-colors duration-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mission-title text-5xl font-bold text-gray-900 dark:text-white mb-12 transition-colors duration-500">Mission & Vision</h2>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16 text-left max-w-5xl mx-auto">
            <div className="bg-white/40 dark:bg-gray-800/40 p-8 rounded-3xl border border-white/50 dark:border-gray-700 backdrop-blur-md shadow-lg transition-all duration-500">
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2 transition-colors duration-500">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <CheckCircle className="w-6 h-6" />
                </div>
                Mission
              </h3>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-500">
                To offer stylish and luxury glasses with an exceptional shopping experience.
              </p>
            </div>

            <div className="bg-white/40 dark:bg-gray-800/40 p-8 rounded-3xl border border-white/50 dark:border-gray-700 backdrop-blur-md shadow-lg transition-all duration-500">
              <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-4 flex items-center gap-2 transition-colors duration-500">
                <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                  <Eye className="w-6 h-6" />
                </div>
                Vision
              </h3>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-500">
                To become the top choice in the luxury eyewear market in the region.
              </p>
            </div>
          </div>

          <div className="bg-white/40 dark:bg-gray-800/40 p-12 rounded-3xl border border-white/50 dark:border-gray-700 backdrop-blur-md shadow-lg transition-all duration-500 max-w-5xl mx-auto text-left">
            <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-4 flex items-center gap-2 transition-colors duration-500">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Star className="w-6 h-6" />
              </div>
              Value Proposition
            </h3>
            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-500">
              Innovative designs, high-quality lenses, and personalized customer service.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Optique Section */}
      <section ref={featuresRef} className="features-section py-24 px-6 bg-white dark:bg-gray-950 transition-colors duration-500">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-gray-900 dark:text-white mb-16 transition-colors duration-500">Why Choose Optique</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="feature-card group">
                <div className="bg-white/80 dark:bg-gray-800/40 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-white/50 dark:border-gray-700">
                  <div className="text-blue-600 dark:text-blue-400 mb-4 transition-colors duration-500">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 transition-colors duration-500">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-500">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Innovation Section */}
      <section ref={techRef} className="tech-section py-24 px-6 bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-gray-900 text-white overflow-hidden relative transition-colors duration-500">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 transform origin-top-right transition-colors duration-500" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-8 leading-tight">Advanced Optical Technology</h2>
              <p className="text-xl text-blue-50 mb-12 leading-relaxed opacity-90 transition-opacity duration-500">
                We use state-of-the-art diagnostic equipment and precision lens manufacturing to ensure you get the best possible vision. Our digital mapping tools create a unique profile of your eyes for perfectly customized lenses.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Precision Digital Exams", text: "1/100th diopter accuracy for sharper vision." },
                  { title: "HD Lens Technology", text: "Wider field of view and reduced distortion." },
                  { title: "i-Term® Personalization", text: "Lenses tailored to your frame and facial features." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start p-4 bg-white/10 dark:bg-white/5 rounded-2xl backdrop-blur-sm transition-all duration-300">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-blue-100 opacity-80">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-tr from-white/10 to-white/5 p-4 rounded-[3rem] backdrop-blur-sm border border-white/20 shadow-2xl transition-all duration-500">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-217359f4ecf8?w=800&h=600&fit=crop"
                  alt="Optical Lab"
                  className="rounded-[2.5rem] shadow-inner"
                />
              </div>
              {/* Floating badges */}
              <div className="absolute -top-10 -right-10 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 p-6 rounded-3xl shadow-2xl animate-bounce transition-colors duration-500">
                <Award className="w-10 h-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Trust Section */}
      <section ref={statsRef} className="stats-section py-24 px-6 bg-white dark:bg-gray-950 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: "Happy Customers", value: "15k+", icon: <Heart /> },
              { label: "Expert Doctors", value: "24+", icon: <Users /> },
              { label: "Years Experience", value: "12+", icon: <Clock /> },
              { label: "Premium Brands", value: "45+", icon: <ShoppingBag /> }
            ].map((stat, i) => (
              <div key={i} className="text-center group transition-transform duration-500">
                <div className="text-blue-600 dark:text-blue-400 flex justify-center mb-4 transition-colors duration-500">
                  {React.cloneElement(stat.icon, { className: 'w-8 h-8' })}
                </div>
                <h4 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-500">{stat.value}</h4>
                <p className="text-gray-600 dark:text-gray-400 font-medium transition-colors duration-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section ref={ctaRef} className="cta-section py-24 px-6 bg-white dark:bg-gray-950 transition-colors duration-500">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-16 text-center shadow-2xl">
            <h2 className="cta-content text-5xl font-bold text-white mb-8">Experience Better Vision Today</h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/shop" className="cta-button bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Shop Glasses
              </Link>
              <Link to="/appointments" className="cta-button bg-transparent border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Book Eye Test
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
