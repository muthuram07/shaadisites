import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { MandalaWatermark } from './IndianMotifs';
import { PetalField, type PetalFieldHandle } from './fx/PetalField';

/**
 * The blessing. As this section arrives, a shower of marigold, rose and jasmine
 * petals falls (the akshata / pushpa-vrishti moment of a ceremony). The quote is
 * read word by word — each lights up as you scroll past it — and any tap or click
 * throws another handful of petals from that exact spot.
 */

const QUOTE =
  'Some moments happen once. Some memories last forever. Let’s give your special day an invitation worth remembering.';

const Word: React.FC<{ word: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }> = ({
  word,
  progress,
  range,
  accent,
}) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`inline-block mr-[0.24em] ${accent ? 'italic text-[#F5B82E]' : ''}`}>
      {word}
    </motion.span>
  );
};

export const EmotionalSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const petals = useRef<PetalFieldHandle>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const { scrollYProgress: readProgress } = useScroll({ target: ref, offset: ['start 65%', 'center 40%'] });
  const mandalaRotate = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const mandalaScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.15]);

  const words = QUOTE.split(' ');
  const accentFrom = words.indexOf('worth');

  const throwPetals = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    petals.current?.shower(24, e.clientX - r.left, e.clientY - r.top);
  };

  return (
    <section
      id="blessing"
      ref={ref}
      data-tone="dark"
      onPointerDown={throwPetals}
      aria-label="Made with love"
      className="relative min-h-[110vh] flex items-center overflow-hidden bg-[#140D10] text-[#FFF6E6] py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 50% at 50% 45%, rgba(200,16,46,0.32) 0%, rgba(242,154,46,0.08) 45%, transparent 75%), linear-gradient(180deg, #140D10 0%, #1E0F14 70%, #3A1620 100%)',
        }}
      />

      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { rotate: mandalaRotate, scale: mandalaScale }}
        className="pointer-events-none absolute left-1/2 top-1/2 -ml-[min(45vw,380px)] -mt-[min(45vw,380px)] w-[min(90vw,760px)] h-[min(90vw,760px)] text-[#E5C778]/12"
      >
        <MandalaWatermark className="w-full h-full" />
      </motion.div>

      <PetalField ref={petals} ambient={26} burstOnEnter={90} className="z-[5]" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 text-center">
        <p className="font-mono text-[11px] tracking-[0.34em] uppercase text-[#F5D58A]/75">✦ Made With Love ✦</p>

        <blockquote className="mt-10 font-display text-[8.6vw] sm:text-6xl lg:text-[4.6rem] leading-[1.08] tracking-[-0.02em]">
          <span aria-hidden="true" className="block font-display tracking-[-0.02em] text-[#C8102E] text-7xl sm:text-8xl leading-none -mb-4 sm:-mb-6">“</span>
          {reduced ? (
            <span>
              {QUOTE.replace(' worth remembering.', ' ')}
              <span className="italic text-[#F5B82E]">worth remembering.</span>
            </span>
          ) : (
            <>
              <span className="sr-only">{QUOTE}</span>
              <span aria-hidden="true">
                {words.map((w, i) => {
                  const a = (i / words.length) * 0.9;
                  return <Word key={i} word={w} progress={readProgress} range={[a, a + 0.12]} accent={i >= accentFrom} />;
                })}
              </span>
            </>
          )}
        </blockquote>

        <p className="mt-10 font-display italic tracking-[-0.02em] text-xl sm:text-2xl text-[#FBE7C6]/70 max-w-2xl mx-auto leading-relaxed">
          Long before the marigold garlands are hung or the first song begins, your invitation is the
          moment two families feel the excitement become real.
        </p>

        {!reduced && (
          <p className="mt-12 font-mono text-[9.5px] tracking-[0.3em] uppercase text-[#FBE7C6]/40">
            Tap anywhere to shower a blessing
          </p>
        )}
      </div>

      {/* Dawn breaks into the contact section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#3A1620]" />
    </section>
  );
};
