import React, { useEffect, useRef, useState } from 'react';
import type { InvitationProduct } from '../data/invitations';
import { useLiteMode } from '../lib/hooks';

/** Desktop viewport the live site is rendered at before being scaled into the card. */
const VIEW_W = 1440;
const VIEW_H = 900;
/** Extra width that pushes the iframe's own scrollbar outside the clipped frame. */
const SCROLLBAR_GUTTER = 24;

interface LivePreviewProps {
  product: InvitationProduct;
  /** Mount the iframe only when true; otherwise a lightweight placeholder shows. */
  load: boolean;
  /**
   * Draw the mounted iframe. When false the iframe stays loaded but is not rendered,
   * so bringing it back is instant instead of reloading the site.
   */
  show?: boolean;
}

/**
 * A non-interactive, scaled desktop render of a live invitation's hero section.
 * The frame keeps a 16:10 ratio; the iframe is drawn at 1440×900 and scaled to fit.
 */
export const LivePreview: React.FC<LivePreviewProps> = ({ product, load, show = true }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);
  // Phones get a still capture of the site's hero instead of a live desktop site.
  const lite = useLiteMode();

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / VIEW_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const dark = isDark(product.tint);
  const visible = loaded && show;

  return (
    <div ref={boxRef} className="relative w-full aspect-[16/10] overflow-hidden" style={{ background: product.tint }}>
      {/* Placeholder, visible until the live render has painted */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 flex flex-col items-center justify-center gap-2 transition-opacity duration-700 ${
          visible ? 'opacity-0' : 'opacity-100'
        } ${dark ? 'text-[#FBE7C6]' : 'text-[#231B18]'}`}
      >
        <span className="text-[11px] font-medium tracking-[0.2em] uppercase opacity-60">Edition {product.editionNumber}</span>
        <span className="font-display text-3xl sm:text-4xl tracking-[-0.02em]">{product.name}</span>
        {load && !loaded && <span className="mt-2 h-px w-16 overflow-hidden bg-current/20"><span className="block h-full w-1/2 bg-current/60 animate-[loadbar_1.2s_ease-in-out_infinite]" /></span>}
      </div>

      {lite && load && (
        <img
          src={`/previews/${product.id}.webp`}
          alt=""
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none select-none transition-opacity duration-500 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {!lite && load && scale > 0 && (
        <iframe
          src={product.liveUrl}
          title={`${product.name} live preview`}
          loading="lazy"
          scrolling="no"
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setLoaded(true)}
          className={`absolute left-0 top-0 border-0 pointer-events-none select-none origin-top-left transition-opacity duration-700 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            display: show ? 'block' : 'none',
            width: VIEW_W + SCROLLBAR_GUTTER,
            height: VIEW_H,
            transform: `scale(${scale})`,
          }}
        />
      )}
    </div>
  );
};

function isDark(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

/** Thin browser chrome strip shown above a preview. */
export const BrowserChrome: React.FC<{ url: string; dark?: boolean }> = ({ url, dark }) => (
  <div
    className={`flex items-center gap-3 px-3.5 h-8 border-b ${
      dark ? 'bg-[#1E1719] border-white/8 text-[#FBE7C6]/55' : 'bg-[#F6F1E8] border-[#231B18]/8 text-[#231B18]/50'
    }`}
  >
    <span className="flex gap-1.5" aria-hidden="true">
      <span className="w-2.5 h-2.5 rounded-full bg-[#E26A5A]/80" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#E8B84A]/80" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#6DB37A]/80" />
    </span>
    <span className="flex-1 truncate text-center text-[11px] tracking-[-0.01em]">{url.replace(/^https?:\/\//, '')}</span>
    <span className="w-[42px]" aria-hidden="true" />
  </div>
);
