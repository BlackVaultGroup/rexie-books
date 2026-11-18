import { useState } from 'react';
import { Mail, Send, Check } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { CONTACT_EMAIL } from '@/config';
import { subscribe, type SubscribeResult } from '@/lib/supabase';

type Status = 'idle' | 'sending' | SubscribeResult;

const messages: Partial<Record<Status, string>> = {
  duplicate: 'That email is already on the list. You are all set.',
  unavailable: `Signups are not switched on yet. Email ${CONTACT_EMAIL} and we will add you.`,
  error: `That did not go through. Try again, or email ${CONTACT_EMAIL}.`,
};

export default function Contact() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const mailRef = useScrollReveal<HTMLDivElement>();
  const formRef = useScrollReveal<HTMLDivElement>(150);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setStatus(await subscribe(firstName, email));
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
        <div ref={mailRef} className="min-w-0">
          <p className="eyebrow mb-4">The mailbag</p>
          <h2 id="contact-heading" className="text-4xl md:text-5xl text-ink mb-6">
            Contact Us
          </h2>
          <p className="text-lg md:text-xl text-ink-soft leading-relaxed mb-8 max-w-[48ch]">
            Hit us up via the mailbag. Let us know how we&rsquo;re doing.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}?subject=Mailbag`} className="btn-plain">
            <Mail size={18} aria-hidden="true" />
            Open the mailbag
          </a>
          <p className="mt-5 text-base text-ink-soft">
            Or write to <span className="font-display font-bold text-ink select-all">{CONTACT_EMAIL}</span>
          </p>
        </div>

        <div ref={formRef} className="min-w-0 bg-paper-dim border-2 border-ink/10 rounded-sm p-6 sm:p-10">
          <h3 className="text-2xl md:text-3xl text-ink mb-3">
            Please take a seat. Dr.&nbsp;House is not coming.
          </h3>
          <p className="text-lg text-ink-soft leading-relaxed mb-6">
            Be first to see the latest videos, and to receive updates on new books.
          </p>

          {status === 'ok' ? (
            <p role="status" className="flex items-start gap-3 text-lg font-medium text-cover">
              <Check size={24} className="shrink-0 mt-0.5" aria-hidden="true" />
              You&rsquo;re on the list{firstName.trim() ? `, ${firstName.trim()}` : ''}. Rexie has been informed.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="signup-first-name" className="block font-label text-sm uppercase tracking-[0.14em] text-ink mb-2">
                  First name
                </label>
                <input
                  id="signup-first-name"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  maxLength={60}
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="signup-email" className="block font-label text-sm uppercase tracking-[0.14em] text-ink mb-2">
                  Email address
                </label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field"
                />
              </div>
              <button type="submit" disabled={status === 'sending'} className="btn-buy mt-2 disabled:opacity-60">
                {status === 'sending' ? 'Sending' : 'Sign me up'}
                <Send size={16} aria-hidden="true" />
              </button>
              {messages[status] && (
                <p role="alert" className="text-base font-medium text-stamp">
                  {messages[status]}
                </p>
              )}
            </form>
          )}

          <p className="mt-6 text-sm text-ink-soft">
            We <strong className="text-ink">DO NOT</strong> sell, trade, or barter your information. Rexie guards
            it, and Rexie only talks to twins.
          </p>
        </div>
      </div>
    </section>
  );
}
