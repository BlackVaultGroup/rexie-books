import { createContext, useContext } from 'react';

/**
 * Settings David edits after launch, read at page load from
 * `site-settings.json` next to index.html. Nothing here is secret: every
 * value ends up in visitors' browsers anyway.
 */
export type SiteSettings = {
  /** Store page for Housebroken. Empty: Buy Now scrolls to the book description. */
  buyUrl: string;
  /** Instagram profile. Empty: the footer shows "Instagram coming soon". */
  instagramUrl: string;
  /** Kit form ID (digits) for the email list. Empty: signups are switched off. */
  kitFormId: string;
  /** Formspree form ID for anonymous comments. Empty: comments are switched off. */
  formspreeFormId: string;
};

export const EMPTY: SiteSettings = { buyUrl: '', instagramUrl: '', kitFormId: '', formspreeFormId: '' };

/** Keeps only safe values: https links and plain letters/digits for IDs. */
export function clean(raw: unknown): SiteSettings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  const url = (v: unknown) => (/^https:\/\/[^\s"'<>]+$/i.test(str(v)) ? str(v) : '');
  const id = (v: unknown) => (/^[A-Za-z0-9]{1,40}$/.test(str(v)) ? str(v) : '');
  return {
    buyUrl: url(r.buyUrl),
    instagramUrl: url(r.instagramUrl),
    kitFormId: id(r.kitFormId),
    formspreeFormId: id(r.formspreeFormId),
  };
}

export const SettingsContext = createContext<SiteSettings>(EMPTY);

export function useSettings(): SiteSettings {
  return useContext(SettingsContext);
}
