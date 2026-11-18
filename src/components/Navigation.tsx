import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '@/assets/rexie-books-logo.png';
import { NAV_LINKS as navLinks } from '@/config';
import BuyButton from '@/components/BuyButton';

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

  // Close the phone menu if the window grows to the full nav bar width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => mq.matches && setMobileOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || mobileOpen ? 'bg-paper/95 backdrop-blur-sm shadow-[0_1px_0_rgb(21_23_28/0.1)]' : 'bg-transparent'
      }`}
    >
      {/* From tablet width up: the logo sits top right with the nav bar beneath it;
          once scrolled the two fold into a single slim row. Phones get a menu button. */}
      <div
        className={`max-w-7xl mx-auto px-6 md:px-12 flex transition-[padding] duration-300 ${
          scrolled
            ? 'flex-row-reverse items-center justify-between gap-6 py-2'
            : 'flex-row-reverse md:flex-col items-center md:items-end justify-between gap-3 py-4'
        }`}
      >
        <div className="flex items-center gap-3 shrink-0">
          {/* Phones: Buy Now stays visible in the header beside the logo. */}
          <BuyButton size="small" className="md:hidden" />
          <a href="#home" className="shrink-0 rounded-full" aria-label="Rexie Books, home">
            <img
              src={logo}
              alt="Rexie Books"
              width={320}
              height={320}
              className={`transition-[width,height] duration-300 ${
                scrolled ? 'w-12 h-12' : 'w-14 h-14 md:w-20 md:h-20 lg:w-24 lg:h-24'
              }`}
            />
          </a>
        </div>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link font-label text-[0.8125rem] lg:text-sm font-medium uppercase tracking-[0.14em] lg:tracking-[0.16em] text-ink hover:text-cover transition-colors duration-200 whitespace-nowrap"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <BuyButton size="small" />
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden inline-flex items-center gap-2 p-2 -ml-2 font-label text-sm font-medium uppercase tracking-[0.16em] text-ink"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Main" className="md:hidden border-t border-ink/10 bg-paper">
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
            <li className="px-6 pt-3 pb-2">
              <BuyButton className="w-full" onClick={() => setMobileOpen(false)} />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
