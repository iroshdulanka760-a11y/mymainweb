/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Monitor, 
  Smartphone, 
  ShoppingBag, 
  RefreshCw, 
  Settings, 
  CheckCircle2, 
  Mail, 
  MapPin, 
  MessageSquare, 
  ChevronRight, 
  Menu, 
  X, 
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2">
          <span className="text-neon-blue">DULA</span> H4X
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-white/70 hover:text-neon-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="btn-neon text-sm py-2 px-6">
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-b border-white/10 p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-white/70 hover:text-neon-blue"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)} className="btn-neon text-center mt-4">
              Get Started
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-neon-blue/10 text-neon-blue text-xs font-bold tracking-widest uppercase mb-6 border border-neon-blue/20">
            Next-Gen Web Solutions
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-8 tracking-tighter">
            Professional <br />
            <span className="text-neon-blue">Website Development</span> <br />
            Services
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            We build modern, fast, and mobile-friendly websites for businesses. 
            Transform your digital presence with DULA H4X.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="btn-neon flex items-center justify-center gap-2">
              Order Your Website <ChevronRight size={20} />
            </a>
            <a href="#portfolio" className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-all flex items-center justify-center gap-2">
              View Portfolio
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Business Websites",
      desc: "Professional corporate websites tailored to your brand identity and goals.",
      icon: <Monitor className="text-neon-blue" size={32} />,
    },
    {
      title: "Portfolio Websites",
      desc: "Stunning showcases for creatives, freelancers, and professionals.",
      icon: <RefreshCw className="text-neon-blue" size={32} />,
    },
    {
      title: "E-Commerce Websites",
      desc: "Full-featured online stores with secure payment integration and product management.",
      icon: <ShoppingBag className="text-neon-blue" size={32} />,
    },
    {
      title: "Website Redesign",
      desc: "Modernize your outdated website with a fresh look and improved performance.",
      icon: <RefreshCw className="text-neon-blue" size={32} />,
    },
    {
      title: "Website Maintenance",
      desc: "Regular updates, security patches, and performance optimization for your site.",
      icon: <Settings className="text-neon-blue" size={32} />,
    },
    {
      title: "Mobile Optimization",
      desc: "Ensuring your website looks and works perfectly on all screen sizes.",
      icon: <Smartphone className="text-neon-blue" size={32} />,
    }
  ];

  return (
    <section id="services" className="section-padding bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Services</h2>
          <div className="w-20 h-1 bg-neon-blue mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="glass-card p-8 hover:bg-white/10 transition-all group"
            >
              <div className="mb-6 p-4 bg-neon-blue/10 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-white/60 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const packages = [
    {
      name: "Starter Package",
      price: "Rs 25,000",
      features: ["1–3 Pages Website", "Mobile Friendly", "Contact Form", "Basic Animations", "1 Month Support"],
      popular: false
    },
    {
      name: "Business Package",
      price: "Rs 60,000",
      features: ["5–10 Pages Website", "Responsive Design", "Contact Form + Google Map", "Basic SEO", "3 Months Support"],
      popular: true
    },
    {
      name: "Professional Package",
      price: "Rs 100,000",
      features: ["10–20 Pages Website", "Admin Panel", "Modern UI Design", "SEO Setup", "6 Months Support"],
      popular: false
    },
    {
      name: "E-Commerce Website",
      price: "Rs 180,000",
      features: ["Online Store", "Product Management", "Order System", "Payment Gateway Ready", "1 Year Support"],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Pricing Plans</h2>
          <div className="w-20 h-1 bg-neon-blue mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-8 flex flex-col relative ${pkg.popular ? 'border-neon-blue/50 scale-105 z-10' : ''}`}
            >
              {pkg.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-blue text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-display font-bold mb-2">{pkg.name}</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-neon-blue">{pkg.price}</span>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-sm text-white/70">
                    <CheckCircle2 size={16} className="text-neon-blue shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`w-full py-3 rounded-full text-center font-bold transition-all ${pkg.popular ? 'bg-neon-blue text-black' : 'border border-white/20 hover:border-neon-blue hover:text-neon-blue'}`}>
                Choose Plan
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "Luxe Real Estate", category: "Business", img: "https://picsum.photos/seed/realestate/800/600" },
    { title: "Fresh Food Delivery", category: "E-Commerce", img: "https://picsum.photos/seed/food/800/600" },
    { title: "Creative Studio", category: "Portfolio", img: "https://picsum.photos/seed/studio/800/600" },
    { title: "Health & Fitness", category: "Business", img: "https://picsum.photos/seed/fitness/800/600" },
    { title: "Tech Blog", category: "Redesign", img: "https://picsum.photos/seed/tech/800/600" },
    { title: "Fashion Store", category: "E-Commerce", img: "https://picsum.photos/seed/fashion/800/600" },
  ];

  return (
    <section id="portfolio" className="section-padding bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Portfolio</h2>
          <div className="w-20 h-1 bg-neon-blue mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl aspect-video cursor-pointer"
            >
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-neon-blue text-xs font-bold uppercase tracking-widest mb-2">{project.category}</span>
                <h3 className="text-2xl font-display font-bold flex items-center gap-2">
                  {project.title} <ExternalLink size={20} />
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Let's Build Something <span className="text-neon-blue">Amazing</span></h2>
            <p className="text-white/60 text-lg mb-10">
              Ready to take your business online? Contact us today for a free consultation and quote.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-neon-blue/10 rounded-xl text-neon-blue">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email Us</h4>
                  <p className="text-white/60">hello@dulah4x.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="p-4 bg-neon-blue/10 rounded-xl text-neon-blue">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">WhatsApp</h4>
                  <p className="text-white/60">+94 7X XXX XXXX</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="p-4 bg-neon-blue/10 rounded-xl text-neon-blue">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Location</h4>
                  <p className="text-white/60">Colombo, Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 md:p-10">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-neon-blue outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-neon-blue outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-neon-blue outline-none transition-colors appearance-none">
                  <option className="bg-black">Starter Package</option>
                  <option className="bg-black">Business Package</option>
                  <option className="bg-black">Professional Package</option>
                  <option className="bg-black">E-Commerce Website</option>
                  <option className="bg-black">Other Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-neon-blue outline-none transition-colors" placeholder="Tell us about your project..."></textarea>
              </div>
              <button className="btn-neon w-full py-4 flex items-center justify-center gap-2">
                Send Message <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <a href="#home" className="text-2xl font-display font-bold tracking-tighter mb-4 block">
            <span className="text-neon-blue">DULA</span> H4X
          </a>
          <p className="text-white/40 text-sm">
            © 2026 DULA H4X Web Solutions – All Rights Reserved.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-neon-blue hover:text-black transition-all">
            <Twitter size={20} />
          </a>
          <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-neon-blue hover:text-black transition-all">
            <Linkedin size={20} />
          </a>
          <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-neon-blue hover:text-black transition-all">
            <Github size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/947XXXXXXXXX" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300 group"
    >
      <MessageSquare size={24} fill="white" />
      <span className="font-bold hidden md:inline">Chat on WhatsApp</span>
    </a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-black min-h-screen selection:bg-neon-blue/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
