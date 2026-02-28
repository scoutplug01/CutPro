'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BarberCard from '@/components/BarberCard';
import { StarDisplay } from '@/components/StarRating';
import { seedData, SERVICES } from '@/lib/data';
import { FiArrowRight, FiCalendar, FiShield, FiMessageSquare, FiStar, FiScissors, FiCheck } from 'react-icons/fi';
import { FaCrown, FaFire } from 'react-icons/fa';

export default function HomePage() {
  const [barbers, setBarbers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    seedData();
    const stored = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
    setBarbers(stored.slice(0, 3));
    setMounted(true);
  }, []);

  const stats = [
    { value: '500+', label: 'Happy Clients', icon: '😊' },
    { value: '50+', label: 'Pro Barbers', icon: '✂️' },
    { value: '2000+', label: 'Cuts Done', icon: '💈' },
    { value: '4.9★', label: 'Average Rating', icon: '⭐' },
  ];

  const features = [
    { icon: FiCalendar, title: 'Smart Booking', desc: 'Book in seconds. Real-time slot availability with instant confirmation.' },
    { icon: FiMessageSquare, title: 'Price Negotiation', desc: 'Chat directly with barbers and negotiate custom pricing for your service.' },
    { icon: FiShield, title: 'Verified Barbers', desc: 'Every barber is vetted and verified. Your safety is our priority.' },
    { icon: FiStar, title: 'Ratings & Reviews', desc: 'Real reviews from real clients help you choose the perfect barber.' },
  ];

  const testimonials = [
    { name: 'Tunde Adeyemi', role: 'Regular Client', avatar: 'https://randomuser.me/api/portraits/men/55.jpg', rating: 5, text: 'CutPro changed how I find barbers. My fade has never looked better. Easy to book, always on time.' },
    { name: 'Chidinma Okeke', role: 'Locs Enthusiast', avatar: 'https://randomuser.me/api/portraits/women/22.jpg', rating: 5, text: 'Found the perfect barber for my locs through this app. The negotiation feature saved me money!' },
    { name: 'Femi Adebayo', role: 'Business Professional', avatar: 'https://randomuser.me/api/portraits/men/72.jpg', rating: 5, text: 'I book every Friday for my weekly trim. The reminder system is 🔥. Can\'t imagine life without it.' },
  ];

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar scrollBehavior={true} />

      {/* Hero */}
      <section className="hero-bg relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-gold-500/5 blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-gold-600/5 blur-3xl" />
          <div className="absolute top-20 right-10 text-gold-500/5 text-[200px] font-display font-bold select-none">✂</div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`${mounted ? 'animate-fade-up' : 'opacity-0'}`}>
              <div className="inline-flex items-center gap-2 bg-gold-500/10 text-gold-400 text-sm px-4 py-2 rounded-full border border-gold-500/20 mb-6">
                <FaFire className="text-gold-500" />
                <span>Enugu&apos;s #1 Barber Platform</span>
              </div>

              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                Find Your <br />
                <span className="gold-text">Perfect Cut</span>
                <br />in Minutes
              </h1>

              <p className="text-dark-300 text-lg leading-relaxed mb-8 max-w-lg">
                Connect with skilled barbers near you. Book appointments, negotiate prices, and get the style you deserve — all in one place.
              </p>

              {/* Search bar */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <input
                  type="text"
                  placeholder="Search barbers, styles, location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input flex-1"
                />
                <Link
                  href={`/barbers${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ''}`}
                  className="btn-primary whitespace-nowrap"
                >
                  <FiScissors /> Find Barbers
                </Link>
              </div>

              <div className="flex items-center gap-6 flex-wrap">
                <Link href="/auth/register" className="flex items-center gap-2 text-dark-300 hover:text-gold-400 text-sm transition-colors group">
                  <FaCrown className="text-gold-500" />
                  <span>Become a Barber</span>
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {['https://randomuser.me/api/portraits/men/55.jpg', 'https://randomuser.me/api/portraits/women/22.jpg', 'https://randomuser.me/api/portraits/men/72.jpg'].map((src, i) => (
                      <img key={i} src={src} alt="" className="w-8 h-8 rounded-full border-2 border-dark-950 object-cover" />
                    ))}
                  </div>
                  <span className="text-dark-400 text-sm">500+ happy clients</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className={`${mounted ? 'animate-fade-up' : 'opacity-0'} relative`} style={{ animationDelay: '0.2s' }}>
              <div className="relative">
                {/* Main card */}
                <div className="relative z-10 card overflow-visible">
                  <img
                    src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=600&fit=crop"
                    alt="Premium barber at work"
                    className="w-full h-80 object-cover rounded-2xl"
                  />
                  {/* Floating booking card */}
                  <div className="absolute -bottom-5 -left-5 bg-dark-900 border border-dark-700 rounded-2xl p-4 shadow-2xl w-52">
                    <div className="flex items-center gap-3 mb-2">
                      <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="" className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <div className="text-white text-sm font-semibold">Chukwuemeka</div>
                        <StarDisplay rating={5} size="sm" />
                      </div>
                    </div>
                    <div className="text-xs text-dark-400">Next available: <span className="text-green-400 font-medium">Today 2PM</span></div>
                    <div className="mt-2 btn-primary text-xs py-1.5 w-full text-center rounded-lg">Book Now</div>
                  </div>
                  {/* Floating price card */}
                  <div className="absolute -top-4 -right-4 bg-gold-500 rounded-2xl p-3 shadow-2xl">
                    <div className="text-dark-950 font-bold text-lg">₦1,500</div>
                    <div className="text-dark-950/70 text-xs">Classic Cut</div>
                  </div>
                </div>
                {/* Background decoration */}
                <div className="absolute -inset-4 bg-gradient-to-br from-gold-500/10 to-transparent rounded-3xl -z-10" />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {stats.map((stat, i) => (
              <div key={i} className={`card p-4 text-center ${mounted ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: `${0.1 * i}s` }}>
                <div className="text-3xl mb-1">{stat.icon}</div>
                <div className="font-display text-2xl font-bold text-gold-400">{stat.value}</div>
                <div className="text-dark-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block text-gold-400 text-sm font-medium bg-gold-500/10 px-4 py-2 rounded-full border border-gold-500/20 mb-4">Why CutPro</div>
            <h2 className="section-title mb-4">Everything You Need for <span className="gold-text">the Perfect Cut</span></h2>
            <p className="text-dark-400 max-w-2xl mx-auto">We&apos;ve thought of everything so you can focus on what matters — looking great.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="card p-6 hover:-translate-y-1 transition-transform duration-300 group">
                <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors">
                  <f.icon className="text-gold-400 text-xl" />
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Popular <span className="gold-text">Services</span></h2>
            <p className="text-dark-400">From classic cuts to artistic styles</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {SERVICES.slice(0, 8).map((service) => (
              <Link key={service.id} href={`/barbers?service=${service.id}`} className="card p-4 hover:border-gold-500/30 hover:-translate-y-0.5 transition-all duration-200 text-center group">
                <div className="text-3xl mb-2">{service.icon}</div>
                <div className="text-white font-medium text-sm mb-1">{service.name}</div>
                <div className="text-gold-400 text-xs font-semibold">From ₦{(service.basePrice).toLocaleString()}</div>
                <div className="text-dark-500 text-xs mt-1">{service.duration} min</div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/barbers" className="btn-outline">View All Services <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* Top Barbers */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="section-title mb-2">Top <span className="gold-text">Barbers</span></h2>
              <p className="text-dark-400">Handpicked professionals near you</p>
            </div>
            <Link href="/barbers" className="btn-outline hidden sm:flex">See All <FiArrowRight /></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {barbers.map((b) => <BarberCard key={b.id} barber={b} />)}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link href="/barbers" className="btn-outline">See All Barbers <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">How It <span className="gold-text">Works</span></h2>
            <p className="text-dark-400">Get your perfect cut in 3 simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
            {[
              { num: '01', title: 'Find Your Barber', desc: 'Browse verified barbers, read reviews, and compare prices to find your perfect match.', icon: '🔍' },
              { num: '02', title: 'Book & Negotiate', desc: 'Choose your service, pick a time slot, and chat with the barber about pricing.', icon: '📅' },
              { num: '03', title: 'Get Your Cut', desc: 'Show up at your appointed time and walk out looking fresh and confident.', icon: '💈' },
            ].map((step) => (
              <div key={step.num} className="text-center relative">
                <div className="relative inline-block mb-6">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-700/10 border border-gold-500/20 flex items-center justify-center text-4xl mx-auto">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-gold-500 rounded-full text-dark-950 text-xs font-bold flex items-center justify-center">
                    {step.num}
                  </div>
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/auth/register" className="btn-primary text-base px-8 py-4">
              Get Started Free <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">What Clients <span className="gold-text">Say</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card p-6">
                <StarDisplay rating={t.rating} size="md" />
                <p className="text-dark-300 text-sm leading-relaxed my-4">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-dark-800">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-xl object-cover" />
                  <div>
                    <div className="text-white font-medium text-sm">{t.name}</div>
                    <div className="text-dark-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 via-transparent to-gold-700/5" />
            <div className="relative">
              <FiScissors className="text-gold-400 text-5xl mx-auto mb-6 rotate-45" />
              <h2 className="section-title mb-4">Ready to Look <span className="gold-text">Legendary?</span></h2>
              <p className="text-dark-300 mb-8 text-lg">Join thousands of satisfied clients on CutPro today.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/register" className="btn-primary text-base px-8 py-4">Book Your First Cut</Link>
                <Link href="/barbers" className="btn-outline text-base px-8 py-4">Browse Barbers</Link>
              </div>
              <div className="mt-6 flex items-center justify-center gap-2 text-dark-400 text-sm">
                <FiCheck className="text-green-400" /> Free to sign up
                <span className="mx-2">·</span>
                <FiCheck className="text-green-400" /> No hidden fees
                <span className="mx-2">·</span>
                <FiCheck className="text-green-400" /> Cancel anytime
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
