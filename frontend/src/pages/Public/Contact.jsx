import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

  useEffect(() => {
    // Hero animations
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      content: "123 Vision Street, Optical District, NY 10001"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      content: "+1 (555) 123-4567"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      content: "info@optique.com"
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
      buttonColor: "bg-blue-600 hover:bg-blue-700"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Book Eye Test",
      description: "Schedule your comprehensive eye examination",
      buttonText: "Book Now",
      buttonColor: "bg-cyan-600 hover:bg-cyan-700"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Schedule Appointment",
      description: "Book a consultation with our specialists",
      buttonText: "Schedule",
      buttonColor: "bg-purple-600 hover:bg-purple-700"
    }
  ];

  const supportFeatures = [
    { icon: <Headphones className="w-6 h-6" />, title: "24/7 Support" },
    { icon: <Shield className="w-6 h-6" />, title: "Expert Advice" },
    { icon: <Zap className="w-6 h-6" />, title: "Quick Response" }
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
          <h1 className="contact-hero-title text-7xl md:text-8xl font-bold text-gray-900 mb-6 leading-tight">
            Contact Optique
          </h1>
          <p className="contact-hero-subtitle text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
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
      <section ref={contactInfoRef} className="contact-info-section py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-16">Get in Touch</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-card group">
                <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-white/50">
                  <div className="text-blue-600 mb-4">
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{info.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section ref={formRef} className="contact-form-section py-24 px-6 bg-white/30 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-16">Send Us a Message</h2>

          {isSubmitted ? (
            <div className="bg-green-50 border-2 border-green-200 rounded-3xl p-12 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-green-800 mb-2">Message Sent Successfully!</h3>
              <p className="text-green-600">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-md rounded-3xl p-12 shadow-xl border border-white/50">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="form-field">
                  <label className="block text-gray-700 font-semibold mb-3">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 focus:outline-none transition-colors bg-white/50"
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="block text-gray-700 font-semibold mb-3">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 focus:outline-none transition-colors bg-white/50"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="form-field">
                  <label className="block text-gray-700 font-semibold mb-3">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 focus:outline-none transition-colors bg-white/50"
                  />
                </div>
                <div className="form-field">
                  <label className="block text-gray-700 font-semibold mb-3">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 focus:outline-none transition-colors bg-white/50"
                    required
                  />
                </div>
              </div>

              <div className="form-field mb-8">
                <label className="block text-gray-700 font-semibold mb-3">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="6"
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 focus:outline-none transition-colors bg-white/50 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="form-submit-btn w-full md:w-auto px-12 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Map Section */}
      <section ref={mapRef} className="map-section py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-8">Visit Our Optical Store</h2>
          <p className="text-xl text-gray-600 mb-12">Find us at our convenient location in the heart of the city</p>

          <div className="map-container relative rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 h-96 flex items-center justify-center relative">
              <div className="absolute inset-0 opacity-30">
                <div className="grid grid-cols-8 gap-4 h-full">
                  {[...Array(32)].map((_, i) => (
                    <div key={i} className="border border-gray-300/30" />
                  ))}
                </div>
              </div>

              {/* Map Marker */}
              <div className="map-marker relative z-10">
                <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-30" />
                <div className="relative bg-red-500 text-white p-4 rounded-full shadow-xl">
                  <MapPin className="w-8 h-8" />
                </div>
              </div>

              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg">
                <p className="font-bold text-gray-900">Optique Store</p>
                <p className="text-gray-600">123 Vision Street</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section ref={quickActionsRef} className="quick-actions-section py-24 px-6 bg-white/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-16">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {quickActions.map((action, index) => (
              <div key={index} className="action-card group">
                <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-white/50">
                  <div className="text-blue-600 mb-4">
                    {action.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{action.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{action.description}</p>
                  <button className={`${action.buttonColor} text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2 group-hover:shadow-lg`}>
                    {action.buttonText}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Support Section */}
      <section ref={supportRef} className="support-section py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-8">Customer Support</h2>
          <p className="support-text text-2xl text-gray-600 leading-relaxed mb-12">
            Our team is available to assist you with eyewear selection, eye test appointments, and product inquiries.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {supportFeatures.map((feature, index) => (
              <div key={index} className="support-icon">
                <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/50">
                  <div className="text-blue-600 mb-3 flex justify-center">
                    {feature.icon}
                  </div>
                  <p className="font-semibold text-gray-900">{feature.title}</p>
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
              <button className="cta-contact-btn bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Shop Glasses
              </button>
              <button className="cta-contact-btn bg-transparent border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                <Eye className="w-5 h-5" />
                Book Eye Test
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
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
              <h3 className="text-xl font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Follow Us</h3>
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

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">© 2024 Optique. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
