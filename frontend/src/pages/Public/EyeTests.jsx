import React, { useEffect, useRef, useState } from 'react';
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
  Star,
  Award,
  Users,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EyeTests = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [countersVisible, setCountersVisible] = useState(false);

  // Refs for GSAP animations
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const floatingEyeRef = useRef(null);
  const introRef = useRef(null);
  const servicesRef = useRef(null);
  const stepsRef = useRef([]);
  const equipmentRef = useRef(null);
  const ctaRef = useRef(null);
  const statsRef = useRef([]);
  const faqRef = useRef([]);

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
    ScrollTrigger.batch(introRef.current?.children || [], {
      onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.2, duration: 0.8 }),
      onLeaveBack: batch => gsap.set(batch, { opacity: 0, y: 30 })
    });

    ScrollTrigger.batch(servicesRef.current?.children || [], {
      onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, duration: 0.8 }),
      onLeaveBack: batch => gsap.set(batch, { opacity: 0, y: 30 })
    });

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

    // Equipment section
    ScrollTrigger.create({
      trigger: equipmentRef.current,
      start: "top 70%",
      onEnter: () => {
        gsap.to(equipmentRef.current.querySelector('.equipment-image'), {
          opacity: 1, x: 0, duration: 1
        });
        gsap.to(equipmentRef.current.querySelector('.equipment-text'), {
          opacity: 1, x: 0, duration: 1, delay: 0.2
        });
      }
    });

    // CTA section
    ScrollTrigger.create({
      trigger: ctaRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 });
      }
    });

    // Stats counters
    ScrollTrigger.create({
      trigger: statsRef.current[0],
      start: "top 80%",
      onEnter: () => {
        if (!countersVisible) {
          setCountersVisible(true);
          animateCounters();
        }
      }
    });

    // FAQ items
    faqRef.current.forEach((item, index) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top 85%",
        onEnter: () => {
          gsap.to(item, { opacity: 1, y: 0, duration: 0.6, delay: index * 0.1 });
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [countersVisible]);

  const animateCounters = () => {
    const counters = [
      { element: statsRef.current[0], target: 12000, suffix: '+' },
      { element: statsRef.current[1], target: 15, suffix: '' },
      { element: statsRef.current[2], target: 4.9, suffix: '', decimal: true },
      { element: statsRef.current[3], target: 50, suffix: '+' }
    ];

    counters.forEach(counter => {
      if (counter.element) {
        gsap.fromTo(counter.element,
          { textContent: 0 },
          {
            textContent: counter.target,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: counter.decimal ? 0.1 : 1 },
            onUpdate: function () {
              const value = counter.decimal ?
                this.targets()[0].textContent.toFixed(1) :
                Math.floor(this.targets()[0].textContent);
              counter.element.textContent = value + counter.suffix;
            }
          }
        );
      }
    });
  };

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

  const faqs = [
    {
      question: "How long does an eye test take?",
      answer: "Eye tests typically take 30-90 minutes depending on the type of examination. Standard vision tests take about 30 minutes, while comprehensive eye health checks may take up to 90 minutes."
    },
    {
      question: "Do I need an appointment?",
      answer: "Yes, appointments are required to ensure we can provide you with the dedicated time and attention you deserve. Walk-ins may be accommodated based on availability."
    },
    {
      question: "Can I get glasses after the test?",
      answer: "Absolutely! After your eye test, we can help you select the perfect frames and lenses based on your prescription and lifestyle needs."
    },
    {
      question: "How often should I have an eye test?",
      answer: "We recommend having a comprehensive eye test every 1-2 years, or more frequently if you have existing eye conditions, diabetes, or other health concerns."
    },
    {
      question: "What should I bring to my appointment?",
      answer: "Please bring your current glasses or contact lenses, a list of any medications you're taking, and your insurance information if applicable."
    }
  ];

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-12 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-[length:200%_100%]"
      >
        {/* Floating decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000"></div>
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
            <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-xl">
              Book Appointment
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 px-6">
        <div ref={introRef} className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8 opacity-0">
            <div className="p-4 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl">
              <Eye className="w-12 h-12 text-blue-600" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 opacity-0">
            Why Regular Eye Tests Matter
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed opacity-0">
            Regular eye examinations help detect vision problems early and ensure optimal eye health.
            Our comprehensive tests use state-of-the-art technology to provide accurate results and
            personalized care for your unique vision needs.
          </p>
        </div>
      </section>

      {/* Eye Test Services */}
      <section className="py-24 px-6 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Our Eye Test Services
          </h2>

          <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group opacity-0 translate-y-8"
                >
                  <div className="p-8 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/50">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>

                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center text-gray-500">
                        <Clock className="w-4 h-4 mr-2" />
                        <span className="text-sm">{service.duration}</span>
                      </div>
                    </div>

                    <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 flex items-center justify-center group">
                      Book Appointment
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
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
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            How Your Eye Test Works
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-200 to-cyan-200 hidden md:block"></div>

            {steps.map((step, index) => (
              <div
                key={index}
                ref={el => stepsRef.current[index] = el}
                className={`flex items-center mb-12 opacity-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="flex-1">
                  <div className={`p-8 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl border border-white/50 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                        {step.number}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>

                <div className="hidden md:block w-16 h-16 bg-white border-4 border-blue-600 rounded-full flex items-center justify-center z-10">
                  <CheckCircle className="w-8 h-8 text-blue-600" />
                </div>

                <div className="flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Equipment Section */}
      <section ref={equipmentRef} className="py-24 px-6 bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="equipment-image opacity-0 -translate-x-12">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl opacity-20 blur-2xl"></div>
                <div className="relative bg-white/80 backdrop-blur-md rounded-3xl p-12 border border-white/50">
                  <Microscope className="w-32 h-32 text-blue-600 mx-auto mb-6" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-100 rounded-xl">
                      <Eye className="w-8 h-8 text-blue-600 mb-2" />
                      <p className="text-sm font-semibold">Digital Retina Imaging</p>
                    </div>
                    <div className="p-4 bg-cyan-100 rounded-xl">
                      <Search className="w-8 h-8 text-cyan-600 mb-2" />
                      <p className="text-sm font-semibold">Auto Refraction</p>
                    </div>
                    <div className="p-4 bg-indigo-100 rounded-xl">
                      <Monitor className="w-8 h-8 text-indigo-600 mb-2" />
                      <p className="text-sm font-semibold">Visual Field Testing</p>
                    </div>
                    <div className="p-4 bg-purple-100 rounded-xl">
                      <Award className="w-8 h-8 text-purple-600 mb-2" />
                      <p className="text-sm font-semibold">OCT Scanning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="equipment-text opacity-0 translate-x-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Advanced Diagnostic Technology
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Optique uses state-of-the-art diagnostic tools to provide precise and reliable eye examinations.
                Our equipment is regularly updated to ensure we offer the latest in eye care technology.
              </p>

              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">FDA-Approved Equipment</h4>
                    <p className="text-gray-600">All our diagnostic tools meet the highest safety and accuracy standards</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Certified Technicians</h4>
                    <p className="text-gray-600">Our staff is trained to operate all equipment with precision</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Immediate Results</h4>
                    <p className="text-gray-600">Get your test results and prescription the same day</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book Appointment CTA */}
      <section ref={ctaRef} className="py-24 px-6 opacity-0 translate-y-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-600 rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Book Your Eye Test Today
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Take the first step towards clearer vision and better eye health.
                Schedule your appointment with our expert optometrists.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Appointment
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center">
                  <Phone className="w-5 h-5 mr-2" />
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Trust Statistics */}
      <section className="py-24 px-6 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Trusted by Thousands
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center opacity-0 translate-y-8" ref={el => statsRef.current[0] = el}>
              <div className="p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/50">
                <Glasses className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <div className="text-4xl font-bold text-gray-900 mb-2">0+</div>
                <p className="text-gray-600 font-medium">Glasses Sold</p>
              </div>
            </div>

            <div className="text-center opacity-0 translate-y-8" ref={el => statsRef.current[1] = el}>
              <div className="p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/50">
                <Users className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
                <div className="text-4xl font-bold text-gray-900 mb-2">0</div>
                <p className="text-gray-600 font-medium">Certified Specialists</p>
              </div>
            </div>

            <div className="text-center opacity-0 translate-y-8" ref={el => statsRef.current[2] = el}>
              <div className="p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/50">
                <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <div className="text-4xl font-bold text-gray-900 mb-2">0</div>
                <p className="text-gray-600 font-medium">Customer Rating</p>
              </div>
            </div>

            <div className="text-center opacity-0 translate-y-8" ref={el => statsRef.current[3] = el}>
              <div className="p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/50">
                <Award className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <div className="text-4xl font-bold text-gray-900 mb-2">0+</div>
                <p className="text-gray-600 font-medium">Modern Equipment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                ref={el => faqRef.current[index] = el}
                className="opacity-0 translate-y-4"
              >
                <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg border border-white/50 overflow-hidden">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-white/50 transition-colors duration-300"
                  >
                    <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>

                  <div className={`overflow-hidden transition-all duration-300 ${expandedFaq === index ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="px-8 pb-6">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Optique
              </h3>
              <p className="text-gray-400">
                Your trusted partner for professional eye care and stylish eyewear.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Eyeglasses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sunglasses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Lenses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Eye Tests</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Appointments</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Consultations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Insurance</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4 mb-6">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>

              <div className="space-y-2 text-gray-400">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span className="text-sm">1-800-OPTIQUE</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span className="text-sm">info@optique.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm">123 Optical Ave, City</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Optique. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EyeTests;
