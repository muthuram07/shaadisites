import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { PROCESS_STEPS } from '../data/studioContent';
import { ATELIER_EASE } from '../lib/motion';
import { useLiteMode } from '../lib/hooks';

/**
 * "The sacred thread" — a single gold kalava thread is drawn down the page as you
 * scroll, winding between the four steps. As it reaches each step a knot is tied
 * (the step's seal fills with gold and its copy wakes up).
 */

// A sinuous path in a 100 × 400 viewBox; the four knots sit on it at these points.
const THREAD_PATH = 'M50 0 C 50 25, 20 30, 20 50 S 80 120, 80 150 S 20 220, 20 250 S 80 320, 80 350 S 50 390, 50 400';
const KNOTS = [
  { x: 20, y: 50 },
  { x: 80, y: 150 },
  { x: 20, y: 250 },
  { x: 80, y: 350 },
];

export const ProcessSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // Animated blur filters are re-rasterised every frame: skip them on phones/tablets.
  const lite = useLiteMode();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 22, restDelta: 0.001 });
  const full = useMotionValue(1);
  const pl = reduced ? full : draw;
  const [reached, setReached] = useState(reduced ? 4 : 0);

  useMotionValueEvent(draw, 'change', (v) => {
    const thresholds = KNOTS.map((k) => k.y / 400);
    setReached(thresholds.filter((t) => v >= t - 0.02).length);
  });

  const glowOpacity = useTransform(draw, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

  return (
    <section
      id="process"
      data-tone="light"
      className="relative overflow-hidden bg-[#F3ECE0] text-[#231B18] py-28 sm:py-36 scroll-mt-0"
    >
      <div aria-hidden="true" className="hidden lg:block absolute inset-0 paper-grain opacity-50 mix-blend-multiply" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-[#8A2432]">✦ Studio Process</p>
          <h2 className="mt-5 font-display text-[13vw] sm:text-7xl lg:text-[6.2rem] leading-[0.9] tracking-[-0.02em]">
            From hello to <span className="italic text-[#8A2432]">celebration</span>
          </h2>
          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[#231B18]/70 max-w-xl">
            No DIY tools to wrestle with. Just a warm conversation, and we craft the entire invitation
            website for you.
          </p>
        </div>

        <div ref={ref} className="relative mt-16 sm:mt-24">
          {/* The thread — sinuous on desktop, straight down the left on phones */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 400"
            preserveAspectRatio="none"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 h-full w-[46%]"
          >
            <path d={THREAD_PATH} fill="none" stroke="#231B18" strokeOpacity="0.1" strokeWidth="0.6" vectorEffect="non-scaling-stroke" strokeDasharray="4 6" />
            <motion.path
              d={THREAD_PATH}
              fill="none"
              stroke="url(#threadGold)"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: pl }}
            />
            {!lite && <motion.path
              d={THREAD_PATH}
              fill="none"
              stroke="#F29A2E"
              strokeWidth="9"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              opacity={0.18}
              style={{ pathLength: pl, opacity: glowOpacity, filter: 'blur(4px)' }}
            />}
            <defs>
              <linearGradient id="threadGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C8102E" />
                <stop offset="45%" stopColor="#F29A2E" />
                <stop offset="100%" stopColor="#C89D46" />
              </linearGradient>
            </defs>
          </svg>
          <div aria-hidden="true" className="md:hidden absolute left-[22px] top-0 bottom-0 w-px bg-[#231B18]/10">
            <motion.div style={{ scaleY: pl }} className="origin-top w-[3px] -ml-px h-full bg-gradient-to-b from-[#C8102E] via-[#F29A2E] to-[#C89D46]" />
          </div>

          <ol className="relative grid grid-cols-1 gap-16 md:gap-0">
            {PROCESS_STEPS.map((item, i) => {
              const tied = i < reached;
              const right = i % 2 === 1;
              return (
                <li
                  key={item.step}
                  className={`relative md:h-[320px] flex md:items-center pl-16 md:pl-0 ${right ? 'md:justify-end' : 'md:justify-start'}`}
                >
                  {/* knot / seal — sits exactly on the thread */}
                  <motion.span
                    aria-hidden="true"
                    animate={tied ? { scale: 1, backgroundColor: '#C8102E', color: '#FBE7C6' } : { scale: 0.85, backgroundColor: '#FBF8F3', color: '#8C7E74' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className={`absolute top-0 left-0 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 w-11 h-11 rounded-full border-2 border-[#C89D46] flex items-center justify-center font-mono text-xs z-10 shadow-[0_0_0_6px_#F3ECE0] ${
                      right ? 'md:left-[calc(50%+13.8%)]' : 'md:left-[calc(50%-13.8%)]'
                    }`}
                  >
                    {item.step}
                    {tied && !reduced && (
                      <motion.span
                        className="absolute inset-0 rounded-full border-2 border-[#F29A2E]"
                        initial={{ scale: 1, opacity: 0.9 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    )}
                  </motion.span>

                  <motion.div
                    animate={
                      lite
                        ? tied ? { opacity: 1, y: 0 } : { opacity: 0.28, y: 16 }
                        : tied ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0.28, y: 16, filter: 'blur(1.5px)' }
                    }
                    transition={{ duration: 0.8, ease: ATELIER_EASE }}
                    className={`md:w-[32%] ${right ? 'md:text-left' : 'md:text-right'}`}
                  >
                    <span className="font-display tracking-[-0.02em] italic text-outline text-[90px] sm:text-[120px] leading-[0.8] text-[#8A2432]/50 block -mb-6 sm:-mb-10">
                      {item.step}
                    </span>
                    <h3 className="relative font-display text-4xl sm:text-5xl tracking-[-0.02em]">{item.title}</h3>
                    <p className="relative mt-2 font-display italic tracking-[-0.02em] text-xl text-[#8A2432]">{item.subtitle}</p>
                    <p className={`relative mt-3 text-[15px] leading-relaxed text-[#231B18]/70 max-w-sm ${right ? '' : 'md:ml-auto'}`}>
                      {item.description}
                    </p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
