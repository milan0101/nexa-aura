import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Play, TrendingUp, ShoppingBag, Users, Wallet, Star } from 'lucide-react';
import { ButtonLink } from '../components/ui';
import { fadeUp, fadeIn, slideLeft, slideRight } from '../utils/animations';

const benefits = [
  'Reach discovery-driven shoppers',
  'Showcase with videos & stories',
  'Powerful tools to grow your brand',
  'Low fees. Higher earnings.',
];

const features = [
  {
    icon: <ShoppingBag size={28} strokeWidth={1.5} />,
    title: 'Easy Store Setup',
    desc: 'Create your store in minutes and start adding products in no time.',
  },
  {
    icon: <Play size={28} strokeWidth={1.5} />,
    title: 'Video-First Showcasing',
    desc: 'Show your products in action with short videos, reels and stories.',
  },
  {
    icon: <Users size={28} strokeWidth={1.5} />,
    title: 'Grow Your Audience',
    desc: 'Get discovered by thousands of shoppers who love unique products.',
  },
  {
    icon: <Wallet size={28} strokeWidth={1.5} />,
    title: 'Secure & Simple Payouts',
    desc: 'Hassle-free payouts and transparent fee structure.',
  },
];

const testimonials = [
  {
    avatar: 'https://i.pravatar.cc/60?img=10',
    name: 'Ananya P.',
    handle: '@ana.creates',
    quote: '"Nexaura helped me turn my passion into a real brand. The discovery and support are unmatched!"',
    stars: 5,
  },
  {
    avatar: 'https://i.pravatar.cc/60?img=11',
    name: 'Rohan Verma',
    handle: '@rohan.studio',
    quote: '"The video-first experience helps my products stand out and reach the right audience."',
    stars: 5,
  },
  {
    avatar: 'https://i.pravatar.cc/60?img=12',
    name: 'Mehak S.',
    handle: '@mehak.home',
    quote: '"Setup was so easy and the payouts are always on time. Highly recommended!"',
    stars: 5,
  },
];

