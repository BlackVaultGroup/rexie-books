import { createContext, useContext } from 'react';

/**
 * Settings David edits after launch, read at page load from
 * `site-settings.json` next to index.html. Nothing here is secret: every
 * value ends up in visitors' browsers anyway.
 */
export type EmailListSettings = {
  /** The address the sign-up form posts to: the `action` of the tool's HTML embed code. */
  formUrl: string;
  /** Name of the email field in that code, for example EMAIL. */
  emailField: string;
  /** Name of the first-name field in that code, for example FIRSTNAME. */
  nameField: string;
  /** Any other hidden fields in that code, as name: value pairs (a locale, for example). */
  extraFields: Record<string, string>;
};

export type SiteSettings = {
  /** Store page for Housebroken. Empty: Buy Now scrolls to the book description. */
  buyUrl: string;
  /** Instagram profile. Empty: the footer shows "Instagram coming soon". */
  instagramUrl: string;
  /** Kit form ID (digits) for the email list. Used only when emailList.formUrl is empty. */
  kitFormId: string;
  /**
   * Any email-list tool that gives you a public sign-up form (Brevo and others).
   * Empty formUrl (and no Kit ID): signups are switched off.
   */
  emailList: EmailListSettings;
  /** Formspree form ID for anonymous comments. Empty: comments are switched off. */
  formspreeFormId: string;
};

export const EMPTY_LIST: EmailListSettings = { formUrl: '', emailField: 'EMAIL', nameField: 'FIRSTNAME', extraFields: {} };

export const EMPTY: SiteSettings = { buyUrl: '', instagramUrl: '', kitFormId: '', emailList: EMPTY_LIST, formspreeFormId: '' };

/** Keeps only safe values: https links and plain letters/digits for IDs. */
export function clean(raw: unknown): SiteSettings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  const url = (v: unknown) => (/^https:\/\/[^\s"'<>]+$/i.test(str(v)) ? str(v) : '');
  const id = (v: unknown) => (/^[A-Za-z0-9]{1,40}$/.test(str(v)) ? str(v) : '');
  const fieldName = (v: unknown, fallback: string) => (/^[A-Za-z0-9_.\-[\]]{1,60}$/.test(str(v)) ? str(v) : fallback);
  const list = (r.emailList && typeof r.emailList === 'object' ? r.emailList : {}) as Record<string, unknown>;
  const extraFields: Record<string, string> = {};
  if (list.extraFields && typeof list.extraFields === 'object') {
    for (const [name, value] of Object.entries(list.extraFields as Record<string, unknown>).slice(0, 10)) {
      if (/^[A-Za-z0-9_.\-[\]]{1,60}$/.test(name) && typeof value === 'string' && value.length <= 200) extraFields[name] = value;
    }
  }
  return {
    buyUrl: url(r.buyUrl),
    instagramUrl: url(r.instagramUrl),
    kitFormId: id(r.kitFormId),
    emailList: {
      formUrl: url(list.formUrl),
      emailField: fieldName(list.emailField, 'EMAIL'),
      nameField: fieldName(list.nameField, 'FIRSTNAME'),
      extraFields,
    },
    formspreeFormId: id(r.formspreeFormId),
  };
}

export const SettingsContext = createContext<SiteSettings>(EMPTY);

export function useSettings(): SiteSettings {
  return useContext(SettingsContext);
}
