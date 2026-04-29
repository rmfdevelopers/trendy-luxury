'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Shirt, Package, Tag, Truck, Scissors, Users, CheckCheck, 
  Loader2, ArrowRight, Instagram, MapPin, Mail, Phone, 
  ImageOff, Zap, Globe, Sparkles, Menu, X, Heart
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: layered
// Divider Style: D-GRID
// Typography Personality: editorial

const brand = {
  name: "Trendy Luxury",
  tagline: "The Urban Elite Experience.",
  description: "The No. 1 drip store for the modern street aristocrat. Curating premium high-end fashion for the bold and the refined.",
  industry: "fashion",
  region: "nigeria",
  currency: "₦"
};

const contact = {
  instagram: "@trendy_luxury.ng",
  address: "Adebisi Oyenola Idado Estate Lekki, Lagos Nigeria",
  whatsapp: "",
  email: ""
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1761660896938-95ea6219cae8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  products: [
    "https://images.unsplash.com/photo-1761660896938-95ea6219cae8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1761660896938-95ea6219cae8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1761660896938-95ea6219cae8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1761660896938-95ea6219cae8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  ]
};

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br
        from-[var(--secondary)] to-[var(--primary)]/20 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image src={src} alt={alt} fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority}
      onError={() => setError(true)} />
  );
}

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroReveal = useScrollReveal(0.1);
  const aboutReveal = useScrollReveal(0.2);
  const galleryReveal = useScrollReveal(0.15);
  const productsReveal = useScrollReveal(0.15);
  const featuresReveal = useScrollReveal(0.2);
  const testimonialsReveal = useScrollReveal(0.2);
  const contactReveal = useScrollReveal(0.2);

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  const navLinks = [
    { name: "The Vault", href: "#products" },
    { name: "Our Story", href: "#about" },
    { name: "The Lookbook", href: "#gallery" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <main className="relative">
      {/* HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[var(--secondary)]/95 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#home" className="text-3xl font-heading font-black tracking-tighter flex items-center gap-2 group">
            <span className="bg-[var(--primary)] text-black px-2.5 py-0.5 rounded-sm group-hover:rotate-6 transition-transform">T</span>
            <span className="text-white">LUXURY</span>
          </a>

          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-white/60 hover:text-[var(--primary)] text-sm font-bold uppercase tracking-widest transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#contact" className="bg-[var(--primary)] text-black px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
              Claim Your Look
            </a>
          </nav>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* MOBILE NAV */}
      <div className={`fixed inset-0 z-[100] transition-all duration-500 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-[var(--secondary)] p-10 flex flex-col transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <button className="self-end text-white mb-12" onClick={() => setIsMenuOpen(false)}><X size={32} /></button>
          <div className="flex flex-col gap-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-4xl font-heading font-bold text-white hover:text-[var(--primary)] transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="mt-8 bg-[var(--primary)] text-black py-5 text-center font-black text-lg uppercase rounded-xl">
              Claim Your Look
            </a>
          </div>
        </div>
      </div>

      {/* HERO - HR-A Variant + V5 Animation */}
      <section id="home" className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-[var(--secondary)] via-[var(--secondary)] to-[var(--primary)]/10 px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-[var(--primary)]/10 rounded-full blur-[120px] pointer-events-none animate-float" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-white/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div ref={heroReveal.ref} className={`relative z-10 text-center max-w-5xl transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-20'}`}>
          <h1 className="font-heading text-6xl md:text-[9rem] font-black text-white leading-[0.85] tracking-tighter mb-8">
            OWN THE <span className="text-[var(--primary)]">STREET.</span>
          </h1>
          <p className="text-white/50 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed mb-12 font-light">
            {brand.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#products" className="bg-[var(--primary)] text-black px-12 py-5 font-black text-lg hover:brightness-110 hover:scale-105 transition-all rounded-full shadow-2xl shadow-[var(--primary)]/20">
              Claim Your Look
            </a>
            <a href="#about" className="border border-white/20 text-white px-12 py-5 font-bold text-lg hover:bg-white/5 transition-all rounded-full backdrop-blur-md">
              Learn More
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-10 hidden lg:block">
          <div className="flex flex-col gap-4">
            <div className="w-1 h-20 bg-gradient-to-b from-[var(--primary)] to-transparent" />
            <p className="vertical-text text-[var(--primary)]/40 font-mono text-xs uppercase tracking-widest">Street Aristocrat</p>
          </div>
        </div>
      </section>

      {/* DIVIDER - D-GRID */}
      <div className="py-10 border-y border-white/10 bg-[var(--secondary)]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-12">
          {['Quality', 'Speed', 'Craft', 'Trust', 'Vision'].map((word, i) => (
            <div key={i} className="flex items-center gap-3 text-white/30 text-sm font-mono tracking-[0.3em] uppercase">
              <div className="w-1 h-1 rounded-full bg-[var(--primary)]" />
              {word}
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT - V3 Animation */}
      <section id="about" className="py-28 bg-[var(--secondary)] overflow-hidden">
        <div ref={aboutReveal.ref} className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <h2 className="text-[var(--primary)] font-mono text-sm tracking-[0.5em] uppercase mb-6">The Drip Standard</h2>
            <h3 className="font-heading text-5xl md:text-7xl font-black text-white leading-none mb-8">Redefining Lagos Aristocracy.</h3>
            <p className="text-white/50 text-xl leading-relaxed mb-12">
              At Trendy Luxury, we don't just sell clothes; we curate a lifestyle. As Lagos' premier destination for street-luxe, we provide unparalleled access to international styles with local speed.
            </p>
            <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-10">
              {[
                { number: "20.1k", label: "Elite Followers" },
                { number: "2.7k", label: "Vault Items" },
                { number: "100%", label: "Satisfaction" }
              ].map((s, i) => (
                <div key={i}>
                  <p className="text-3xl font-heading font-black text-[var(--primary)]">{s.number}</p>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={`relative aspect-square transition-all duration-1000 delay-300 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <div className="absolute -inset-4 border border-[var(--primary)]/20 rounded-3xl translate-x-4 translate-y-4" />
            <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-2xl">
              <SafeImage src={IMAGES.hero} alt="Elite Collection" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY - Bonus Section V2 Animation */}
      <section id="gallery" className="py-28 px-6 bg-[var(--accent)]/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
             <h2 className="font-heading text-6xl font-black text-white mb-4">The Lookbook</h2>
             <p className="text-white/40 uppercase tracking-[0.4em] text-xs">Visuals from the Street Aristocrat collection</p>
          </div>
          <div ref={galleryReveal.ref} className={`columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 transition-all duration-1000 ${galleryReveal.isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div key={idx} className="break-inside-avoid group relative rounded-3xl overflow-hidden cursor-crosshair">
                <SafeImage src={IMAGES.hero} alt={`Lookbook ${idx}`} width={600} height={800} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                   <p className="text-[var(--primary)] font-mono text-xs uppercase tracking-widest">Look No. 0{idx}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS - V4 Staggered Animation */}
      <section id="products" className="py-28 px-6 bg-[var(--secondary)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="font-heading text-6xl md:text-8xl font-black text-white leading-none">THE DROP.</h2>
              <p className="text-white/40 mt-6 text-lg">Limited editions for the top 1%. Sharp delivery nationwide.</p>
            </div>
            <a href="#contact" className="text-[var(--primary)] border-b border-[var(--primary)]/30 pb-2 hover:border-[var(--primary)] transition-all uppercase font-bold tracking-widest text-sm">
              View All Collection →
            </a>
          </div>

          <div ref={productsReveal.ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Aristocrat Velvet Bomber", price: "₦145,000", desc: "Hand-stitched premium velvet." },
              { name: "Lekki Elite Cargoes", price: "₦65,000", desc: "High-density cotton twill." },
              { name: "Urban Gold Signet Tee", price: "₦35,000", desc: "Heavyweight 300gsm cotton." },
              { name: "Premier Street Chelsea", price: "₦195,000", desc: "Italian leather with custom pulls." }
            ].map((p, i) => (
              <div key={i} className={`group transition-all duration-700 ${productsReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-white/5 mb-6">
                  <SafeImage src={IMAGES.products[i]} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4">
                    <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-[var(--primary)] hover:text-black transition-all">
                      <Heart size={18} />
                    </button>
                  </div>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white group-hover:text-[var(--primary)] transition-colors">{p.name}</h3>
                <p className="text-white/40 text-sm mt-2 mb-4 line-clamp-1">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white font-black text-xl">{p.price}</span>
                  <a href="#contact" className="bg-white/5 border border-white/10 text-white px-5 py-2 rounded-lg text-xs font-bold hover:bg-white hover:text-black transition-all uppercase">Order</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES - V7 Animation */}
      <section id="features" className="py-28 px-6 bg-[var(--accent)]/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div ref={featuresReveal.ref} className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Zap className="text-[var(--primary)]" />, title: "Same Day Drip", desc: "Order today, wear today. Exclusive Lekki & Lagos delivery." },
              { icon: <Globe className="text-[var(--primary)]" />, title: "Global Logistics", desc: "Seamless international shipping via DHL, UPS, and FedEx." },
              { icon: <Sparkles className="text-[var(--primary)]" />, title: "Curated Exclusivity", desc: "Every item handpicked to maintain No. 1 drip status." }
            ].map((f, i) => (
              <div key={i} className={`p-10 rounded-3xl bg-white/5 border border-white/5 transition-all duration-700 ${featuresReveal.isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'}`} style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="w-16 h-16 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center mb-8">
                  {f.icon}
                </div>
                <h3 className="font-heading text-3xl font-bold text-white mb-4">{f.title}</h3>
                <p className="text-white/40 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - V9 Animation */}
      <section className="py-28 px-6 bg-[var(--secondary)] overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[50vw] h-full bg-[var(--primary)]/5 skew-x-12 translate-x-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="font-heading text-6xl font-black text-white mb-20">Word on the Street.</h2>
          <div ref={testimonialsReveal.ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Oluwatobi A.", role: "Creative Director", text: "The only shop in Lagos that gets the street-luxe vibe perfectly. Same day delivery saved my event." },
              { name: "Chidi E.", role: "Tech Founder", text: "Quality is unmatched. It feels high-end but looks street. Truly the No. 1 drip store." },
              { name: "Femi G.", role: "Global Consultant", text: "International shipping to London was faster than expected. 10/10 service." }
            ].map((t, i) => (
              <div key={i} className={`p-10 rounded-3xl bg-white/5 border border-white/10 transition-all duration-1000 ${testimonialsReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`} style={{ transitionDelay: `${i * 200}ms` }}>
                <div className="flex gap-1 mb-8">
                  {[1, 2, 3, 4, 5].map(n => <div key={n} className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />)}
                </div>
                <p className="text-xl text-white/70 italic leading-relaxed mb-10 font-light">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--primary)]/20 flex items-center justify-center text-[var(--primary)] font-black">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase text-xs tracking-widest">{t.name}</p>
                    <p className="text-[var(--primary)] text-[10px] uppercase font-mono mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT - C3 Pattern + V1 Animation */}
      <section id="contact" className="py-32 px-6 bg-[var(--primary)]">
        <div ref={contactReveal.ref} className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${contactReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h2 className="font-heading text-7xl md:text-8xl font-black text-black leading-none mb-8">THE VAULT.</h2>
          <p className="text-black/60 text-xl font-medium mb-12 max-w-lg mx-auto">
            Ready to elevate your aesthetic? Visit us in Lekki or send an inquiry for worldwide shipping.
          </p>

          {sent ? (
            <div className="bg-black p-12 rounded-3xl animate-scaleIn shadow-2xl">
              <div className="w-20 h-20 rounded-full bg-[var(--primary)]/20 flex items-center justify-center mb-6 mx-auto">
                <CheckCheck size={40} className="text-[var(--primary)]" />
              </div>
              <h3 className="font-heading text-3xl font-black text-white mb-2">Message Received</h3>
              <p className="text-white/50">One of our lifestyle consultants will respond shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="text-left bg-black p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-40 h-40 bg-[var(--primary)]/10 blur-3xl rounded-full" />
               <div className="relative z-10 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Your Name" required className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white outline-none focus:border-[var(--primary)] transition-all w-full" onChange={e => setForm({...form, name: e.target.value})} />
                    <input type="email" placeholder="Your Email" required className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white outline-none focus:border-[var(--primary)] transition-all w-full" onChange={e => setForm({...form, email: e.target.value})} />
                  </div>
                  <input type="text" placeholder="Lekki / Global Shipping Address" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white outline-none focus:border-[var(--primary)] transition-all w-full" onChange={e => setForm({...form, phone: e.target.value})} />
                  <textarea rows={4} placeholder="Which items are you eyeing?" required className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white outline-none focus:border-[var(--primary)] transition-all w-full resize-none" onChange={e => setForm({...form, message: e.target.value})} />
                  <button type="submit" disabled={loading} className="w-full bg-[var(--primary)] text-black font-black py-5 rounded-xl uppercase tracking-widest flex items-center justify-center gap-3 hover:brightness-110 transition-all">
                    {loading ? <Loader2 className="animate-spin" /> : <>Access The Vault <ArrowRight size={20} /></>}
                  </button>
               </div>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER - F2 Pattern */}
      <footer className="bg-[var(--secondary)] py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-2">
            <a href="#home" className="text-4xl font-heading font-black tracking-tighter inline-block mb-8">
              <span className="text-[var(--primary)]">T</span>LUXURY
            </a>
            <p className="text-white/40 text-lg max-w-sm leading-relaxed mb-10">
              Curating premium high-end fashion for the modern Lagos street aristocrat. Sharp delivery, nationwide.
            </p>
            <div className="flex gap-6">
              <a href="https://instagram.com/trendy_luxury.ng" target="_blank" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all">
                <Phone size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8">The Collection</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#products" className="hover:text-[var(--primary)] transition-colors">Aristocrat Bombers</a></li>
              <li><a href="#products" className="hover:text-[var(--primary)] transition-colors">Elite Cargoes</a></li>
              <li><a href="#products" className="hover:text-[var(--primary)] transition-colors">Signet Tees</a></li>
              <li><a href="#products" className="hover:text-[var(--primary)] transition-colors">Chelsea Vault</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8">Lagos HQ</h4>
            <div className="space-y-6 text-white/40 text-sm leading-relaxed">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0 text-[var(--primary)]" />
                <span>{contact.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-[var(--primary)]" />
                <span>contact@trendyluxury.ng</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs font-mono tracking-widest uppercase">
            © {new Date().getFullYear()} Trendy Luxury Elite. Built for the top 1%.
          </p>
          <div className="flex gap-8 text-white/20 text-[10px] uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  );
}