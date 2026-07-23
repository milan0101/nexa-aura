import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const T = {
  brand: "#8B4F26",
  brandDark: "#6F3E1D",
  accent: "#9C623A",
  bg: "#FAF7F3",
  card: "#FFFFFF",
  surface: "#F5F0EB",
  surfaceSubtle: "#EFE8DF",
  ink: "#1A1A1A",
  inkMuted: "#666666",
  inkFaint: "#999999",
  inkInverse: "#FFFFFF",
  border: "#E8DFD7",
  borderMedium: "#D9CEC4",
};

// ─── Animation helpers ────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 20, strokeWidth = 1.6 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

const MailIcon = () => <Icon size={22} d={<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>} />;
const ChatIcon = () => <Icon size={22} d={<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />} />;
const MapIcon = () => <Icon size={22} d={<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>} />;
const HeadphonesIcon = () => <Icon size={24} d={<><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" /></>} />;
const HeartIcon = () => <Icon size={24} d={<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />} />;
const ShieldIcon = () => <Icon size={24} d={<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />} />;
const SendIcon = () => <Icon size={15} d={<><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></>} />;
const LockIcon = () => <Icon size={12} d={<><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>} />;
const UserIcon = () => <Icon size={14} d={<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>} />;
const AtIcon = () => <Icon size={14} d={<><circle cx="12" cy="12" r="4" /><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" /></>} />;
const SubjectIcon = () => <Icon size={14} d={<path d="M7 7h10M7 12h10M7 17h7" />} />;
const MsgIcon = () => <Icon size={14} d={<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />} />;
const ArrowRight = () => <Icon size={16} d={<><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>} />;
const ChevronDown = ({ open }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s" }}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const InstaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const contactMethods = [
  { icon: <MailIcon />, title: "Email Us", detail: "hello@nexaurastore.com", desc: "We're happy to assist you via email." },
  { icon: <ChatIcon />, title: "Live Chat", detail: "Available on our website", desc: "Chat with our support team in real-time." },
  { icon: <InstaIcon />, title: "Instagram", detail: "@nexaurastore", desc: "DM us for quick questions & support." },
  { icon: <MapIcon />, title: "Our Location", detail: "Bangalore, India", desc: "We're a remote-first team 🌿" },
];

const perks = [
  { icon: <HeadphonesIcon />, title: "Quick Response", desc: "We reply within 24–48 hours" },
  { icon: <HeartIcon />, title: "We're Here to Help", desc: "Friendly support you can count on" },
  { icon: <ShieldIcon />, title: "Your Privacy Matters", desc: "Your information is safe with us" },
];

const faqs = [
  { q: "How can I become a seller on Nexaura?", a: "Simply click \"Join as a Seller\" and fill out our seller registration form. Our team reviews applications within 24–48 hours." },
  { q: "How long does it take to get a response?", a: "We reply to all inquiries within 24–48 hours on business days. For urgent matters, use our live chat feature." },
  { q: "Is there any fee to list products?", a: "Listing products is completely free. We only charge a small 10% commission on successful sales." },
  { q: "Can I collaborate or partner with Nexaura?", a: "Absolutely! We love collaborations. Reach out via the contact form with your partnership idea and we will get back to you." },
  { q: "How does Nexaura ensure product quality?", a: "Every seller goes through a verification process and our team reviews product listings to ensure they meet our quality standards." },
  { q: "Where can I follow updates about Nexaura?", a: "Follow us on Instagram @nexaurastore, subscribe to our newsletter, or join our waitlist to stay updated." },
];



// ─── Sub-components ───────────────────────────────────────────────────────────
function InputField({ icon, ...props }) {
  return (
    <div style={{ position: "relative" }}>
      <span style={{
        position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
        color: T.inkFaint, display: "flex", alignItems: "center",
      }}>{icon}</span>
      <input {...props} style={{
        width: "100%", boxSizing: "border-box",
        paddingLeft: 36, paddingRight: 12, paddingTop: 11, paddingBottom: 11,
        border: `1px solid ${T.border}`, borderRadius: 6,
        fontSize: 13, color: T.ink, background: "#fefefe",
        outline: "none", transition: "border-color 0.2s",
        fontFamily: "inherit",
        ...props.style,
      }}
        onFocus={e => e.target.style.borderColor = T.brand}
        onBlur={e => e.target.style.borderColor = T.border}
      />
    </div>
  );
}

function TextareaField({ icon, ...props }) {
  return (
    <div style={{ position: "relative" }}>
      <span style={{
        position: "absolute", left: 12, top: 13, color: T.inkFaint, display: "flex",
      }}>{icon}</span>
      <textarea {...props} style={{
        width: "100%", boxSizing: "border-box",
        paddingLeft: 36, paddingRight: 12, paddingTop: 11, paddingBottom: 11,
        border: `1px solid ${T.border}`, borderRadius: 6,
        fontSize: 13, color: T.ink, background: "#fefefe",
        outline: "none", resize: "none", transition: "border-color 0.2s",
        fontFamily: "inherit",
        ...props.style,
      }}
        onFocus={e => e.target.style.borderColor = T.brand}
        onBlur={e => e.target.style.borderColor = T.border}
      />
    </div>
  );
}

function FaqItem({ faq, open, onToggle }) {
  return (
    <div style={{
      background: T.surface, borderRadius: 14,
      border: `1px solid ${T.border}`, overflow: "hidden",
    }}>
      <button onClick={onToggle} style={{
        width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "16px 20px", background: "none", border: "none",
        cursor: "pointer", textAlign: "left", gap: 12,
      }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: T.ink, lineHeight: 1.4 }}>{faq.q}</span>
        <span style={{
          flexShrink: 0, width: 24, height: 24,
          border: `1px solid ${T.borderMedium}`, borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: T.brand,
        }}>
          <ChevronDown open={open} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: "hidden" }}
          >
            <div style={{
              padding: "12px 20px 16px", fontSize: 13,
              color: T.inkMuted, lineHeight: 1.7,
              borderTop: `1px solid ${T.surfaceSubtle}`,
            }}>{faq.a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [openFaq, setOpenFaq] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) throw new Error("Failed to send");

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    }, 3000);
  } catch (err) {
    setError("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <main style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: T.bg, minHeight: "100vh" }}>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px 64px", background: T.bg, position: "relative", overflow: "hidden" }}>
        {/* Faint background texture */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1400&h=600&fit=crop)",
          backgroundSize: "cover", backgroundPosition: "center", opacity: 0.06, pointerEvents: "none",
        }} />
        <div style={{ maxWidth: 1160, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>

            {/* Left copy */}
            <motion.div {...fadeUp(0)}>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase", color: T.brand,
                background: T.surfaceSubtle, padding: "5px 12px", borderRadius: 999,
                marginBottom: 24, fontFamily: "sans-serif",
              }}>GET IN TOUCH ✦</span>

              <h1 style={{
                fontSize: 52, fontWeight: 800, lineHeight: 1.08,
                color: T.ink, marginBottom: 20, margin: "0 0 20px",
              }}>
                We'd love to{" "}
                <span style={{ color: T.accent, fontStyle: "italic" }}>hear</span>
                {" "}from you.
              </h1>

              <p style={{
                fontSize: 15, color: T.inkMuted, lineHeight: 1.7,
                maxWidth: 380, marginBottom: 40, fontFamily: "sans-serif",
              }}>
                Have a question, suggestion, or partnership idea? We're here to help.
                Let's connect and build something meaningful together.
              </p>

              {/* Perk pillars */}
              <div style={{ display: "flex", gap: 0 }}>
                {perks.map((p, i) => (
                  <div key={p.title} style={{
                    flex: 1, textAlign: "center", position: "relative",
                    padding: "0 20px",
                  }}>
                    {i !== 0 && (
                      <div style={{
                        position: "absolute", left: 0, top: 16,
                        width: 1, height: 100, background: T.border,
                      }} />
                    )}
                    <div style={{
                      width: 56, height: 56, borderRadius: "50%",
                      background: T.surfaceSubtle,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 14px", color: T.brand,
                    }}>{p.icon}</div>
                    <p style={{ fontSize: 12, fontWeight: 700, color: T.ink, marginBottom: 6, fontFamily: "sans-serif" }}>{p.title}</p>
                    <p style={{ fontSize: 13, color: T.inkMuted, lineHeight: 1.6, fontFamily: "sans-serif" }}>{p.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right – contact form */}
            <motion.div {...fadeUp(0.15)} style={{
              background: T.surface, borderRadius: 10,
              boxShadow: "0 8px 40px rgba(139,79,38,0.10)", padding: 28,
              border: `1px solid ${T.border}`,
            }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: T.ink, marginBottom: 4 }}>
                Send us a message
              </h3>
              <p style={{ fontSize: 13, color: T.inkMuted, marginBottom: 24, fontFamily: "sans-serif" }}>
                Fill out the form below and we'll get back to you.
              </p>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <InputField
                    icon={<UserIcon />} type="text" placeholder="Your Name" required
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                  <InputField
                    icon={<AtIcon />} type="email" placeholder="Email Address" required
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <InputField
                  icon={<SubjectIcon />} type="text" placeholder="Subject"
                  value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                />
                <TextareaField
                  icon={<MsgIcon />} placeholder="Your Message" rows={5}
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                />

                <button type="submit" disabled={loading} style={{
                  width: "100%", padding: "14px 24px",
                  background: submitted ? "#5a7c52" : T.brand,
                  color: T.inkInverse, border: "none", borderRadius: 8,
                  fontSize: 14, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.7 : 1,
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  transition: "background 0.2s", fontFamily: "sans-serif",
                  letterSpacing: "0.01em",
                }}>
                  {submitted ? "✓ Message Sent!" : loading ? "Sending..." : (<>Send Message <SendIcon /></>)}
                </button>
                {error && <p style={{ color: "red", fontSize: 12, textAlign: "center", fontFamily: "sans-serif" }}>{error}</p>}

                <p style={{
                  textAlign: "center", fontSize: 12, color: T.inkFaint,
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                  fontFamily: "sans-serif",
                }}>
                  <LockIcon /> We respect your privacy. No spam, ever.
                </p>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── OTHER WAYS TO REACH US ────────────────────────────────────────── */}
      <section style={{ padding: "56px 24px", background: T.surface }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <div style={{
            background: T.bg, borderRadius: 24, padding: 36,
            border: `1px solid ${T.border}`,
          }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "flex-start" }}>

              {/* Left label + heading */}
              <div style={{ minWidth: 200, flexShrink: 0 }}>
                <span style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
                  textTransform: "uppercase", color: T.inkInverse,
                  background: T.brand, padding: "4px 12px", borderRadius: 999,
                  fontFamily: "sans-serif",
                }}>Other ways to reach us</span>
                <h2 style={{
                  fontSize: 28, fontWeight: 700, color: T.ink,
                  lineHeight: 1.25, marginTop: 14,
                }}>
                  Let's connect in the{" "}
                  <span style={{ color: T.accent, fontStyle: "italic" }}>right way.</span>
                </h2>
              </div>

              {/* Method cards */}
              <div style={{
                flex: 1, display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)", gap: 20,
              }}>
                {contactMethods.map((m, i) => (
                  <motion.div key={m.title} {...fadeUp(i * 0.1)} style={{ textAlign: "center" }}>
                    <div style={{
                      width: 52, height: 52, borderRadius: "50%",
                      background: T.surface, boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 12px", color: T.brand,
                    }}>{m.icon}</div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: T.ink, marginBottom: 4, fontFamily: "sans-serif" }}>{m.title}</p>
                    <p style={{ fontSize: 12, color: T.accent, fontWeight: 500, marginBottom: 4, fontFamily: "sans-serif" }}>{m.detail}</p>
                    <p style={{ fontSize: 11, color: T.inkMuted, lineHeight: 1.5, fontFamily: "sans-serif" }}>{m.desc}</p>
                  </motion.div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section style={{ padding: "72px 24px", background: T.bg }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>

          {/* Section header */}
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{
              display: "inline-block", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase",
              color: T.inkMuted, border: `1px solid ${T.border}`,
              padding: "4px 14px", borderRadius: 999, marginBottom: 14,
              fontFamily: "sans-serif",
            }}>FAQs</span>
            <h2 style={{ fontSize: 34, fontWeight: 700, color: T.ink, margin: 0 }}>
              Quick answers to common questions
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {faqs.map((faq, i) => (
              <motion.div key={i} {...fadeUp(i * 0.07)}>
                <FaqItem faq={faq} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────────── */}
      <section style={{ padding: "72px 24px", background: T.brandDark, position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&h=400&fit=crop)",
          backgroundSize: "cover", backgroundPosition: "center", opacity: 0.18, pointerEvents: "none",
        }} />
        <div style={{ maxWidth: 1160, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "center" }}>
            <div>
              <h2 style={{
                fontSize: 34, fontWeight: 700, color: T.inkInverse,
                lineHeight: 1.25, marginBottom: 10,
              }}>
                Be part of the discovery revolution.
              </h2>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.70)", fontFamily: "sans-serif" }}>
                Join thousands of creators and early shoppers building the future of shopping.
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", flexWrap: "wrap" }}>
              <button style={{
                padding: "12px 24px", background: T.accent, color: T.inkInverse,
                border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600,
                cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                fontFamily: "sans-serif", letterSpacing: "0.01em",
              }}>Join Waitlist <ArrowRight /></button>
              <button style={{
                padding: "12px 24px", background: "transparent", color: T.inkInverse,
                border: `1.5px solid rgba(255,255,255,0.35)`, borderRadius: 8,
                fontSize: 14, fontWeight: 600, cursor: "pointer",
                fontFamily: "sans-serif", letterSpacing: "0.01em",
              }}>I want to sell</button>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}