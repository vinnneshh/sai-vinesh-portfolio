import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrainLogo } from './BrainLogo';
import { PROFILE_DATA } from '../data/portfolioData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, sectionId?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Resume', sectionId: 'resume' },
  { label: 'Feedback', sectionId: 'feedback' },
  { label: 'Contact', sectionId: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate('/', sectionId);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#fcfcfa]/90 backdrop-blur-md border-b border-[#141413]/8'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Mark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/');
            }}
            className="flex items-center gap-2.5 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] rounded-md"
            aria-label="Return to portfolio home"
          >
            <BrainLogo className="w-8 h-8 md:w-9 md:h-9 transition-transform duration-300 group-hover:scale-105" />
            <span className="text-[15px] font-semibold tracking-tight text-[#141413]">
              {PROFILE_DATA.brandWordmark}
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#5C5B57]"
          >
            {NAV_ITEMS.map((item) => {
              const isProjectsRoute =
                item.sectionId === 'projects' && currentPath.startsWith('/projects/');
              return (
                <a
                  key={item.sectionId}
                  href={`/#${item.sectionId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.sectionId);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#141413] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] rounded-sm ${
                    isProjectsRoute ? 'text-[#141413]' : ''
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] bg-[#141413] transition-all duration-200 ${
                      isProjectsRoute ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (Desktop) & Hamburger Toggle (Mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-[13px] font-medium text-[#fcfcfa] bg-[#141413] rounded-full hover:bg-[#2c2c2a] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141413]"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden relative w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-full hover:bg-[#141413]/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-5 h-[1.75px] bg-[#141413] block origin-center"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-5 h-[1.75px] bg-[#141413] block origin-center"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Sliding Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 md:hidden bg-[#fcfcfa] pt-24 px-6 pb-10 flex flex-col justify-between"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.sectionId}
                  href={`/#${item.sectionId}`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.04, duration: 0.25 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.sectionId);
                  }}
                  className="py-3.5 text-3xl font-semibold tracking-tight text-[#141413] border-b border-[#141413]/8 flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-sm font-normal text-[#5C5B57] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="pt-8 border-t border-[#141413]/10 space-y-3">
              <p className="text-sm text-[#5C5B57]">{PROFILE_DATA.roleTitle}</p>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-block text-base font-medium text-[#141413] underline underline-offset-4"
              >
                {PROFILE_DATA.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