export default function ForSellersPage() {
  return (
    <main className="pt-[68px]">
      {/* Hero */}
      <section className="bg-cream py-20">
        <div className="max-w-page mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <motion.div {...fadeUp(0)}>
            <span className="section-label mb-4">
              For Creators & Brands
            </span>
            <h1
              className="text-[52px] md:text-[62px] font-bold leading-[1.08] text-ink mb-6 font-serif"
            >
              Sell. Grow.{' '}
              <br />
              Get{' '}
              <span className="text-brand-accent italic">discovered.</span>
            </h1>
            <p className="text-ink-secondary text-[16px] leading-relaxed mb-6 max-w-[400px]">
              Nexaura is built for creators, by creators. Start your store, showcase your products
              and reach thousands of discovery-driven shoppers.
            </p>
            <ul className="space-y-2.5 mb-8">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-[14px] text-brand font-medium">
                  <div className="check-dot-outline">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/contact" size="md" rightIcon={<ArrowRight size={16} />}>
                Join as a Seller
              </ButtonLink>
              <ButtonLink to="/how-it-works" variant="outline" size="md" leftIcon={<Play size={15} />}>
                See How It Works
              </ButtonLink>
            </div>
          </motion.div>

          {/* Dashboard mockup */}
          <motion.div {...slideRight(0.2)} className="hidden md:block">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&h=560&fit=crop"
                alt="Creator"
                className="w-full h-[500px] object-cover rounded-3xl"
              />
              {/* Earnings card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-8 left-6 bg-surface rounded-2xl shadow-xl p-4 w-[180px]"
              >
                <p className="text-[11px] text-ink-muted mb-1">Total Earnings</p>
                <p className="text-[22px] font-bold text-ink">?1,24,560</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp size={13} className="text-emerald-600" />
                  <span className="text-[11px] text-emerald-600 font-medium">+24% this month</span>
                </div>
                <div className="mt-3 h-10 bg-cream-subtle rounded-lg flex items-end px-1.5 gap-0.5 overflow-hidden">
                  {[30, 50, 40, 70, 60, 90, 80].map((h, i) => (
                    <div key={i} className="flex-1 bg-brand-accent rounded-t" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </motion.div>
              {/* Orders card */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute bottom-24 right-6 bg-surface rounded-2xl shadow-xl p-4 w-[160px]"
              >
                <p className="text-[11px] text-ink-muted mb-1">Orders</p>
                <p className="text-[22px] font-bold text-ink">846</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp size={13} className="text-emerald-600" />
                  <span className="text-[11px] text-emerald-600 font-medium">+18% this month</span>
                </div>
              </motion.div>
              {/* Product card */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                className="absolute bottom-8 left-6 bg-surface rounded-2xl shadow-xl p-3 flex items-center gap-3 w-[200px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=60&h=60&fit=crop"
                  alt="Product"
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div>
                  <p className="text-[12px] font-semibold text-ink">Ceramic Mug</p>
                  <p className="text-[11px] text-ink-secondary">?699</p>
                  <span className="text-[9px] bg-cream-subtle text-brand-accent font-semibold px-1.5 py-0.5 rounded-full">Top Seller</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="py-16 bg-surface">
        <div className="max-w-page mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                {...fadeUp(i * 0.1)}
                className="p-6 border border-stroke rounded-2xl hover:shadow-md transition-shadow"
              >
                <div className="icon-box mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-ink text-[15px] mb-2">{f.title}</h3>
                <p className="text-ink-muted text-[13px] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard section */}
      <section className="py-20 bg-cream">
        <div className="max-w-page mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Dashboard mockup */}
            <motion.div {...slideLeft(0)} className="bg-surface rounded-2xl border border-stroke shadow-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-stroke">
                <span className="text-sm font-semibold text-ink">Dashboard</span>
                <span className="text-xs text-ink-faint">This Month ?</span>
              </div>
              {/* Stats row */}
              <div className="grid grid-cols-4 border-b border-stroke">
                {[
                  { label: 'Total Sales', val: '?1,24,560', change: '+24%', green: true },
                  { label: 'Orders', val: '846', change: '+18%', green: true },
                  { label: 'Visitors', val: '12,540', change: '+32%', green: true },
                  { label: 'Conversion', val: '6.75%', change: '+12%', green: true },
                ].map((s) => (
                  <div key={s.label} className="p-3 border-r last:border-r-0 border-stroke">
                    <p className="text-[10px] text-ink-faint mb-0.5">{s.label}</p>
                    <p className="text-[13px] font-bold text-ink">{s.val}</p>
                    <span className="text-[10px] text-emerald-600 font-medium">{s.change}</span>
                  </div>
                ))}
              </div>
              <div className="flex">
                {/* Sidebar */}
                <div className="w-[130px] border-r border-stroke p-3">
                  {['Dashboard', 'Products', 'Orders', 'Analytics', 'Payouts', 'Marketing', 'Store Settings', 'Support'].map((item, i) => (
                    <div
                      key={item}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-lg mb-0.5 text-[10px] ${
                        i === 0 ? 'bg-cream-subtle text-brand font-semibold' : 'text-ink-faint'
                      }`}
                    >
                      <div className={`w-3 h-3 rounded ${i === 0 ? 'bg-brand-accent' : 'bg-stroke'}`} />
                      {item}
                    </div>
                  ))}
                </div>
                {/* Main */}
                <div className="flex-1 p-4">
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-semibold text-ink">Sales Overview</span>
                      <span className="text-[9px] text-ink-faint">This Month ?</span>
                    </div>
                    {/* Chart */}
                    <div className="h-24 bg-cream rounded-xl flex items-end px-3 py-2 gap-1 relative overflow-hidden">
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                        <path
                          d="M0,60 C20,55 40,30 60,35 C80,40 100,20 120,25 C140,30 160,15 180,10 L200,8 L200,80 L0,80 Z"
                          fill="currentColor"
                          className="text-brand-accent"
                          fillOpacity="0.12"
                        />
                        <path
                          d="M0,60 C20,55 40,30 60,35 C80,40 100,20 120,25 C140,30 160,15 180,10 L200,8"
                          fill="none"
                          stroke="currentColor"
                          className="text-brand-accent"
                          strokeWidth="2"
                        />
                      </svg>
                      <div className="absolute bottom-1 left-3 right-3 flex justify-between text-[8px] text-ink-ghost">
                        {['1 May', '8 May', '15 May', '22 May', '25 May'].map((d) => (
                          <span key={d}>{d}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Top Products */}
                  <div>
                    <span className="text-[11px] font-semibold text-ink block mb-2">Top Products</span>
                    {[
                      { name: 'Ceramic Mug', cat: '6 units', price: '?18,560' },
                      { name: 'Minimal Lamp', cat: '6 units', price: '?16,240' },
                      { name: 'Canvas Tote Bag', cat: '6 units', price: '?12,850' },
                      { name: 'Scented Candle', cat: '6 units', price: '?10,450' },
                    ].map((p, i) => (
                      <div key={i} className="flex items-center gap-2 py-1">
                        <div className="w-6 h-6 bg-cream-subtle rounded" />
                        <div className="flex-1">
                          <p className="text-[9px] font-medium text-ink">{p.name}</p>
                          <p className="text-[8px] text-ink-faint">{p.cat}</p>
                        </div>
                        <span className="text-[9px] font-semibold text-ink">{p.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.2)}>
              <span className="section-label mb-3">
                Built for Growth
              </span>
              <h2
                className="text-[38px] font-bold leading-[1.1] text-ink mb-4 font-serif"
              >
                Everything you need to scale your brand
              </h2>
              <p className="text-ink-secondary text-[15px] mb-6 leading-relaxed">
                From powerful analytics to smart marketing tools, Nexaura gives you everything you need to grow faster and earn more.
              </p>
              <ul className="space-y-3">
                {['Real-time analytics & insights', 'Custom store & product collections', 'Marketing tools & campaign support', 'Priority support for sellers'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="check-dot">
                      <Check size={11} className="text-text-inverse" />
                    </div>
                    <span className="text-brand font-medium text-[14px]">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="section-label mb-3">
              Loved by Creators
            </span>
            <h2
              className="text-[36px] font-bold text-ink font-serif"
            >
              Real creators. Real stories.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                {...fadeUp(i * 0.12)}
                className="bg-cream rounded-2xl p-6 border border-stroke"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-[14px] text-ink">{t.name}</p>
                    <p className="text-[12px] text-ink-faint">{t.handle}</p>
                  </div>
                </div>
                <p className="text-ink-secondary text-[14px] leading-relaxed mb-4 italic">{t.quote}</p>
                <div className="flex">
                  {Array(t.stars).fill(0).map((_, j) => (
                    <Star key={j} size={14} className="text-warning-500" fill="currentColor" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="w-12 h-12 rounded-full border-2 border-neutral-0/30 flex items-center justify-center mb-6">
                <ArrowRight size={20} className="text-text-inverse" />
              </div>
              <h2
                className="text-[36px] font-bold text-text-inverse leading-tight mb-3 font-serif"
              >
                Ready to grow your brand?
              </h2>
              <p className="text-text-inverse/70 text-[15px]">
                Join thousands of creators who are already selling and growing on Nexaura.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ButtonLink to="/contact" variant="accent" size="md" rightIcon={<ArrowRight size={16} />}>
                Join as a Seller
              </ButtonLink>
              <ButtonLink to="/how-it-works" variant="ghost" size="md">
                Learn More
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
