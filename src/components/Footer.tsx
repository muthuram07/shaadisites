import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ExternalLink, Instagram } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { ATELIER_EASE } from '../lib/motion';
import { BrandLogo } from './IndianMotifs';
import { Magnetic } from './fx/Magnetic';

const LINKS = [
  { href: '#collection', label: 'Invitation Collection' },
  { href: '#why', label: 'Why ShaadiSites' },
  { href: '/showcase.html', label: 'All Invitations' },
  { href: '#process', label: 'How It Works' },
  { href: '#contact', label: 'Start Your Invite' },
];

export const Footer: React.FC = () => {
  const word = 'ShaadiSites';
  const whatsappHref = buildWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}! I found you through your website.`);

  return (
    <footer data-tone="dark" className="relative overflow-hidden bg-[#140D10] text-[#FBE7C6]">
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 50% 100%, rgba(200,16,46,0.28), transparent 70%)' }} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#FBE7C6]/10">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <BrandLogo className="w-9 h-9" />
              <span className="font-display text-2xl tracking-[-0.02em] text-[#FFF6E6]">
                Shaadi<span className="italic text-[#F5B82E]">Sites</span>
              </span>
            </a>
            <p className="mt-5 font-display italic tracking-[-0.02em] text-2xl text-[#FBE7C6]/80 max-w-sm leading-snug">{SITE_CONFIG.tagline}</p>
            <p className="mt-3 text-sm text-[#FBE7C6]/55 max-w-sm">
              A bespoke digital invitation studio crafting interactive websites for Indian weddings and life&apos;s
              happiest milestones.
            </p>
            <p className="mt-4 text-xs text-[#FBE7C6]/55">
              A digital experience by{' '}
              <a href="https://veyratech.co.in/" target="_blank" rel="noopener noreferrer" className="text-[#F5D58A]/80 hover:text-[#FFF6E6] transition-colors">
                VeyraTech <ExternalLink className="inline h-3 w-3" aria-hidden="true" />
              </a>
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <h3 className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#F5D58A]">Explore</h3>
            <ul className="mt-5 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="group inline-flex items-center gap-2 text-sm text-[#FBE7C6]/70 hover:text-[#FFF6E6] transition-colors">
                    <span className="h-px w-0 bg-[#F29A2E] transition-all duration-500 group-hover:w-4" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#F5D58A]">Studio Contact</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#FBE7C6]/70">
              <li>
                {whatsappHref ? (
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#FFF6E6]">
                    WhatsApp <span aria-hidden="true">·</span> {SITE_CONFIG.contact.whatsappDisplayNumber}
                  </a>
                ) : (
                  SITE_CONFIG.contact.whatsappPlaceholderLabel
                )}
              </li>
              <li className="font-mono text-xs">
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="transition-colors hover:text-[#FFF6E6]">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="font-mono text-xs">
                <a href={SITE_CONFIG.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#FFF6E6]">
                  <Instagram className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                  {SITE_CONFIG.contact.instagramHandle}
                </a>
              </li>
              <li className="pt-2 text-xs text-[#F5D58A]/75">{SITE_CONFIG.contact.cityLabel}</li>
            </ul>
            <div className="mt-8">
              <Magnetic>
                <a
                  href="#top"
                  className="group inline-flex items-center gap-3 rounded-full border border-[#FBE7C6]/20 hover:border-[#F5D58A] pl-5 pr-2 py-2 text-xs font-mono tracking-[0.2em] uppercase transition-colors"
                >
                  Return to the beginning
                  <span className="w-9 h-9 rounded-full bg-[#F5D58A] text-[#140D10] flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-1">
                    <ArrowUp className="w-4 h-4" aria-hidden="true" />
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FBE7C6]/45">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase">Made With Love Â· Shared With Everyone</p>
        </div>
      </div>

      {/* Monumental wordmark â€” letters rise like lamps being set down one by one */}
      <div aria-hidden="true" className="relative mt-6 select-none overflow-hidden">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          className="flex justify-center font-display leading-[0.78] tracking-[-0.02em] text-[18.5vw] whitespace-nowrap translate-y-[14%]"
        >
          {word.split('').map((ch, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { y: '100%' }, visible: { y: '0%', transition: { duration: 1.1, ease: ATELIER_EASE } } }}
              className={`inline-block ${i >= 6 ? 'italic text-[#C8102E]' : 'text-[#FBE7C6]/90'}`}
            >
              {ch}
            </motion.span>
          ))}
        </motion.p>
      </div>
    </footer>
  );
};
