'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Menu, 
  X, 
  CheckCheck, 
  ImageOff, 
  Grip, 
  Leaf, 
  CookingPot, 
  ShieldCheck, 
  ChevronRight,
  UtensilsCrossed
} from 'lucide-react';

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1562557309-bf9e46b0670d?q=80&w=1080",
  products: [
    "https://images.unsplash.com/photo-1740126104974-e5bad141f188?q=80&w=1080",
    "https://images.unsplash.com/photo-1695245503558-5cdb37f49092?q=80&w=1080",
    "https://images.unsplash.com/photo-1654160225308-9ccb4d1b38e3?q=80&w=1080"
  ]
};

const brand = {
  name: "De' Locals",
  tagline: "The Authentic Taste of Nigeria, Perfected.",
  description: "Sourcing and delivering premium, rigorously inspected, stone-free Ofada Rice directly from the rich farmlands of Nigeria to your kitchen.",
  industry: "Premium Food & Staples"
};

const products = [
  { name: "Retail 'Taste Test' Bag", description: "Perfect for the family or trying the genuine difference. One standard 5kg bag.", price: "₦8,500" },
  { name: "Standard Wholesale Sack", description: "Best value for restaurants and serious home consumers. 25kg of pure quality.", price: "₦38,000" },
  { name: "Premium Bulk Order (50kg)", description: "For large distributors or event catering. Consistent quality guaranteed.", price: "₦70,000" }
];

const features = [
  { title: "100% Stone-Free Guarantee", description: "Our proprietary milling process ensures zero grit or stones. Protect your teeth and your grinders.", icon: Grip },
  { title: "Rich Nutritional Profile", description: "Naturally high in fibre and low on the glycemic index, ideal for health-conscious lifestyles.", icon: Leaf },
  { title: "Authentic Ofada Aroma", description: "Sourced from specific regions to maintain the deep, earthy flavour profile that Ofada lovers crave.", icon: CookingPot },
  { title: "Pure Quality Control", description: "Each sack undergoes triple-stage inspection to ensure uniform grain size and cleanliness.", icon: ShieldCheck }
];

const testimonials = [
  { name: "Mrs. Adaobi M.", text: "Finally! Rice that doesn't require a full inspection before cooking. The aroma is exactly what I remember from my childhood.", role: "Home Chef" },
  { name: "Mr. Femi O.", text: "My restaurant relies on consistent quality. De' Locals delivered 5 sacks without a single complaint from a customer regarding texture.", role: "Restaurant Owner" },
  { name: "Dr. Kemi A.", text: "I appreciate the focus on health benefits. Knowing it’s stone-free gives me peace of mind for my family’s meals.", role: "Nutritionist" }
];

