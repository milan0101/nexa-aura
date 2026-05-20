import { Link } from 'react-router-dom';
import { ArrowRight, Camera, MessageCircle, Music2, Send } from 'lucide-react';
import { Button } from './ui';

const quickLinks = [
  { label: 'For Sellers', path: '/for-sellers' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const resources = ['Help Center', 'Terms of Service', 'Privacy Policy', 'Shipping & Returns'];

export default function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-page px-6 pb-4 pt-10">
        <div className="grid gap-10 md:grid-cols-[1.15fr_0.75fr_0.85fr_1.25fr]">
          <div>
            <Link to="/" className="mb-4 flex items-center gap-3" aria-label="Nexaura Store home">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary-300 bg-surface shadow-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary-300 font-serif text-xl font-bold text-brand">N</span>
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-xl font-extrabold text-ink">Nexaura</span>
                <span className="text-base font-medium text-ink">store</span>
              </span>
            </Link>
            <p className="mb-5 max-w-50 text-base leading-relaxed text-ink">
              Discover differently. Shop consciously. Support creators.
            </p>
            <div className="flex items-center gap-4 text-ink">
              {[Camera, MessageCircle, Music2, Send].map((Icon, index) => (
                <a key={index} href="#" className="focus-ring rounded-full transition-colors duration-normal hover:text-brand" aria-label="Social link">
                  <Icon size={18} strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>

          <FooterList title="Quick Links" items={quickLinks} />
          <FooterList title="Resources" items={resources.map((label) => ({ label, path: '#' }))} />

          <div>
            <h3 className="mb-3 text-base font-extrabold text-ink">Stay in the loop</h3>
            <p className="mb-4 max-w-85 text-base leading-relaxed text-ink">Get the latest updates about our launch and new features.</p>
            <form className="flex gap-3" onSubmit={(event) => event.preventDefault()}>
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your email"
                className="h-12 flex-1 rounded-md border border-stroke bg-surface px-5 text-base text-ink outline-none transition-colors duration-normal placeholder:text-ink-faint focus:border-brand"
              />
              <Button type="submit" size="md" className="h-12 w-12 px-0" aria-label="Subscribe">
                <ArrowRight size={18} />
              </Button>
            </form>
          </div>
        </div>

        <p className="pt-8 text-center text-sm text-ink-faint">Â© 2026 Nexaura Store. All rights reserved.</p>
      </div>
    </footer>
  );
}

function FooterList({ title, items }) {
  return (
    <div>
      <h3 className="mb-4 text-base font-extrabold text-ink">{title}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.label}>
            <Link to={item.path} className="text-base text-ink transition-colors duration-normal hover:text-brand">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
