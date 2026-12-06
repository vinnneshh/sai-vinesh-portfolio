import React from 'react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface SpecialtyBadgeProps {
  project: ProjectCaseStudy;
  floatVariant: 'a' | 'b' | 'c';
  onSelect: (slug: string) => void;
}

const renderShapeIllustration = (shape: ProjectCaseStudy['badgeShape']) => {
  switch (shape) {
    case 'scallop':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path
            d="M4 18C7.5 11.5 12.8 8.5 18 8.5C23.2 8.5 28.5 11.5 32 18C28.5 24.5 23.2 27.5 18 27.5C12.8 27.5 7.5 24.5 4 18Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18" r="4" fill="currentColor" />
        </svg>
      );
    case 'pebble':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
          <rect x="6" y="16" width="8" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <rect x="15" y="9" width="8" height="21" rx="1.5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2" />
          <rect x="24" y="13" width="6" height="17" rx="1.5" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'starburst':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path
            d="M8 21L21 10V26L8 21Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M25 14C27 15.8 27 20.2 25 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M28.5 11.5C31.5 14.8 31.5 21.2 28.5 24.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'ticket':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path
            d="M18 6L29 12V24L18 30L7 24V12L18 6Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M18 18L29 12M18 18L7 12M18 18V30" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="10" stroke="currentColor" strokeWidth="1.9" />
          <ellipse cx="18" cy="18" rx="14" ry="5.5" transform="rotate(-28 18 18)" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="18" r="2.6" fill="currentColor" />
        </svg>
      );
  }
};

const getBadgeShapeClasses = (shape: ProjectCaseStudy['badgeShape']) => {
  switch (shape) {
    case 'scallop':
      return 'rounded-[22px] border-2 border-dashed';
    case 'pebble':
      return 'rounded-tl-[26px] rounded-tr-[12px] rounded-br-[28px] rounded-bl-[14px] border';
    case 'starburst':
      return 'rounded-[10px] border-2';
    case 'ticket':
      return 'rounded-[4px] border';
    case 'orbit':
      return 'rounded-full border';
  }
};

export const SpecialtyBadge: React.FC<SpecialtyBadgeProps> = ({
  project,
  floatVariant,
  onSelect,
}) => {
  const floatClass =
    floatVariant === 'a'
      ? 'animate-badge-a'
      : floatVariant === 'b'
      ? 'animate-badge-b'
      : 'animate-badge-c';

  return (
    <div className={floatClass}>
      <button
        type="button"
        onClick={() => onSelect(project.slug)}
        style={{
          backgroundColor: project.accentSoftBg,
          borderColor: project.accentColor,
          color: project.accentColor,
        }}
        className={`group relative flex items-center gap-3 px-4 py-2.5 text-left transition-all duration-200 ease-out hover:scale-105 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141413] cursor-pointer ${getBadgeShapeClasses(
          project.badgeShape
        )}`}
        aria-label={`Open ${project.title}`}
      >
        <div className="transition-transform duration-200 group-hover:rotate-6">
          {renderShapeIllustration(project.badgeShape)}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase opacity-85 whitespace-nowrap">
            <span className="tabular-nums">{project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.badgeShortTitle}</span>
          </div>
          <div className="text-[13px] font-bold text-[#141413] leading-tight whitespace-nowrap">
            {project.badgeDiscipline}
          </div>
        </div>

        {/* Clickable indication revealed on hover */}
        <span
          className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded bg-[#141413] text-[#fcfcfa] text-[10px] font-medium whitespace-nowrap opacity-0 translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0 shadow-sm"
          aria-hidden="true"
        >
          Open case study →
        </span>
      </button>
    </div>
  );
};
