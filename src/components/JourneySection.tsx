import React from 'react';
import { motion } from 'framer-motion';
import { IMPERIAL_METRICS, JOURNEY_PARAGRAPHS } from '../data/portfolio';
import { ImperialSeal, QinFrame } from './ImperialDecor';

export const JourneySection: React.FC = () => {
  return (
    <section
      id="story"
      className="relative z-20 overflow-hidden border-y border-[#E11D2E]/30 bg-[#050203] py-24 md:py-32"
    >
      {/* Pure CSS Imperial Obsidian & Fiery Crimson Silk Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(217,20,36,0.24)_0%,transparent_55%),radial-gradient(ellipse_at_85%_40%,rgba(230,184,76,0.08)_0%,transparent_50%)]"
      />
      {/* Delicate subtle crimson laser lattice grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#E11D2E_1px,transparent_1px),linear-gradient(to_bottom,#E11D2E_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4"
            >
              <ImperialSeal char="志" className="h-9 w-9 text-base" />
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#E6B84C]">
                  About &amp; Origin
                </p>
                <h2 className="mt-0.5 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold tracking-[0.03em] text-[#F7F3EA]">
                  My Creative Journey
                </h2>
              </div>
            </motion.div>

            <div className="mt-8 space-y-4">
              {JOURNEY_PARAGRAPHS.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="max-w-[66ch] text-[15px] leading-[1.78] text-[#DDD4C8] md:text-base"
                >
                  {paragraph}
                </motion.p>
              ))}

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.35 }}
                className="pt-2 font-display text-lg font-semibold tracking-[0.04em] text-[#FFE07D]"
              >
                This is just the beginning of my creative journey.
              </motion.p>
            </div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="group relative lg:col-span-4 lg:mt-16"
          >
            <div className="qin-chamfer bg-[#100508]/95 p-7 shadow-[0_18px_48px_rgba(0,0,0,0.6),0_0_24px_rgba(217,20,36,0.14)] backdrop-blur-sm">
              <p className="text-xs font-medium tracking-[0.18em] text-[#E6B84C]">
                Guiding Principle
              </p>
              <blockquote className="mt-4 font-display text-xl leading-snug text-[#F7F3EA]">
                &ldquo;Keep Learning, Keep Creating, Keep Growing.&rdquo;
              </blockquote>
              <div className="my-5 h-px w-14 bg-gradient-to-r from-[#FF2436] to-[#E6B84C]" />
              <p className="text-sm leading-relaxed text-[#C7BDB0]">
                Every discipline begins with patience, sharp observation, and the courage
                to refine each detail until the message speaks effortlessly.
              </p>
            </div>
            <QinFrame cut={14} diamonds rails />
          </motion.aside>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-[#E11D2E]/30 pt-10 md:grid-cols-4 md:gap-8"
        >
          {IMPERIAL_METRICS.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="font-mono-tabular font-display text-3xl font-bold text-[#FFE07D] md:text-4xl">
                {item.value}
              </span>
              <span className="text-sm font-semibold text-[#F7F3EA]">{item.label}</span>
              <span className="text-xs text-[#B8AEA1]">{item.detail}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
