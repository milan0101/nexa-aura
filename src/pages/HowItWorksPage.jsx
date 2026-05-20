import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Search, ShoppingBag, CreditCard, Package, Check, Shield, Headphones, Zap, Users } from 'lucide-react';
import { ButtonLink } from '../components/ui';
import { fadeUp, slideLeft, slideRight } from '../utils/animations';

const steps = [
  {
    num: '1',
    icon: <Search size={26} strokeWidth={1.5} />,
    title: 'Discover',
    desc: 'Explore videos, reels and collections from creators and brands you love.',
  },
  {
    num: '2',
    icon: <ShoppingBag size={26} strokeWidth={1.5} />,
    title: 'Explore & Connect',
    desc: 'Find unique products, save your favorites, and connect with creators.',
  },
  {
    num: '3',
    icon: <CreditCard size={26} strokeWidth={1.5} />,
    title: 'Shop Securely',
    desc: 'Checkout safely with secure payments and real-time order tracking.',
  },
  {
    num: '4',
    icon: <Package size={26} strokeWidth={1.5} />,
    title: 'Receive & Enjoy',
    desc: 'Get your order delivered and enjoy products that truly match your vibe.',
  },
];

const buyerBenefits = [
  'Video-first product discovery',
  'Trusted creators & authentic products',
  'Secure payments & buyer protection',
  'Real reviews from real people',
];

const sellerBenefits = [
  'Easy store setup in minutes',
  'Video-first showcasing',
  'Powerful analytics & insights',
  'Fast payouts & low fees',
];

const trustBadges = [
  { icon: <Shield size={26} strokeWidth={1.5} />, title: 'Secure & Trusted', desc: 'Top-notch security for buyers and sellers.' },
  { icon: <Headphones size={26} strokeWidth={1.5} />, title: '24/7 Support', desc: "We're here to help you every step of the way." },
  { icon: <Zap size={26} strokeWidth={1.5} />, title: 'Built for Speed', desc: 'Fast, smooth and seamless experience always.' },
  { icon: <Users size={26} strokeWidth={1.5} />, title: 'Community First', desc: 'We grow when our creators and shoppers grow.' },
];

