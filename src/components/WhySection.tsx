import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { WHY_SHAADISITES, type BenefitItem } from '../data/studioContent';
import { ATELIER_EASE } from '../lib/motion';
import { useMediaQuery } from '../lib/hooks';

/* ------------------------------------------------------------------------ */
/* Living vignettes — each reason gets a tiny animated scene, not an icon   */
/* ------------------------------------------------------------------------ */

/** A monogram drawn by an invisible calligrapher's pen. */
const MonogramVignette: React.FC<{ play: boolean }> = ({ play }) => (
  <svg viewBox="0 0 200 140" className="w-full h-full" aria-hidden="true">
    <motion.path
      d="M30 110 C 40 40, 70 30, 72 70 S 60 120, 95 100 C 120 85, 115 40, 100 40 C 80 40, 90 110, 130 105 C 160 100, 170 60, 150 45 C 135 35, 125 70, 175 95"
      fill="none"
      stroke="#E5C778"
      strokeWidth="2.2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={play ? { pathLength: 1 } : { pathLength: 0 }}
      transition={{ duration: 2.4, ease: 'easeInOut' }}
    />
    <motion.circle
      cx="100"
      cy="125"
      r="3"
      fill="#F29A2E"
      initial={{ scale: 0 }}
      animate={play ? { scale: [0, 1.6, 1] } : { scale: 0 }}
      transition={{ delay: 2.3, duration: 0.6 }}
    />
  </svg>
);

/** Chat bubbles arriving one after another, ending with a heart reaction. */
const ChatVignette: React.FC<{ play: boolean }> = ({ play }) => {
  const msgs = [
    { side: 'l', text: 'Mausi forwarded the link 🙏' },
    { side: 'r', text: 'Opened it in London. Wow!' },
    { side: 'l', text: 'Lit a deepam for you both ✨' },
  ];
  return (
    <div className="flex flex-col gap-2 w-full px-2">
      {msgs.map((m, i) => (
        <motion.div
          key={m.text}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={play ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ delay: 0.3 + i * 0.55, type: 'spring', stiffness: 260, damping: 20 }}
          className={`max-w-[80%] rounded-2xl px-3 py-2 text-[12px] leading-snug ${
            m.side === 'l' ? 'self-start bg-[#FBE7C6]/12 text-[#FBE7C6] rounded-bl-sm' : 'self-end bg-[#2A9D8F] text-white rounded-br-sm'
          }`}
        >
          {m.text}
        </motion.div>
      ))}
    </div>
  );
};

/** Schedule rows tick in, then a map pin drops onto the venue. */
const ScheduleVignette: React.FC<{ play: boolean }> = ({ play }) => {
  const rows = [
    ['Fri', 'Haldi', '10:00'],
    ['Fri', 'Sangeet', '19:30'],
    ['Sat', 'Muhurtham', '07:15'],
  ];
  return (
    <div className="relative w-full flex gap-3">
      <div className="flex-1 space-y-1.5">
        {rows.map((r, i) => (
          <motion.div
            key={r[1]}
            initial={{ opacity: 0, x: -14 }}
            animate={play ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
            transition={{ delay: 0.2 + i * 0.2, duration: 0.6, ease: ATELIER_EASE }}
            className="flex items-center justify-between rounded-lg border border-[#FBE7C6]/12 px-2.5 py-1.5 font-mono text-[10px] text-[#FBE7C6]/80"
          >
            <span className="text-[#C89D46]">{r[0]}</span>
            <span>{r[1]}</span>
            <span>{r[2]}</span>
          </motion.div>
        ))}
      </div>
      <div className="relative w-20 rounded-lg overflow-hidden border border-[#FBE7C6]/12" style={{ background: 'repeating-linear-gradient(45deg, rgba(251,231,198,0.05) 0 6px, transparent 6px 12px)' }}>
        <motion.svg
          viewBox="0 0 24 24"
          className="absolute left-1/2 top-1/2 w-7 h-7 -ml-3.5 -mt-5 text-[#C8102E]"
          initial={{ y: -60, opacity: 0 }}
          animate={play ? { y: 0, opacity: 1 } : { y: -60, opacity: 0 }}
          transition={{ delay: 0.9, type: 'spring', stiffness: 300, damping: 12 }}
          aria-hidden="true"
        >
          <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
        </motion.svg>
      </div>
    </div>
  );
};

/** Five diyas that light in sequence and respond to hover. */
const DiyaVignette: React.FC<{ play: boolean }> = ({ play }) => {
  const [lit, setLit] = useState<boolean[]>([false, false, false, false, false]);
  return (
    <div className="flex items-end justify-center gap-4 w-full">
      {lit.map((on, i) => (
        <button
          type="button"
          key={i}
          aria-label={`Light lamp ${i + 1}`}
          aria-pressed={on}
          onClick={() => setLit((l) => l.map((v, j) => (j === i ? !v : v)))}
          className="relative flex flex-col items-center"
        >
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={play || on ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ delay: on ? 0 : 0.3 + i * 0.25, type: 'spring', stiffness: 200, damping: 12 }}
            className={`flame block w-3 h-5 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gradient-to-t from-[#C8102E] via-[#F29A2E] to-[#FFF2C2] ${
              on ? 'shadow-[0_0_28px_8px_rgba(242,154,46,0.75)]' : 'shadow-[0_0_14px_3px_rgba(242,154,46,0.5)]'
            }`}
          />
          <span className="mt-1 block w-8 h-3 rounded-b-full bg-gradient-to-b from-[#C89D46] to-[#7A5A22]" />
        </button>
      ))}
    </div>
  );
};

