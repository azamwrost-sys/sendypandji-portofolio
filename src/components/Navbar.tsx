import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './ImperialDecor';

const NAV_LINKS = [
  { label: 'Works', href: '#works' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Story', href: '#story' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#E11D2E]/30 bg-[#050203]/92 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.7)]'
          : 'border-b border-transparent bg-[#050203]/70 backdrop-blur-sm'
      }`}
    >
      {/* Top Scroll Progress Line */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#FF2436] via-[#E6B84C] to-[#FFE07D] shadow-[0_0_10px_rgba(255,36,54,0.65)]"
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:h-[72px] md:px-10">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Sendy Pandji Prasetyo Home"
          className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF2436]"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF2436] ${
                  isActive ? 'text-[#FFE07D]' : 'text-[#C7BDB0] hover:text-[#F7F3EA]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-px origin-left bg-gradient-to-r from-[#FF2436] to-[#FFE07D] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Contact button (matching boxed contrast style in ref navbar) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('#contact')}
            className="hidden cursor-pointer border border-[#FF2436]/80 bg-[#B80F1E] px-5 py-2 text-sm font-semibold text-[#F7F3EA] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#FFE07D] hover:bg-[#D91424] hover:shadow-[0_0_22px_rgba(255,36,54,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D] md:inline-flex"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E11D2E]/40 text-[#F7F3EA] transition-colors hover:border-[#FF2436] hover:text-[#FFE07D] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="border-t border-[#E11D2E]/30 bg-[#070204]/98 px-6 py-5 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="border-b border-[#E11D2E]/15 py-2.5 text-base font-medium text-[#F7F3EA] transition-colors hover:text-[#FFE07D]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('#contact')}
                className="mt-2 w-full border border-[#FF2436]/80 bg-[#B80F1E] px-5 py-3 text-center text-sm font-semibold text-[#F7F3EA]"
              >
                Contact
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
