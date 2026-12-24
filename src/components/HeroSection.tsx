import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { PORTFOLIO_ASSETS } from '../data/portfolio';
import { ImperialSeal, QinFrame, ResilientImage } from './ImperialDecor';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isQinMode, setIsQinMode] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const sparkAngles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const dist = 120 + (i % 3) * 48;
        return {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          size: i % 2 === 0 ? 5 : 3.5,
          isGold: i % 3 !== 0,
        };
      }),
    []
  );

  const toggleTransform = () => {
    setBurstKey((prev) => prev + 1);
    setIsQinMode((prev) => !prev);
  };

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#050203] pt-24 pb-16 md:pt-28 md:pb-20"
    >
      {/* Subtle atmospheric crimson mist lighting (intensifies on transformation) */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isQinMode ? 1 : 0.72,
        }}
        transition={{ duration: 0.7 }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_45%,rgba(217,20,36,0.34)_0%,rgba(94,8,16,0.22)_32%,transparent_62%),radial-gradient(ellipse_at_78%_30%,rgba(230,184,76,0.1)_0%,transparent_48%)]"
      />

      {/* Subtle angular crimson laser accent beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF2436]/60 to-transparent shadow-[0_0_12px_rgba(255,36,54,0.5)]"
      />

      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Interactive Arched Portrait Frame */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:mx-0 lg:max-w-none"
          >
            {/* Dynamic Golden Aura & Crimson Energy Halo */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: isQinMode ? [0.55, 0.9, 0.55] : 0.35,
                scale: isQinMode ? [1, 1.05, 1] : 1,
              }}
              transition={{
                duration: isQinMode ? 2.6 : 0.5,
                repeat: isQinMode ? Infinity : 0,
                ease: 'easeInOut',
              }}
              className={`pointer-events-none absolute -inset-5 rounded-tl-[60px] rounded-tr-[16px] rounded-br-[60px] rounded-bl-[16px] blur-2xl transition-colors duration-700 ${
                isQinMode
                  ? 'bg-gradient-to-br from-[#FF2436]/55 via-[#9E0B1A]/45 to-[#E6B84C]/38'
                  : 'bg-gradient-to-br from-[#FF2436]/25 via-transparent to-[#E6B84C]/18'
              }`}
            />

            {/* Clickable Portrait Trigger */}
            <div
              role="button"
              tabIndex={0}
              onClick={toggleTransform}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleTransform();
                }
              }}
              aria-pressed={isQinMode}
              aria-label={
                isQinMode
                  ? 'Return to original photo of Sendy Pandji Prasetyo'
                  : 'Transform photo to Qin Shi Huang version'
              }
              className={`group relative cursor-pointer overflow-hidden rounded-tl-[56px] rounded-tr-[12px] rounded-br-[56px] rounded-bl-[12px] border bg-[#0A0305] p-2.5 transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D] ${
                isQinMode
                  ? 'border-[#FF2436] shadow-[0_24px_85px_rgba(217,20,36,0.5),0_0_42px_rgba(255,36,54,0.35)]'
                  : 'border-[#E11D2E]/55 shadow-[0_24px_70px_rgba(0,0,0,0.88)] hover:border-[#FF2436] hover:shadow-[0_24px_80px_rgba(0,0,0,0.92),0_0_32px_rgba(255,36,54,0.3)]'
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-tl-[46px] rounded-tr-[6px] rounded-br-[46px] rounded-bl-[6px] bg-[#050203]">
                <motion.div style={{ scale: portraitScale }} className="relative h-full w-full">
                  <AnimatePresence mode="wait">
                    {!isQinMode ? (
                      <motion.div
                        key="original-photo"
                        initial={{ opacity: 0, scale: 1.06, filter: 'brightness(1.45)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'brightness(1)' }}
                        exit={{ opacity: 0, scale: 0.94, filter: 'brightness(1.8) saturate(1.4)' }}
                        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full w-full"
                      >
                        <ResilientImage
                          src={PORTFOLIO_ASSETS.originalPhoto}
                          alt="Sendy Pandji Prasetyo original portrait"
                          titleFallback="Sendy Pandji Prasetyo"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="qin-transform"
                        initial={{ opacity: 0, scale: 0.92, filter: 'brightness(1.65) contrast(1.15)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'brightness(1) contrast(1)' }}
                        exit={{ opacity: 0, scale: 1.06, filter: 'brightness(1.5)' }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        className="relative h-full w-full bg-[#050203]"
                      >
                        <ResilientImage
                          src={PORTFOLIO_ASSETS.qinTransform}
                          alt="Qin Shi Huang from Record of Ragnarok"
                          titleFallback="Qin Shi Huang"
                          className="relative z-10 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />

                        {/* Subtle crimson laser inner border */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-2 z-20 rounded-tl-[40px] rounded-tr-[4px] rounded-br-[40px] rounded-bl-[4px] border border-[#FF2436]/45 shadow-[inset_0_0_24px_rgba(255,36,54,0.22)]"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Imperial Transformation Shockwave & Energy Burst */}
                <AnimatePresence>
                  {burstKey > 0 && (
                    <motion.div
                      key={burstKey}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
                    >
                      {/* Fiery Crimson & Gold Flash Wash */}
                      <motion.div
                        initial={{ opacity: 0.9 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.65, ease: 'easeOut' }}
                        className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,224,125,0.88)_0%,rgba(255,36,54,0.72)_45%,transparent_80%)]"
                      />

                      {/* Expanding Gold Ring */}
                      <motion.div
                        initial={{ scale: 0.1, opacity: 1 }}
                        animate={{ scale: 2.8, opacity: 0 }}
                        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute h-44 w-44 rounded-full border-[3px] border-[#FFE07D] shadow-[0_0_28px_rgba(255,224,125,0.85)]"
                      />

                      {/* Expanding Crimson Energy Ring */}
                      <motion.div
                        initial={{ scale: 0.08, opacity: 0.95 }}
                        animate={{ scale: 3.1, opacity: 0 }}
                        transition={{ duration: 0.85, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute h-40 w-40 rounded-full border-2 border-[#FF2436] shadow-[0_0_28px_rgba(255,36,54,0.9)]"
                      />

                      {/* Bursting Chi Sparks */}
                      {sparkAngles.map((s, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ x: 0, y: 0, scale: 1.3, opacity: 1 }}
                          animate={{ x: s.x, y: s.y, scale: 0.2, opacity: 0 }}
                          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                          style={{ width: s.size, height: s.size }}
                          className={`absolute rounded-full ${
                            s.isGold
                              ? 'bg-[#FFE07D] shadow-[0_0_12px_#FFE07D]'
                              : 'bg-[#FF2436] shadow-[0_0_12px_#FF2436]'
                          }`}
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Measured scrim at bottom for clean seal legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#050203]/92 via-[#050203]/45 to-transparent"
                />

                {/* Bottom Seal & Interactive Label */}
                <div className="absolute right-4 bottom-4 left-4 z-30 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#F7F3EA]/95 transition-colors group-hover:text-[#FFE07D]">
                    {isQinMode ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5 text-[#FFE07D]" aria-hidden="true" />
                        <span>Original Photo</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5 text-[#FFE07D]" aria-hidden="true" />
                        <span>Click to Transform</span>
                      </>
                    )}
                  </span>

                  <div className="flex items-center gap-2">
                    {isQinMode && (
                      <span className="text-xs font-medium tracking-[0.14em] text-[#FFE07D]">
                        始皇帝
                      </span>
                    )}
                    <ImperialSeal char="秦" className="h-7 w-7 text-xs" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet helper line below portrait */}
            <p className="mt-3 text-center text-xs text-[#A89E91]">
              {isQinMode
                ? 'Showing Qin Shi Huang transformation · Click photo to return'
                : 'Click the photo to activate the Qin Shi Huang transformation'}
            </p>
          </motion.div>

          {/* Right Column: Dramatic Intro Typography & CTA */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
            className="relative flex flex-col items-start lg:col-span-7"
          >
            <div className="group relative w-full p-6 sm:p-8">
              <div className="qin-chamfer pointer-events-none absolute inset-0 bg-[#0A0205]/55 backdrop-blur-[2px]" />
              <QinFrame cut={14} diamonds rails />
              <div className="relative z-10">

              <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-[#FFE07D]">
                <span>Portfolio</span>
                <span aria-hidden="true" className="text-[#FF2436]">
                  ·
                </span>
                <span>HSI Boarding School</span>
              </div>

              <h1 className="font-display text-[clamp(2.35rem,4.6vw,4.15rem)] leading-[1.08] font-bold tracking-[0.02em] text-[#F7F3EA] [text-wrap:balance]">
                <span className="block text-gold-gradient">HI..!</span>
                <span>I am Sendy Pandji Prasetyo</span>
              </h1>

              <div className="mt-6 h-px w-28 bg-gradient-to-r from-[#FF2436] via-[#E6B84C] to-transparent shadow-[0_0_8px_rgba(255,36,54,0.5)]" />

              <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.72] text-[#D8CFC3] md:text-base">
                A student at HSI Boarding School and a tech enthusiast. I enjoy exploring
                ideas, learning about technology, and developing my creativity to create
                meaningful and impactful work.
              </p>

              <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.72] text-[#B8AEA1]">
                To me, learning is a journey without limits, and every creation is a part
                of the process of growing and becoming better. Keep Learning, Keep
                Creating, Keep Growing.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => scrollTo('#works')}
                  className="group inline-flex cursor-pointer items-center gap-2.5 border border-[#FF2436]/90 bg-[#B80F1E] px-7 py-3.5 text-sm font-semibold tracking-[0.03em] text-[#F7F3EA] whitespace-nowrap transition-all duration-200 hover:border-[#FFE07D] hover:bg-[#D91424] hover:shadow-[0_0_28px_rgba(255,36,54,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D]"
                >
                  <span>Let&apos;s See My Project !</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('#story')}
                  className="group inline-flex cursor-pointer items-center gap-2 py-2 text-sm font-medium text-[#FFE07D] whitespace-nowrap transition-colors hover:text-[#F7F3EA] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF2436]"
                >
                  <span>Read My Story</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
