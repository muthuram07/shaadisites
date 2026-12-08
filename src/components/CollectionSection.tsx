import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { INVITATION_CATALOG } from '../data/invitations';
import { ATELIER_EASE } from '../lib/motion';
import { useLiteMode } from '../lib/hooks';
import { BrowserChrome, LivePreview } from './LivePreview';

const N = INVITATION_CATALOG.length;
const AUTO_MS = 2000;

/** Shortest signed distance from the active slide, wrapping around the ring. */
function ringOffset(i: number, active: number): number {
  let d = i - active;
  if (d > N / 2) d -= N;
  if (d < -N / 2) d += N;
  return d;
}

/** Pose of a card at a given distance from centre: subtle coverflow. */
function pose(d: number) {
  const a = Math.abs(d);
  const s = Math.sign(d);
  if (a === 0) return { x: '0%', z: 0, rotateY: 0, scale: 1, opacity: 1 };
  if (a === 1) return { x: `${s * 62}%`, z: -220, rotateY: -s * 32, scale: 0.86, opacity: 1 };
  if (a === 2) return { x: `${s * 104}%`, z: -440, rotateY: -s * 42, scale: 0.74, opacity: 0.35 };
  return { x: `${s * 130}%`, z: -600, rotateY: -s * 48, scale: 0.65, opacity: 0 };
}

