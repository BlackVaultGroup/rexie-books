/**
 * Where the two forms send their data:
 * - Email list: any tool with a public sign-up form (Brevo, Kit, ...), chosen in
 *   site-settings.json. The tool emails each new subscriber a confirmation link.
 * - Anonymous comments: Formspree (formspree.io), which emails each comment to
 *   the address on David's Formspree account and keeps a copy in its inbox page.
 */

import type { SiteSettings } from '@/settings-context';

export type FormResult = 'ok' | 'unavailable' | 'error';

/** Adds one person to David's email list: the tool named in the settings file. */
export async function subscribe(settings: SiteSettings, firstName: string, email: string): Promise<FormResult> {
  const { emailList, kitFormId } = settings;
  const body = new FormData();
  let address: string;

  if (emailList.formUrl) {
    // Any tool's own sign-up form: post the fields its embed code names.
    address = emailList.formUrl;
    for (const [name, value] of Object.entries(emailList.extraFields)) body.append(name, value);
    body.append(emailList.emailField, email.trim().toLowerCase());
    body.append(emailList.nameField, firstName.trim());
  } else if (kitFormId) {
    // Kit's public form address takes the same plain form post as Kit's own embed code.
    address = `https://app.kit.com/forms/${encodeURIComponent(kitFormId)}/subscriptions`;
    body.append('email_address', email.trim().toLowerCase());
    body.append('fields[first_name]', firstName.trim());
  } else {
    return 'unavailable';
  }

  try {
    // The browser cannot read the other site's reply, so a request that
    // completes counts as success.
    await fetch(address, { method: 'POST', mode: 'no-cors', body });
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
