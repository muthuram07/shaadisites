/**
 * Centralized ShaadiSites Studio Configuration.
 *
 * Public contact details for the ShaadiSites studio.
 */
export const SITE_CONFIG = {
  brandName: 'ShaadiSites',
  tagline: 'Your Story. Your Celebration. Our Canvas.',
  subTagline: 'A bespoke digital wedding & celebration invitation studio.',
  copyrightYear: 2026,

  contact: {
    whatsappNumber: '919342642334',
    whatsappDisplayNumber: '+91 93426 42334',
    whatsappPlaceholderLabel: 'Studio WhatsApp is not configured',
    email: 'veyratech.co@gmail.com',
    instagramHandle: '@shaadisites.in',
    instagramUrl: 'https://www.instagram.com/shaadisites.in/?utm_source=ig_web_button_share_sheet',
    cityLabel: 'Crafted in India · Celebrated Worldwide',
  },
} as const;

export function hasConfiguredWhatsApp(): boolean {
  return SITE_CONFIG.contact.whatsappNumber.trim().length >= 8;
}

export function buildWhatsAppUrl(message: string): string | null {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
