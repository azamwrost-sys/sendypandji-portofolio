import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PORTFOLIO_ASSETS } from '../data/portfolio';

export const BrandMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
    <img
      src={PORTFOLIO_ASSETS.personalLogo}
      alt="Sendy personal logo"
      referrerPolicy="no-referrer"
      className="h-7 w-7 shrink-0 rounded-[2px] border border-[#E11D2E]/75 bg-[#050203] object-contain p-0.5 shadow-[0_0_12px_rgba(217,20,36,0.35)]"
    />
    <span className="font-display text-lg font-bold tracking-[0.12em] text-[#F7F3EA]">
      Sendy
    </span>
  </span>
);

export const ImperialSeal: React.FC<{ char?: string; className?: string }> = ({
  char = '秦',
  className = '',
}) => (
  <span
    aria-hidden="true"
    className={`inline-flex h-8 w-8 items-center justify-center border border-[#FF2436] bg-[#7A0913]/90 text-sm font-semibold text-[#F7F3EA] shadow-[0_0_18px_rgba(255,36,54,0.55)] ${className}`}
  >
    {char}
  </span>
);

/* Sharp angular glowing crimson laser corner brackets inspired by reference artwork */
export const MeanderCorners: React.FC<{ size?: number; className?: string }> = ({
  size = 18,
  className = 'text-[#FF2436]/75',
}) => {
  const path = 'M1 17V5L5 1H17';
  const diamond = 'M3.5 1.5L5.5 3.5L3.5 5.5L1.5 3.5Z';
  return (
    <>
      <svg
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 ${className}`}
      >
        <path d={path} stroke="currentColor" strokeWidth="1.4" />
        <path d={diamond} fill="currentColor" opacity="0.8" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 rotate-90 ${className}`}
      >
        <path d={path} stroke="currentColor" strokeWidth="1.4" />
        <path d={diamond} fill="currentColor" opacity="0.8" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 rotate-180 ${className}`}
      >
        <path d={path} stroke="currentColor" strokeWidth="1.4" />
        <path d={diamond} fill="currentColor" opacity="0.8" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 -rotate-90 ${className}`}
      >
        <path d={path} stroke="currentColor" strokeWidth="1.4" />
        <path d={diamond} fill="currentColor" opacity="0.8" />
      </svg>
    </>
  );
};

export const ImperialDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D91424]/60 to-[#FF2436]" />
    <div className="flex items-center gap-2">
      <span className="h-1.5 w-1.5 rotate-45 bg-[#FF2436] shadow-[0_0_8px_#FF2436]" />
      <span className="h-2.5 w-2.5 rotate-45 border border-[#E6B84C] bg-[#050203] shadow-[0_0_8px_rgba(230,184,76,0.5)]" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#FF2436] shadow-[0_0_8px_#FF2436]" />
    </div>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D91424]/60 to-[#FF2436]" />
  </div>
);

interface QinFrameProps {
  /** Corner bevel size in px (use 14 for cards matching .qin-chamfer, 10 for compact cards matching .qin-chamfer-sm) */
  cut?: number;
  /** Show stacked hollow diamond lattice motif from the Qin Shi Huang reference image */
  diamonds?: boolean;
  /** Show inner vertical crimson rail lines matching the reference frame */
  rails?: boolean;
  /** Brighter active/hover glow state */
  active?: boolean;
  className?: string;
}