export default function HowItWorksPage() {
  return (
    <main className="pt-[68px]">
      {/* Header */}
      <section className="py-20 bg-cream text-center">
        <div className="max-w-[800px] mx-auto px-6">
          <motion.div {...fadeUp(0)}>
            <span className="section-label mb-4">
              Simple. Transparent. Powerful.
            </span>
            <h1
              className="text-[52px] md:text-[62px] font-bold leading-[1.08] text-ink mb-5 font-serif"
            >
              How{' '}
              <span className="text-brand-accent italic">Nexaura</span>{' '}
              Works
            </h1>
            <p className="text-ink-secondary text-[17px] leading-relaxed max-w-[600px] mx-auto">
              A discovery-first platform that connects creators, brands, and shoppers through immersive visual experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="pb-20 bg-cream">
        <div className="max-w-page mx-auto px-6">
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-[52px] left-[12.5%] right-[12.5%] h-[2px] bg-dashed-brown z-0">
              <svg className="w-full h-2 absolute top-0" viewBox="0 0 800 4" preserveAspectRatio="none">
                <path d="M0,2 Q200,2 400,2 Q600,2 800,2" className="text-stroke-light" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" fill="none" />
              </svg>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
              {steps.map((s, i) => (
                <motion.div
                  key={s.title}
                  {...fadeUp(i * 0.12)}
                  className="flex flex-col items-center text-center p-6 bg-surface rounded-2xl border border-stroke shadow-sm relative"
                >
                  <div className="w-10 h-10 bg-brand text-text-inverse rounded-full flex items-center justify-center font-bold text-[15px] mb-4">
                    {s.num}
                  </div>
                  <div className="icon-box w-14 h-14 mb-4">
                    {s.icon}
                  </div>
                  <h3 className="font-semibold text-ink text-[16px] mb-2">{s.title}</h3>
                  <p className="text-ink-muted text-[13px] leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Buyer section */}
      <section className="py-20 bg-surface">
        <div className="max-w-page mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp(0)}>
              <span className="section-label mb-3">
                For Buyers
              </span>
              <h2
                className="text-[42px] font-bold leading-[1.1] text-ink mb-3 font-serif"
              >
                Shop with{' '}
                <span className="text-brand-accent italic">confidence</span>
              </h2>
              <div className="w-12 h-[3px] bg-brand-accent mb-5 rounded-full" />
              <p className="text-ink-secondary text-[15px] mb-6 leading-relaxed">
                Nexaura makes shopping more personal, visual, and trustworthy.
              </p>
              <ul className="space-y-3">
                {buyerBenefits.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <div className="check-dot">
                      <Check size={11} className="text-text-inverse" />
                    </div>
                    <span className="text-brand font-medium text-[14px]">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* App + product grid */}
            <motion.div {...slideRight(0.2)} className="relative">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1 space-y-3">
                  <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&h=280&fit=crop"
                    alt="Fashion"
                    className="w-full h-40 object-cover rounded-2xl"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&h=200&fit=crop"
                    alt="Lamp"
                    className="w-full h-32 object-cover rounded-2xl"
                  />
                </div>
                <div className="col-span-1">
                  {/* Phone */}
                  <div className="bg-ink rounded-[28px] p-1 shadow-2xl">
                    <div className="bg-cream rounded-[24px] overflow-hidden">
                      <div className="bg-ink h-5 flex items-center justify-center">
                        <div className="w-12 h-3 bg-primary-900 rounded-full" />
                      </div>
                      <div className="p-2">
                        <div className="flex items-center gap-1 mb-2">
                          <div className="w-4 h-4 rounded-full border border-brand flex items-center justify-center">
                            <span className="text-[6px] font-bold text-brand">N</span>
                          </div>
                          <span className="text-[8px] font-semibold text-ink">Nexaura</span>
                        </div>
                        {[
                          { name: 'Minimal Table Lamp', price: '?1,299', likes: '2.3k', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=80&fit=crop' },
                          { name: 'Ceramic Mug', price: '?699', img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=100&h=80&fit=crop' },
                          { name: 'Canvas Tote Bag', price: '?599', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=100&h=80&fit=crop' },
                        ].map((p, i) => (
                          <div key={i} className="bg-surface rounded-xl overflow-hidden mb-2 border border-stroke">
                            <img src={p.img} alt={p.name} className="w-full h-14 object-cover" />
                            <div className="p-1.5">
                              <p className="text-[7px] font-medium text-ink">{p.name}</p>
                              <p className="text-[8px] font-semibold text-ink">{p.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-1 space-y-3">
                  <img
                    src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=200&h=200&fit=crop"
                    alt="Candle"
                    className="w-full h-32 object-cover rounded-2xl"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=280&fit=crop"
                    alt="Headphones"
                    className="w-full h-40 object-cover rounded-2xl"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seller section */}
      <section className="py-20 bg-cream">
        <div className="max-w-page mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Dashboard */}
            <motion.div {...slideLeft(0)} className="bg-surface rounded-2xl border border-stroke shadow-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-stroke">
                <span className="text-sm font-semibold text-ink">Dashboard</span>
                <span className="text-xs text-ink-faint">This Month ?</span>
              </div>
              <div className="grid grid-cols-4 border-b border-stroke">
                {[
                  { label: 'Total Sales', val: '?1,24,560', change: '+24%' },
                  { label: 'Orders', val: '846', change: '+18%' },
                  { label: 'Visitors', val: '12,540', change: '+32%' },
                  { label: 'Conversion', val: '6.75%', change: '+12%' },
                ].map((s) => (
                  <div key={s.label} className="p-3 border-r last:border-r-0 border-stroke">
                    <p className="text-[9px] text-ink-faint mb-0.5">{s.label}</p>
                    <p className="text-[12px] font-bold text-ink">{s.val}</p>
                    <span className="text-[9px] text-emerald-600 font-medium">{s.change}</span>
                  </div>
                ))}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-ink">Sales Overview</span>
                  <span className="text-[9px] text-ink-faint">This Month ?</span>
                </div>
                <div className="h-28 bg-cream rounded-xl relative overflow-hidden mb-4">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                    <path
                      d="M0,70 C40,65 80,40 120,45 C160,50 200,25 240,30 C280,35 320,20 360,15 L400,12 L400,100 L0,100 Z"
                      fill="currentColor"
                      className="text-brand-accent"
                      fillOpacity="0.12"
                    />
                    <path
                      d="M0,70 C40,65 80,40 120,45 C160,50 200,25 240,30 C280,35 320,20 360,15 L400,12"
                      fill="none"
                      stroke="currentColor"
                      className="text-brand-accent"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-ink block mb-2">Top Products</span>
                  {[
                    { name: 'Ceramic Mug', price: '?18,560' },
                    { name: 'Minimal Lamp', price: '?16,240' },
                    { name: 'Canvas Tote Bag', price: '?12,850' },
                    { name: 'Scented Candle', price: '?10,450' },
                  ].map((p, i) => (
                    <div key={i} className="flex items-center gap-2 py-1.5 border-b border-cream-subtle last:border-0">
                      <div className="w-7 h-7 bg-cream-subtle rounded-lg" />
                      <div className="flex-1">
                        <p className="text-[10px] font-medium text-ink">{p.name}</p>
                        <p className="text-[9px] text-ink-faint">6 units</p>
                      </div>
                      <span className="text-[10px] font-semibold text-ink">{p.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.2)}>
              <span className="section-label mb-3">
                For Sellers
              </span>
              <h2
                className="text-[42px] font-bold leading-[1.1] text-ink mb-3 font-serif"
              >
                Grow your brand.{' '}
                <br />
                Get <span className="text-brand-accent italic">discovered.</span>
              </h2>
              <div className="w-12 h-[3px] bg-brand-accent mb-5 rounded-full" />
              <p className="text-ink-secondary text-[15px] mb-6 leading-relaxed">
                Everything you need to build, grow and scale your business.
              </p>
              <ul className="space-y-3">
                {sellerBenefits.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <div className="check-dot">
                      <Check size={11} className="text-text-inverse" />
                    </div>
                    <span className="text-brand font-medium text-[14px]">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-14 bg-surface border-t border-b border-stroke">
        <div className="max-w-page mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustBadges.map((b, i) => (
              <motion.div
                key={b.title}
                {...fadeUp(i * 0.1)}
                className="flex flex-col items-center text-center"
              >
                <div className="icon-box mb-3">
                  {b.icon}
                </div>
                <h3 className="font-semibold text-ink text-[14px] mb-1">{b.title}</h3>
                <p className="text-ink-muted text-[12px] leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA with bg image */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&h=500&fit=crop)' }}
        />
        <div className="absolute inset-0 bg-brand/85" />
        <div className="relative max-w-page mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2
                className="text-[38px] font-bold text-text-inverse leading-tight mb-3 font-serif"
              >
                Ready to be part of the discovery revolution?
              </h2>
              <p className="text-text-inverse/70 text-[15px]">
                Join thousands of creators and early shoppers building the future of shopping.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ButtonLink to="/contact" variant="accent" size="md" rightIcon={<ArrowRight size={16} />}>
                Join Waitlist
              </ButtonLink>
              <ButtonLink to="/for-sellers" variant="ghost" size="md">
                I want to sell
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
