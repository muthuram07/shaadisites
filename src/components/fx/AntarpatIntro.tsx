import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '../IndianMotifs';
import { SILK_EASE } from '../../lib/motion';

/**
 * Opening ritual: in a Hindu wedding the antarpat — a cloth held between the
 * couple — is lowered at the auspicious moment so they see each other for the
 * first time. The site opens the same way: a sindoor-red cloth with a gold
 * border, a lamp that lights, and then the cloth falls away to reveal the hero.
 *
 * Plays once per browser session, can be skipped with a click or any key, and is
 * skipped entirely for reduced-motion users.
 */
interface AntarpatIntroProps {
  onDone: () => void;
}

const SESSION_KEY = 'shaadisites-antarpat-seen';

function shouldPlay(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

export const AntarpatIntro: React.FC<AntarpatIntroProps> = ({ onDone }) => {
  const [play] = useState(shouldPlay);
  const [stage, setStage] = useState<'hold' | 'drop' | 'gone'>(play ? 'hold' : 'gone');

  useEffect(() => {
    if (!play) {
      onDone();
      return;
    }
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      /* private mode — the intro will simply play again next visit */
    }
    document.documentElement.style.overflow = 'hidden';
    const phone = window.matchMedia('(max-width: 1023px), (hover: none)').matches;
    const t1 = window.setTimeout(() => setStage('drop'), phone ? 900 : 1500);
    const skip = () => setStage('drop');
    // A touch or scroll attempt must never feel "stuck": it lifts the curtain at once.
    const events = ['keydown', 'touchstart', 'wheel', 'pointerdown'] as const;
    events.forEach((ev) => window.addEventListener(ev, skip, { once: true, passive: true }));
    return () => {
      window.clearTimeout(t1);
      events.forEach((ev) => window.removeEventListener(ev, skip));
      document.documentElement.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (stage === 'drop') {
      document.documentElement.style.overflow = '';
      const t = window.setTimeout(() => {
        setStage('gone');
      }, 1100);
      // let the hero start choreographing while the cloth is still falling
      const t2 = window.setTimeout(onDone, 350);
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(t2);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  return (
    <AnimatePresence>
      {stage !== 'gone' && (
        <motion.div
          key="antarpat"
          role="presentation"
          onClick={() => setStage('drop')}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#140D10]/0"
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ y: 0 }}
            animate={stage === 'drop' ? { y: '108%', skewY: 4, scaleX: 1.04 } : { y: 0 }}
            transition={{ duration: 1.05, ease: SILK_EASE }}
            className="absolute inset-0 origin-bottom overflow-hidden"
            style={{
              background:
                'radial-gradient(70% 60% at 50% 45%, #B01430 0%, #8E0F26 45%, #5C0918 100%)',
            }}
          >
            {/* woven cloth texture */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(255,255,255,0.25) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.25) 0 1px, transparent 1px 4px)',
              }}
            />
            {/* zari border */}
            <div className="absolute inset-3 sm:inset-6 border-2 border-[#E5C778]/80 rounded-sm" />
            <div className="absolute inset-5 sm:inset-9 border border-dashed border-[#E5C778]/50 rounded-sm" />
            {/* hanging tassels at the bottom hem */}
            <div className="absolute bottom-0 inset-x-0 flex justify-around px-8" aria-hidden="true">
              {Array.from({ length: 14 }).map((_, i) => (
                <span key={i} className="block w-1 h-6 rounded-b-full bg-gradient-to-b from-[#E5C778] to-[#C89D46]" />
              ))}
            </div>
          </motion.div>

          <motion.div
            animate={stage === 'drop' ? { opacity: 0, y: 40 } : { opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 12 }}
            transition={{ duration: stage === 'drop' ? 0.45 : 0.8, ease: SILK_EASE }}
            className="relative z-10 text-center text-[#FBE7C6] px-6"
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.9, ease: SILK_EASE }}
              className="mx-auto w-20 h-20 text-[#F5D58A] drop-shadow-[0_0_24px_rgba(245,184,46,0.6)]"
            >
              <BrandLogo className="w-full h-full" />
            </motion.div>
            <p className="mt-6 font-display tracking-[-0.02em] italic text-4xl sm:text-5xl">Shubh Aarambh</p>
            <p className="mt-3 font-mono text-[10px] tracking-[0.4em] uppercase text-[#F5D58A]/80">
              An auspicious beginning
            </p>
            <p className="mt-10 font-mono text-[9px] tracking-[0.3em] uppercase text-[#FBE7C6]/45">
              Tap to lower the antarpat
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
