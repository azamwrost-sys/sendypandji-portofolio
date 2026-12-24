import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderOpen } from 'lucide-react';
import {
  DRIVE_ROOT_URL,
  PORTFOLIO_ASSETS,
  ROADMAP_PHASES,
} from '../data/portfolio';
import { QinFrame, ResilientImage } from './ImperialDecor';

export const RoadmapSection: React.FC = () => {
  return (
    <section
      id="roadmap"
      className="relative z-20 overflow-hidden border-t border-[#E11D2E]/30 bg-[#050203] py-24 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(217,20,36,0.22)_0%,transparent_52%),radial-gradient(ellipse_at_80%_80%,rgba(230,184,76,0.08)_0%,transparent_48%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Header Row matching section baru.jpg */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.2em] text-[#E6B84C]">
              04 · LEARNING ROADMAP
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[0.01em] text-[#F7F3EA]">
              4+1 Phases of ARC D.
            </h2>
          </div>

          <a
            href={DRIVE_ROOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#E11D2E]/40 bg-[#100508] px-4 py-2.5 text-xs font-semibold text-[#F7F3EA] whitespace-nowrap transition-colors hover:border-[#FF2436] hover:text-[#FFE07D]"
          >
            <span>Open ARC D roadmap</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* 5-Column Horizontal Phase Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {ROADMAP_PHASES.map((phase, idx) => (
            <motion.div
              key={phase.code}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className={`qin-chamfer flex h-full flex-col justify-between p-5 ${
                  phase.highlighted
                    ? 'bg-gradient-to-b from-[#4A0710] via-[#210408] to-[#0E0305] shadow-[0_18px_48px_rgba(217,20,36,0.35),0_0_24px_rgba(255,36,54,0.2)]'
                    : 'bg-[#100508]'
                }`}
              >
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#E6B84C]">
                    {phase.code}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#F7F3EA]">
                    {phase.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#C7BDB0]">{phase.range}</p>

                  <div className="my-4 h-px w-full bg-[#E11D2E]/20" />

                  <div className="space-y-3.5 text-xs leading-relaxed">
                    <div>
                      <p className="font-semibold text-[#E6B84C]">Output</p>
                      <p className="mt-1 text-[#DDD4C8]">{phase.output}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#E6B84C]">Outcome</p>
                      <p className="mt-1 text-[#C7BDB0]">{phase.outcome}</p>
                    </div>
                  </div>
                </div>

                {phase.url && (
                  <a
                    href={phase.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFE07D] transition-colors hover:text-[#F7F3EA]"
                  >
                    <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open folder</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
              <QinFrame cut={14} diamonds={Boolean(phase.highlighted)} rails active={Boolean(phase.highlighted)} />
            </motion.div>
          ))}
        </div>

        {/* Documentation Proof Wide Showcase Card matching section baru 2.jpg */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="group relative mt-10"
        >
          <div className="qin-chamfer grid items-center gap-8 bg-[#100508] p-6 shadow-[0_18px_48px_rgba(0,0,0,0.65)] md:grid-cols-12 md:p-9">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E6B84C]">
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
                <span>Documentation Proof · ARC01–04</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[#F7F3EA] md:text-3xl">
                Organized learning folder system locally &amp; on Drive.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#C7BDB0]">
                All assignment files are neatly grouped so they can be easily retrieved
                and referenced when assembling the final portfolio.
              </p>
            </div>

            <div className="overflow-hidden border border-[#E11D2E]/45 bg-white p-1.5 md:col-span-7">
              <ResilientImage
                src={PORTFOLIO_ASSETS.arcProof}
                alt="Sendy Pandji Prasetyo Google Drive ARC01-16 organized folder screenshot"
                titleFallback="ARC01-16 Google Drive Archive"
                className="aspect-[16/10] w-full object-contain object-center"
              />
            </div>
          </div>
          <QinFrame cut={14} diamonds rails />
        </motion.div>
      </div>
    </section>
  );
};
