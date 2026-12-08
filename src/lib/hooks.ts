import { useEffect, useState } from 'react';
import { SECTIONS, type SectionId } from './motion';

/** True on devices with a precise hovering pointer (mouse / trackpad). */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return fine;
}

export function useMediaQuery(query: string): boolean {
  const [match, setMatch] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatch(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return match;
}

/** Tracks which page section currently owns the middle band of the viewport. */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>('top');
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: '-45% 0px -54% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

/** Tone ('dark' | 'light') of whatever is directly under the floating nav. */
export function useToneUnderNav(): 'dark' | 'light' {
  const [tone, setTone] = useState<'dark' | 'light'>('dark');
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-tone]'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTone((entry.target as HTMLElement).dataset.tone === 'light' ? 'light' : 'dark');
          }
        }
      },
      { rootMargin: '-36px 0px -94% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return tone;
}

/** Phones and tablets: swap heavy live effects for light, static versions. */
export const LITE_QUERY = '(max-width: 1023px), (hover: none)';
export function useLiteMode(): boolean {
  return useMediaQuery(LITE_QUERY);
}
