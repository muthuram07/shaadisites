import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { MandalaWatermark } from './IndianMotifs';
import { Magnetic } from './fx/Magnetic';
import { ATELIER_EASE } from '../lib/motion';
import { useMediaQuery } from '../lib/hooks';
import { INVITATION_CATALOG } from '../data/invitations';

const RangoliScene = lazy(() => import('./fx/RangoliScene'));

const TRUST_NOTES = [
  { title: 'Custom Crafted', note: 'Designed around your story' },
  { title: 'WhatsApp Ready', note: 'Instant mobile sharing' },
  { title: 'All Occasions', note: 'Weddings to milestones' },
];

/** Splits a line into words that rise out of a mask one after another. */
const RisingLine: React.FC<{
  text: string;
  delay: number;
  play: boolean;
  className?: string;
  wordClassName?: (word: string, i: number) => string;
}> = ({ text, delay, play, className, wordClassName }) => (
  <span aria-hidden="true" className={`block ${className ?? ''}`}>
    {text.split(' ').map((word, i) => (
      <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.22em] last:mr-0">
        <motion.span
          className={`inline-block will-change-transform ${wordClassName?.(word, i) ?? ''}`}
          initial={{ y: '115%', rotate: 6 }}
          animate={play ? { y: '0%', rotate: 0 } : undefined}
          transition={{ duration: 1.1, delay: delay + i * 0.07, ease: ATELIER_EASE }}
        >
          {word}
        </motion.span>
      </span>
    ))}
  </span>
);

