import React from 'react';

// Smoothstep-eased stops: the colour changes slowly at both ends and only
// crosses over in the middle, so there is no visible band or muddy grey strip.
const STOPS = [0, 0.04, 0.12, 0.25, 0.42, 0.58, 0.75, 0.88, 0.96, 1];

/**
 * A quiet colour feather between two sections. It sits over the padding of the
 * sections either side, so it never touches content.
 */
export const SectionBlend: React.FC<{ from: string; to: string }> = ({ from, to }) => {
  const stops = STOPS.map((t, i) => {
    const pos = Math.round((i / (STOPS.length - 1)) * 100);
    const mix = Math.round(t * 100);
    if (mix === 0) return `${from} ${pos}%`;
    if (mix === 100) return `${to} ${pos}%`;
    return `color-mix(in oklab, ${to} ${mix}%, ${from}) ${pos}%`;
  });

  return (
    <div
      aria-hidden="true"
      className="relative z-[1] pointer-events-none h-20 -my-10 sm:h-28 sm:-my-14"
      style={{ background: `linear-gradient(180deg, ${stops.join(', ')})` }}
    />
  );
};
