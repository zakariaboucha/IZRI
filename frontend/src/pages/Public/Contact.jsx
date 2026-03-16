import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import toast from 'react-hot-toast';
import BackAxios from '../../api/axios';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShoppingBag,
  Calendar,
  Eye,
  MessageCircle,
  Send,
  CheckCircle,
  Star,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Headphones,
  Shield,
  Zap,
  ArrowRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const heroRef = useRef(null);
  const contactInfoRef = useRef(null);
  const formRef = useRef(null);
  const mapRef = useRef(null);
  const quickActionsRef = useRef(null);
  const supportRef = useRef(null);
  const ctaRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [publicSettings, setPublicSettings] = useState(null);

  useEffect(() => {
    const fetchPublicSettings = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api/settings/public`);
        const data = await response.json();
        setPublicSettings(data);
      } catch (error) {
        console.error("Error fetching public settings:", error);
      }
    };
    fetchPublicSettings();
  }, []);

  useEffect(() => {
    // Hero animations
    gsap.fromTo(
  ".map-container",
  { opacity: 0, scale: 0.9 },
  {
    opacity: 1,
    scale: 1,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".map-section",
      start: "top 70%",
    },
  }
);

gsap.fromTo(
  ".map-card",
  { opacity: 0, y: 50 },
  {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 0.4,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".map-section",
      start: "top 70%",
    },
  }
);
    gsap.fromTo('.contact-hero-title',
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );
    gsap.fromTo('.contact-hero-subtitle',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: 'power3.out' }
    );

    gsap.fromTo('.floating-contact-icon',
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
    gsap.to('.floating-contact-icon', {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });

    // Contact info cards animation
    ScrollTrigger.create({
      trigger: '.contact-info-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.contact-card',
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

    // Contact form animation
    ScrollTrigger.create({
      trigger: '.contact-form-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.form-field',
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out'
          }
        );
        gsap.fromTo('.form-submit-btn',
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.6, delay: 0.4, ease: 'back.out(1.7)' }
        );
      }
    });

    // Map animation
    ScrollTrigger.create({
      trigger: '.map-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.map-container',
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
        );
        gsap.fromTo('.map-marker',
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: 0.5,
            ease: 'back.out(1.7)'
          }
        );
      }
    });

    // Quick actions animation
    ScrollTrigger.create({
      trigger: '.quick-actions-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.action-card',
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

    // Support section animation
    ScrollTrigger.create({
      trigger: '.support-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.support-text',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );
        gsap.fromTo('.support-icon',
          { opacity: 0, scale: 0.5 },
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

    // CTA section animation
    ScrollTrigger.create({
      trigger: '.cta-contact-section',
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo('.cta-contact-content',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );
        gsap.fromTo('.cta-contact-btn',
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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await BackAxios.post('/api/contact/submit', formData);
      toast.success(response.data.message || 'Message sent successfully!');
      setIsSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error('Contact error:', error);
      const errorMessage = error.response?.data?.message || 'Something went wrong. Please try again later.';
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      content: publicSettings?.site?.address || "123 Vision Street, Optical District, NY 10001",
      link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(publicSettings?.site?.address || "123 Vision Street, Optical District, NY 10001")}`
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      content: publicSettings?.site?.phone || "+1 (555) 123-4567",
      link: `tel:${publicSettings?.site?.phone || "+15551234567"}`
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      content: publicSettings?.site?.email || "info@optique.com",
      link: `mailto:${publicSettings?.site?.email || "info@optique.com"}`
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Opening Hours",
      content: "Mon-Fri: 9AM-7PM, Sat: 10AM-6PM, Sun: 11AM-5PM"
    }
  ];

  const quickActions = [
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: "Shop Glasses",
      description: "Browse our premium collection of eyewear",
      buttonText: "Shop Now",
      buttonColor: "bg-blue-600 hover:bg-blue-700",
      link: "/shop"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Book Eye Test",
      description: "Schedule your comprehensive eye examination",
      buttonText: "Book Now",
      buttonColor: "bg-cyan-600 hover:bg-cyan-700",
      link: "/appointments"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Schedule Appointment",
      description: "Book a consultation with our specialists",
      buttonText: "Schedule",
      buttonColor: "bg-purple-600 hover:bg-purple-700",
      link: "/appointments"
    }
  ];

  const supportFeatures = [
    { icon: <Headphones className="w-6 h-6" />, title: "24/7 Support" },
    { icon: <Shield className="w-6 h-6" />, title: "Expert Advice" },
    { icon: <Zap className="w-6 h-6" />, title: "Quick Response" }
  ];

  const handleCardHover = (e, isEnter) => {
    const card = e.currentTarget;
    const icon = card.querySelector('.card-icon-container');
    const indicator = card.querySelector('.bottom-indicator');
    
    if (isEnter) {
      gsap.to(card, {
        y: -15,
        scale: 1.02,
        boxShadow: '0 40px 80px rgba(0,0,0,0.1)',
        duration: 0.4,
        ease: 'power2.out'
      });
      if (icon) {
        gsap.to(icon, {
          rotate: 10,
          scale: 1.1,
          duration: 0.4,
          ease: 'power2.out'
        });
      }
      if (indicator) {
        gsap.to(indicator, {
          width: '50%',
          duration: 0.4,
          ease: 'power2.out'
        });
      }
    } else {
      gsap.to(card, {
        y: 0,
        scale: 1,
        boxShadow: '0 20px 50px rgba(0,0,0,0.04)',
        duration: 0.4,
        ease: 'power2.inOut'
      });
      if (icon) {
        gsap.to(icon, {
          rotate: 0,
          scale: 1,
          duration: 0.4,
          ease: 'power2.inOut'
        });
      }
      if (indicator) {
        gsap.to(indicator, {
          width: '0%',
          duration: 0.4,
          ease: 'power2.inOut'
        });
      }
    }
  };

  const handleActionCardHover = (e, isEnter) => {
    const card = e.currentTarget;
    const icon = card.querySelector('.action-icon');
    
    if (isEnter) {
      gsap.to(card, {
        y: -20,
        scale: 1.03,
        duration: 0.5,
        ease: 'power2.out'
      });
      if (icon) {
        gsap.to(icon, {
          rotate: 6,
          scale: 1.15,
          duration: 0.5,
          ease: 'back.out(1.7)'
        });
      }
    } else {
      gsap.to(card, {
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: 'power2.inOut'
      });
      if (icon) {
        gsap.to(icon, {
          rotate: 0,
          scale: 1,
          duration: 0.5,
          ease: 'power2.inOut'
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-black transition-colors duration-500">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-12">
        {/* Background gradient animation */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-cyan-100 dark:from-blue-900/20 dark:via-gray-900 dark:to-cyan-900/20 opacity-50 transition-colors duration-500" />

        {/* Floating shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-200 dark:bg-blue-600/30 rounded-full blur-3xl opacity-30 floating-shape transition-colors duration-500" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-cyan-200 dark:bg-cyan-600/30 rounded-full blur-3xl opacity-30 floating-shape transition-colors duration-500" />
        <div className="absolute top-40 right-32 w-24 h-24 bg-blue-300 dark:bg-blue-500/20 rounded-full blur-2xl opacity-20 floating-shape transition-colors duration-500" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="contact-hero-title text-7xl md:text-8xl font-bold text-gray-900 dark:text-white mb-6 leading-tight transition-colors duration-500">
            Contact Us 
          </h1>
          <p className="contact-hero-subtitle text-2xl md:text-3xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed transition-colors duration-500">
            We're here to help you see the world clearly.
          </p>

            {/* Floating 3D Contact Icon */}
            <div className="floating-contact-icon relative w-32 h-32 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full opacity-80 transform rotate-12" />
              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                <MessageCircle className="w-12 h-12 text-blue-600" />
              </div>
            </div>
          </div>
      </section>

      {/* Contact Information Section */}
      <section ref={contactInfoRef} className="contact-info-section py-24 px-6 relative overflow-hidden">
        {/* Subtle background element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 dark:bg-blue-900/10 -skew-x-12 transform origin-top-right -z-10 transition-colors duration-500" />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight transition-colors duration-500">Direct Channels</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div 
                key={index} 
                className="contact-card group"
                onMouseEnter={(e) => handleCardHover(e, true)}
                onMouseLeave={(e) => handleCardHover(e, false)}
              >
                <div className="relative bg-white dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden h-full flex flex-col items-center text-center transition-all duration-500">
                  {/* Decorative corner element */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-50 to-transparent dark:from-blue-900/20 rounded-bl-[5rem] -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700" />
                  
                  <div className="card-icon-container relative mb-8 p-6 bg-blue-50 dark:bg-blue-900/30 rounded-3xl text-blue-600 dark:text-blue-400 transition-all duration-500">
                    {info.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight transition-colors duration-500">{info.title}</h3>
                  
                  <div className="mt-auto">
                    {info.link ? (
                      <a 
                        href={info.link} 
                        target={info.title === "Address" ? "_blank" : "_self"} 
                        rel="noreferrer" 
                        className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-medium transition-colors duration-500">{info.content}</p>
                    )}
                  </div>

                  {/* Bottom indicator */}
                  <div className="bottom-indicator absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full mb-6" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section ref={formRef} className="contact-form-section py-24 px-6 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm transition-colors duration-500">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-gray-900 dark:text-white mb-16 transition-colors duration-500">Send Us a Message</h2>

          {isSubmitted ? (
            <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-3xl p-12 text-center transition-colors duration-500">
              <CheckCircle className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-2">Message Sent Successfully!</h3>
              <p className="text-green-600 dark:text-green-400">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-3xl p-12 shadow-xl border border-white/50 dark:border-gray-700 transition-all duration-500">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="form-field">
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 transition-colors duration-500">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:outline-none transition-colors bg-white/50 dark:bg-gray-900/50 dark:text-white"
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 transition-colors duration-500">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:outline-none transition-colors bg-white/50 dark:bg-gray-900/50 dark:text-white"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="form-field">
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 transition-colors duration-500">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:outline-none transition-colors bg-white/50 dark:bg-gray-900/50 dark:text-white"
                  />
                </div>
                <div className="form-field">
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 transition-colors duration-500">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:outline-none transition-colors bg-white/50 dark:bg-gray-900/50 dark:text-white"
                    required
                  />
                </div>
              </div>

              <div className="form-field mb-8">
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3 transition-colors duration-500">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="6"
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:outline-none transition-colors bg-white/50 dark:bg-gray-900/50 dark:text-white resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="form-submit-btn w-full md:w-auto px-12 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="map-section py-28 px-6 relative overflow-hidden">

  {/* Background gradient */}
  <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent dark:from-blue-900/10 -z-10"></div>

  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
      Visit Our Store
    </h2>

    <p className="text-xl text-gray-600 dark:text-gray-400 mb-14">
      Discover our premium optical boutique in Nador
    </p>

    {/* Map container */}
    <div className="map-container relative h-[520px] rounded-[2.5rem] overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.15)]">

      <iframe
        src="https://www.google.com/maps?q=35.176122,-2.923722&z=17&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        className="grayscale-[15%] contrast-[1.05] transition-all duration-700 hover:grayscale-0"
      />

      {/* Glass Card */}
      <div className="map-card absolute bottom-8 left-8 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border border-white/30 dark:border-gray-700 p-7 rounded-2xl shadow-2xl max-w-sm">

        <div className="flex items-start gap-4">

          <div className="p-3 bg-blue-600 text-white rounded-xl">
            <MapPin className="w-6 h-6"/>
          </div>

          <div>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Optique Izri
            </h3>

            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
              60 Rue KHALID IBN ELOUALID  
              Nador, Morocco
            </p>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-3 text-yellow-400">

              <Star className="w-4 h-4 fill-yellow-400"/>
              <Star className="w-4 h-4 fill-yellow-400"/>
              <Star className="w-4 h-4 fill-yellow-400"/>
              <Star className="w-4 h-4 fill-yellow-400"/>
              <Star className="w-4 h-4 fill-yellow-400"/>

              <span className="text-gray-600 dark:text-gray-400 text-sm ml-2">
                5.0 Rating
              </span>

            </div>

            {/* Button */}
            <a
              href="https://www.google.com/maps/place/Optique+izri"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Get Directions
              <ArrowRight className="w-4 h-4"/>
            </a>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* Quick Actions Section */}
      <section ref={quickActionsRef} className="quick-actions-section py-24 px-6 bg-gradient-to-b from-transparent via-blue-50/30 dark:via-blue-900/10 to-transparent transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight transition-colors duration-500">How Can We Help?</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto transition-colors duration-500">Explore our most popular services for immediate assistance</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {quickActions.map((action, index) => (
              <div 
                key={index} 
                className="action-card group"
                onMouseEnter={(e) => handleActionCardHover(e, true)}
                onMouseLeave={(e) => handleActionCardHover(e, false)}
              >
                <div className="relative bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white dark:border-gray-800 rounded-[3rem] p-12 shadow-[0_25px_60px_rgba(0,0,0,0.03)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.2)] transition-all duration-700 h-full flex flex-col">
                  {/* Glass highlight */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 dark:via-gray-700/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[3rem]" />
                  
                  <div className="action-icon relative mb-10 w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center text-white shadow-lg transition-all duration-500">
                    {action.icon}
                  </div>

                  <div className="relative mb-8">
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight transition-colors duration-500">{action.title}</h3>
                    <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-500">{action.description}</p>
                  </div>

                  <div className="relative mt-auto">
                    <Link 
                      to={action.link} 
                      className={`w-full ${action.buttonColor} text-white px-8 py-5 rounded-[1.5rem] font-bold text-lg transition-all duration-500 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl overflow-hidden relative`}
                    >
                      <span className="relative z-10">{action.buttonText}</span>
                      <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform duration-500" />
                      {/* Shine effect */}
                      <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-full transition-all duration-1000 ease-in-out" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Support Section */}
      <section ref={supportRef} className="support-section py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-8 transition-colors duration-500">Customer Support</h2>
          <p className="support-text text-2xl text-gray-600 dark:text-gray-400 leading-relaxed mb-12 transition-colors duration-500">
            Our team is available to assist you with eyewear selection, eye test appointments, and product inquiries.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {supportFeatures.map((feature, index) => (
              <div key={index} className="support-icon">
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/50 dark:border-gray-700 transition-all duration-500">
                  <div className="text-blue-600 dark:text-blue-400 mb-3 flex justify-center">
                    {feature.icon}
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white transition-colors duration-500">{feature.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section ref={ctaRef} className="cta-contact-section py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-16 text-center shadow-2xl">
            <h2 className="cta-contact-content text-5xl font-bold text-white mb-8">Ready to Improve Your Vision?</h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/shop" className="cta-contact-btn bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Shop Glasses
              </Link>
              <Link to="/appointments" className="cta-contact-btn bg-transparent border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                <Eye className="w-5 h-5" />
                Book Eye Test
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
