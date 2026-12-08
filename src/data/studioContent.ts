export interface BenefitItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: string;
}

export const WHY_SHAADISITES: BenefitItem[] = [
  {
    id: 'bespoke',
    eyebrow: '01 · Craft Over Templates',
    title: 'Storytelling Built Around You',
    description:
      'No cookie-cutter card editors. Every invitation is composed like an editorial keepsake around your couple story, rituals, and family warmth.',
    accent: '#8A2432',
  },
  {
    id: 'whatsapp',
    eyebrow: '02 · Effortless Sharing',
    title: 'Made for WhatsApp & Global Guests',
    description:
      'Share one link across family groups in India and abroad. Beautiful link previews, instant opens, and zero heavy PDF downloads.',
    accent: '#2A9D8F',
  },
  {
    id: 'clarity',
    eyebrow: '03 · Zero Confusion',
    title: 'Schedules, Maps & Dress Codes in One Place',
    description:
      'Itineraries for every event, Google Maps directions, and ceremony dress notes live cleanly in one place, easy enough for grandparents to read.',
    accent: '#C89D46',
  },
  {
    id: 'interactive',
    eyebrow: '04 · Delightful Moments',
    title: 'Interactive Rituals Guests Remember',
    description:
      'From unfolding broadsheets to lighting virtual deepams or stamping boarding passes, guests experience the joy before they even arrive.',
    accent: '#E28C2B',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Explore',
    subtitle: 'Find a mood that feels like you',
    description:
      'Browse our live invitation worlds, from floral heritage to playful newsprint and coastal escapes, or imagine something entirely new.',
  },
  {
    step: '02',
    title: 'Connect',
    subtitle: 'Share your celebration details',
    description:
      'Send us a quick message with your occasion, dates, events, and any inspiration. No login portals or complicated forms required.',
  },
  {
    step: '03',
    title: 'Personalize',
    subtitle: 'Our studio crafts every detail',
    description:
      'We weave in your photos, couple story, ceremony schedule, maps, music, and visual identity, and refine it with you until it shines.',
  },
  {
    step: '04',
    title: 'Celebrate',
    subtitle: 'Share one unforgettable link',
    description:
      'Receive your live personalized website ready to share across WhatsApp, family groups, and friends: a keepsake that lasts long after the pheras.',
  },
];
