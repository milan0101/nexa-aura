import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Mail, MessageCircle, MapPin, Headphones, Heart, Shield, ChevronDown, Send } from 'lucide-react';
import { Button, ButtonLink } from '../components/ui';
import { fadeUp, slideRight } from '../utils/animations';

const contactMethods = [
  {
    icon: <Mail size={26} strokeWidth={1.5} />,
    title: 'Email Us',
    detail: 'hello@nexaurastore.com',
    desc: "We're happy to assist you via email.",
  },
  {
    icon: <MessageCircle size={26} strokeWidth={1.5} />,
    title: 'Live Chat',
    detail: 'Available on our website',
    desc: 'Chat with our support team in real-time.',
  },
  {
    icon: <InstaIcon />,
    title: 'Instagram',
    detail: '@nexaurastore',
    desc: 'DM us for quick questions & support.',
  },
  {
    icon: <MapPin size={26} strokeWidth={1.5} />,
    title: 'Our Location',
    detail: 'Bangalore, India',
    desc: "We're a remote-first team ??",
  },
];

const faqs = [
  { q: 'How can I become a seller on Nexaura?', a: 'Simply click "Join as a Seller" and fill out our seller registration form. Our team reviews applications within 24–48 hours.' },
  { q: 'How long does it take to get a response?', a: 'We reply to all inquiries within 24–48 hours on business days. For urgent matters, use our live chat feature.' },
  { q: 'Is there any fee to list products?', a: 'Listing products is completely free. We only charge a small 10% commission on successful sales.' },
  { q: 'Can I collaborate or partner with Nexaura?', a: 'Absolutely! We love collaborations. Reach out via the contact form with your partnership idea and we will get back to you.' },
  { q: 'How does Nexaura ensure product quality?', a: 'Every seller goes through a verification process and our team reviews product listings to ensure they meet our quality standards.' },
  { q: 'Where can I follow updates about Nexaura?', a: 'Follow us on Instagram @nexaurastore, subscribe to our newsletter, or join our waitlist to stay updated.' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We\'ll get back to you within 24–48 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="pt-[68px]">
      {/* Hero */}
      <section className="py-20 bg-cream relative overflow-hidden">
        {/* BG image faint */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1400&h=600&fit=crop)' }}
        />
        <div className="relative max-w-page mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-brand bg-cream-subtle px-3 py-1.5 rounded-full mb-6">
                GET IN TOUCH ?
              </span>
              <h1
                className="text-[52px] md:text-[58px] font-bold leading-[1.08] text-ink mb-6 font-serif"
              >
                We'd love to{' '}
                <span className="text-brand-accent italic">hear</span>{' '}
                from you.
              </h1>
              <p className="text-ink-secondary text-[15px] leading-relaxed mb-8 max-w-[380px]">
                Have a question, suggestion, or partnership idea? We're here to help. Let's connect and build something meaningful together.
              </p>
              <div className="flex gap-6">
                {[
                  { icon: <Headphones size={22} strokeWidth={1.5} />, title: 'Quick Response', desc: 'We reply within 24–48 hours' },
                  { icon: <Heart size={22} strokeWidth={1.5} />, title: "We're Here to Help", desc: 'Friendly support you can count on' },
                  { icon: <Shield size={22} strokeWidth={1.5} />, title: 'Your Privacy Matters', desc: 'Your information is safe with us' },
                ].map((p) => (
                  <div key={p.title} className="text-center">
                    <div className="icon-box w-10 h-10 bg-surface shadow-card mb-2 mx-auto">
                      {p.icon}
                    </div>
                    <p className="text-[11px] font-semibold text-ink">{p.title}</p>
                    <p className="text-[10px] text-ink-muted leading-snug">{p.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              {...slideRight(0.2)}
              className="bg-surface rounded-2xl shadow-xl p-7 border border-stroke"
            >
              <h3 className="text-[18px] font-bold text-ink mb-1 font-serif">
                Send us a message
              </h3>
              <p className="text-[13px] text-ink-muted mb-6">Fill out the form below and we'll get back to you.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-ghost">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    </span>
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-3 border border-stroke rounded-xl text-[13px] text-ink placeholder-ink-ghost outline-none focus:border-brand bg-cream transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-ghost">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    </span>
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-3 border border-stroke rounded-xl text-[13px] text-ink placeholder-ink-ghost outline-none focus:border-brand bg-cream transition-colors"
                    />
                  </div>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-ghost">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 7h10M7 12h10M7 17h7"/></svg>
                  </span>
                  <input
                    type="text"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full pl-9 pr-3 py-3 border border-stroke rounded-xl text-[13px] text-ink placeholder-ink-ghost outline-none focus:border-brand bg-cream transition-colors"
                  />
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-4 text-ink-ghost">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  </span>
                  <textarea
                    placeholder="Your Message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="w-full pl-9 pr-3 py-3 border border-stroke rounded-xl text-[13px] text-ink placeholder-ink-ghost outline-none focus:border-brand bg-cream transition-colors resize-none"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full" rightIcon={<Send size={15} />}>
                  Send Message
                </Button>
                <p className="text-center text-[12px] text-ink-faint flex items-center justify-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other ways */}
      <section className="py-16 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="bg-cream rounded-3xl p-8 border border-stroke">
            <div className="flex flex-wrap gap-6 items-start">
              <div className="min-w-[180px]">
                <span className="text-[10px] font-bold tracking-widest text-text-inverse bg-brand px-3 py-1 rounded-full uppercase">
                  Other ways to reach us
                </span>
                <h2
                  className="text-[28px] font-bold text-ink leading-tight mt-4 font-serif"
                >
                  Let's connect in the{' '}
                  <span className="text-brand-accent italic">right way.</span>
                </h2>
              </div>
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6">
                {contactMethods.map((m, i) => (
                  <motion.div key={m.title} {...fadeUp(i * 0.1)} className="text-center">
                    <div className="icon-box bg-surface shadow-card mb-3 mx-auto">
                      {m.icon}
                    </div>
                    <p className="font-semibold text-[13px] text-ink mb-1">{m.title}</p>
                    <p className="text-[12px] text-brand-accent font-medium mb-1">{m.detail}</p>
                    <p className="text-[11px] text-ink-muted leading-snug">{m.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-cream">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="section-label mb-3">
              FAQs
            </span>
            <h2
              className="text-[36px] font-bold text-ink font-serif"
            >
              Quick answers to common questions
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                {...fadeUp(i * 0.08)}
                className="bg-surface rounded-2xl border border-stroke overflow-hidden"
              >
                <Button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  variant="subtle"
                  size="lg"
                  className="h-auto w-full justify-between rounded-none bg-surface px-5 py-4 text-left text-ink shadow-none hover:bg-cream-subtle"
                >
                  <span className="text-[14px] font-medium text-ink">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 w-6 h-6 border border-stroke-medium rounded-full flex items-center justify-center text-brand"
                  >
                    <ChevronDown size={13} className={openFaq === i ? 'rotate-180' : ''} style={{ transition: 'transform 0.2s' }} />
                  </motion.div>
                </Button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 text-[13px] text-ink-muted leading-relaxed border-t border-cream-subtle pt-3">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&h=400&fit=crop)' }}
        />
        <div className="relative max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2
                className="text-[36px] font-bold text-text-inverse leading-tight mb-3 font-serif"
              >
                Be part of the discovery revolution.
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

function InstaIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}
