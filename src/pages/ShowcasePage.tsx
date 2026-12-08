import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { BrowserChrome, LivePreview } from '../components/LivePreview';
import { INVITATION_CATALOG, type InvitationProduct } from '../data/invitations';
import { ATELIER_EASE } from '../lib/motion';
import { SITE_CONFIG } from '../config/site';

/** One invitation tile. Its live preview loads only once it scrolls near the viewport. */
const ShowcaseCard: React.FC<{ product: InvitationProduct; index: number }> = ({ product, index }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <motion.a
      ref={ref}
      href={product.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.08, ease: ATELIER_EASE }}
      className="group block"
    >
      <div className="rounded-2xl overflow-hidden bg-white border border-[#231B18]/10 shadow-[0_30px_60px_-36px_rgba(35,27,24,0.5)] transition-transform duration-700 ease-[var(--ease-atelier)] group-hover:-translate-y-1.5">
        <BrowserChrome url={product.liveUrl} />
        <LivePreview product={product} load={load} />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
        <div className="flex items-baseline gap-3 min-w-0">
          <span className="text-xs font-medium text-[#8C7E74] tabular-nums">{product.editionNumber}</span>
          <h2 className="font-display text-2xl sm:text-3xl tracking-[-0.02em] truncate">{product.name}</h2>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1 text-[13px] font-medium tracking-[-0.01em] text-[#8A2432]">
          Open live site
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
    </motion.a>
  );
};

export const ShowcasePage: React.FC = () => (
  <MotionConfig reducedMotion="user">
    <Navbar tone="light" homeHref="/" contactHref="/#contact" />
    <main className="min-h-screen bg-[#FBF8F3] text-[#231B18]">
      <header className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-36 sm:pt-44 pb-14">
        <a href="/#collection" className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-[#5E524B] hover:text-[#231B18] transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back to home
        </a>
        <h1 className="mt-8 font-display text-[14vw] sm:text-8xl lg:text-[7.5rem] leading-[0.9] tracking-[-0.02em]">
          All <span className="italic text-[#8A2432]">invitations.</span>
        </h1>
        <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-[#231B18]/70">
          Every edition, live. Open any of them to explore it the way your guests will.
        </p>
      </header>

      <section aria-label="Invitation collection" className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pb-28 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
        {INVITATION_CATALOG.map((p, i) => (
          <ShowcaseCard key={p.id} product={p} index={i} />
        ))}
      </section>

      <footer className="border-t border-[#231B18]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#231B18]/60">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}
          </p>
          <a href="/#contact" className="font-medium text-[#231B18] hover:text-[#8A2432] transition-colors">
            Start your invitation
          </a>
        </div>
      </footer>
    </main>
  </MotionConfig>
);
