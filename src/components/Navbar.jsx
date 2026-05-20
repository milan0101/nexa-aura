import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Button, ButtonLink } from './ui';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'For Sellers', path: '/for-sellers' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handler);
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`fixed left-1/2 right-auto top-0 z-sticky w-full -translate-x-1/2 transition-all duration-normal ${scrolled ? 'bg-background-nav/95 shadow-sm backdrop-blur-md' : 'bg-background-nav'}`}>
      <div className="mx-auto flex h-nav max-w-page items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary navigation">
          {navLinks.map(({ label, path }) => {
            const active = pathname === path;
            return (
              <Link key={path} to={path} className={`relative pb-2 text-base font-semibold transition-colors duration-normal ${active ? 'text-ink' : 'text-ink hover:text-brand'}`}>
                {label}
                {active ? <motion.span layoutId="nav-underline" className="absolute bottom-0 left-0 h-px w-10 bg-brand" /> : null}
              </Link>
            );
          })}
        </nav>

        <ButtonLink to="/contact" size="md" className="hidden px-6 shadow-md md:inline-flex" rightIcon={<ArrowRight size={16} aria-hidden="true" />}>
          Join Waitlist
        </ButtonLink>

        <Button variant="subtle" size="sm" className="h-10 w-10 px-0 text-brand md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-stroke bg-background-nav md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-5">
              {navLinks.map(({ label, path }) => (
                <Link key={path} to={path} className={`text-md font-semibold ${pathname === path ? 'text-brand' : 'text-ink'}`}>
                  {label}
                </Link>
              ))}
              <ButtonLink to="/contact" size="md" className="mt-2" rightIcon={<ArrowRight size={16} />}>
                Join Waitlist
              </ButtonLink>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Nexaura Store home">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary-300 bg-surface shadow-sm">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-300 font-serif text-2xl font-bold text-brand">N</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-2xl font-extrabold tracking-normal text-ink">Nexaura</span>
        <span className="text-lg font-medium text-ink">store</span>
      </span>
    </Link>
  );
}