/* Signature Qin Shi Huang glowing scarlet-crimson chamfered frame with overlapping diamond ornaments */
export const QinFrame: React.FC<QinFrameProps> = ({
  cut = 14,
  diamonds = true,
  rails = true,
  active = false,
  className = '',
}) => {
  const strokeColor = active ? '#FF3B4D' : '#FF2436';
  const railOpacity = active ? 'opacity-65' : 'opacity-35 group-hover:opacity-65';
  const lineOpacity = active ? 'opacity-100' : 'opacity-70 group-hover:opacity-100';
  const glowStyle = active
    ? 'drop-shadow-[0_0_6px_rgba(255,36,54,0.85)]'
    : 'drop-shadow-[0_0_3px_rgba(255,36,54,0.45)] group-hover:drop-shadow-[0_0_6px_rgba(255,36,54,0.8)]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ${className}`}
    >
      {/* Top horizontal laser edge */}
      <span
        style={{ left: cut, right: cut }}
        className={`absolute top-0 h-[1.5px] bg-gradient-to-r from-[#FF2436] via-[#E11D2E] to-[#FF2436] transition-opacity duration-300 ${lineOpacity} ${glowStyle}`}
      />
      {/* Bottom horizontal laser edge */}
      <span
        style={{ left: cut, right: cut }}
        className={`absolute bottom-0 h-[1.5px] bg-gradient-to-r from-[#FF2436] via-[#E11D2E] to-[#FF2436] transition-opacity duration-300 ${lineOpacity} ${glowStyle}`}
      />
      {/* Left vertical laser edge */}
      <span
        style={{ top: cut, bottom: cut }}
        className={`absolute left-0 w-[1.5px] bg-gradient-to-b from-[#FF2436] via-[#D91424] to-[#FF2436] transition-opacity duration-300 ${lineOpacity} ${glowStyle}`}
      />
      {/* Right vertical laser edge */}
      <span
        style={{ top: cut, bottom: cut }}
        className={`absolute right-0 w-[1.5px] bg-gradient-to-b from-[#FF2436] via-[#D91424] to-[#FF2436] transition-opacity duration-300 ${lineOpacity} ${glowStyle}`}
      />

      {/* Inner parallel crimson rails mirroring the vertical frame lines in images_5ab1b76c.jpg */}
      {rails && (
        <>
          <span
            style={{ top: cut + 10, bottom: cut + 10 }}
            className={`absolute left-[6px] w-px bg-gradient-to-b from-transparent via-[#FF2436] to-transparent transition-opacity duration-300 ${railOpacity}`}
          />
          <span
            style={{ top: cut + 10, bottom: cut + 10 }}
            className={`absolute right-[6px] w-px bg-gradient-to-b from-transparent via-[#FF2436] to-transparent transition-opacity duration-300 ${railOpacity}`}
          />
        </>
      )}

      {/* 4 crisp 45-degree chamfered corner SVGs */}
      <svg
        width={cut + 2}
        height={cut + 2}
        viewBox={`0 0 ${cut + 2} ${cut + 2}`}
        fill="none"
        className={`absolute top-0 left-0 transition-opacity duration-300 ${lineOpacity} ${glowStyle}`}
      >
        <path
          d={`M0.75 ${cut + 1} L0.75 ${cut} L${cut} 0.75 L${cut + 1} 0.75`}
          stroke={strokeColor}
          strokeWidth="1.5"
        />
      </svg>
      <svg
        width={cut + 2}
        height={cut + 2}
        viewBox={`0 0 ${cut + 2} ${cut + 2}`}
        fill="none"
        className={`absolute top-0 right-0 rotate-90 transition-opacity duration-300 ${lineOpacity} ${glowStyle}`}
      >
        <path
          d={`M0.75 ${cut + 1} L0.75 ${cut} L${cut} 0.75 L${cut + 1} 0.75`}
          stroke={strokeColor}
          strokeWidth="1.5"
        />
      </svg>
      <svg
        width={cut + 2}
        height={cut + 2}
        viewBox={`0 0 ${cut + 2} ${cut + 2}`}
        fill="none"
        className={`absolute bottom-0 right-0 rotate-180 transition-opacity duration-300 ${lineOpacity} ${glowStyle}`}
      >
        <path
          d={`M0.75 ${cut + 1} L0.75 ${cut} L${cut} 0.75 L${cut + 1} 0.75`}
          stroke={strokeColor}
          strokeWidth="1.5"
        />
      </svg>
      <svg
        width={cut + 2}
        height={cut + 2}
        viewBox={`0 0 ${cut + 2} ${cut + 2}`}
        fill="none"
        className={`absolute bottom-0 left-0 -rotate-90 transition-opacity duration-300 ${lineOpacity} ${glowStyle}`}
      >
        <path
          d={`M0.75 ${cut + 1} L0.75 ${cut} L${cut} 0.75 L${cut + 1} 0.75`}
          stroke={strokeColor}
          strokeWidth="1.5"
        />
      </svg>

      {/* Signature overlapping triple-diamond cluster from Qin Shi Huang reference image */}
      {diamonds && (
        <>
          <svg
            width="38"
            height="38"
            viewBox="0 0 38 38"
            fill="none"
            className={`absolute -top-0.5 -left-0.5 transition-opacity duration-300 ${
              active ? 'opacity-95' : 'opacity-55 group-hover:opacity-95'
            } ${glowStyle}`}
          >
            <polygon points="10,2 18,10 10,18 2,10" stroke={strokeColor} strokeWidth="1" />
            <polygon points="20,6 28,14 20,22 12,14" stroke={strokeColor} strokeWidth="0.9" opacity="0.85" />
            <polygon points="10,14 18,22 10,30 2,22" stroke={strokeColor} strokeWidth="0.9" opacity="0.7" />
          </svg>
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className={`absolute -right-0.5 -bottom-0.5 rotate-180 transition-opacity duration-300 ${
              active ? 'opacity-85' : 'opacity-45 group-hover:opacity-85'
            } ${glowStyle}`}
          >
            <polygon points="9,2 16,9 9,16 2,9" stroke={strokeColor} strokeWidth="1" />
            <polygon points="17,7 23,13 17,19 11,13" stroke={strokeColor} strokeWidth="0.9" opacity="0.75" />
          </svg>
        </>
      )}
    </div>
  );
};

interface ResilientImageProps {
  src: string;
  alt: string;
  titleFallback: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  titleFallback,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1A060B] via-[#0A0305] to-[#2B080F] p-6 text-center">
        <Sparkles className="h-7 w-7 text-[#E6B84C]/80" aria-hidden="true" />
        <p className="font-display text-sm tracking-wider text-[#F7F3EA]/90">{titleFallback}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
