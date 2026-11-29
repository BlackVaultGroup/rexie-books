import { useState } from 'react';
import { Send, Check, PenLine } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { CONTACT_EMAIL } from '@/config';
import { subscribe, sendComment, type FormResult } from '@/lib/forms';
import { useSettings } from '@/settings-context';

type SignupStatus = 'idle' | 'sending' | FormResult;
type CommentStatus = 'idle' | 'sending' | FormResult;

const signupErrors: Partial<Record<SignupStatus, string>> = {
  unavailable: `Signups are not switched on yet. Email ${CONTACT_EMAIL} and we will add you.`,
  error: `That did not go through. Try again, or email ${CONTACT_EMAIL}.`,
};

const commentErrors: Partial<Record<CommentStatus, string>> = {
  unavailable: `Comments are not switched on yet. Try again soon, or email ${CONTACT_EMAIL}.`,
  error: 'Your comment did not go through. Try again in a moment.',
};

const COMMENT_MAX = 2000;
const labelClass = 'block font-label text-sm uppercase tracking-[0.14em] text-ink mb-2';

export default function Contact() {
  const { kitFormId, formspreeFormId } = useSettings();
  const headRef = useScrollReveal<HTMLDivElement>();
  const signupRef = useScrollReveal<HTMLDivElement>(100);
  const mailbagRef = useScrollReveal<HTMLDivElement>(200);

  // Signup form
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [signupStatus, setSignupStatus] = useState<SignupStatus>('idle');

  // Anonymous mailbag
  const [comment, setComment] = useState('');
  const [trap, setTrap] = useState(''); // hidden field only bots fill in
  const [commentStatus, setCommentStatus] = useState<CommentStatus>('idle');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signupStatus === 'sending') return;
    setSignupStatus('sending');
    setSignupStatus(await subscribe(kitFormId, firstName, email));
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (commentStatus === 'sending' || !comment.trim()) return;
    setCommentStatus('sending');
    // A filled trap means a bot: act as if it worked and store nothing.
    const result = trap ? 'ok' : await sendComment(formspreeFormId, comment);
    setCommentStatus(result);
    if (result === 'ok') setComment('');
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="max-w-[41rem] mx-auto flex flex-col gap-8">
        <div ref={headRef}>
          <p className="eyebrow mb-4">Stay in touch</p>
          <h2 id="contact-heading" className="text-4xl md:text-5xl text-ink">
            Contact Us
          </h2>
        </div>

        {/* 1. Signup: first name and email */}
        <div ref={signupRef} className="min-w-0 bg-paper-dim border-2 border-ink/10 rounded-sm p-4 sm:p-7">
          <h3 className="text-[1.0625rem] sm:text-xl md:text-2xl text-ink mb-2">
            Please take a seat.
            <br />
            Dr.&nbsp;House is not coming.
          </h3>
          <p className="text-base md:text-lg text-ink-soft leading-relaxed mb-5">
            Be first to see the latest videos, and to receive updates on new books.
          </p>

          {signupStatus === 'ok' ? (
            <p role="status" className="flex items-start gap-3 text-lg font-medium text-cover">
              <Check size={24} className="shrink-0 mt-0.5" aria-hidden="true" />
              Almost there{firstName.trim() ? `, ${firstName.trim()}` : ''}. Check your inbox and confirm. Rexie has been informed.
            </p>
          ) : (
            <form onSubmit={handleSignup} className="flex flex-col gap-3">
              <div>
                <label htmlFor="signup-first-name" className={labelClass}>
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
                <label htmlFor="signup-email" className={labelClass}>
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
              <button type="submit" disabled={signupStatus === 'sending'} className="btn-buy mt-1 disabled:opacity-60">
                {signupStatus === 'sending' ? 'Sending' : 'Sign me up'}
                <Send size={16} aria-hidden="true" />
              </button>
              {signupErrors[signupStatus] && (
                <p role="alert" className="text-base font-medium text-stamp">
                  {signupErrors[signupStatus]}
                </p>
              )}
            </form>
          )}

          <p className="mt-5 text-sm text-ink-soft">
            We <strong className="text-ink">DO NOT</strong> sell, trade, or barter your information. Rexie guards
            it, and Rexie only talks to twins. We only email about David&rsquo;s books and videos, and every email
            has an unsubscribe link.
          </p>
        </div>

        {/* 2. Anonymous comments, saved to the same Supabase project */}
        <div ref={mailbagRef} id="mailbag" className="min-w-0 border-2 border-ink/10 rounded-sm p-4 sm:p-7">
          <h3 className="flex items-start gap-3 text-[1.0625rem] sm:text-xl md:text-2xl text-ink mb-2">
            <PenLine size={22} className="hidden sm:block shrink-0 mt-1 text-cover" aria-hidden="true" />
            <span>
              Leave a comment.
              <br />
              Mrs.&nbsp;Binks won&rsquo;t grade it.
            </span>
          </h3>
          <p className="text-base md:text-lg text-ink-soft leading-relaxed mb-1">
            Let us know how we&rsquo;re doing. No red pen, no detention.
          </p>
          <p className="text-sm text-ink-soft mb-5">
            Comments are anonymous. We don&rsquo;t ask for your name or email, so we can&rsquo;t write back.
          </p>

          {commentStatus === 'ok' ? (
            <div role="status" className="flex flex-col items-start gap-4">
              <p className="flex items-start gap-3 text-lg font-medium text-cover">
                <Check size={24} className="shrink-0 mt-0.5" aria-hidden="true" />
                Delivered. Rexie will read it to the twins.
              </p>
              <button type="button" onClick={() => setCommentStatus('idle')} className="btn-plain">
                Leave another comment
              </button>
            </div>
          ) : (
            <form onSubmit={handleComment} className="flex flex-col gap-3">
              <div>
                <label htmlFor="mailbag-comment" className={labelClass}>
                  Your comment
                </label>
                <textarea
                  id="mailbag-comment"
                  name="comment"
                  rows={4}
                  maxLength={COMMENT_MAX}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  aria-describedby="mailbag-count"
                  className="field resize-y min-h-[6.5rem]"
                />
                <p id="mailbag-count" className="mt-1 text-right text-xs text-ink-soft tabular-nums">
                  {comment.length} / {COMMENT_MAX}
                </p>
              </div>
              {/* Hidden from people; bots that fill every field give themselves away. */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="mailbag-website">Website</label>
                <input
                  id="mailbag-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={commentStatus === 'sending' || !comment.trim()}
                className="btn-buy disabled:opacity-60"
              >
                {commentStatus === 'sending' ? 'Sending' : 'Send it'}
                <Send size={16} aria-hidden="true" />
              </button>
              {commentErrors[commentStatus] && (
                <p role="alert" className="text-base font-medium text-stamp">
                  {commentErrors[commentStatus]}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