export const CollectionSection: React.FC = () => {
  const reduced = useReducedMotion();
  const lite = useLiteMode();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [touchHold, setTouchHold] = useState(false);
  const holdTimer = useRef(0);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [near, setNear] = useState(false);
  // Editions whose live site has been mounted once; they stay mounted so they never reload.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set());
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  useEffect(() => () => window.clearTimeout(holdTimer.current), []);

  const go = useCallback((i: number) => setActive(((i % N) + N) % N), []);

  // In view drives auto-rotation; "near" lets the first previews start loading a little early.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    const pre = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '600px 0px' });
    io.observe(el);
    pre.observe(el);
    return () => {
      io.disconnect();
      pre.disconnect();
    };
  }, []);

  // Auto-rotate; the timer restarts after every change, and stops while hovered or focused.
  const paused = hovered || touchHold || focused || !inView || Boolean(reduced);
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) go(active + 1);
    }, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, go]);

  // Keep the active pill visible inside the scrollable tab row (without scrolling the page).
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!row || !tab) return;
    const left = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    // Instant on phones: a smooth nested scroll every 2s can fight the page's own scrolling.
    row.scrollTo({ left, behavior: reduced || lite ? 'auto' : 'smooth' });
  }, [active, reduced, lite]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(active - 1);
    }
  };

  // Mount the centre card and its neighbours as they come up; never unmount them after.
  useEffect(() => {
    if (!near) return;
    setMounted((prev) => {
      const want = [active, (active + 1) % N, (active - 1 + N) % N];
      if (want.every((i) => prev.has(i))) return prev;
      const next = new Set(prev);
      want.forEach((i) => next.add(i));
      return next;
    });
  }, [active, near]);

  const current = INVITATION_CATALOG[active];

  return (
    <section
      id="collection"
      ref={sectionRef}
      data-tone="light"
      className="relative overflow-hidden bg-[#FBF8F3] text-[#231B18] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 40% at 50% 58%, rgba(200,157,70,0.16), transparent 70%), radial-gradient(40% 30% at 10% 0%, rgba(138,36,50,0.07), transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: ATELIER_EASE }}
          className="text-xs font-medium tracking-[0.24em] uppercase text-[#8A2432]"
        >
          The Collection
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: ATELIER_EASE }}
          className="mt-4 font-display text-[13vw] sm:text-7xl lg:text-[6.5rem] leading-[0.92] tracking-[-0.02em]"
        >
          Endless worlds,{' '}<br className="hidden sm:block" /><span className="italic text-[#8A2432]">one love story.</span>
        </motion.h2>
      </div>

      {/* Segmented pill tabs */}
      <div className="relative mt-12 sm:mt-14 px-4 flex justify-center">
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Invitation editions"
          className="tab-fade no-scrollbar max-w-full lg:max-w-5xl overflow-x-auto overscroll-x-contain scroll-px-4 rounded-full border border-[#231B18]/12 bg-[#F3ECE0] p-1"
        >
          <div className="flex w-max gap-1">
            {INVITATION_CATALOG.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  data-tab={i}
                  aria-selected={on}
                  aria-controls="collection-stage"
                  onClick={() => go(i)}
                  className={`relative shrink-0 rounded-full px-3.5 sm:px-4 py-2 text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${
                    on ? 'text-[#F5D58A]' : 'text-[#5E524B] hover:text-[#8A2432] hover:bg-[#231B18]/[0.04]'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="collection-pill"
                      className="absolute inset-0 rounded-full bg-[#231B18]"
                      transition={{ type: 'tween', duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                    />
                  )}
                  <span className="relative">{item.short}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3D stage */}
      <div
        id="collection-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Live invitation previews"
        tabIndex={0}
        onKeyDown={onKeyDown}
        // Mouse hover pauses; a tap does not count as hover, so touch never sticks paused.
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setHovered(false)}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
        }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, moved: false };
          if (e.pointerType !== 'mouse') {
            window.clearTimeout(holdTimer.current);
            setTouchHold(true);
          }
        }}
        onPointerUp={(e) => {
          if (e.pointerType !== 'mouse') {
            // Let a touch user look for a moment before rotation resumes.
            window.clearTimeout(holdTimer.current);
            holdTimer.current = window.setTimeout(() => setTouchHold(false), 3500);
          }
          const start = drag.current;
          if (!start) return;
          const dx = e.clientX - start.x;
          if (Math.abs(dx) > 40) {
            start.moved = true;
            go(active + (dx < 0 ? 1 : -1));
          }
        }}
        onClickCapture={(e) => {
          if (drag.current?.moved) e.preventDefault();
          drag.current = null;
        }}
        className="relative mt-12 sm:mt-16 mx-auto [--card-w:84vw] sm:[--card-w:68vw] lg:[--card-w:min(58vw,820px)] touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-[#F29A2E] focus-visible:ring-offset-8 focus-visible:ring-offset-[#FBF8F3] rounded-3xl"
      >
        {/* Sizer: gives the stage the height of one card */}
        <div aria-hidden="true" className="invisible mx-auto w-[var(--card-w)]">
          <div className="h-8" />
          <div className="aspect-[16/10]" />
        </div>

        <div className="absolute inset-0">
          {INVITATION_CATALOG.map((item, i) => {
            const d = ringOffset(i, active);
            const a = Math.abs(d);
            const p = pose(d);
            const isActive = d === 0;
            return (
              <motion.a
                key={item.id}
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                aria-label={`Open ${item.name}, live invitation, in a new tab`}
                aria-hidden={a > 1 ? true : undefined}
                tabIndex={isActive ? 0 : -1}
                initial={false}
                animate={{ x: p.x, z: p.z, rotateY: p.rotateY, scale: p.scale, opacity: p.opacity }}
                // Each card gets its own perspective, so cards never intersect in a shared 3D space
                // (shared depth sorting is what flickers on mobile GPUs); z-index orders them.
                transformTemplate={(_, generated) => `perspective(1800px) ${generated}`}
                transition={reduced ? { duration: 0 } : { duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
                style={{ zIndex: 10 - a, pointerEvents: a > 2 ? 'none' : 'auto' }}
                className="group absolute top-0 left-1/2 -ml-[calc(var(--card-w)/2)] w-[var(--card-w)] block rounded-2xl overflow-hidden bg-white border border-[#231B18]/10 shadow-[0_18px_36px_-22px_rgba(35,27,24,0.45)] lg:shadow-[0_40px_80px_-40px_rgba(35,27,24,0.55),0_12px_24px_-16px_rgba(35,27,24,0.3)] cursor-pointer will-change-transform [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [-webkit-tap-highlight-color:transparent]"
              >
                <BrowserChrome url={item.liveUrl} />
                <div className="relative">
                  <LivePreview product={item} load={lite ? near : mounted.has(i)} show={a <= 2} />
                  {/* Hover veil + label, only on the centred card */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 flex items-end justify-end p-4 bg-gradient-to-t from-[#140D10]/35 via-transparent to-transparent transition-opacity duration-500 ${
                      isActive ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF9] text-[#231B18] px-4 py-2 text-[13px] font-medium tracking-[-0.01em] shadow-lg">
                      Open live site <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  {/* Side cards dim slightly so the centre reads first */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#FBF8F3] pointer-events-none transition-opacity duration-700"
                    style={{ opacity: isActive ? 0 : 0.18 }}
                  />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Caption + controls */}
      <div className="relative mx-auto mt-10 sm:mt-12 max-w-3xl px-5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => go(active - 1)}
          aria-label="Previous edition"
          className="shrink-0 w-11 h-11 rounded-full border border-[#231B18]/15 flex items-center justify-center text-[#231B18] hover:bg-[#231B18] hover:text-[#FFFDF9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="text-center min-w-0" aria-live="polite">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#8C7E74]">
            {current.editionNumber} / {String(N).padStart(2, '0')}
          </p>
          <motion.p
            key={current.id}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: ATELIER_EASE }}
            className="mt-1 font-display text-3xl sm:text-4xl tracking-[-0.02em] truncate"
          >
            {current.name}
          </motion.p>
        </div>

        <button
          type="button"
          onClick={() => go(active + 1)}
          aria-label="Next edition"
          className="shrink-0 w-11 h-11 rounded-full border border-[#231B18]/15 flex items-center justify-center text-[#231B18] hover:bg-[#231B18] hover:text-[#FFFDF9] transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="relative mt-10 flex justify-center px-5">
        <a
          href="/showcase.html"
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#231B18] text-[#FFFDF9] pl-6 pr-2 py-2 text-sm font-medium tracking-[-0.01em]"
        >
          <span className="absolute inset-0 -translate-x-full bg-[#8A2432] transition-transform duration-700 ease-[var(--ease-atelier)] group-hover:translate-x-0" />
          <span className="relative">Explore All Invitations</span>
          <span className="relative w-9 h-9 rounded-full bg-[#F5D58A] text-[#231B18] flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
};
