export interface InvitationProduct {
  id: string;
  editionNumber: string;
  /** Full display name, e.g. "Floral Edition" */
  name: string;
  /** Short label used on the pill tabs */
  short: string;
  liveUrl: string;
  /** Placeholder tint shown while the live preview loads */
  tint: string;
}

/**
 * The live ShaadiSites invitation collection.
 * To add a design, append an entry: the carousel, pill tabs, showcase page
 * and contact form all read from this list.
 */
export const INVITATION_CATALOG: InvitationProduct[] = [
  { id: 'floral', editionNumber: '01', name: 'Floral Edition', short: 'Floral', liveUrl: 'https://shaadi-floral1.vercel.app', tint: '#E9C8C0' },
  { id: 'times', editionNumber: '02', name: 'The Wedding Times', short: 'Wedding Times', liveUrl: 'https://shaadi-newpaperedition.vercel.app', tint: '#E8E1D2' },
  { id: 'goa', editionNumber: '03', name: 'Goa Edition', short: 'Goa', liveUrl: 'https://shaadi-goa.vercel.app', tint: '#F5D3B5' },
  { id: 'cinematic', editionNumber: '04', name: 'Cinematic Edition', short: 'Cinematic', liveUrl: 'https://shaadi-cinematic.vercel.app', tint: '#2B2326' },
  { id: 'elite', editionNumber: '05', name: 'Elite Edition', short: 'Elite', liveUrl: 'https://shaadi-elite1.vercel.app', tint: '#1E1A16' },
  { id: 'nikkah', editionNumber: '06', name: 'Nikkah Edition', short: 'Nikkah', liveUrl: 'https://shaadi-nikkah1.vercel.app', tint: '#1F3A33' },
  { id: 'lamp', editionNumber: '07', name: 'Lamp Edition', short: 'Lamp', liveUrl: 'https://shaadi-lamp.vercel.app', tint: '#3A1D16' },
  { id: 'stars', editionNumber: '08', name: 'Stars Edition', short: 'Stars', liveUrl: 'https://shaadi-stars.vercel.app', tint: '#141A2E' },
  { id: 'story', editionNumber: '09', name: 'Story Edition', short: 'Story', liveUrl: 'https://shaadi-story.vercel.app', tint: '#EADFCF' },
  { id: 'museum', editionNumber: '10', name: 'Museum Edition', short: 'Museum', liveUrl: 'https://shaadi-museum.vercel.app', tint: '#D9D2C5' },
];
