import { useState } from 'react';
import { Send, Check, Mail, MessageSquare } from 'lucide-react';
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
const labelClass = 'block text-sm font-medium text-ink mb-1.5';
const cardClass =
  'min-w-0 h-full flex flex-col bg-white border border-ink/10 rounded-lg p-5 sm:p-8 shadow-[0_12px_32px_-20px_rgb(21_23_28/0.35)]';
const badgeClass = 'flex items-center gap-2.5 mb-4 font-label text-sm font-medium uppercase tracking-[0.16em] text-cover';
const iconClass = 'grid place-items-center w-9 h-9 rounded-full bg-cover/10 shrink-0';
const titleClass = 'text-[1.0625rem] sm:text-xl xl:text-2xl text-ink mb-2';

export default function Contact() {
  const settings = useSettings();
  const { formspreeFormId } = settings;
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
    setSignupStatus(await subscribe(settings, firstName, email));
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
      <div className="max-w-5xl mx-auto">
        <div ref={headRef} className="mb-10 md:mb-12 max-w-2xl">
          <p className="eyebrow mb-4">Stay in touch</p>
          <h2 id="contact-heading" className="text-4xl md:text-5xl text-ink mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-ink-soft leading-relaxed">
            Join the email list, or leave a comment. Comments need no name.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* 1. Email list: first name and email, sent to Kit */}
          <div ref={signupRef} className={cardClass}>
            <p className={badgeClass}>
              <span className={iconClass} aria-hidden="true">
                <Mail size={18} />
              </span>
              Email updates
            </p>
            <h3 className={titleClass}>
              Please take a seat.
              <br />
              Dr.&nbsp;House is not coming.
            </h3>
            <p className="text-base text-ink-soft leading-relaxed mb-6">
              Be first to see the latest videos, and to receive updates on new books.
            </p>

            {signupStatus === 'ok' ? (
              <p role="status" className="flex items-start gap-3 text-lg font-medium text-cover">
                <Check size={24} className="shrink-0 mt-0.5" aria-hidden="true" />
                Almost there{firstName.trim() ? `, ${firstName.trim()}` : ''}. Check your inbox and confirm. Rexie has
                been informed.
              </p>
            ) : (
              <form onSubmit={handleSignup} className="flex flex-col gap-4 flex-1">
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
                    inputMode="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field"
                  />
                </div>
                <div className="mt-auto pt-2 flex flex-col gap-3">
                  <button type="submit" disabled={signupStatus === 'sending'} className="btn-buy w-full disabled:opacity-60">
                    {signupStatus === 'sending' ? 'Sending' : 'Sign me up'}
                    <Send size={16} aria-hidden="true" />
                  </button>
                  {signupErrors[signupStatus] && (
                    <p role="alert" className="text-sm font-medium text-stamp">
                      {signupErrors[signupStatus]}
                    </p>
                  )}
                  <p className="text-xs text-ink-soft leading-relaxed lg:min-h-[3.75rem]">
                    We <strong className="text-ink">DO NOT</strong> sell, trade, or barter your information. Rexie
                    guards it, and Rexie only talks to twins. We only email about David&rsquo;s books and videos, and
                    every email has an unsubscribe link.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* 2. Anonymous comments, sent to Formspree and on to David's Gmail */}
          <div ref={mailbagRef} id="mailbag" className={cardClass}>
            <p className={badgeClass}>
              <span className={iconClass} aria-hidden="true">
                <MessageSquare size={18} />
              </span>
              Anonymous comment
            </p>
            <h3 className={titleClass}>
              Leave a comment.
              <br />
              Mrs.&nbsp;Binks won&rsquo;t grade it.
            </h3>
            <p className="text-base text-ink-soft leading-relaxed mb-6">
              Let us know how we&rsquo;re doing. No red pen, no detention.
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
              <form onSubmit={handleComment} className="flex flex-col gap-4 flex-1">
                <div className="flex-1 flex flex-col">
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
                    className="field flex-1 resize-y min-h-[8.5rem]"
                  />
                  <p id="mailbag-count" className="mt-1.5 text-right text-xs text-ink-soft tabular-nums">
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
                <div className="flex flex-col gap-3">
                  <button type="submit" disabled={commentStatus === 'sending'} className="btn-buy w-full disabled:opacity-60">
                    {commentStatus === 'sending' ? 'Sending' : 'Send comment'}
                    <Send size={16} aria-hidden="true" />
                  </button>
                  {commentErrors[commentStatus] && (
                    <p role="alert" className="text-sm font-medium text-stamp">
                      {commentErrors[commentStatus]}
                    </p>
                  )}
                  <p className="text-xs text-ink-soft leading-relaxed lg:min-h-[3.75rem]">
                    Comments are anonymous. We don&rsquo;t ask for your name or email, so we can&rsquo;t write back.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
