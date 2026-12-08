import React from 'react';

export const BrandLogo: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <img
    src="/shaadisites-logo.png"
    alt=""
    aria-hidden="true"
    decoding="async"
    className={`object-contain ${className}`}
  />
);

export const MandalaWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" />
    <circle cx="200" cy="200" r="158" stroke="currentColor" strokeWidth="0.8" />
    <circle cx="200" cy="200" r="122" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" />
    <circle cx="200" cy="200" r="82" stroke="currentColor" strokeWidth="0.8" />
    <circle cx="200" cy="200" r="36" stroke="currentColor" strokeWidth="0.8" />
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = i * 30;
      return (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 42C212 70 218 92 200 118C182 92 188 70 200 42Z"
            stroke="currentColor"
            strokeWidth="0.75"
          />
          <path
            d="M200 118C207 136 209 150 200 164C191 150 193 136 200 118Z"
            stroke="currentColor"
            strokeWidth="0.65"
          />
          <circle cx="200" cy="24" r="2.2" fill="currentColor" fillOpacity="0.6" />
        </g>
      );
    })}
  </svg>
);

export const EditorialDivider: React.FC<{ label?: string; dark?: boolean }> = ({
  label,
  dark = false,
}) => (
  <div className="flex items-center justify-center gap-4 my-2">
    <span
      className={`h-px flex-1 max-w-28 ${
        dark
          ? 'bg-gradient-to-r from-transparent to-[#C89D46]/45'
          : 'bg-gradient-to-r from-transparent to-[#231B18]/20'
      }`}
    />
    <span className="flex items-center gap-2.5 text-[#C89D46]">
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
      {label && (
        <span
          className={`font-mono text-[10px] tracking-[0.28em] uppercase ${
            dark ? 'text-[#E5C778]/80' : 'text-[#8C7E74]'
          }`}
        >
          {label}
        </span>
      )}
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    </span>
    <span
      className={`h-px flex-1 max-w-28 ${
        dark
          ? 'bg-gradient-to-l from-transparent to-[#C89D46]/45'
          : 'bg-gradient-to-l from-transparent to-[#231B18]/20'
      }`}
    />
  </div>
);