export const HeroSection: React.FC<{ ready: boolean }> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery('(min-width: 1024px)');
  const [sceneState, setSceneState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [mountScene, setMountScene] = useState(false);
  const [edition, setEdition] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Rangoli bloom & scatter, text drift and fade as you leave the prologue.
  const bloom = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const veil = useTransform(scrollYProgress, [0.55, 1], [0, 1]);

  const onReady = useCallback(() => setSceneState('ready'), []);
  const onFail = useCallback(() => setSceneState('failed'), []);

  // Defer WebGL until the browser is idle so first paint stays fast.
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => setMountScene(true));
    else window.setTimeout(() => setMountScene(true), 200);
  }, []);

  // Cycle the "now showing" edition chip.
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setEdition((e) => (e + 1) % INVITATION_CATALOG.length), 3200);
    return () => window.clearInterval(id);
  }, [reduced]);

  const current = INVITATION_CATALOG[edition];

  return (
    <section
      id="top"
      ref={sectionRef}
      data-tone="dark"
      className="relative min-h-[100svh] lg:min-h-[112vh] overflow-hidden bg-[#140D10] text-[#FBE7C6]"
    >
      {/* Night sky — two lamp glows and a horizon of sindoor */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 45% at 72% 58%, rgba(242,154,46,0.22) 0%, transparent 70%), radial-gradient(40% 35% at 12% 18%, rgba(200,16,46,0.22) 0%, transparent 70%), linear-gradient(180deg, #140D10 0%, #1E0F14 55%, #2A1219 100%)',
        }}
      />

      {/* 3D Rangoli — right-weighted on desktop, behind the copy on phones */}
      <motion.div
        aria-hidden="true"
        style={reduced || !desktop ? undefined : { scale: sceneScale }}
        className="absolute inset-x-0 top-[34%] bottom-[-10%] sm:top-[24%] lg:top-[4%] lg:bottom-0 lg:left-[40%] lg:-right-[6%] opacity-55 lg:opacity-100"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={ready && sceneState === 'ready' ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 2.2, ease: ATELIER_EASE }}
          className="absolute inset-0"
        >
          {mountScene && sceneState !== 'failed' && (
            <Suspense fallback={null}>
              <RangoliScene bloom={bloom} onReady={onReady} onFail={onFail} />
            </Suspense>
          )}
        </motion.div>
        {sceneState === 'failed' && (
          <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[620px] text-[#E5C778]/25">
            <MandalaWatermark className="w-full h-full" />
          </div>
        )}
      </motion.div>

      {/* Scrim so the copy always reads cleanly over the petals */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#140D10_0%,rgba(20,13,16,0.85)_30%,rgba(20,13,16,0)_60%)] max-lg:bg-[linear-gradient(180deg,rgba(20,13,16,0)_0%,rgba(20,13,16,0.55)_55%,rgba(20,13,16,0.2)_100%)]"
      />

      {/* Copy */}
      <motion.div
        style={reduced ? undefined : { y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-32 sm:pt-40 pb-20 min-h-[100svh] flex flex-col justify-between"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, ease: ATELIER_EASE }}
            className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#F5D58A]/85"
          >
            Bespoke Digital Invitation Studio
          </motion.p>

          <h1 className="mt-7 font-hero font-light tracking-[-0.035em] leading-[0.9] hero-soft">
            <span className="sr-only">Not just an invitation. The beginning of a beautiful celebration.</span>
            <RisingLine
              text="Not just an"
              delay={0.1}
              play={ready}
              className="text-[13vw] sm:text-[10vw] lg:text-[8.2rem] xl:text-[9.5rem]"
            />
            <RisingLine
              text="invitation."
              delay={0.28}
              play={ready}
              className="text-[13vw] sm:text-[10vw] lg:text-[8.2rem] xl:text-[9.5rem] italic"
              wordClassName={() => 'foil-text pr-[0.06em]'}
            />
            <RisingLine
              text="The beginning of a beautiful celebration."
              delay={0.5}
              play={ready}
              className="mt-5 sm:mt-7 max-w-[15ch] text-[7.4vw] sm:text-[5vw] lg:text-[3.6rem] leading-[1.02] tracking-[-0.02em] text-[#FBE7C6]/90"
              wordClassName={(w) => (w.startsWith('beautiful') ? 'italic text-[#F29A2E]' : '')}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.95, ease: ATELIER_EASE }}
            className="mt-8 max-w-md font-hero-body text-xl sm:text-[22px] leading-[1.5] text-[#FBE7C6]/72"
          >
            Your Story. Your Celebration. Our Canvas. We craft personalized, interactive wedding and
            occasion websites made with warmth—designed to be felt, explored, and shared with everyone
            you love.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 1.1, ease: ATELIER_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#collection"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#F5D58A] text-[#140D10] pl-6 pr-2 py-2 text-sm font-semibold tracking-wide"
              >
                <span className="absolute inset-0 -translate-x-full bg-[#F29A2E] transition-transform duration-700 ease-[var(--ease-atelier)] group-hover:translate-x-0" />
                <span className="relative">Explore Our Invitations</span>
                <span className="relative w-10 h-10 rounded-full bg-[#140D10] text-[#F5D58A] flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Lower band: trust notes + now-showing chip + scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.35 }}
          className="mt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <dl className="grid grid-cols-3 gap-5 sm:gap-10 max-w-xl">
            {TRUST_NOTES.map((t) => (
              <div key={t.title} className="border-l border-[#F5D58A]/30 pl-3">
                <dt className="font-display text-base sm:text-lg text-[#FBE7C6]">{t.title}</dt>
                <dd className="text-[11px] sm:text-xs text-[#FBE7C6]/55 mt-0.5">{t.note}</dd>
              </div>
            ))}
          </dl>

          <div className="flex items-end gap-6">
            <a
              href={`#product-${current.id}`}
              data-cursor="View"
              className="liquid-glass rounded-2xl pl-3 pr-5 py-3 flex items-center gap-3 border border-white/10 min-w-[250px]"
            >
              <span className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0" style={{ background: current.tint }}>
                <span className="absolute inset-1.5 rounded-lg border" style={{ borderColor: '#F5D58A' }} />
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px]" style={{ color: '#F5D58A' }}>
                  {current.editionNumber}
                </span>
              </span>
              <span className="flex flex-col">
                <span className="font-mono text-[9px] tracking-[0.24em] uppercase text-[#F5D58A]/70">Now showing</span>
                <motion.span
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: ATELIER_EASE }}
                  className="font-display text-lg leading-tight text-[#FBE7C6]"
                >
                  {current.name}
                </motion.span>
              </span>
            </a>

            <a href="#collection" className="hidden sm:flex flex-col items-center gap-2 text-[#FBE7C6]/60 hover:text-[#F5D58A] transition-colors" aria-label="Scroll to the collection">
              <span className="font-mono text-[9px] tracking-[0.3em] uppercase [writing-mode:vertical-rl] rotate-180">Scroll · let it bloom</span>
              <span className="relative w-px h-14 bg-[#FBE7C6]/15 overflow-hidden">
                <motion.span
                  className="absolute inset-x-0 top-0 h-5 bg-[#F5D58A]"
                  animate={reduced ? undefined : { y: [-20, 56] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </span>
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Dawn veil — the night lightens into the collection below */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { opacity: veil }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#C8102E]/40"
      />
    </section>
  );
};
