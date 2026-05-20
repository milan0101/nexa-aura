import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Bell, Check, Diamond, Gift, Heart, Lock, Mail, PlaySquare, Sparkles, User } from 'lucide-react';
import { Button, ButtonLink } from '../components/ui';
import { fadeUp, fadeIn } from '../utils/animations';
import heroImage from '../assets/nexaura_mobile_mockup.png';

const avatars = ['https://i.pravatar.cc/40?img=47', 'https://i.pravatar.cc/40?img=48', 'https://i.pravatar.cc/40?img=60', 'https://i.pravatar.cc/40?img=32'];

const features = [
  { icon: PlaySquare, title: 'Video-first discovery', desc: 'Experience products through short videos, reels and real creator stories.' },
  { icon: Diamond, title: 'Unique & authentic', desc: 'Curated products from independent creators and emerging brands.' },
  { icon: Heart, title: 'Support creators', desc: 'Every purchase helps creators grow and keeps creativity alive.' },
  { icon: Sparkles, title: 'Curated for you', desc: "Smart discovery that brings you products you'll actually love." },
];

const sellerBenefits = ['10% commission only', 'Video-first product showcasing', 'Powerful tools to grow your brand', 'Early sellers get exclusive benefits'];

const perks = [
  { icon: Bell, label: 'Early Access' },
  { icon: Gift, label: 'Special Perks' },
  { icon: Award, label: 'Priority Support' },
];

