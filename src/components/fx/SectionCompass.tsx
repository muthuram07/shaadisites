import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SECTIONS, type SectionId } from '../../lib/motion';

/**
 * Two wayfinding aids:
 * - a hairline gold thread across the very top that fills with page progress;
 * - on large screens, a vertical column of lamps on the right edge — the lamp of
 *   the section you're in is lit and labelled; every lamp is a jump link.
 */
export const SectionCompass: React.FC<{ active: SectionId; tone: 'dark' | 'light' }> = ({
  active,
  tone,
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const dark = tone === 'dark';

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#C8102E] via-[#F29A2E] to-[#E5C778]"
      />

      <nav
        aria-label="Section navigation"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5"
      >
        {SECTIONS.map((s) => {
          const isActive = s.id === active;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-3"
              aria-label={s.label}
            >
              <span
                className={`font-mono text-[9px] tracking-[0.24em] uppercase transition-all duration-500 ${
                  'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100'
                } ${dark ? 'text-[#F5D58A]' : 'text-[#8A2432]'}`}
              >
                {s.label}
              </span>
              <span className="relative flex items-center justify-center w-4 h-5">
                {isActive ? (
                  <motion.span
                    layoutId="compass-flame"
                    className="flame block w-2.5 h-4 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gradient-to-t from-[#C8102E] via-[#F29A2E] to-[#FBE7A6] shadow-[0_0_14px_3px_rgba(242,154,46,0.55)]"
                  />
                ) : (
                  <span
                    className={`block w-1.5 h-1.5 rounded-full transition-colors ${
                      dark ? 'bg-[#FBE7C6]/35 group-hover:bg-[#F5D58A]' : 'bg-[#231B18]/25 group-hover:bg-[#8A2432]'
                    }`}
                  />
                )}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
};
