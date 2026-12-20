import { ArrowUp, Instagram, Mail } from 'lucide-react';
import logo from '@/assets/rexie-books-logo.png';
import { CONTACT_EMAIL, NAV_LINKS, SITE_CREDIT } from '@/config';
import { useSettings } from '@/settings-context';

const headingClass = 'font-label text-sm font-medium uppercase tracking-[0.18em] text-tan mb-4';
const linkClass =
  'inline-flex items-center gap-2 min-h-[44px] md:min-h-0 md:py-1 text-paper/85 hover:text-tan transition-colors';

export default function Footer() {
  const { instagramUrl } = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper px-6 md:px-12 lg:px-24 pt-14 pb-8" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)_minmax(0,3fr)] gap-10 lg:gap-12">
          {/* Brand */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <a href="#home" className="inline-flex items-center gap-4 rounded-full" aria-label="Rexie Books, back to top">
              <img src={logo} alt="" width={320} height={320} loading="lazy" className="w-16 h-16" />
              <span className="font-display font-bold text-xl">Rexie Books</span>
            </a>
            <p className="mt-4 text-paper/70 leading-relaxed max-w-[34ch]">
              Home of <cite className="not-italic text-paper">Housebroken</cite> by David Fletcher. Absurdist
              fiction for adults.
            </p>
          </div>

          {/* Site links */}
          <nav aria-label="Footer" className="min-w-0">
            <p className={headingClass}>Explore</p>
            <ul className="flex flex-col md:gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="min-w-0">
            <p className={headingClass}>Say hello</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} break-all`}>
              <Mail size={18} className="shrink-0" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
            <p className="mt-2 text-sm text-paper/60">
              Or leave an anonymous comment in the <a href="#contact" className="underline underline-offset-4 hover:text-tan">contact section</a>.
            </p>
          </div>

          {/* Social: Instagram shows as "coming soon" until instagramUrl is set in site-settings.json */}
          <div className="min-w-0">
            <p className={headingClass}>Follow</p>
            {instagramUrl ? (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
                aria-label="Rexie Books on Instagram (opens in a new tab)"
              >
                <Instagram size={20} className="shrink-0" aria-hidden="true" />
                Instagram
              </a>
            ) : (
              <p className="inline-flex items-center gap-2 min-h-[44px] md:min-h-0 text-paper/50">
                <Instagram size={20} className="shrink-0" aria-hidden="true" />
                Instagram coming soon
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-paper/15 flex flex-col-reverse sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-paper/60">
          <div className="flex flex-col gap-1">
            <p>&copy; {year} Rexie Books. All rights reserved.</p>
            <p className="text-xs text-paper/55">
              Website by{' '}
              <a href={SITE_CREDIT.url} className="hover:text-tan underline-offset-2 hover:underline transition-colors">
                {SITE_CREDIT.name}
              </a>
            </p>
          </div>
          <a href="#home" className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 hover:text-tan transition-colors">
            Back to top
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