const stats = [
  { number: '99.9%', label: 'Purity Rate' },
  { number: '15+', label: 'Years Sourcing' },
  { number: '100%', label: 'Stone-Free' }
];

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[var(--primary)]/60 to-[var(--accent)]/10 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image 
      src={src} alt={alt} fill={fill} 
      width={!fill ? (width ?? 800) : undefined} 
      height={!fill ? (height ?? 600) : undefined} 
      className={className} priority={priority} 
      onError={() => setError(true)} 
    />
  );
}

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

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1000);
  };

  const heroReveal = useScrollReveal();
  const featuresReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const testimonialsReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  return (
    <main className="bg-[var(--primary)] text-white">
      {/* HEADER */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[var(--primary)]/95 backdrop-blur-xl shadow-xl py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[var(--accent)] flex items-center justify-center rounded-lg font-heading text-2xl font-black text-black">D</div>
            <span className="font-heading text-2xl font-bold tracking-tight">De&apos; Locals</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-10">
            {['Quality', 'Pricing', 'About'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium hover:text-[var(--accent)] transition-colors uppercase tracking-widest">{link}</a>
            ))}
            <a href="#contact" className="bg-[var(--accent)] text-black px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-transform">Order Now</a>
          </nav>

          <button className="md:hidden text-white" onClick={() => setMobileMenu(true)}>
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div className={`fixed inset-0 z-[60] transition-all duration-500 ${mobileMenu ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenu(false)} />
        <div className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-[var(--primary)] p-10 transition-transform duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
          <button className="absolute top-6 right-6 text-white" onClick={() => setMobileMenu(false)}>
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8 mt-16">
            {['Quality', 'Pricing', 'About'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileMenu(false)} className="text-3xl font-heading font-bold">{link}</a>
            ))}
            <a href="#contact" onClick={() => setMobileMenu(false)} className="bg-[var(--accent)] text-black py-4 rounded-xl font-black text-center text-lg mt-4">Order Now</a>
          </div>
        </div>
      </div>

      {/* HERO SECTION - HR-C */}
      <section id="home" className="min-h-screen grid md:grid-cols-[1fr_1fr] items-stretch bg-[var(--primary)] overflow-hidden">
        <div className="flex flex-col justify-center px-8 md:px-16 py-32">
          <p className="text-[var(--accent)] font-mono text-xs tracking-[0.4em] uppercase mb-6 opacity-70">Authentic Nigerian Staples</p>
          <h1 className="font-heading text-5xl md:text-[4.5rem] font-black text-white leading-[0.95] transition-all duration-1000">The Gold Standard of Nigerian Staples</h1>
          <p className="text-white/45 mt-7 text-lg max-w-md leading-relaxed">De&apos; Locals brings you Stone-Free Ofada Rice: Uncompromised Quality. Unforgettable Taste. Directly from the farm.</p>
          <div className="flex gap-4 mt-10 flex-wrap">
            <a href="#products" className="bg-[var(--accent)] text-black px-8 py-4 font-bold hover:brightness-110 hover:scale-[1.02] transition-all duration-300 rounded-full">View Our Pricing</a>
          </div>
          <div className="mt-16 flex gap-10 border-t border-white/10 pt-8">
            {stats.slice(0, 2).map((s, i) => (
              <div key={i}>
                <p className="font-heading text-3xl font-black text-white">{s.number}</p>
                <p className="text-white/40 text-xs uppercase tracking-widest mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[50vh] md:min-h-full">
          <SafeImage src={IMAGES.hero} alt={brand.name} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)] via-[var(--primary)]/20 to-transparent" />
        </div>
      </section>

      {/* STATS DIVIDER - D-STAT */}
      <div className="bg-[var(--accent)] py-12">
        <div className="max-w-5xl mx-auto grid grid-cols-3 divide-x divide-black/20 text-center">
          {stats.map((s, i) => (
            <div key={i} className="px-8 py-4">
              <p className="text-4xl font-black text-black tracking-tight">{s.number}</p>
              <p className="text-black/60 text-sm mt-1 font-medium uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES SECTION - F-ICON-GRID */}
      <section id="quality" ref={featuresReveal.ref} className="py-28 px-6 bg-[var(--primary)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`font-heading text-5xl font-black text-white transition-all duration-700 ${featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Trusted By The Nation</h2>
            <p className="text-white/40 mt-4 text-lg">Our commitment to purity means you only get the best grain, every time.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {features.map((f, i) => (
              <div key={i} className={`p-8 rounded-xl border border-white/8 bg-white/3 hover:bg-[var(--accent)]/10 hover:border-[var(--accent)]/30 transition-all duration-300 group cursor-default ${featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="mb-6 text-white/30 group-hover:text-[var(--accent)] transition-colors">
                  <f.icon size={40} />
                </div>
                <h3 className="font-heading font-bold text-white text-xl leading-tight">{f.title}</h3>
                <p className="text-white/40 text-sm mt-3 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION - P-STAGGER */}
      <section id="pricing" ref={productsReveal.ref} className="py-28 px-6 bg-[var(--primary)] overflow-hidden">
        <div className="max-w-6xl mx-auto mb-20">
            <h2 className="font-heading text-5xl font-black text-white">Pricing & Packaging</h2>
            <p className="text-white/40 mt-2">Choose the perfect quantity for your household or business needs.</p>
        </div>
        <div className="max-w-6xl mx-auto space-y-28">
          {products.map((p, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-20 transition-all duration-1000 ${productsReveal.isVisible ? 'opacity-100 translate-x-0' : i % 2 === 0 ? 'opacity-0 -translate-x-20' : 'opacity-0 translate-x-20'}`}>
              <div className="w-full md:w-1/2 relative">
                <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl group">
                  <SafeImage src={IMAGES.products[i]} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className={`absolute -bottom-6 ${i % 2 === 0 ? '-right-6' : '-left-6'} w-1/2 h-1/2 bg-[var(--accent)]/10 rounded-3xl -z-10 blur-2xl`} />
              </div>
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                <span className="font-mono text-[var(--accent)] text-xs font-bold tracking-widest uppercase mb-4 block">0{i + 1} — Package Size</span>
                <h3 className="font-heading text-4xl md:text-5xl font-black text-white leading-tight">{p.name}</h3>
                <p className="text-white/50 mt-5 text-lg leading-relaxed">{p.description}</p>
                <div className={`mt-8 flex flex-col gap-4 ${i % 2 === 0 ? 'items-start' : 'md:items-end'}`}>
                  <span className="text-4xl font-black text-white">{p.price}</span>
                  <a href="#contact" className="bg-[var(--accent)] text-black px-8 py-3.5 rounded-full font-black w-fit hover:brightness-110 transition-all">Order Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT / WHY SECTION - F-NUMBERED */}
      <section id="about" ref={aboutReveal.ref} className="py-28 px-6 bg-[var(--primary)]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <h2 className="font-heading text-5xl font-black text-white mb-4">Why Choose Ofada?</h2>
            <p className="text-[var(--accent)] font-medium text-lg italic opacity-80">Authentic taste, no stories.</p>
          </div>
          <div className="divide-y divide-white/10">
            {[
              { title: "The Cultural Experience", desc: "Ofada rice is more than a meal; it's a cultural experience. Beloved for its distinct aroma and firm texture, it pairs perfectly with your favourite stews." },
              { title: "Modern Processing", desc: "We ensure the traditionally desired taste remains, while removing the antiquated stones through modern, careful inspection." },
              { title: "Health First", desc: "Naturally high in fiber and minerals. Our stone-free process means your gums and teeth are safe while enjoying premium Nigerian staples." }
            ].map((f, i) => (
              <div key={i} className={`py-12 flex flex-col md:flex-row items-start gap-10 transition-all duration-700 ${aboutReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="font-mono text-[var(--accent)]/40 text-4xl font-black tracking-tighter shrink-0 w-16">0{i + 1}</span>
                <div className="flex-1">
                  <h3 className="font-heading text-2xl font-bold text-white">{f.title}</h3>
                  <p className="text-white/50 mt-3 max-w-2xl leading-relaxed">{f.desc}</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-white/40">
                  <UtensilsCrossed size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - T-MASONRY */}
      <section ref={testimonialsReveal.ref} className="py-28 px-6 bg-[var(--primary)] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-5xl font-black text-white text-center mb-16">What Our Locals Are Saying</h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {testimonials.map((t, i) => (
              <div key={i} className={`break-inside-avoid bg-gradient-to-br from-white/8 to-white/2 p-8 rounded-3xl border border-white/8 relative overflow-hidden group hover:border-[var(--accent)]/25 transition-all duration-500 ${testimonialsReveal.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--accent)]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="text-white/80 text-lg leading-relaxed relative z-10 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center justify-between border-t border-white/10 pt-5 mt-6 relative z-10">
                  <div>
                    <p className="font-heading font-bold text-white text-xl">{t.name}</p>
                    <p className="text-white/40 text-xs mt-0.5 uppercase tracking-widest font-bold">{t.role}</p>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3].map(n => <div key={n} className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]/60" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT - C3 */}
      <section id="contact" ref={contactReveal.ref} className="py-28 px-6 bg-[var(--primary)] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent)]/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <p className="text-[var(--accent)] font-mono text-xs tracking-[0.4em] uppercase mb-4 opacity-60">Get In Touch</p>
          <h2 className="font-heading text-5xl font-black text-white mb-4">Order Instantly via WhatsApp</h2>
          <p className="text-white/40 mb-12 text-lg">Send us a message to secure your batch of premium stone-free Ofada. We deliver sharp across Lagos and nationwide.</p>
          
          <div className="text-left bg-black/20 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-white/10">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center animate-scaleIn">
                <div className="w-16 h-16 rounded-full bg-[var(--accent)]/20 flex items-center justify-center mb-6 border border-[var(--accent)]/30">
                  <CheckCheck size={28} className="text-[var(--accent)]" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-white">Message Received</h3>
                <p className="text-white/50 mt-2 max-w-xs">We&apos;ll get back to you sharp-sharp.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {(['name', 'email', 'phone'] as const).map(field => (
                  <input key={field}
                    type={field === 'email' ? 'email' : 'text'}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={form[field]}
                    onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                    required={field !== 'phone'}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/25 text-base outline-none focus:border-[var(--accent)]/40 focus:bg-white/10 transition-all" />
                ))}
                <textarea rows={4} placeholder="Quantity and Delivery Address"
                  value={form.message}
                  onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/25 text-base outline-none resize-none focus:border-[var(--accent)]/40 focus:bg-white/10 transition-all" />
                <button type="submit" disabled={loading}
                  className="w-full bg-[var(--accent)] text-black py-5 rounded-xl font-black text-lg hover:brightness-110 transition-all duration-300 disabled:opacity-60">
                  {loading ? 'Processing...' : 'Place Order Request'}
                </button>
              </form>
            )}
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-3 text-white/50">
                <MapPin size={20} className="text-[var(--accent)]" />
                <span>Lagos, Nigeria</span>
            </div>
            <a href="https://instagram.com/delocals_ofadarice" className="flex items-center gap-3 text-white/50 hover:text-[var(--accent)] transition-colors">
                <Instagram size={20} className="text-[var(--accent)]" />
                <span>@delocals_ofadarice</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER - F2 */}
      <footer className="bg-black py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[var(--accent)] flex items-center justify-center rounded font-heading text-xl font-black text-black">D</div>
              <span className="font-heading text-2xl font-bold tracking-tight">De&apos; Locals</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed mb-8">
              Premium Nigerian staples, sourced with integrity. Stone-free, nutritious, and authentic. Sharp delivery nationwide.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading text-xl font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Quality', 'Pricing', 'About'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/40 hover:text-[var(--accent)] transition-colors text-sm uppercase tracking-widest">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading text-xl font-bold text-white mb-6">Connect</h4>
            <div className="flex gap-4">
              <a href="https://instagram.com/delocals_ofadarice" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[var(--accent)] hover:text-black transition-all group">
                <Instagram size={20} />
              </a>
              <a href="#contact" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[var(--accent)] hover:text-black transition-all group">
                <Phone size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/20 text-xs font-medium uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} De&apos; Locals Nigeria. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}