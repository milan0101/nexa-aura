import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Shield, Leaf, Users, Play } from 'lucide-react';
import { Button, ButtonLink } from '../components/ui';
import { fadeUp, slideLeft, slideRight } from '../utils/animations';

const stats = [
  { val: '10K+', label: 'Creators Joining Soon' },
  { val: '50K+', label: 'Unique Products (Launch Goal)' },
  { val: '1M+', label: 'Happy Shoppers (Our Vision)' },
];

const values = [
  {
    icon: <Heart size={26} strokeWidth={1.5} />,
    title: 'Authenticity First',
    desc: 'We celebrate real stories, real creators, and real connections.',
  },
  {
    icon: <Shield size={26} strokeWidth={1.5} />,
    title: 'Trust & Safety',
    desc: 'We build a secure and transparent platform for everyone.',
  },
  {
    icon: <Leaf size={26} strokeWidth={1.5} />,
    title: 'Quality Over Noise',
    desc: 'We focus on meaningful discoveries, not mindless scrolling.',
  },
  {
    icon: <Users size={26} strokeWidth={1.5} />,
    title: 'Grow Together',
    desc: 'We win when our creators grow, and our community thrives.',
  },
];

const missionPoints = [
  { icon: '??', title: 'Inspire', desc: 'Through visual storytelling' },
  { icon: '??', title: 'Connect', desc: 'Creators and shoppers in real ways' },
  { icon: '?', title: 'Discover', desc: "Unique products you'll love" },
];

const galleryImages = [
  'https://images.unsplash.com/photo-1543363136-3fdb62e11be5?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=280&fit=crop',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=200&fit=crop',
];

export default function AboutPage() {
  return (
    <main className="pt-[68px]">
      {/* Hero */}
      <section className="py-20 bg-background-muted">
        <div className="max-w-page mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div {...fadeUp(0)}>
              <span className="text-[11px] font-semibold tracking-widest text-brand-accent uppercase mb-4 block">
                About Nexaura
              </span>
              <h1
                className="text-[52px] md:text-[58px] font-bold leading-[1.1] text-ink mb-6 font-serif"
              >
                Built for{' '}
                <span className="text-brand-accent italic">discovery.</span>
                <br />
                Made for{' '}
                <span className="text-brand-accent italic">creators.</span>
              </h1>
              <p className="text-ink-muted text-[16px] leading-relaxed mb-8 max-w-[440px]">
                Nexaura is a discovery-first social commerce platform that connects creators, brands, and shoppers through immersive visual experiences.
              </p>
              {/* Stats */}
              <div className="flex gap-8">
                {stats.map((s) => (
                  <div key={s.val}>
                    <p
                      className="text-[28px] font-bold text-ink leading-tight font-serif"
                    >
                      {s.val}
                    </p>
                    <p className="text-[12px] text-ink-muted leading-snug max-w-[100px]">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Gallery */}
            <motion.div {...slideRight(0.15)} className="grid grid-cols-3 gap-3">
              <div className="col-span-1">
                <img src={galleryImages[0]} alt="" className="w-full h-36 object-cover rounded-2xl mb-3" />
                <img src={galleryImages[2]} alt="" className="w-full h-28 object-cover rounded-2xl" />
              </div>
              <div className="col-span-1 mt-6">
                <img src={galleryImages[1]} alt="" className="w-full h-40 object-cover rounded-2xl mb-3" />
                <img src={galleryImages[3]} alt="" className="w-full h-28 object-cover rounded-2xl" />
              </div>
              <div className="col-span-1">
                <img src={galleryImages[4]} alt="" className="w-full h-28 object-cover rounded-2xl mb-3" />
                <img src={galleryImages[5]} alt="" className="w-full h-40 object-cover rounded-2xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-surface">
        <div className="max-w-page mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center bg-surface-card rounded-3xl overflow-hidden">
            {/* Video/image */}
            <div className="relative h-[380px] md:h-full min-h-[380px]">
              <img
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&h=450&fit=crop"
                alt="Mission"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary-900/20 flex items-center justify-center">
                <Button variant="subtle" size="lg" className="h-16 w-16 rounded-full bg-surface/90 px-0 shadow-xl hover:bg-surface" aria-label="Play Nexaura mission video">
                  <Play size={22} className="text-brand ml-1" />
                </Button>
              </div>
            </div>
            <div className="p-8 md:p-10">
              <span className="text-[11px] font-semibold tracking-widest text-brand-accent uppercase mb-3 block">
                Our Mission
              </span>
              <h2
                className="text-[38px] font-bold leading-[1.1] text-ink mb-4 font-serif"
              >
                Empower creators.{' '}
                <br />
                Inspire{' '}
                <span className="text-brand-accent italic">discovery.</span>
              </h2>
              <p className="text-ink-muted text-[14px] leading-relaxed mb-6">
                We believe shopping should be inspiring, personal, and meaningful. Nexaura empowers creators to share their stories and products in authentic ways — and helps shoppers discover things they'll truly love.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {missionPoints.map((p) => (
                  <div key={p.title} className="text-center">
                    <div className="w-10 h-10 bg-surface border border-stroke rounded-2xl flex items-center justify-center text-lg mx-auto mb-2">
                      {p.icon}
                    </div>
                    <p className="text-[12px] font-semibold text-ink">{p.title}</p>
                    <p className="text-[11px] text-ink-muted leading-snug">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background-muted">
        <div className="max-w-page mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[11px] font-semibold tracking-widest text-brand-accent uppercase mb-3 block">
              Our Values
            </span>
            <h2
              className="text-[36px] font-bold text-ink font-serif"
            >
              The principles that guide us
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp(i * 0.1)}
                className="bg-surface rounded-2xl p-6 border border-stroke text-center hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-surface-muted rounded-2xl flex items-center justify-center text-brand mb-4 mx-auto">
                  {v.icon}
                </div>
                <h3 className="font-semibold text-ink text-[15px] mb-2">{v.title}</h3>
                <p className="text-ink-muted text-[13px] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-surface">
        <div className="max-w-page mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp(0)}>
              <span className="text-[11px] font-semibold tracking-widest text-brand-accent uppercase mb-3 block">
                Our Story
              </span>
              <h2
                className="text-[42px] font-bold leading-[1.1] text-ink mb-6 font-serif"
              >
                A new way to{' '}
                <span className="text-brand-accent italic">shop.</span>
                <br />
                A better way to{' '}
                <span className="text-brand-accent italic">grow.</span>
              </h2>
              <div className="space-y-4 text-ink-muted text-[15px] leading-relaxed">
                <p>
                  Nexaura was born from a simple belief: shopping should feel like discovery, not searching.
                </p>
                <p>
                  We saw creators struggling to get visible. Shoppers struggling to find unique, trustworthy products.
                </p>
                <p>
                  So we built Nexaura — a platform where inspiring content meets seamless shopping.
                </p>
              </div>
            </motion.div>
            <motion.div {...slideRight(0.2)}>
              <img
                src="https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=600&h=500&fit=crop"
                alt="Story"
                className="w-full h-[400px] object-cover rounded-3xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2
                className="text-[36px] font-bold text-text-inverse leading-tight mb-3 font-serif"
              >
                Be part of the discovery revolution.
              </h2>
              <p className="text-text-inverse/70 text-[15px]">
                Join thousands of creators and early shoppers shaping the future of social commerce.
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
