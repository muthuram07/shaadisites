import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'framer-motion';

/**
 * A sindoor-red ribbon of every occasion the studio designs for. It drifts on its
 * own and surges (or reverses) with the speed and direction of your scroll —
 * like a festival banner caught in a breeze.
 */

const ROW_A = ['Weddings', 'Mehendi', 'Sangeet', 'Haldi', 'Receptions', 'Engagements', 'Anniversaries', 'Naming Ceremonies', 'Baby Showers', 'Milestone Birthdays'];
const ROW_B = ['Muhurtham', 'Pheras', 'Nikah', 'Anand Karaj', 'Roka', 'Save the Date', 'Godh Bharai', 'Shashtiabdapoorthi', 'Cocktail Night', 'Vidaai'];

const Ribbon: React.FC<{ words: string[]; baseVelocity: number; variant: 'serif' | 'mono' }> = ({
  words,
  baseVelocity,
  variant,
}) => {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);
  const visible = useRef(true);
  const ref = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    if (reduced || !visible.current) return;
    const vf = velocityFactor.get();
    if (vf < 0) direction.current = -1;
    else if (vf > 0) direction.current = 1;
    let move = direction.current * baseVelocity * (delta / 1000);
    move += direction.current * move * Math.abs(vf);
    baseX.set(baseX.get() + move);
  });

  const items = [...words, ...words];
  return (
    <motion.div
      ref={ref}
      onViewportEnter={() => (visible.current = true)}
      onViewportLeave={() => (visible.current = false)}
      className="overflow-hidden whitespace-nowrap"
    >
      <motion.div style={{ x }} className="inline-flex">
        {items.map((w, i) =>
          variant === 'serif' ? (
            <span key={i} className="inline-flex items-center font-display italic text-[11vw] sm:text-[7.5vw] lg:text-[6.2rem] leading-[1.05] tracking-[-0.02em] text-[#FFF6E6]">
              <span className="px-[0.25em]">{w}</span>
              <svg viewBox="0 0 24 24" className="w-[0.35em] h-[0.35em] text-[#F5B82E]" aria-hidden="true">
                <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="currentColor" />
              </svg>
            </span>
          ) : (
            <span key={i} className="inline-flex items-center font-mono text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#FFF6E6]/75 py-3">
              <span className="px-5">{w}</span>
              <span className="w-1 h-1 rounded-full bg-[#F5B82E]" />
            </span>
          )
        )}
      </motion.div>
    </motion.div>
  );
};

export const RitualMarquee: React.FC = () => (
  <section
    aria-label="Celebrations we design for"
    data-tone="dark"
    className="relative z-10 bg-[#C8102E] py-6 sm:py-8 overflow-hidden -rotate-[1.2deg] scale-[1.03] -my-4 shadow-[0_30px_60px_-30px_rgba(200,16,46,0.8)]"
  >
    <div className="border-y border-[#F5B82E]/40">
      <Ribbon words={ROW_B} baseVelocity={-1.2} variant="mono" />
    </div>
    <Ribbon words={ROW_A} baseVelocity={2} variant="serif" />
    <div className="border-y border-[#F5B82E]/40">
      <Ribbon words={ROW_B.slice().reverse()} baseVelocity={1.2} variant="mono" />
    </div>
  </section>
);
