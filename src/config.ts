/**
 * Fixed site values. Values David may change after launch (store link,
 * Instagram, form IDs) live in public/site-settings.json instead, which he
 * edits on Bluehost without rebuilding the site.
 */

export const CONTACT_EMAIL = 'rexiebooks@gmail.com';

/** Menu links, shared by the header and the footer. */
export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'The Book', href: '#book' },
  { label: 'About the Author', href: '#author' },
  { label: 'Contact', href: '#contact' },
  { label: 'Videos', href: '#videos' },
];

/** Small design credit in the footer. Confirm the address before launch. */
export const SITE_CREDIT = { name: 'BlackVault Group', url: 'https://blackvaultgroupllc.com' };
