import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface ContactSectionProps {
  onNavigateHome?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigateHome }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE_DATA.email}`;
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-24 sm:pt-32 pb-12 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto border-t border-[#141413]/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20"
      >
        {/* Left: Closing Statement & Primary Email CTA */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <p className="text-[13px] font-medium text-[#5C5B57]">
              Let&apos;s Collaborate
            </p>
            <h2
              id="contact-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#141413] [text-wrap:balance]"
            >
              Have a brand waiting to find its voice?
            </h2>
            <p className="text-base sm:text-lg text-[#5C5B57] max-w-xl leading-relaxed pt-2">
              {PROFILE_DATA.availabilityNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#141413] text-[#fcfcfa] text-sm font-medium hover:bg-[#2c2c2a] transition-colors max-w-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141413]"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span className="truncate">Send an Email · {PROFILE_DATA.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#141413]/20 hover:border-[#141413] text-sm font-medium text-[#141413] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#059669]" />
                  <span>Copied {PROFILE_DATA.email}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{PROFILE_DATA.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Minimal Contact Information & Social Links */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pl-8">
          <div className="space-y-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
                Location &amp; Availability
              </div>
              <p className="text-sm sm:text-base text-[#141413]">
                {PROFILE_DATA.location}
              </p>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-3">
                Connect Online
              </div>
              <ul className="divide-y divide-[#141413]/10 border-y border-[#141413]/10">
                {PROFILE_DATA.socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group py-3 flex items-center justify-between text-sm text-[#141413] hover:pl-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] rounded"
                    >
                      <span className="font-medium">{social.label}</span>
                      <span className="flex items-center gap-2 text-[#5C5B57] group-hover:text-[#141413] transition-colors">
                        <span>{social.handle}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quiet Editorial Copyright Footer */}
      <div className="pt-8 border-t border-[#141413]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C5B57]">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE_DATA.brandWordmark} · {PROFILE_DATA.roleTitle}
        </p>
        {onNavigateHome && (
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[#141413] transition-colors cursor-pointer"
          >
            Back to Top ↑
          </button>
        )}
      </div>
    </footer>
  );
};
