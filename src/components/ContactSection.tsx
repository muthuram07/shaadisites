import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Sparkles } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl, hasConfiguredWhatsApp } from '../config/site';
import { INVITATION_CATALOG } from '../data/invitations';
import { OCCASIONS } from '../data/occasions';
import { ATELIER_EASE } from '../lib/motion';
import { Magnetic } from './fx/Magnetic';

interface ContactSectionProps {
  selectedStyleName: string;
  selectedOccasionName: string;
}

const BESPOKE = 'Undecided, Surprise Us';

const fieldClass =
  'peer w-full rounded-none border-0 border-b border-[#231B18]/20 bg-transparent px-0 pt-6 pb-2.5 text-lg font-display tracking-[-0.02em] text-[#231B18] placeholder:text-transparent focus:outline-none focus:border-[#8A2432] transition-colors';
const labelClass =
  'pointer-events-none absolute left-0 top-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[#8C7E74] peer-focus:text-[#8A2432] transition-colors';

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedStyleName, selectedOccasionName }) => {
  const [occasion, setOccasion] = useState(selectedOccasionName || 'Wedding');
  const [styleChoice, setStyleChoice] = useState(selectedStyleName || BESPOKE);
  const [names, setNames] = useState('');
  const [eventMonth, setEventMonth] = useState('');
  const [placeholderNotice, setPlaceholderNotice] = useState(false);

  useEffect(() => {
    if (selectedStyleName) setStyleChoice(selectedStyleName);
  }, [selectedStyleName]);

  useEffect(() => {
    if (selectedOccasionName) setOccasion(selectedOccasionName);
  }, [selectedOccasionName]);

  const composedMessage = [
    `Hello ShaadiSites! We'd love to commission a digital invitation.`,
    `• Occasion: ${occasion}`,
    `• Preferred Style: ${styleChoice}`,
    names.trim() ? `• Couple / Host Names: ${names.trim()}` : null,
    eventMonth.trim() ? `• Tentative Date / City: ${eventMonth.trim()}` : null,
    `Could you share next steps to personalize this for us?`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsAppHref = buildWhatsAppUrl(composedMessage);
  const isWhatsAppLive = hasConfiguredWhatsApp();

  return (
    <section
      id="contact"
      data-tone="dark"
      className="relative isolate overflow-hidden scroll-mt-0 bg-[#140D10] text-[#FBE7C6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 45% at 82% 28%, rgba(138,36,50,0.32), transparent 72%), radial-gradient(42% 38% at 8% 82%, rgba(200,157,70,0.12), transparent 72%), linear-gradient(180deg, #140D10 0%, #1B1115 58%, #211117 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-20 -z-10 h-[28rem] w-[28rem] rounded-full border border-[#E5C778]/[0.08] sm:-right-20"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-40">
        <div className="mx-auto max-w-4xl">
          <p className="flex items-center gap-3 font-mono text-[10px] tracking-[0.32em] uppercase text-[#E5C778] sm:text-[11px]">
            <span className="h-px w-8 bg-[#E5C778]/55" />
            A note to begin
          </p>
          <h2 className="mt-6 font-display leading-[0.94] tracking-[-0.02em] text-5xl sm:text-6xl lg:text-7xl">
            Let&apos;s make your invitation{' '}
            <span className="italic text-[#F29A2E]">feel like you.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#FBE7C6]/70 sm:text-xl">
            Tell us a little about the celebration. We&apos;ll take it from here, thoughtfully,
            beautifully, and one detail at a time.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl lg:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: ATELIER_EASE }}
            className="w-full"
          >
            <div className="rounded-[28px] border border-[#C89D46]/35 bg-[#FBF8F3] p-6 text-[#231B18] shadow-[0_35px_90px_-42px_rgba(0,0,0,0.8)] sm:p-8 lg:p-10">
              <div className="mb-8 border-b border-[#231B18]/10 pb-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[9px] tracking-[0.26em] uppercase text-[#8A2432]">The first details</p>
                  <span className="shrink-0 rounded-full border border-[#C89D46]/50 px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-[#8A2432]">
                    STUDIO ENQUIRY
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl tracking-[-0.02em] sm:text-4xl">Your celebration, your way</h3>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                <div className="relative">
                  <select
                    id="occasion-select"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className={`${fieldClass} appearance-none pr-6`}
                  >
                    {OCCASIONS.map((o) => (
                      <option key={o.id} value={o.name}>
                        {o.name}
                      </option>
                    ))}
                    <option value="Custom Special Occasion">Other Special Celebration</option>
                    {!OCCASIONS.some((o) => o.name === occasion) && occasion !== 'Custom Special Occasion' && (
                      <option value={occasion}>{occasion}</option>
                    )}
                  </select>
                  <label htmlFor="occasion-select" className={labelClass}>
                    What Are You Celebrating?
                  </label>
                  <span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-3 text-[#8C7E74]">▾</span>
                </div>

                <div className="relative">
                  <select
                    id="style-select"
                    value={styleChoice}
                    onChange={(e) => setStyleChoice(e.target.value)}
                    className={`${fieldClass} appearance-none pr-6`}
                  >
                    {INVITATION_CATALOG.map((inv) => (
                      <option key={inv.id} value={inv.name}>
                        {inv.name}
                      </option>
                    ))}
                    <option value={BESPOKE}>Bespoke Custom Theme</option>
                  </select>
                  <label htmlFor="style-select" className={labelClass}>
                    Preferred Invitation Style
                  </label>
                  <span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-3 text-[#8C7E74]">▾</span>
                </div>

                <div className="relative">
                  <input
                    id="names-input"
                    type="text"
                    value={names}
                    onChange={(e) => setNames(e.target.value)}
                    placeholder="e.g., Meera & Siddharth"
                    autoComplete="off"
                    className={fieldClass}
                  />
                  <label htmlFor="names-input" className={labelClass}>
                    Couple or Host Names (Optional)
                  </label>
                </div>

                <div className="relative">
                  <input
                    id="date-input"
                    type="text"
                    value={eventMonth}
                    onChange={(e) => setEventMonth(e.target.value)}
                    placeholder="e.g., December 2026 · Udaipur"
                    autoComplete="off"
                    className={fieldClass}
                  />
                  <label htmlFor="date-input" className={labelClass}>
                    Tentative Month &amp; City (Optional)
                  </label>
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Magnetic className="w-full sm:w-auto">
                  {isWhatsAppLive && whatsAppHref ? (
                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#8A2432] px-6 py-4 text-sm font-medium tracking-wide text-[#FFFDF9] shadow-[0_16px_34px_-18px_rgba(104,24,36,0.9)] transition-colors hover:bg-[#681824] sm:w-auto"
                    >
                      <span className="absolute inset-0 translate-y-full bg-[#681824] transition-transform duration-500 group-hover:translate-y-0" />
                      <MessageCircle className="relative h-4 w-4" aria-hidden="true" />
                      <span className="relative">Message Us on WhatsApp</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlaceholderNotice((v) => !v)}
                      aria-expanded={placeholderNotice}
                      className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#8A2432] px-6 py-4 text-sm font-medium tracking-wide text-[#FFFDF9] shadow-[0_16px_34px_-18px_rgba(104,24,36,0.9)] transition-colors hover:bg-[#681824] sm:w-auto"
                    >
                      <span className="absolute inset-0 translate-y-full bg-[#681824] transition-transform duration-500 group-hover:translate-y-0" />
                      <MessageCircle className="relative h-4 w-4" aria-hidden="true" />
                      <span className="relative">WhatsApp the studio</span>
                    </button>
                  )}
                </Magnetic>
              </div>

              {!isWhatsAppLive && (
                <div className="mt-3">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#8C7E74]">
                    <Sparkles className="h-3.5 w-3.5 text-[#C89D46]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.whatsappPlaceholderLabel}</span>
                  </p>
                  <AnimatePresence>
                    {placeholderNotice && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <span className="mt-3 block rounded-xl border border-[#C89D46]/40 bg-white/60 px-4 py-2.5 text-xs text-[#5E524B]">
                          Add the studio WhatsApp number in{' '}
                          <code className="font-mono text-[11px] text-[#8A2432]">src/config/site.ts</code> to open a
                          pre-filled message.
                        </span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
