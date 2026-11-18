import { useState } from 'react';
import { Send, Check, Mail } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { CONTACT_EMAIL } from '@/config';
import { subscribe, sendComment, type SubscribeResult, type CommentResult } from '@/lib/supabase';

type SignupStatus = 'idle' | 'sending' | SubscribeResult;
type CommentStatus = 'idle' | 'sending' | CommentResult;

const signupErrors: Partial<Record<SignupStatus, string>> = {
  duplicate: 'That email is already on the list. You are all set.',
  unavailable: `Signups are not switched on yet. Email ${CONTACT_EMAIL} and we will add you.`,
  error: `That did not go through. Try again, or email ${CONTACT_EMAIL}.`,
};

const commentErrors: Partial<Record<CommentStatus, string>> = {
  unavailable: `The mailbag is not open yet. Try again soon, or email ${CONTACT_EMAIL}.`,
  error: 'Your comment did not go through. Try again in a moment.',
};

const COMMENT_MAX = 2000;
const labelClass = 'block font-label text-sm uppercase tracking-[0.14em] text-ink mb-2';

export default function Contact() {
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
    setSignupStatus(await subscribe(firstName, email));
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (commentStatus === 'sending' || !comment.trim()) return;
    setCommentStatus('sending');
    // A filled trap means a bot: act as if it worked and store nothing.
    const result = trap ? 'ok' : await sendComment(comment);
    setCommentStatus(result);
    if (result === 'ok') setComment('');
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="max-w-2xl mx-auto flex flex-col gap-10">
        <div ref={headRef}>
          <p className="eyebrow mb-4">Stay in touch</p>
          <h2 id="contact-heading" className="text-4xl md:text-5xl text-ink">
            Contact Us
          </h2>
        </div>

        {/* 1. Signup: first name and email */}
        <div ref={signupRef} className="min-w-0 bg-paper-dim border-2 border-ink/10 rounded-sm p-6 sm:p-10">
          <h3 className="text-2xl md:text-3xl text-ink mb-3">
            Please take a seat. Dr.&nbsp;House is not coming.
          </h3>
          <p className="text-lg text-ink-soft leading-relaxed mb-6">
            Be first to see the latest videos, and to receive updates on new books.
          </p>

          {signupStatus === 'ok' ? (
            <p role="status" className="flex items-start gap-3 text-lg font-medium text-cover">
              <Check size={24} className="shrink-0 mt-0.5" aria-hidden="true" />
              You&rsquo;re on the list{firstName.trim() ? `, ${firstName.trim()}` : ''}. Rexie has been informed.
            </p>
          ) : (
            <form onSubmit={handleSignup} className="flex flex-col gap-4">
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
              <button type="submit" disabled={signupStatus === 'sending'} className="btn-buy mt-2 disabled:opacity-60">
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

          <p className="mt-6 text-sm text-ink-soft">
            We <strong className="text-ink">DO NOT</strong> sell, trade, or barter your information. Rexie guards
            it, and Rexie only talks to twins.
          </p>
        </div>

        {/* 2. Mailbag: anonymous comments, saved to the same Supabase project */}
        <div ref={mailbagRef} id="mailbag" className="min-w-0 border-2 border-ink/10 rounded-sm p-6 sm:p-10">
          <h3 className="flex items-center gap-3 text-2xl md:text-3xl text-ink mb-3">
            <Mail size={26} className="shrink-0 text-cover" aria-hidden="true" />
            The Mailbag
          </h3>
          <p className="text-lg text-ink-soft leading-relaxed mb-2">
            Hit us up via the mailbag. Let us know how we&rsquo;re doing.
          </p>
          <p className="text-sm text-ink-soft mb-6">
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
            <form onSubmit={handleComment} className="flex flex-col gap-4">
              <div>
                <label htmlFor="mailbag-comment" className={labelClass}>
                  Your comment
                </label>
                <textarea
                  id="mailbag-comment"
                  name="comment"
                  rows={5}
                  maxLength={COMMENT_MAX}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  aria-describedby="mailbag-count"
                  className="field resize-y min-h-[8rem]"
                />
                <p id="mailbag-count" className="mt-1 text-right text-xs text-ink-soft tabular-nums">
                  {comment.length} / {COMMENT_MAX}
                </p>
              </div>
              {/* Hidden from people; bots that fill every field give themselves away. */}
              <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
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
                {commentStatus === 'sending' ? 'Sending' : 'Drop it in the mailbag'}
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
