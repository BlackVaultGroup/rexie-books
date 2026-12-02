/**
 * Where the two forms send their data:
 * - Email list: Kit (kit.com). Kit emails each new subscriber a confirmation link.
 * - Anonymous comments: Formspree (formspree.io), which emails each comment to
 *   the address on David's Formspree account and keeps a copy in its inbox page.
 */

export type FormResult = 'ok' | 'unavailable' | 'error';

/** Adds one person to David's Kit form. */
export async function subscribe(kitFormId: string, firstName: string, email: string): Promise<FormResult> {
  if (!kitFormId) return 'unavailable';
  const body = new FormData();
  body.append('email_address', email.trim().toLowerCase());
  body.append('fields[first_name]', firstName.trim());
  try {
    // Kit's public form address takes a plain form post, the same way Kit's
    // own embed code sends it. The browser cannot read Kit's reply across
    // sites, so a completed request counts as success.
    await fetch(`https://app.kit.com/forms/${encodeURIComponent(kitFormId)}/subscriptions`, {
      method: 'POST',
      mode: 'no-cors',
      body,
    });
    return 'ok';
  } catch {
    return 'error';
  }
}

/** Sends one anonymous comment to David's Formspree form. Stores the text only. */
export async function sendComment(formspreeFormId: string, message: string): Promise<FormResult> {
  if (!formspreeFormId) return 'unavailable';
  const body = new FormData();
  body.append('message', message.trim());
  body.append('_subject', 'Housebroken comment');
  try {
    const res = await fetch(`https://formspree.io/f/${encodeURIComponent(formspreeFormId)}`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
    });
    return res.ok ? 'ok' : 'error';
  } catch {
    return 'error';
  }
}
