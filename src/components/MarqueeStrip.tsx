import React from 'react';
import { MARQUEE_TOOL_IMAGES } from '../data/portfolio';

export const MarqueeStrip: React.FC = () => {
  const repeated = [
    ...MARQUEE_TOOL_IMAGES,
    ...MARQUEE_TOOL_IMAGES,
    ...MARQUEE_TOOL_IMAGES,
    ...MARQUEE_TOOL_IMAGES,
  ];

  return (
    <section
      aria-label="Featured Projects tools"
      className="relative z-20 overflow-hidden border-y border-[#FF2436]/55 bg-gradient-to-r from-[#3A040A] via-[#6E0A14] to-[#3A040A] py-6 shadow-[0_0_28px_rgba(217,20,36,0.22)]"
    >
      <div className="mb-3.5 text-center">
        <span className="font-display text-xs tracking-[0.2em] text-[#FFE07D]">
          Featured Projects
        </span>
      </div>

      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#3A040A] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#3A040A] to-transparent"
        />

        <div className="animate-marquee flex items-center gap-8 pr-8">
          {repeated.map((tool, index) => (
            <div
              key={`${tool.name}-${index}`}
              className="flex shrink-0 items-center gap-6"
            >
              {/* Clean ivory scroll plaque preserving exact original tool logos untouched */}
              <div className="flex h-12 items-center justify-center rounded-[2px] border border-[#E6B84C]/50 bg-[#FAF7F0] px-5 shadow-[0_6px_18px_rgba(0,0,0,0.4)]">
                <img
                  src={tool.src}
                  alt={tool.name}
                  referrerPolicy="no-referrer"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[#FFE07D] shadow-[0_0_8px_rgba(255,224,125,0.65)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
