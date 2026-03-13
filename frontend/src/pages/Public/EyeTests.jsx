import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Eye,
  Glasses,
  Microscope,
  Monitor,
  Search,
  Clock,
  Calendar,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Award,
  ArrowRight,
  Zap,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EyeTests = () => {
  // Refs for GSAP animations
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const floatingEyeRef = useRef(null);
  const introRef = useRef(null);
  const servicesRef = useRef(null);
  const stepsRef = useRef([]);
  const ctaRef = useRef(null);

  useEffect(() => {
    // Hero animations
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );

    gsap.fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: "power3.out" }
    );

    // Floating eye animation
    gsap.to(floatingEyeRef.current, {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    // Background gradient animation
    gsap.to(heroRef.current, {
      backgroundPosition: "200% center",
      duration: 20,
      repeat: -1,
      ease: "none"
    });

    // ScrollTrigger animations
    if (introRef.current) {
      ScrollTrigger.batch(Array.from(introRef.current.children), {
        onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.2, duration: 0.8 }),
        onLeaveBack: batch => gsap.set(batch, { opacity: 0, y: 30 })
      });
    }

    if (servicesRef.current) {
      ScrollTrigger.batch(Array.from(servicesRef.current.children), {
        onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, duration: 0.8 }),
        onLeaveBack: batch => gsap.set(batch, { opacity: 0, y: 30 })
      });
    }

    // Steps timeline animation
    stepsRef.current.forEach((step, index) => {
      ScrollTrigger.create({
        trigger: step,
        start: "top 80%",
        onEnter: () => {
          gsap.to(step, { opacity: 1, x: 0, duration: 0.6, delay: index * 0.1 });
        }
      });
    });

    // CTA section
    ScrollTrigger.create({
      trigger: ctaRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const services = [
    {
      icon: Eye,
      title: "Vision Test",
      description: "Comprehensive visual acuity and field testing",
      duration: "30 minutes",
      color: "from-blue-400 to-cyan-400"
    },
    {
      icon: Glasses,
      title: "Prescription Test",
      description: "Accurate prescription determination for optimal vision",
      duration: "45 minutes",
      color: "from-purple-400 to-pink-400"
    },
    {
      icon: Microscope,
      title: "Eye Health Check",
      description: "Thorough examination of eye health and conditions",
      duration: "60 minutes",
      color: "from-green-400 to-emerald-400"
    },
    {
      icon: Monitor,
      title: "Digital Eye Strain Test",
      description: "Assessment for digital device-related eye strain",
      duration: "30 minutes",
      color: "from-orange-400 to-red-400"
    },
    {
      icon: Search,
      title: "Contact Lens Fitting",
      description: "Professional contact lens consultation and fitting",
      duration: "45 minutes",
      color: "from-indigo-400 to-blue-400"
    },
    {
      icon: Award,
      title: "Advanced Screening",
      description: "Specialized screening for eye diseases",
      duration: "90 minutes",
      color: "from-teal-400 to-cyan-400"
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Book your appointment online",
      description: "Schedule your eye test through our easy online booking system"
    },
    {
      number: "2",
      title: "Visit our optical store",
      description: "Come to our modern facility at your scheduled time"
    },
    {
      number: "3",
      title: "Eye examination with modern equipment",
      description: "Experience comprehensive testing with advanced diagnostic tools"
    },
    {
      number: "4",
      title: "Get your prescription and eyewear recommendation",
      description: "Receive your results and personalized eyewear solutions"
    }
  ];

  const toggleFaq = (index) => {
    // FAQ section removed
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-black transition-colors duration-500">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-12 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-[length:200%_100%]"
      >
        {/* Floating decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-400 dark:bg-cyan-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse transition-colors duration-500"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-blue-400 dark:bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000 transition-colors duration-500"></div>
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-indigo-400 dark:bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000 transition-colors duration-500"></div>
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">
          <h1 ref={titleRef} className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
            Professional Eye Tests
          </h1>
          <p ref={subtitleRef} className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-light">
            Ensure your vision is clear and healthy with our modern eye examination services.
          </p>

          {/* 3D Floating Eye Illustration */}
          <div ref={floatingEyeRef} className="relative w-64 h-64 mx-auto mb-12">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full opacity-20 blur-2xl"></div>
            <div className="relative flex items-center justify-center h-full">
              <Eye className="w-32 h-32 text-white drop-shadow-2xl" />
              <div className="absolute inset-0 border-4 border-white/20 rounded-full animate-pulse"></div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/appointments" className="px-8 py-4 bg-white dark:bg-blue-600 text-blue-600 dark:text-white rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-xl">
              Book Appointment
            </Link>
            <Link to="/about" className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 px-6">
        <div ref={introRef} className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8 opacity-0">
            <div className="p-4 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-2xl transition-colors duration-500">
              <Eye className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white opacity-0 transition-colors duration-500">
            Why Regular Eye Tests Matter
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed opacity-0 transition-colors duration-500">
            Regular eye examinations help detect vision problems early and ensure optimal eye health.
            Our comprehensive tests use state-of-the-art technology to provide accurate results and
            personalized care for your unique vision needs.
          </p>
        </div>
      </section>

      {/* Testing Steps Section */}
      <section className="py-24 px-6 bg-white/50 dark:bg-gray-900/40 backdrop-blur-md transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-500">Our Testing Process</h2>
            <div className="w-24 h-2 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full" />
          </div>

          <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group opacity-0 translate-y-8"
                >
                  <div className="p-8 bg-white/70 dark:bg-gray-800/40 backdrop-blur-md rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/50 dark:border-gray-700">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{service.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>

                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center text-gray-500 dark:text-gray-400">
                        <Clock className="w-4 h-4 mr-2" />
                        <span className="text-sm">{service.duration}</span>
                      </div>
                    </div>

                    <Link to="/appointments" className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 flex items-center justify-center group">
                      Book Appointment
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How the Test Works */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            How Your Eye Test Works
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-200 to-cyan-200 dark:from-blue-700 dark:to-cyan-700 hidden md:block transition-colors duration-500"></div>

            {steps.map((step, index) => (
              <div
                key={index}
                ref={el => stepsRef.current[index] = el}
                className={`flex items-center mb-12 opacity-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="flex-1">
                  <div className={`p-8 bg-white/70 dark:bg-gray-800/40 backdrop-blur-md rounded-3xl shadow-xl border border-white/50 dark:border-gray-700 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                        {step.number}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
                  </div>
                </div>

                <div className="hidden md:block w-16 h-16 bg-white dark:bg-gray-900 border-4 border-blue-600 dark:border-blue-500 rounded-full flex items-center justify-center z-10 transition-colors duration-500">
                  <CheckCircle className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>

                <div className="flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

     

      {/* Advanced Tech Highlight */}
      <section className="py-24 px-6 bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-gray-900 text-white overflow-hidden relative transition-colors duration-500">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-8 leading-tight">Advanced Diagnostic Technology</h2>
              <p className="text-xl text-blue-50 dark:text-blue-100 mb-8 leading-relaxed opacity-90 transition-opacity duration-500">
                Our clinics are equipped with the latest optical technology, including digital retinal imaging
                and automated refraction systems, ensuring the highest level of accuracy for your eye exam.
              </p>
              <ul className="space-y-4">
                {['Digital Retinal Mapping', 'Ocular Coherence Tomography', 'Automated Refraction'].map((tech, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg font-medium">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="bg-white/10 dark:bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/20 transition-colors duration-500">
                <div className="flex items-center justify-center w-full h-80 bg-gradient-to-br from-blue-400 to-cyan-400 dark:from-blue-600 dark:to-cyan-600 rounded-2xl shadow-inner transition-colors duration-500">
                  <Zap className="w-32 h-32 text-white animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="py-24 px-6 bg-white dark:bg-gray-950 transition-colors duration-500">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-[3rem] p-16 text-center text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <h2 className="text-5xl font-bold mb-8">Ready to see clearly?</h2>
              <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
                Book your professional eye test today and start your journey to better vision.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/appointments" className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-bold text-xl hover:scale-105 transition-all duration-300 shadow-xl flex items-center justify-center gap-3">
                  <Calendar className="w-6 h-6" />
                  Schedule Now
                </Link>
                <Link to="/contact" className="px-10 py-5 bg-transparent border-2 border-white text-white rounded-2xl font-bold text-xl hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center gap-3">
                  <Phone className="w-6 h-6" />
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default EyeTests;
