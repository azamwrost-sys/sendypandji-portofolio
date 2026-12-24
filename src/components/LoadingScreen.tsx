import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_ASSETS } from '../data/portfolio';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1200;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        window.setTimeout(onComplete, 540);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          key="imperial-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#050203] px-6"
        >
          {/* Intense fiery crimson smoke radial glow matching reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,20,36,0.34)_0%,rgba(94,8,16,0.22)_28%,transparent_64%)]"
          />

          {/* Razor-sharp outer red geometric frame lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-sm border border-[#E11D2E]/35 shadow-[inset_0_0_40px_rgba(217,20,36,0.14)] md:inset-10"
          >
            <span className="absolute -top-2 -left-2 h-4 w-4 rotate-45 border border-[#FF2436] bg-[#050203]" />
            <span className="absolute -top-2 -right-2 h-4 w-4 rotate-45 border border-[#FF2436] bg-[#050203]" />
            <span className="absolute -bottom-2 -right-2 h-4 w-4 rotate-45 border border-[#FF2436] bg-[#050203]" />
            <span className="absolute -bottom-2 -left-2 h-4 w-4 rotate-45 border border-[#FF2436] bg-[#050203]" />
          </div>

          <div className="relative flex flex-col items-center gap-6">
            {/* Personal Logo inside glowing crimson-and-gold diamond/ring frame */}
            <div className="relative flex h-36 w-36 items-center justify-center">
              <svg
                width="144"
                height="144"
                viewBox="0 0 144 144"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0"
              >
                <polygon
                  points="72,6 138,72 72,138 6,72"
                  stroke="rgba(225,29,46,0.28)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="72"
                  cy="72"
                  r="58"
                  stroke="rgba(230,184,76,0.16)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="72"
                  cy="72"
                  r="58"
                  stroke="#FF2436"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={364}
                  strokeDashoffset={364 - (364 * progress) / 100}
                  transform="rotate(-90 72 72)"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(255,36,54,0.8))' }}
                />
              </svg>

              <motion.div
                initial={{ opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-sm border border-[#E6B84C]/70 bg-[#050203] p-2 shadow-[0_0_32px_rgba(217,20,36,0.6),inset_0_0_16px_rgba(230,184,76,0.16)]"
              >
                <img
                  src={PORTFOLIO_ASSETS.personalLogo}
                  alt="Sendy personal logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain drop-shadow-[0_0_10px_rgba(230,184,76,0.45)]"
                />
              </motion.div>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <p className="font-display text-xl font-bold tracking-[0.22em] text-gold-gradient">
                Sendy Pandji Prasetyo
              </p>
              <p className="font-mono-tabular text-xs font-semibold tracking-[0.28em] text-[#FF3B4D]">
                {String(progress).padStart(3, '0')}%
              </p>
            </div>

            <div className="h-[2px] w-52 overflow-hidden bg-[#5E0810]/60 shadow-[0_0_12px_rgba(217,20,36,0.35)]">
              <div
                className="h-full w-full origin-left bg-gradient-to-r from-[#FF2436] via-[#E6B84C] to-[#FFE07D] transition-transform duration-75"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
