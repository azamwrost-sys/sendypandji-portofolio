import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Mail, Phone, X, Youtube } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/portfolio';
import { BrandMark, QinFrame } from './ImperialDecor';

type LegalKey = keyof typeof LEGAL_DOCUMENTS;

export const Footer: React.FC = () => {
  const [legalKey, setLegalKey] = useState<LegalKey | null>(null);

  useEffect(() => {
    if (!legalKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalKey(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [legalKey]);

  const activeDoc = legalKey ? LEGAL_DOCUMENTS[legalKey] : null;

  return (
    <footer className="relative z-20 border-t border-[#E11D2E]/35 bg-[#040102]">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10">
        {/* Top Row: Left Brand Mark, Right Social Icons (matches 4_66c970f3.pdf) */}
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Scroll back to top"
          >
            <BrandMark />
          </a>

          <div className="flex items-center gap-5">
            <a
              href="https://instagram.com/yns_yanoss.9"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#C7BDB0] transition-colors hover:text-[#FFE07D]"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://wa.me/628895798536"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-[#C7BDB0] transition-colors hover:text-[#FFE07D]"
            >
              <Phone className="h-5 w-5" />
            </a>
            <a
              href="mailto:sendypandjiprasetyo@Gmail.com"
              aria-label="Email"
              className="text-[#C7BDB0] transition-colors hover:text-[#FFE07D]"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-[#C7BDB0] transition-colors hover:text-[#FFE07D]"
            >
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Crisp crimson-gold hairline divider */}
        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-[#FF2436]/55 to-transparent" />

        {/* Bottom Row: Copyright & Legal Links */}
        <div className="flex flex-col items-center justify-center gap-4 text-xs text-[#A89E91] sm:flex-row sm:gap-6">
          <span>© 2026 Sendy Pandji Prasetyo. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalKey('privacy')}
              className="cursor-pointer underline decoration-[#A89E91]/40 underline-offset-4 transition-colors hover:text-[#FFE07D] hover:decoration-[#FF2436]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalKey('terms')}
              className="cursor-pointer underline decoration-[#A89E91]/40 underline-offset-4 transition-colors hover:text-[#FFE07D] hover:decoration-[#FF2436]"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setLegalKey('cookies')}
              className="cursor-pointer underline decoration-[#A89E91]/40 underline-offset-4 transition-colors hover:text-[#FFE07D] hover:decoration-[#FF2436]"
            >
              Cookies Settings
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            key="legal-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalKey(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#040102]/88 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="group relative w-full max-w-lg"
            >
              <div className="qin-chamfer relative bg-[#100508] p-8 shadow-[0_24px_75px_rgba(0,0,0,0.9),0_0_24px_rgba(217,20,36,0.2)]">
                <button
                  type="button"
                  onClick={() => setLegalKey(null)}
                  aria-label="Close legal notice"
                  className="absolute top-4 right-4 z-30 inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#E11D2E]/40 text-[#F7F3EA] hover:border-[#FF2436] hover:text-[#FFE07D]"
                >
                  <X className="h-4 w-4" />
                </button>
                <p className="text-xs font-medium tracking-[0.16em] text-[#E6B84C]">
                  {activeDoc.updated}
                </p>
                <h3
                  id="legal-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#F7F3EA]"
                >
                  {activeDoc.title}
                </h3>
                <div className="my-4 h-px w-14 bg-gradient-to-r from-[#FF2436] to-[#E6B84C]" />
                <div className="space-y-3 text-sm leading-relaxed text-[#D8CFC3]">
                  {activeDoc.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
              <QinFrame cut={14} diamonds rails active />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
