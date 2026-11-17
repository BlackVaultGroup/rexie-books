import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '@/assets/rexie-books-logo.png';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About the Author', href: '#author' },
  { label: 'Books', href: '#books' },
  { label: 'Contact', href: '#contact' },
  { label: 'Videos', href: '#videos' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || mobileOpen ? 'bg-paper/95 backdrop-blur-sm shadow-[0_1px_0_rgb(21_23_28/0.1)]' : 'bg-transparent'
      }`}
    >
      {/* Logo sits top right with the menu beneath it; once scrolled the two
          fold into a single slim row. */}
      <div
        className={`max-w-7xl mx-auto px-6 md:px-12 flex transition-[padding] duration-300 ${
          scrolled
            ? 'flex-row-reverse items-center justify-between gap-6 py-2'
            : 'flex-row-reverse lg:flex-col items-center lg:items-end justify-between gap-3 py-4'
        }`}
      >
        <a href="#home" className="shrink-0 rounded-full" aria-label="Rexie Books, home">
          <img
            src={logo}
            alt="Rexie Books"
            width={320}
            height={320}
            className={`transition-[width,height] duration-300 ${
              scrolled ? 'w-12 h-12' : 'w-16 h-16 lg:w-24 lg:h-24'
            }`}
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-label text-sm font-medium uppercase tracking-[0.16em] text-ink hover:text-cover transition-colors duration-200 underline-offset-8 hover:underline decoration-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden inline-flex items-center gap-2 p-2 -ml-2 font-label text-sm font-medium uppercase tracking-[0.16em] text-ink"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Main" className="lg:hidden border-t border-ink/10 bg-paper">
          <ul className="flex flex-col py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-6 py-3 font-label text-base font-medium uppercase tracking-[0.16em] text-ink hover:text-cover"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