const VIGNETTES: Record<string, React.FC<{ play: boolean }>> = {
  bespoke: MonogramVignette,
  whatsapp: ChatVignette,
  clarity: ScheduleVignette,
  interactive: DiyaVignette,
};

const FOOTNOTES: Record<string, [string, string]> = {
  bespoke: ['Tailored Art Direction', '100% Custom Built'],
  whatsapp: ['One Tap Open', 'Mobile & Desktop'],
  clarity: ['Maps · Dates · Attire', 'Elder Friendly'],
  interactive: ['Lamps · Unfolds · Stamps', 'Pure Delight'],
};

/* ------------------------------------------------------------------------ */
/* A reason, presented as a folded invitation card that opens on arrival    */
/* ------------------------------------------------------------------------ */
const ReasonCard: React.FC<{ item: BenefitItem; index: number; progress?: MotionValue<number>; total: number }> = ({
  item,
  index,
  progress,
  total,
}) => {
  const reduced = useReducedMotion();
  const [play, setPlay] = useState(false);
  const Vignette = VIGNETTES[item.id];
  const [left, right] = FOOTNOTES[item.id] ?? ['', ''];

  // On the horizontal track each card unfolds as it nears the centre of the screen.
  const start = (index + 0.2) / (total + 1);
  const end = (index + 0.9) / (total + 1);
  const fallback = useSpring(0);
  const flap = useTransform(progress ?? fallback, [start - 0.12, end - 0.12], [0, -112], { clamp: true });

  return (
    <motion.article
      onViewportEnter={() => setPlay(true)}
      viewport={{ amount: 0.55 }}
      className="relative shrink-0 w-full lg:w-[440px] xl:w-[480px] [perspective:1600px]"
    >
      <div className="relative rounded-[28px] border border-[#FBE7C6]/12 bg-gradient-to-b from-[#2A1219] to-[#1E0F14] p-7 sm:p-8 overflow-hidden min-h-[520px] flex flex-col">
        <div aria-hidden="true" className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-30" style={{ background: item.accent }} />
        <div className="relative flex items-center justify-between">
          <span className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-[#FBE7C6]/55">{item.eyebrow}</span>
          <span className="font-display tracking-[-0.02em] italic text-5xl text-outline" style={{ color: item.accent }}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="relative mt-8 h-36 flex items-center justify-center">{Vignette && <Vignette play={play} />}</div>

        <h3 className="relative mt-8 font-display text-3xl sm:text-[34px] leading-[1.05] tracking-[-0.02em] text-[#FFF6E6]">
          {item.title}
        </h3>
        <p className="relative mt-4 text-[15px] leading-relaxed text-[#FBE7C6]/65">{item.description}</p>

        <div className="relative mt-auto pt-6 flex items-center justify-between font-mono text-[10.5px] tracking-wide">
          <span className="text-[#FBE7C6]/45">{left}</span>
          <span style={{ color: item.accent }}>{right}</span>
        </div>

        {/* the cover flap of the folded card — swings open as the card arrives */}
        {progress && !reduced && (
          <motion.div
            aria-hidden="true"
            style={{ rotateY: flap, transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            className="absolute inset-0 rounded-[28px] border border-[#E5C778]/30 bg-[#8A2432] flex items-center justify-center [backface-visibility:hidden] pointer-events-none"
          >
            <div className="absolute inset-3 rounded-[22px] border border-dashed border-[#E5C778]/40" />
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#C8102E] to-[#5C0918] border-2 border-[#E5C778]/70 flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
              <span className="font-display tracking-[-0.02em] italic text-3xl text-[#F5D58A]">{index + 1}</span>
            </div>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
};

/* ------------------------------------------------------------------------ */
/* Section                                                                  */
/* ------------------------------------------------------------------------ */
export const WhySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const wide = useMediaQuery('(min-width: 1024px)');
  const horizontal = wide && !reduced;
  const [distance, setDistance] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const smoothX = useSpring(x, { stiffness: 90, damping: 24, mass: 0.4 });
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useLayoutEffect(() => {
    if (!horizontal) return;
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [horizontal]);

  const intro = (
    <div className="shrink-0 w-full lg:w-[560px] xl:w-[620px] lg:pr-10 flex flex-col justify-center">
      <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-[#F29A2E]">✦ The Digital Studio Difference</p>
      <h2 className="mt-6 font-display text-[13vw] sm:text-7xl lg:text-[6.4rem] leading-[0.88] tracking-[-0.02em] text-[#FFF6E6]">
        Why families
        <br />
        choose <span className="italic foil-text pr-2">ShaadiSites</span>
      </h2>
      <p className="mt-7 max-w-md text-lg sm:text-xl leading-relaxed text-[#FBE7C6]/70">
        More personal than a forwarded PDF. More memorable than a paper card tucked in a drawer.
      </p>
      {horizontal && (
        <p className="mt-10 flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] uppercase text-[#FBE7C6]/45">
          Keep scrolling, each card unfolds
          <span className="inline-block w-10 h-px bg-[#FBE7C6]/40" />
        </p>
      )}
    </div>
  );

  return (
    <section
      id="why"
      ref={sectionRef}
      data-tone="dark"
      className="relative bg-[#140D10] text-[#FBE7C6] scroll-mt-0"
      style={horizontal ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(50% 40% at 20% 30%, rgba(138,36,50,0.35), transparent 70%), radial-gradient(40% 40% at 90% 80%, rgba(242,154,46,0.12), transparent 70%)' }}
      />

      {horizontal ? (
        <div className="sticky top-0 h-screen overflow-hidden flex items-center">
          <motion.div ref={trackRef} style={{ x: smoothX }} className="flex items-center gap-8 pl-12 xl:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] pr-24">
            {intro}
            {WHY_SHAADISITES.map((item, i) => (
              <ReasonCard key={item.id} item={item} index={i} progress={scrollYProgress} total={WHY_SHAADISITES.length} />
            ))}
          </motion.div>
          <div className="absolute bottom-10 left-12 right-12 h-px bg-[#FBE7C6]/10">
            <motion.div style={{ width: bar }} className="h-full bg-gradient-to-r from-[#C8102E] to-[#F5D58A]" />
          </div>
        </div>
      ) : (
        <div className="relative mx-auto max-w-2xl px-5 sm:px-8 py-28 flex flex-col gap-8">
          {intro}
          {WHY_SHAADISITES.map((item, i) => (
            <motion.div
              key={item.id}
              initial={reduced ? false : { opacity: 0, y: 50, rotateX: 12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: ATELIER_EASE }}
              style={{ transformPerspective: 1200 }}
            >
              <ReasonCard item={item} index={i} total={WHY_SHAADISITES.length} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};