const categories = [
  { label: 'Home Decor', img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=320&h=320&fit=crop&q=90' },
  { label: 'Fashion', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=320&h=320&fit=crop&q=90' },
  { label: 'Beauty', img: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=320&h=320&fit=crop&q=90' },
  { label: 'Tech & Gadgets', img: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=320&h=320&fit=crop&q=90' },
  { label: 'Lifestyle', img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=320&h=320&fit=crop&q=90' },
  { label: 'Pets', img: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=320&h=320&fit=crop&q=90' },
];

export default function HomePage() {
  const [tab, setTab] = useState('buyer');
  const [form, setForm] = useState({ name: '', email: '' });

  return (
    <main className="overflow-x-hidden bg-background pt-nav">
      <section className="bg-background">
        <div className="mx-auto grid min-h-hero max-w-page items-center gap-10 px-6 py-14 md:grid-cols-[0.84fr_1.16fr]">
          <motion.div {...fadeUp(0)} className="relative z-raised flex flex-col">
            <span className="mb-8 inline-flex w-fit items-center gap-2 rounded-full bg-surface-muted px-3 py-2 text-xs font-bold uppercase tracking-widest text-brand">
             Discover Differently
            </span>

            <h1 className="mb-6 font-sans text-6xl font-extrabold leading-tight text-ink md:text-7xl" >
              Shopping ഇനി
              <br />
              <span className="text-brand-accent italic text-primary">discovery</span>
              <br />
              ആവും.
            </h1>

            <p className="mb-8 max-w-copy text-xl leading-relaxed text-ink">
              Discover unique products from creators and brands through immersive visual experiences.
            </p>

            <div className="mb-9 flex flex-wrap gap-4">
              <ButtonLink to="/contact" size="lg" className="px-8 shadow-md" rightIcon={<ArrowRight size={16} />}>
                Get Early Access
              </ButtonLink>
              <ButtonLink to="/for-sellers" variant="outline" size="lg" className="border-stroke-medium px-8 text-ink shadow-sm">
                I want to sell
              </ButtonLink>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {avatars.map((src) => (
                  <img key={src} src={src} alt="" className="h-10 w-10 rounded-full border-2 border-neutral-0 object-cover shadow-sm" />
                ))}
              </div>
              <p className="text-base leading-snug text-ink">
                <span className="font-extrabold">1000+ early users</span>
                <br />
                have already joined Nexaura.
              </p>
            </div>
          </motion.div>

          <motion.div {...fadeIn(0.15)} className="relative hidden items-center justify-center md:flex">
            <img src={heroImage} alt="Nexaura app showing product discovery" className="w-full max-w-[760px] object-contain" loading="eager" />
          </motion.div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-page px-6">
          <div className="grid gap-8 md:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article key={feature.title} {...fadeUp(index * 0.08)} className="border-stroke md:border-r md:pr-10 md:last:border-r-0">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-brand">
                    <Icon size={30} strokeWidth={1.5} />
                  </div>
                  <h3 className="mb-3 text-lg font-extrabold text-ink">{feature.title}</h3>
                  <p className="max-w-60 text-base leading-relaxed text-ink">{feature.desc}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-background py-10">
        <div className="mx-auto max-w-page px-6">
          <div className="grid overflow-hidden rounded-xl border border-stroke bg-surface-card shadow-md md:grid-cols-[0.96fr_1fr]">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=760&h=580&fit=crop&q=90"
              alt="Seller packing a product while recording content"
              className="h-115 w-full object-cover"
            />
            <div className="flex flex-col justify-center bg-surface-card px-12 py-12">
              <span className="mb-5 text-xs font-bold uppercase tracking-widest text-brand">For Sellers</span>
              <h2 className="mb-5 font-sans text-5xl font-extrabold leading-snug text-ink">
                Sell. Grow.
                <br />
                Get <span className="text-brand">discovered.</span>
              </h2>
              <p className="mb-7 text-lg text-ink">Nexaura is built for creators, by creators.</p>
              <ul className="mb-8 space-y-4">
                {sellerBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-lg font-medium text-ink">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-text-inverse">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <ButtonLink to="/for-sellers" size="lg" className="w-fit px-8" rightIcon={<ArrowRight size={16} />}>
                Join as Seller
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-10">
        <div className="mx-auto grid max-w-page overflow-hidden rounded-xl border border-stroke bg-surface-card px-0 shadow-md md:grid-cols-[0.82fr_1.18fr]">
          <div className="px-10 py-12">
            <span className="mb-5 block text-xs font-bold uppercase tracking-widest text-brand">Be the first</span>
            <h2 className="mb-5 font-sans text-4xl font-extrabold leading-snug text-ink">
              Join the <span className="text-brand">waitlist</span>
            </h2>
            <p className="mb-10 max-w-85 text-lg leading-relaxed text-ink">Get early access, exclusive updates and launch day surprises.</p>
            <div className="grid grid-cols-3 divide-x divide-stroke">
              {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div key={perk.label} className="flex flex-col items-center gap-3 text-center">
                    <Icon size={28} className="text-brand" strokeWidth={1.5} />
                    <span className="text-base font-medium text-ink">{perk.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-l border-stroke bg-surface-panel px-10 py-8">
            <div className="mb-6 grid grid-cols-2 border-b border-stroke">
              {[
                { key: 'buyer', label: "I'm a Buyer" },
                { key: 'seller', label: "I'm a Seller" },
              ].map((item) => (
                <Button
                  key={item.key}
                  variant="subtle"
                  size="lg"
                  onClick={() => setTab(item.key)}
                  className={`relative w-full rounded-b-none rounded-t-md text-md font-extrabold ${tab === item.key ? 'bg-surface text-ink shadow-sm' : 'bg-surface-panel text-ink shadow-none hover:bg-surface-muted'}`}
                >
                  {item.label}
                  {tab === item.key ? <motion.span layoutId="waitlist-tab" className="absolute bottom-0 left-0 right-0 h-px bg-brand" /> : null}
                </Button>
              ))}
            </div>
            <div className="space-y-4">
              <InputShell icon={<User size={18} />} type="text" placeholder="Your Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              <InputShell icon={<Mail size={18} />} type="email" placeholder="Email Address" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
              <ButtonLink to="/contact" size="lg" className="w-full" rightIcon={<ArrowRight size={16} />}>
                Join Waitlist
              </ButtonLink>
              <p className="flex items-center justify-center gap-2 text-sm text-ink-muted">
                <Lock size={14} /> No spam. Early access only.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-14">
        <div className="mx-auto max-w-page px-6">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-brand">Curated Picks</span>
              <h2 className="text-4xl font-extrabold leading-snug text-ink">Explore what's trending</h2>
            </div>
            <ButtonLink to="/how-it-works" variant="outline" size="lg" className="hidden border-stroke px-6 text-brand md:inline-flex" rightIcon={<ArrowRight size={16} />}>
              View all
            </ButtonLink>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
            {categories.map((category, index) => (
              <motion.article key={category.label} {...fadeUp(index * 0.05)}>
                <img src={category.img} alt={category.label} className="mb-2 aspect-square w-full rounded-lg object-cover" loading="lazy" />
                <p className="rounded-full bg-surface-muted py-1 text-center text-sm font-extrabold text-ink">{category.label}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function InputShell({ icon, ...props }) {
  return (
    <label className="relative block">
      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-ink-faint">{icon}</span>
      <input
        className="h-14 w-full rounded-md border border-stroke bg-surface px-6 pl-14 text-base text-ink outline-none transition-colors duration-normal placeholder:text-ink-faint focus:border-brand"
        {...props}
      />
    </label>
  );
}
