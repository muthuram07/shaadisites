export interface OccasionItem {
  id: string;
  name: string;
  tag: string;
  headlineSample: string;
  description: string;
  palette: [string, string, string];
  motifLabel: string;
}

export const OCCASIONS: OccasionItem[] = [
  {
    id: 'weddings',
    name: 'Weddings',
    tag: 'Multi-Day Suites',
    headlineSample: 'Two Families. One Unforgettable Celebration.',
    description:
      'Complete digital suites uniting ceremony timelines, venue maps, dress palettes, family stories, and effortless RSVP.',
    palette: ['#8A2432', '#D4AF37', '#FBF8F3'],
    motifLabel: 'Sacred Arch & Foil',
  },
  {
    id: 'engagements',
    name: 'Engagements',
    tag: 'The First Promise',
    headlineSample: 'She Said Yes. Now Let’s Celebrate.',
    description:
      'Intimate, joyful ring-ceremony invitations built around how you met and the evening that brings everyone together.',
    palette: ['#6E3B4B', '#E5C778', '#FFFDF9'],
    motifLabel: 'Monogram Seal',
  },
  {
    id: 'save-the-date',
    name: 'Save the Date',
    tag: 'First Announcement',
    headlineSample: 'Circle the Date. Pack Your Bags.',
    description:
      'A magnetic teaser website shared months ahead on WhatsApp so distant relatives and friends lock their calendars early.',
    palette: ['#2A9D8F', '#FFD9B8', '#FFF8EE'],
    motifLabel: 'Calendar & Postcard',
  },
  {
    id: 'haldi-mehendi',
    name: 'Haldi & Mehendi',
    tag: 'Pre-Wedding Joy',
    headlineSample: 'Marigolds, Henna & Afternoon Music.',
    description:
      'Sunlit, playful single-event invites bursting with turmeric warmth, floral motifs, dress-code swatches, and playlist vibes.',
    palette: ['#E28C2B', '#4F6D5A', '#FFFDF5'],
    motifLabel: 'Marigold & Leaf',
  },
  {
    id: 'receptions',
    name: 'Receptions',
    tag: 'Evening Gala',
    headlineSample: 'Under the Lights. Toasts & Dancing.',
    description:
      'Sleek evening-glam invitations with candlelit dark palettes, dinner timings, valet notes, and instant directions.',
    palette: ['#1B1618', '#C89D46', '#F3ECE0'],
    motifLabel: 'Midnight Velvet',
  },
  {
    id: 'birthdays',
    name: 'Milestone Birthdays',
    tag: '1st to 60th & Beyond',
    headlineSample: 'Cheers to Another Beautiful Chapter.',
    description:
      'From whimsical first-birthday keepsakes to elegant 50th celebration evenings filled with childhood photos and memories.',
    palette: ['#B83A3A', '#E5C778', '#FBF8F3'],
    motifLabel: 'Festive Keepsake',
  },
  {
    id: 'baby-showers',
    name: 'Baby Showers',
    tag: 'Sweet Anticipation',
    headlineSample: 'A Little Miracle Is Almost Here.',
    description:
      'Gentle storybook invitations with warm pastel washes, blessing walls from loved ones, and afternoon tea details.',
    palette: ['#4F6D5A', '#F4D8CD', '#FFFDF9'],
    motifLabel: 'Botanical Whisper',
  },
  {
    id: 'naming-ceremonies',
    name: 'Naming Ceremonies',
    tag: 'Warm Traditions',
    headlineSample: 'Welcoming Our Little One With Blessings.',
    description:
      'Graceful family invitations crafted around auspicious morning rituals, lunch gatherings, and elder blessings.',
    palette: ['#C89D46', '#8A2432', '#FDFBF7'],
    motifLabel: 'Lotus Cradle',
  },
  {
    id: 'anniversaries',
    name: 'Anniversaries',
    tag: '25th · 50th · Milestones',
    headlineSample: 'Twenty-Five Years of Laughter & Grace.',
    description:
      'Heirloom-inspired tribute websites celebrating silver and golden jubilees with decades of family photographs.',
    palette: ['#7D2938', '#D4AF37', '#F4F0E6'],
    motifLabel: 'Heirloom Portrait',
  },
];
