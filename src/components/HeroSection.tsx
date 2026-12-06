import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import {
  HERO_SCATTERED_TERMS,
  PROFILE_DATA,
  PROJECTS,
} from '../data/portfolioData';
import { SpecialtyBadge } from './SpecialtyBadges';

interface HeroSectionProps {
  onOpenProject: (slug: string) => void;
  onScrollToProjects: () => void;
}

const BADGE_POSITIONS: {
  desktopClass: string;
  floatVariant: 'a' | 'b' | 'c';
}[] = [
  { desktopClass: 'lg:left-[3%] lg:top-[13%]', floatVariant: 'a' },
  { desktopClass: 'lg:right-[3%] lg:top-[13%]', floatVariant: 'b' },
  { desktopClass: 'lg:left-[2.5%] lg:bottom-[16%]', floatVariant: 'c' },
  { desktopClass: 'lg:right-[3%] lg:bottom-[15%]', floatVariant: 'a' },
  { desktopClass: 'lg:left-[22%] lg:bottom-[10%]', floatVariant: 'b' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenProject,
  onScrollToProjects,
}) => {
  const topTerms = HERO_SCATTERED_TERMS.filter((t) => t.area === 'top');
  const bottomTerms = HERO_SCATTERED_TERMS.filter((t) => t.area === 'bottom');
  const statementChars = Array.from(PROFILE_DATA.heroStatement);
  const heroBadgeProjects = PROJECTS.slice(0, 5);

  return (
    <section
      id="home"
      aria-label="Brand strategist introduction"
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-8 px-5 sm:px-8 lg:px-12 overflow-hidden bg-[#fcfcfa]"
    >
      {/* Desktop: Interactive Specialty Badges positioned in outer perimeter without disturbing the central typography */}
      <div className="hidden lg:block pointer-events-none absolute inset-0 max-w-[1440px] mx-auto">
        {heroBadgeProjects.map((project, idx) => {
          const pos = BADGE_POSITIONS[idx];
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.45 + idx * 0.08,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`pointer-events-auto absolute z-20 ${pos.desktopClass}`}
            >
              <SpecialtyBadge
                project={project}
                floatVariant={pos.floatVariant}
                onSelect={onOpenProject}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Main Typography-Led Composition */}
      <div className="relative flex-1 flex items-center justify-center w-full max-w-[1380px] mx-auto my-auto py-6">
        {/* Desktop Scattered Composition — Organic "spilled" arrangement */}
        <div className="hidden md:block relative w-full h-[560px] lg:h-[610px]">
          {HERO_SCATTERED_TERMS.map((term, index) => (
            <motion.span
              key={term.label}
              initial={{ opacity: 0, y: term.area === 'top' ? 10 : -10, rotate: term.rotateDeg }}
              animate={{ opacity: 1, y: 0, rotate: term.rotateDeg }}
              transition={{
                delay: 0.12 + index * 0.035,
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                y: -3,
                rotate: 0,
                transition: { duration: 0.18 },
              }}
              className={`absolute select-none font-[var(--font-display)] uppercase transition-colors duration-200 hover:text-[#141413] ${term.desktopPositionClass} ${term.sizeClass} ${term.weightClass} ${term.opacityClass}`}
            >
              {term.label}
            </motion.span>
          ))}

          {/* Central Oversized Pixel-Animated Statement */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-full max-w-[1260px] text-center px-4"
          >
            <h1 className="font-[var(--font-pixel)] text-[clamp(2.85rem,6.5vw,6.25rem)] font-bold uppercase tracking-[-0.02em] leading-[1.02] text-[#141413] inline-flex flex-wrap items-center justify-center">
              <span className="inline-flex flex-wrap justify-center">
                {statementChars.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 + idx * 0.022,
                      duration: 0.18,
                      ease: 'linear',
                    }}
                    style={
                      char !== ' ' && idx % 4 === 1
                        ? { animationDelay: `${(idx * 0.35).toFixed(2)}s` }
                        : undefined
                    }
                    className={
                      char === ' '
                        ? 'w-[0.26em] inline-block'
                        : idx % 4 === 1
                        ? 'animate-pixel-step'
                        : 'inline-block'
                    }
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </span>
              {/* Larger megaphone positioned inline right beside K */}
              <motion.span
                role="img"
                aria-label="Megaphone"
                animate={{ rotate: [-5, 5, -5] }}
                transition={{
                  repeat: Infinity,
                  duration: 4.2,
                  ease: 'easeInOut',
                }}
                className="select-none inline-block ml-2.5 sm:ml-3.5 text-[0.9em] leading-none origin-bottom-left"
              >
                📢
              </motion.span>
            </h1>
          </motion.div>
        </div>

        {/* Mobile & Small Tablet Organic Spilled Scatter */}
        <div className="md:hidden w-full flex flex-col items-center gap-5 py-4">
          {/* Spilled Top Terms (smaller scale) */}
          <div className="w-full max-w-md flex flex-col gap-2.5 text-[#141413]/75 font-[var(--font-display)] uppercase">
            <div className="flex justify-end pr-8">
              <span className="text-[9px] font-semibold tracking-[0.11em] -rotate-2">
                {topTerms[0]?.label}
              </span>
            </div>
            <div className="flex justify-between items-center px-1">
              <span className="text-[8.5px] tracking-[0.09em] rotate-1">
                {topTerms[2]?.label}
              </span>
              <span className="text-[9px] font-medium tracking-[0.1em] -rotate-2">
                {topTerms[1]?.label}
              </span>
            </div>
            <div className="flex justify-center gap-6 pl-4">
              <span className="text-[9.5px] font-semibold tracking-[0.09em] -rotate-1">
                {topTerms[3]?.label}
              </span>
              <span className="text-[8.5px] tracking-[0.12em] rotate-3">
                {topTerms[4]?.label}
              </span>
            </div>
            <div className="flex justify-between items-end pt-0.5 px-2">
              <span className="text-[9px] font-medium tracking-[0.09em] -rotate-3">
                {topTerms[5]?.label}
              </span>
              <span className="text-[8.5px] tracking-[0.1em] translate-y-1">
                {topTerms[6]?.label}
              </span>
              <span className="text-[9px] font-semibold tracking-[0.09em] rotate-2">
                {topTerms[7]?.label}
              </span>
            </div>
          </div>

          {/* Central Oversized Pixel-Animated Statement */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-center py-4 px-2"
          >
            <h1 className="font-[var(--font-pixel)] text-[clamp(2.3rem,9.5vw,3.9rem)] font-bold uppercase tracking-[-0.02em] leading-[1.04] text-[#141413] inline-flex flex-wrap items-center justify-center">
              <span>{PROFILE_DATA.heroStatement}</span>
              <span
                role="img"
                aria-label="Megaphone"
                className="select-none inline-block ml-2 text-[0.9em] leading-none"
              >
                📢
              </span>
            </h1>
          </motion.div>

          {/* Spilled Bottom Terms (smaller scale) */}
          <div className="w-full max-w-md flex flex-col gap-2.5 text-[#141413]/75 font-[var(--font-display)] uppercase">
            <div className="flex justify-between px-3">
              <span className="text-[9px] font-medium tracking-[0.1em] rotate-2">
                {bottomTerms[0]?.label}
              </span>
              <span className="text-[9.5px] font-semibold tracking-[0.09em] -rotate-2">
                {bottomTerms[2]?.label}
              </span>
            </div>
            <div className="flex justify-around pl-4">
              <span className="text-[8.5px] tracking-[0.12em] -rotate-3">
                {bottomTerms[1]?.label}
              </span>
              <span className="text-[9px] font-medium tracking-[0.1em] rotate-2 translate-y-1">
                {bottomTerms[3]?.label}
              </span>
            </div>
          </div>

          {/* Mobile & Tablet Accessible 5 Specialty Badges */}
          <div className="w-full pt-4 lg:hidden">
            <p className="text-[11px] font-medium text-[#5C5B57] text-center mb-3">
              Explore the five brand case studies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {heroBadgeProjects.map((project, idx) => (
                <SpecialtyBadge
                  key={project.id}
                  project={project}
                  floatVariant={idx % 3 === 0 ? 'a' : idx % 3 === 1 ? 'b' : 'c'}
                  onSelect={onOpenProject}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tablet (md to lg) Accessible 5 Specialty Badges row */}
      <div className="hidden md:flex lg:hidden flex-wrap items-center justify-center gap-4 pb-6 z-20">
        {heroBadgeProjects.map((project, idx) => (
          <SpecialtyBadge
            key={project.id}
            project={project}
            floatVariant={idx % 3 === 0 ? 'a' : idx % 3 === 1 ? 'b' : 'c'}
            onSelect={onOpenProject}
          />
        ))}
      </div>

      {/* Minimal Footer Strip Inside Hero: Supporting Intro + Animated Scroll Arrow */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#141413]/8">
        <p className="text-[13px] sm:text-sm text-[#5C5B57] text-center sm:text-left max-w-md">
          {PROFILE_DATA.heroSubIntroduction}
        </p>

        <button
          type="button"
          onClick={onScrollToProjects}
          className="group inline-flex items-center gap-2.5 text-[13px] font-medium text-[#141413] hover:text-[#5C5B57] transition-colors py-2 px-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Selected Work</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[#141413]/20 group-hover:border-[#141413] transition-colors"
            aria-hidden="true"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </button>
      </div>
    </section>
  );
};
