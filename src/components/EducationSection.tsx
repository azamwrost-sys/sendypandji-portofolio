import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EDUCATION_LEVELS } from '../data/portfolio';
import { QinFrame, ResilientImage } from './ImperialDecor';

export const EducationSection: React.FC = () => {
  const [activeId, setActiveId] = useState<'elementary' | 'junior' | 'senior'>(
    'senior'
  );

  const activeLevel =
    EDUCATION_LEVELS.find((l) => l.id === activeId) ?? EDUCATION_LEVELS[2];

  return (
    <section
      id="education"
      className="relative z-20 overflow-hidden border-y border-[#E11D2E]/30 bg-[#090305] py-24 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(217,20,36,0.2)_0%,rgba(94,8,16,0.16)_40%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Main Split matching jenjang.jpg / jenjang2.jpg / jnjang3.jpg */}
        <div className="grid items-stretch gap-7 lg:grid-cols-12">
          {/* Left Panel: Level Selector */}
          <div className="group relative lg:col-span-5">
            <div className="qin-chamfer flex h-full flex-col justify-between bg-[#110508] p-7">
              <div>
                <p className="font-mono-tabular text-xs font-semibold tracking-[0.18em] text-[#E6B84C]">
                  EDUCATION HISTORY
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-[#F7F3EA] md:text-[1.75rem]">
                  Select a level to view moments
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C7BDB0]">
                  {activeLevel.description}
                </p>
              </div>

              <div className="mt-8 space-y-3">
                {EDUCATION_LEVELS.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={isActive}
                      className="group/btn relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D]"
                    >
                      <div
                        className={`qin-chamfer-sm flex items-center gap-4 p-3.5 transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#3B060E] shadow-[0_0_24px_rgba(255,36,54,0.28)]'
                            : 'bg-[#0B0305] group-hover/btn:bg-[#19060B]'
                        }`}
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                          <img
                            src={item.logo}
                            alt={`${item.school} logo`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-semibold tracking-[0.1em] text-[#E6B84C]">
                            {item.level}
                          </span>
                          <span className="block truncate font-display text-base font-bold text-[#F7F3EA]">
                            {item.school}
                          </span>
                        </span>
                      </div>
                      <QinFrame cut={10} diamonds={false} rails={false} active={isActive} />
                    </button>
                  );
                })}
              </div>
            </div>
            <QinFrame cut={14} diamonds rails />
          </div>

          {/* Right Panel: Featured Moment Photo */}
          <div className="group relative lg:col-span-7">
            <div className="qin-chamfer flex h-full flex-col overflow-hidden bg-[#110508]">
              <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-[#080204]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLevel.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <ResilientImage
                      src={activeLevel.photo}
                      alt={activeLevel.caption}
                      titleFallback={activeLevel.school}
                      className="h-full w-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="border-t border-[#E11D2E]/20 p-5 md:px-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E6B84C]">
                  <span>{activeLevel.level}</span>
                  <span aria-hidden="true" className="text-[#FF2436]/75">
                    ·
                  </span>
                  <span>{activeLevel.school}</span>
                  <span aria-hidden="true" className="text-[#FF2436]/75">
                    ·
                  </span>
                  <span className="font-mono-tabular text-[#C7BDB0]">
                    {activeLevel.period}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#F7F3EA]">
                  {activeLevel.caption}
                </p>
              </div>
            </div>
            <QinFrame cut={14} diamonds rails />
          </div>
        </div>

        {/* Bottom 3-Column Thumbnail Strip */}
        <div className="mt-7 grid gap-5 sm:grid-cols-3">
          {EDUCATION_LEVELS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className="group relative block cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D]"
              >
                <div className="qin-chamfer-sm aspect-[16/10] w-full overflow-hidden bg-[#080204]">
                  <ResilientImage
                    src={item.photo}
                    alt={item.caption}
                    titleFallback={item.school}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <QinFrame cut={10} diamonds={false} rails={false} active={isActive} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
