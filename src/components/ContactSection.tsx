import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Instagram, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_CHANNELS, ContactChannel } from '../data/portfolio';
import { QinFrame } from './ImperialDecor';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNotify }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (channel: ContactChannel, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(channel.value);
    } catch {
      // Clipboard fallback
    }
    setCopiedId(channel.id);
    onNotify(`Copied ${channel.label}: ${channel.value}`);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section
      id="contact"
      className="relative z-20 bg-[#050203] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Chamfered Obsidian & Fierce Crimson Container with Qin Shi Huang Laser Frame */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="group relative"
        >
          <div className="qin-chamfer relative overflow-hidden bg-gradient-to-r from-[#45060E] via-[#190408] to-[#0A0204] p-8 shadow-[0_24px_75px_rgba(0,0,0,0.8),0_0_32px_rgba(217,20,36,0.18)] md:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF2436]/22 blur-3xl"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <p className="font-mono-tabular text-xs font-semibold tracking-[0.2em] text-[#E6B84C]">
                  07 · CONTACT
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.95rem,3.6vw,3rem)] leading-[1.12] font-bold tracking-[0.01em] text-[#F7F3EA] [text-wrap:balance]">
                  Let&apos;s discuss or collaborate with good manners.
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#C7BDB0]">
                  Open to feedback on works, learning discussions, or simple design
                  projects.
                </p>
              </div>

              {/* Right Stacked Channel Rows matching contact.jpg */}
              <div className="flex flex-col gap-3.5 lg:col-span-5">
                {CONTACT_CHANNELS.map((channel) => {
                  if (channel.type === 'instagram') {
                    return (
                      <a
                        key={channel.id}
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/ch relative block"
                      >
                        <div className="qin-chamfer-sm flex items-center justify-between gap-4 bg-[#0E0406]/90 px-5 py-3.5 transition-colors group-hover/ch:bg-[#1B060B]">
                          <div className="flex items-center gap-2.5 text-sm">
                            <Instagram
                              className="h-4 w-4 text-[#E6B84C]"
                              aria-hidden="true"
                            />
                            <span className="font-medium text-[#E6B84C]">
                              {channel.label}
                            </span>
                            <span aria-hidden="true" className="text-[#FF2436]/60">
                              ·
                            </span>
                            <span className="font-semibold text-[#F7F3EA]">
                              {channel.value}
                            </span>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A89E91] transition-transform group-hover/ch:translate-x-0.5 group-hover/ch:-translate-y-0.5 group-hover/ch:text-[#FFE07D]" />
                        </div>
                        <QinFrame cut={10} diamonds={false} rails={false} />
                      </a>
                    );
                  }

                  const isEmail = channel.type === 'email';
                  return (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={isEmail ? undefined : '_blank'}
                      rel={isEmail ? undefined : 'noopener noreferrer'}
                      className="group/ch relative block"
                    >
                      <div className="qin-chamfer-sm flex items-center justify-between gap-4 bg-[#0E0406]/90 p-4 transition-colors duration-200 group-hover/ch:bg-[#1B060B]">
                        <div className="flex min-w-0 items-center gap-4">
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center ${
                              isEmail
                                ? 'bg-[#E6B84C] text-[#050203]'
                                : 'bg-[#1D7F5A] text-white'
                            }`}
                          >
                            {isEmail ? (
                              <Mail className="h-5 w-5" aria-hidden="true" />
                            ) : (
                              <MessageCircle className="h-5 w-5" aria-hidden="true" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#E6B84C]">
                              {channel.label}
                            </p>
                            <p className="truncate text-sm font-bold text-[#F7F3EA]">
                              {channel.value}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => handleCopy(channel, e)}
                            aria-label={`Copy ${channel.label}`}
                            className="border border-[#E11D2E]/35 px-2 py-1 text-[11px] font-medium text-[#C7BDB0] transition-colors hover:border-[#FF2436] hover:text-[#FFE07D]"
                          >
                            {copiedId === channel.id ? (
                              <Check className="h-3.5 w-3.5 text-[#FFE07D]" />
                            ) : (
                              'Copy'
                            )}
                          </button>
                          <ArrowUpRight className="h-4 w-4 text-[#A89E91] transition-transform group-hover/ch:translate-x-0.5 group-hover/ch:-translate-y-0.5 group-hover/ch:text-[#FFE07D]" />
                        </div>
                      </div>
                      <QinFrame cut={10} diamonds={false} rails={false} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
          <QinFrame cut={14} diamonds rails />
        </motion.div>
      </div>
    </section>
  );
};
