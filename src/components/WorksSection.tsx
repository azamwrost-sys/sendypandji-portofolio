import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderOpen,
  Play,
  X,
} from 'lucide-react';
import {
  ARC_ITEMS,
  ENGLISH_VLOGS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import { QinFrame, ResilientImage } from './ImperialDecor';

const FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'IT',
  'EN',
  'DEEN',
  'Independent',
];

type FilterTab = (typeof FILTERS)[number];

export const WorksSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterTab>('All');
  const [isLoading, setIsLoading] = useState(false);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : filter === 'EN'
      ? []
      : PROJECTS.filter((p) => p.category === filter);

  const handleFilterChange = (next: FilterTab) => {
    if (next === filter) return;
    setIsLoading(true);
    setFilter(next);
    window.setTimeout(() => setIsLoading(false), 180);
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight') handleNavigate(1);
      if (e.key === 'ArrowLeft') handleNavigate(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  });

  const handleNavigate = (dir: number) => {
    if (!selected) return;
    const list = visibleProjects.length > 0 ? visibleProjects : PROJECTS;
    const idx = list.findIndex((p) => p.id === selected.id);
    const nextIdx = (idx + dir + list.length) % list.length;
    setSelected(list[nextIdx]);
  };

  const gridColsClass =
    filter === 'All'
      ? 'md:grid-cols-2 lg:grid-cols-4'
      : filter === 'IT'
      ? 'md:grid-cols-2'
      : 'md:grid-cols-2 lg:grid-cols-2';

  return (
    <section
      id="works"
      className="relative z-20 overflow-hidden bg-[#080204] py-24 md:py-28"
    >
      {/* Ambient Fierce Crimson & Armor Gold Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_15%,rgba(217,20,36,0.24)_0%,transparent_48%),radial-gradient(ellipse_at_88%_75%,rgba(230,184,76,0.08)_0%,transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Header Row: Kicker + Heading left, Filter buttons right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.2em] text-[#E6B84C]">
              02 · WORK COLLECTION
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.95rem)] leading-[1.12] font-bold tracking-[0.01em] text-[#F7F3EA] [text-wrap:balance]">
              Cross-disciplinary learning outcomes.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter work collection"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleFilterChange(cat)}
                  className={`cursor-pointer rounded-xl border px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D] ${
                    active
                      ? 'border-[#FFE07D] bg-[#E6B84C] text-[#050203] shadow-[0_0_22px_rgba(230,184,76,0.35)]'
                      : 'border-[#E11D2E]/30 bg-[#120508] text-[#EDE6D8] hover:border-[#FF2436] hover:text-[#FFE07D]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Loading State */}
        {isLoading ? (
          <div
            aria-busy="true"
            aria-label="Loading work collection"
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            {[0, 1].map((idx) => (
              <div key={idx} className="relative">
                <div className="qin-chamfer overflow-hidden bg-[#100508]">
                  <div className="aspect-[16/10] w-full animate-pulse bg-[#1D080D]" />
                  <div className="space-y-3 p-6">
                    <div className="h-3 w-28 animate-pulse rounded bg-[#280C13]" />
                    <div className="h-6 w-2/3 animate-pulse rounded bg-[#280C13]" />
                    <div className="h-4 w-full animate-pulse rounded bg-[#1D080D]" />
                  </div>
                </div>
                <QinFrame cut={14} diamonds rails={false} />
              </div>
            ))}
          </div>
        ) : filter === 'EN' ? (
          /* EN Tab — 8 English Vlog Recordings matching b inggris.jpg */
          <motion.div
            key="en-vlogs"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="group relative mt-10"
          >
            <div className="qin-chamfer bg-[#100508] p-6 shadow-[0_18px_48px_rgba(0,0,0,0.65)] md:p-8">
              <div className="flex flex-col gap-2 border-b border-[#E11D2E]/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#E6B84C]">
                    EN · English Vlog Archive
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#F7F3EA]">
                    8 English Vlog Recordings
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#C7BDB0]">
                  Direct Google Drive links
                </span>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {ENGLISH_VLOGS.map((vlog) => (
                  <a
                    key={vlog.unit}
                    href={vlog.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/item relative block transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D]"
                  >
                    <div
                      className={`qin-chamfer-sm flex items-center justify-between gap-4 p-4 transition-colors ${
                        vlog.highlighted
                          ? 'bg-[#28060C] shadow-[0_0_24px_rgba(255,36,54,0.28)]'
                          : 'bg-[#0B0305] group-hover/item:bg-[#19060B]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center transition-colors ${
                            vlog.highlighted
                              ? 'bg-[#E6B84C] text-[#050203]'
                              : 'bg-[#4E0710] text-[#FFE07D] group-hover/item:bg-[#7A0B18]'
                          }`}
                        >
                          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-semibold text-[#F7F3EA]">{vlog.unit}</p>
                          <p className="font-mono-tabular text-xs text-[#C7BDB0]">
                            {vlog.size}
                          </p>
                        </div>
                      </div>
                      <ExternalLink
                        className={`h-4 w-4 shrink-0 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 ${
                          vlog.highlighted ? 'text-[#FFE07D]' : 'text-[#A89E91] group-hover/item:text-[#FF2436]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <QinFrame cut={10} diamonds={false} rails active={Boolean(vlog.highlighted)} />
                  </a>
                ))}
              </div>
            </div>
            <QinFrame cut={14} diamonds rails />
          </motion.div>
        ) : (
          <>
            {/* Cards Grid (All: 4-col like buat kyk gini 1.jpg | IT: 2-col large | DEEN/Independent: crisp focused card) */}
            <motion.div layout className={`mt-10 grid gap-6 ${gridColsClass}`}>
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => setSelected(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelected(project);
                      }
                    }}
                    className={`group relative flex cursor-pointer flex-col transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D] ${
                      filter === 'DEEN' || filter === 'Independent'
                        ? 'max-w-xl'
                        : ''
                    }`}
                  >
                    <div className="qin-chamfer flex h-full flex-col overflow-hidden bg-[#100508] shadow-[0_18px_48px_rgba(0,0,0,0.65)] transition-shadow duration-300 group-hover:shadow-[0_24px_64px_rgba(0,0,0,0.85),0_0_28px_rgba(255,36,54,0.22)]">
                      {/* Original Unaltered Artwork */}
                      <div
                        className={`relative aspect-[16/10] w-full overflow-hidden ${
                          project.id === 'arc-01-16'
                            ? 'flex items-center justify-center bg-white p-1.5'
                            : project.imageFit === 'contain'
                            ? 'flex items-center justify-center bg-[#18070B] p-3'
                            : 'bg-[#080204]'
                        }`}
                      >
                        <ResilientImage
                          src={project.image}
                          alt={project.title}
                          titleFallback={project.title}
                          className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                            project.imageFit === 'contain'
                              ? 'object-contain'
                              : 'object-cover object-center'
                          }`}
                        />
                      </div>

                      {/* Card Copy */}
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#E6B84C]">
                          <span>{project.category}</span>
                          <span aria-hidden="true" className="text-[#FF2436]/75">
                            ·
                          </span>
                          <span className="text-[#FFE07D]/90">{project.subcategory}</span>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-bold tracking-[0.01em] text-[#F7F3EA] transition-colors group-hover:text-[#FFE07D]">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#C7BDB0]">
                          {project.shortDescription}
                        </p>

                        <div className="mt-5 pt-2">
                          {project.ctaStyle === 'gold-folder' ? (
                            <span className="inline-flex items-center gap-2 bg-[#E6B84C] px-4 py-2 text-xs font-bold text-[#050203] transition-colors group-hover:bg-[#FFE07D]">
                              <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{project.ctaLabel}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFE07D]">
                              <span>{project.ctaLabel}</span>
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <QinFrame cut={14} diamonds rails />
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* IT Tab Extra Section — ARC 05–16 Grid matching buat kyk gini 2.jpg */}
            {filter === 'IT' && (
              <motion.div
                key="arc-05-16-grid"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {ARC_ITEMS.map((arc) => (
                  <a
                    key={arc.code}
                    href={arc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D]"
                  >
                    <div className="qin-chamfer-sm flex h-full flex-col justify-between bg-[#100508] p-5 transition-colors duration-200 group-hover:bg-[#1B060B]">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono-tabular font-display text-lg font-bold text-[#E6B84C]">
                          {arc.code}
                        </span>
                        <ExternalLink
                          className="h-4 w-4 text-[#A89E91] transition-colors group-hover:text-[#FF2436]"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-4">
                        <p className="text-sm font-bold text-[#F7F3EA]">{arc.title}</p>
                        <p className="mt-0.5 text-xs text-[#C7BDB0]">{arc.month}</p>
                      </div>
                    </div>
                    <QinFrame cut={10} diamonds={false} rails />
                  </a>
                ))}
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* Fullscreen Detail Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="work-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#040102]/94 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="group relative w-full max-w-5xl"
            >
              <div className="qin-chamfer grid overflow-hidden bg-[#0E0407] shadow-[0_32px_90px_rgba(0,0,0,0.92),0_0_32px_rgba(217,20,36,0.22)] md:grid-cols-12">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#E11D2E]/50 bg-[#050203]/90 text-[#F7F3EA] transition-colors hover:border-[#FF2436] hover:text-[#FFE07D]"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-[#18070B] p-6 md:col-span-7 md:min-h-[460px]">
                  <ResilientImage
                    src={selected.image}
                    alt={selected.title}
                    titleFallback={selected.title}
                    className="max-h-[480px] w-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-between p-7 md:col-span-5 md:p-9">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E6B84C]">
                      <span>{selected.category}</span>
                      <span aria-hidden="true" className="text-[#FF2436]/60">
                        ·
                      </span>
                      <span>{selected.subcategory}</span>
                      <span aria-hidden="true" className="text-[#FF2436]/60">
                        ·
                      </span>
                      <span className="font-mono-tabular text-[#C7BDB0]">
                        {selected.year}
                      </span>
                    </div>

                    <h3
                      id="lightbox-title"
                      className="mt-3 font-display text-2xl font-bold leading-snug text-[#F7F3EA]"
                    >
                      {selected.title}
                    </h3>

                    <div className="my-5 h-px w-16 bg-gradient-to-r from-[#FF2436] to-[#E6B84C]" />

                    <p className="text-sm leading-[1.75] text-[#D8CFC3]">
                      {selected.fullStory}
                    </p>

                    <dl className="mt-6 space-y-2.5 border-t border-[#E11D2E]/20 pt-5 text-xs">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#A89E91]">Role</dt>
                        <dd className="text-right font-medium text-[#F7F3EA]">
                          {selected.role}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#A89E91]">Deliverables</dt>
                        <dd className="text-right font-medium text-[#F7F3EA]">
                          {selected.deliverables}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#A89E91]">Tools</dt>
                        <dd className="text-right font-medium text-[#FFE07D]">
                          {selected.tools.join(' · ')}
                        </dd>
                      </div>
                    </dl>

                    {selected.externalUrl && (
                      <a
                        href={selected.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-[#FF2436]/85 bg-[#B80F1E] px-5 py-2.5 text-xs font-semibold text-[#F7F3EA] transition-colors hover:border-[#FFE07D] hover:bg-[#D91424]"
                      >
                        <span>Open Google Drive Folder</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#E11D2E]/20 pt-4">
                    <button
                      type="button"
                      onClick={() => handleNavigate(-1)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#C7BDB0] transition-colors hover:text-[#FFE07D]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavigate(1)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#C7BDB0] transition-colors hover:text-[#FFE07D]"
                    >
                      <span>Next Work</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              <QinFrame cut={14} diamonds rails active />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
