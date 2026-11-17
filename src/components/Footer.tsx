import logo from '@/assets/rexie-books-logo.png';
import { CONTACT_EMAIL } from '@/config';

export default function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-24 py-12 bg-ink text-paper">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <img src={logo} alt="" width={320} height={320} loading="lazy" className="w-14 h-14" />
          <div>
            <p className="font-display font-bold text-lg">Rexie Books</p>
            <p className="text-sm text-paper/70">Home of Housebroken by David Fletcher</p>
          </div>
        </div>
        <div className="text-center md:text-right text-sm text-paper/70">
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-paper underline underline-offset-4 hover:text-tan">
            {CONTACT_EMAIL}
          </a>
          <p className="mt-2">&copy; {new Date().getFullYear()} Rexie Books. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
