import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { ImperialDivider, MeanderCorners } from './ImperialDecor';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative z-20 bg-[#080204] py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#E6B84C]">
            Disciplines &amp; Mastery
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold tracking-[0.04em] text-[#F7F3EA]">
            Skills &amp; Craft
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#C7BDB0]">
            Core creative and technical foundations I continuously sharpen across design
            and interactive web projects.
          </p>
          <ImperialDivider className="mx-auto mt-7 max-w-xs" />
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative border border-[#E11D2E]/25 bg-[#100508] p-7 transition-all duration-300 hover:border-[#FF2436]/75 hover:shadow-[0_16px_42px_rgba(0,0,0,0.75),0_0_24px_rgba(255,36,54,0.16)]"
            >
              <MeanderCorners
                size={12}
                className="text-[#FF2436]/0 transition-colors duration-300 group-hover:text-[#FF2436]/80"
              />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-[0.02em] text-[#F7F3EA]">
                    {skill.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#E6B84C]">
                    {skill.subtitle}
                  </p>
                </div>
                <span className="font-mono-tabular text-lg font-semibold text-[#FFE07D]">
                  {skill.proficiency}%
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#C7BDB0]">
                {skill.description}
              </p>

              {/* Compositor-only crimson-to-gold progress bar */}
              <div className="mt-6 h-1.5 w-full overflow-hidden bg-[#22090E]">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: skill.proficiency / 100 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.15 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#FF2436] via-[#D91424] to-[#E6B84C] shadow-[0_0_10px_rgba(255,36,54,0.5)]"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#B8AEA1]">
                {skill.tools.map((tool, tIdx) => (
                  <React.Fragment key={tool}>
                    <span>{tool}</span>
                    {tIdx < skill.tools.length - 1 && (
                      <span aria-hidden="true" className="text-[#FF2436]/60">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
