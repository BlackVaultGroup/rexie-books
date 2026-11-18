/** Site-wide settings. Change values here, not inside components. */

/** Store link for Housebroken. Leave empty until the real link is known. */
export const BUY_URL = '';

/** Where BUY NOW buttons point: the store when set, otherwise the book section. */
export const buyHref = BUY_URL || '#book';
export const buyIsExternal = BUY_URL !== '';

export const CONTACT_EMAIL = 'rexiebooks@gmail.com';

/**
 * Instagram profile address, e.g. 'https://www.instagram.com/rexiebooks'.
 * While empty, the footer shows "Instagram coming soon" instead of a link.
 */
export const INSTAGRAM_URL = '';

/** Menu links, shared by the header and the footer. */
export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'The Book', href: '#book' },
  { label: 'About the Author', href: '#author' },
  { label: 'Contact', href: '#contact' },
  { label: 'Videos', href: '#videos' },
];
