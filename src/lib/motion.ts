import type { Variants } from 'framer-motion';

export const ATELIER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SILK_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: ATELIER_EASE },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const lineReveal: Variants = {
  hidden: { y: '110%', rotate: 4 },
  visible: {
    y: '0%',
    rotate: 0,
    transition: { duration: 1.05, ease: ATELIER_EASE },
  },
};

export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;

/** Section ids in page order, with the tone of their backdrop. Drives nav + indicator. */
export const SECTIONS = [
  { id: 'top', label: 'Prologue', tone: 'dark' },
  { id: 'collection', label: 'Collection', tone: 'light' },
  { id: 'why', label: 'Why Digital', tone: 'dark' },
  { id: 'process', label: 'Process', tone: 'light' },
  { id: 'blessing', label: 'Blessing', tone: 'dark' },
  { id: 'contact', label: 'Begin', tone: 'light' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];
