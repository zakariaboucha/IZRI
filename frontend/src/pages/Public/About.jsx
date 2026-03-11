import React, { useEffect, useRef } from 'react';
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
  const teamRef = useRef(null);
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

    // Team section animation
    ScrollTrigger.create({
      trigger: '.team-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.team-card',
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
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

  const teamMembers = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief Optometrist",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Michael Rodriguez",
      role: "Senior Optician",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Emma Thompson",
      role: "Eye Care Specialist",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "James Park",
      role: "Optical Technician",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    }
  ];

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
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-12">
        {/* Background gradient animation */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-cyan-100 opacity-50" />

        {/* Floating shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-30 floating-shape" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-cyan-200 rounded-full blur-3xl opacity-30 floating-shape" />
        <div className="absolute top-40 right-32 w-24 h-24 bg-blue-300 rounded-full blur-2xl opacity-20 floating-shape" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="hero-title text-7xl md:text-8xl font-bold text-gray-900 mb-6 leading-tight">
            About Optique
          </h1>
          <p className="hero-subtitle text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Redefining vision with modern eyewear and professional eye care.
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
      <section ref={storyRef} className="story-section py-24 px-6">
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
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                Optique was created to combine modern technology with professional eye care, offering premium eyewear and convenient online services.
              </p>
              <p className="text-xl text-gray-600 leading-relaxed">
                Founded with a vision to make quality eye care accessible to everyone, we've grown from a small optical shop to a comprehensive eye care destination, serving thousands of customers with dedication and expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section ref={missionRef} className="mission-section py-24 px-6 bg-white/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mission-title text-5xl font-bold text-gray-900 mb-8">Our Mission</h2>
          <p className="mission-text text-2xl text-gray-600 leading-relaxed mb-12">
            To provide high-quality eyewear and accessible eye care using modern technology and exceptional customer service.
          </p>

          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="mission-icon">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Eye className="w-10 h-10 text-white" />
              </div>
              <p className="text-gray-700 font-medium">Vision</p>
            </div>
            <div className="mission-icon">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <p className="text-gray-700 font-medium">Care</p>
            </div>
            <div className="mission-icon">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <p className="text-gray-700 font-medium">Technology</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Optique Section */}
      <section ref={featuresRef} className="features-section py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-16">Why Choose Optique</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="feature-card group">
                <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-white/50">
                  <div className="text-blue-600 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section ref={teamRef} className="team-section py-24 px-6 bg-white/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-16">Our Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card group">
                <div className="bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-white/50">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <p className="text-gray-600">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Innovation Section */}
      <section ref={techRef} className="tech-section py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="tech-illustration">
              <div className="relative">
                <div className="w-64 h-64 mx-auto bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl opacity-20 blur-2xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 bg-white rounded-2xl shadow-2xl flex items-center justify-center">
                    <Zap className="w-24 h-24 text-blue-600" />
                  </div>
                </div>
              </div>
            </div>
            <div className="tech-text">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Technology & Innovation</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Optique uses advanced diagnostic tools to ensure accurate vision testing and personalized eyewear solutions.
              </p>
              <p className="text-xl text-gray-600 leading-relaxed mt-4">
                From digital retinal scanning to AI-powered lens recommendations, we leverage cutting-edge technology to provide the best eye care experience possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Trust Section */}
      <section ref={statsRef} className="stats-section py-24 px-6 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-16">Customer Trust</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 text-center shadow-xl border border-white/50">
                  <div className="text-blue-600 mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section ref={ctaRef} className="cta-section py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-16 text-center shadow-2xl">
            <h2 className="cta-content text-5xl font-bold text-white mb-8">Experience Better Vision Today</h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="cta-button bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Shop Glasses
              </button>
              <button className="cta-button bg-transparent border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Book Eye Test
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-bold mb-4">Shop</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Men's Glasses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Women's Glasses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sunglasses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Lenses</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Eye Tests</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Book Appointment</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Eye Test Info</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Insurance</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Virtual Try-On</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Home Delivery</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Repairs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Adjustments</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>1-800-OPTIQUE</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>info@optique.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>123 Vision St</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">© 2024 Optique. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
