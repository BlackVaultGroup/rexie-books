/** Site-wide settings. Change values here, not inside components. */

/** Store link for Housebroken. Leave empty until the real link is known. */
export const BUY_URL = '';

/** Where BUY NOW buttons point: the store when set, otherwise the book section. */
export const buyHref = BUY_URL || '#books';
export const buyIsExternal = BUY_URL !== '';

export const CONTACT_EMAIL = 'rexiebooks@gmail.com';
