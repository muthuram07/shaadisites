import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './IndianMotifs';
import { ATELIER_EASE } from '../lib/motion';

interface NavbarProps {
  tone: 'dark' | 'light';
  /** Where the brand button points. "#top" on the landing page, "/" elsewhere. */
  homeHref?: string;
  /** Where "Let's Talk" points. */
  contactHref?: string;
}

/** Minimal top bar: brand on the left, one CTA on the right. */
export const Navbar: React.FC<NavbarProps> = ({ tone, homeHref = '#top', contactHref = '#contact' }) => {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const dark = tone === 'dark';

  // Tuck the bar away while reading downward, bring it back on any upward scroll.
  useEffect(() => {
    // On touch screens the bar stays put: the browser's own toolbar already moves.
    if (window.matchMedia('(hover: none), (max-width: 1023px)').matches) return;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 640 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y < 640) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const glass = dark ? 'liquid-glass border-white/10 text-[#FBE7C6]' : 'liquid-glass-light border-[#231B18]/8 text-[#231B18]';

  return (
    <motion.header
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.5, ease: ATELIER_EASE }}
      className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 pointer-events-none"
    >
      <div className="flex items-center justify-between gap-4">
        <a
          href={homeHref}
          aria-label="ShaadiSites home"
          className={`group pointer-events-auto inline-flex items-center gap-2 rounded-full border pl-2 pr-4 py-1.5 transition-colors duration-500 ${glass}`}
        >
          <span className={`transition-transform duration-700 group-hover:rotate-[60deg] ${dark ? 'text-[#F5D58A]' : 'text-[#8A2432]'}`}>
            <BrandLogo className="w-7 h-7" />
          </span>
          <span className="font-display tracking-[-0.02em] text-xl leading-none">
            Shaadi<span className={`italic ${dark ? 'text-[#F5B82E]' : 'text-[#8A2432]'}`}>Sites</span>
          </span>
        </a>

        <a
          href={contactHref}
          className="group pointer-events-auto relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-[#C8102E] text-[#FFFDF9] px-5 py-3 text-[13px] font-medium tracking-[-0.01em] shadow-[0_10px_30px_-10px_rgba(200,16,46,0.7)]"
        >
          <span className="absolute inset-0 translate-y-full bg-[#F29A2E] transition-transform duration-500 ease-[var(--ease-atelier)] group-hover:translate-y-0" />
          <span className="relative">Let&apos;s Talk</span>
          <ArrowUpRight className="relative w-3.5 h-3.5 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
        </a>
      </div>
    </motion.header>
  );
};
