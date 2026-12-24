import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Languages, Sparkles, Target } from 'lucide-react';
import { ImperialDivider, QinFrame } from './ImperialDecor';

const REFLECTION_PARAGRAPHS = [
  'My journey at HSI Boarding School began with very little knowledge of how to use a laptop. At first, I needed my friends’ help even to turn it on. Now, I am able to create my own portfolio. Learning IT has never been easy for me, and I still need guidance from my mentors and friends. Even though I often face difficulties, I continue to learn and refuse to give up. I hope to use these skills to earn an honest living and improve my parents’ lives.',
  'One of my biggest challenges was understanding the English instructions in the applications and tools I used. However, learning English at HSI Boarding School has helped me understand them better and become more independent when working on projects.',
  'I also learned how to use AI as a tool. At first, I thought using AI in IT classes was not allowed. I later understood that AI can support our work, but it should not replace our own effort or become something we depend on completely.',
  'Through my journey at HSI Boarding School, I have become more confident in exploring different tools for school assignments and personal projects, including using AI as a learning assistant.',
  'In the future, I hope to become someone who takes responsibility for the projects I create and uses AI wisely and responsibly.',
];

const REFLECTION_PILLARS = [
  {
    icon: Compass,
    label: 'Persistence',
    text: 'From asking help to turn on a laptop to building a personal web portfolio.',
  },
  {
    icon: Languages,
    label: 'English Fluency',
    text: 'Understanding software instructions independently through daily practice at HSI.',
  },
  {
    icon: Sparkles,
    label: 'Mindful AI Use',
    text: 'Treating AI as a supportive learning assistant without replacing real effort.',
  },
  {
    icon: Target,
    label: 'Future Goal',
    text: 'Taking full responsibility for my work to earn an honest living and honor my parents.',
  },
];

export const ReflectionSection: React.FC = () => {
  return (
    <section
      id="reflection"
      className="relative z-20 overflow-hidden bg-[#080204] py-24 md:py-28"
    >
      {/* Ambient crimson & armor-gold mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_25%,rgba(217,20,36,0.22)_0%,transparent_54%),radial-gradient(ellipse_at_85%_80%,rgba(230,184,76,0.08)_0%,transparent_48%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="font-mono-tabular text-xs font-semibold tracking-[0.2em] text-[#E6B84C]">
            05 · REFLECTION SECTION
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold tracking-[0.03em] text-[#F7F3EA]">
            My Learning Journey Reflection
          </h2>
          <ImperialDivider className="mx-auto mt-6 max-w-xs" />
        </motion.div>

        <div className="mt-12 grid gap-7 lg:grid-cols-12 lg:items-start">
          {/* Main Reflection Narrative framed with Qin Shi Huang crimson laser frame */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group relative lg:col-span-8"
          >
            <div className="qin-chamfer relative bg-gradient-to-b from-[#160509] via-[#100407] to-[#0A0204] p-7 shadow-[0_24px_65px_rgba(0,0,0,0.8)] md:p-10">
              <div className="space-y-5 text-[15px] leading-[1.82] text-[#E3DBD0] md:text-base">
                {REFLECTION_PARAGRAPHS.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === REFLECTION_PARAGRAPHS.length - 1
                        ? 'border-l-2 border-[#FF2436] pl-5 font-medium text-[#FFE07D]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <QinFrame cut={14} diamonds rails />
          </motion.article>

          {/* Right Key Pillars Table/Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {REFLECTION_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative"
                >
                  <div className="qin-chamfer-sm relative bg-[#100508] p-5 shadow-[0_14px_36px_rgba(0,0,0,0.65)] transition-colors duration-300 group-hover:bg-[#19060B]">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#4E0710] text-[#FFE07D] shadow-[0_0_14px_rgba(255,36,54,0.28)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold tracking-[0.04em] text-[#FFE07D]">
                          {pillar.label}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#C7BDB0]">
                          {pillar.text}
                        </p>
                      </div>
                    </div>
                  </div>
                  <QinFrame cut={10} diamonds={false} rails />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
