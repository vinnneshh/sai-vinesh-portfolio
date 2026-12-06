import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROJECTS, ProjectCaseStudy } from '../data/portfolioData';

interface ProjectsGalleryProps {
  onOpenProject: (slug: string) => void;
  onCursorChange: (label: string | null) => void;
}

interface FloatingSpec {
  desktopPositionClass: string;
  aspectClass: string;
  baseRotate: number;
  hoverRotate: number;
  mobileLayoutClass: string;
  tabletLayoutClass: string;
}

const FLOATING_SPECS: FloatingSpec[] = [
  {
    desktopPositionClass: 'lg:left-[3%] lg:top-[5%] lg:w-[29%]',
    aspectClass: 'aspect-[906/707]',
    baseRotate: -2.5,
    hoverRotate: 0,
    mobileLayoutClass: 'w-[84%] mr-auto',
    tabletLayoutClass: 'md:col-span-6',
  },
  {
    desktopPositionClass: 'lg:left-[41%] lg:top-[3%] lg:w-[22%]',
    aspectClass: 'aspect-[866/942]',
    baseRotate: 2,
    hoverRotate: -0.5,
    mobileLayoutClass: 'w-[74%] ml-auto -mt-1',
    tabletLayoutClass: 'md:col-span-6 md:mt-10',
  },
  {
    desktopPositionClass: 'lg:left-[67%] lg:top-[18%] lg:w-[30%]',
    aspectClass: 'aspect-[1233/296]',
    baseRotate: -2.8,
    hoverRotate: 0,
    mobileLayoutClass: 'w-[92%] mr-auto my-2',
    tabletLayoutClass: 'md:col-span-7 md:-mt-2',
  },
  {
    desktopPositionClass: 'lg:left-[8%] lg:top-[48%] lg:w-[20%]',
    aspectClass: 'aspect-[697/867]',
    baseRotate: 2.5,
    hoverRotate: 0.5,
    mobileLayoutClass: 'w-[70%] ml-auto',
    tabletLayoutClass: 'md:col-span-5 md:mt-6',
  },
  {
    desktopPositionClass: 'lg:left-[39%] lg:top-[49%] lg:w-[25%]',
    aspectClass: 'aspect-[678/762]',
    baseRotate: -1.5,
    hoverRotate: 0.5,
    mobileLayoutClass: 'w-[78%] mr-auto',
    tabletLayoutClass: 'md:col-span-7 md:mt-4',
  },
  {
    desktopPositionClass: 'lg:left-[73%] lg:top-[50%] lg:w-[21%]',
    aspectClass: 'aspect-[4/5]',
    baseRotate: 3,
    hoverRotate: 0.5,
    mobileLayoutClass: 'w-[68%] ml-auto',
    tabletLayoutClass: 'md:col-span-5 md:mt-16',
  },
];

interface FloatingObjectProps {
  project: ProjectCaseStudy;
  spec: FloatingSpec;
  index: number;
  className: string;
  onOpenProject: (slug: string) => void;
  onCursorChange: (label: string | null) => void;
}

const FloatingObject: React.FC<FloatingObjectProps> = ({
  project,
  spec,
  index,
  className,
  onOpenProject,
  onCursorChange,
}) => {
  const [imgError, setImgError] = useState(false);
  const isIsolated = Boolean(project.isIsolatedObject);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: spec.baseRotate }}
      whileInView={{ opacity: 1, y: 0, rotate: spec.baseRotate }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        delay: index * 0.06,
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={
        isIsolated
          ? {
              y: -12,
              scale: 1.055,
              rotate: spec.hoverRotate,
              rotateX: 4,
              rotateY: index % 2 === 0 ? -5 : 5,
              transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
            }
          : {
              y: -8,
              scale: 1.035,
              rotate: spec.hoverRotate,
              transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
            }
      }
      style={isIsolated ? { perspective: 1100, transformStyle: 'preserve-3d' } : undefined}
      className={className}
    >
      <a
        href={`/projects/${project.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onCursorChange(null);
          onOpenProject(project.slug);
        }}
        onMouseEnter={() => onCursorChange('Explore')}
        onMouseLeave={() => onCursorChange(null)}
        aria-label={`Open ${project.title}`}
        className={
          isIsolated
            ? `group block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#141413] rounded-lg cursor-pointer md:cursor-none ${spec.aspectClass}`
            : `block w-full overflow-hidden rounded-xl shadow-[0_18px_42px_-18px_rgba(20,20,19,0.22)] hover:shadow-[0_28px_56px_-16px_rgba(20,20,19,0.3)] transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#141413] cursor-pointer md:cursor-none ${spec.aspectClass}`
        }
      >
        {!imgError ? (
          <img
            src={project.coverImage}
            alt={project.coverAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={
              isIsolated
                ? 'w-full h-full object-contain select-none transition-[filter] duration-300 [filter:drop-shadow(0_18px_22px_rgba(20,20,19,0.16))_drop-shadow(0_4px_8px_rgba(20,20,19,0.08))] group-hover:[filter:drop-shadow(0_28px_32px_rgba(20,20,19,0.24))_drop-shadow(0_8px_12px_rgba(20,20,19,0.12))]'
                : 'w-full h-full object-cover select-none'
            }
            loading="lazy"
          />
        ) : (
          <div
            style={{ backgroundColor: project.accentSoftBg }}
            className="w-full h-full"
            aria-hidden="true"
          />
        )}
      </a>
    </motion.div>
  );
};

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({
  onOpenProject,
  onCursorChange,
}) => {
  return (
    <section
      id="projects"
      aria-label="Floating project gallery"
      className="w-full bg-[#F3F3F1] py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Desktop: Spacious Asymmetrical Floating-Object Canvas */}
      <div className="hidden lg:block relative max-w-[1380px] mx-auto h-[960px] xl:h-[1060px]">
        {PROJECTS.slice(0, 6).map((project, idx) => {
          const spec = FLOATING_SPECS[idx];
          return (
            <FloatingObject
              key={project.id}
              project={project}
              spec={spec}
              index={idx}
              className={`absolute ${spec.desktopPositionClass}`}
              onOpenProject={onOpenProject}
              onCursorChange={onCursorChange}
            />
          );
        })}
      </div>

      {/* Tablet (md to lg): Balanced Floating Staggered Composition */}
      <div className="hidden md:grid lg:hidden grid-cols-12 gap-x-10 gap-y-14 max-w-4xl mx-auto items-center">
        {PROJECTS.slice(0, 6).map((project, idx) => {
          const spec = FLOATING_SPECS[idx];
          return (
            <FloatingObject
              key={project.id}
              project={project}
              spec={spec}
              index={idx}
              className={spec.tabletLayoutClass}
              onOpenProject={onOpenProject}
              onCursorChange={onCursorChange}
            />
          );
        })}
      </div>

      {/* Mobile (< md): Independent Floating Visual Stack */}
      <div className="md:hidden flex flex-col gap-12 max-w-md mx-auto">
        {PROJECTS.slice(0, 6).map((project, idx) => {
          const spec = FLOATING_SPECS[idx];
          return (
            <FloatingObject
              key={project.id}
              project={project}
              spec={spec}
              index={idx}
              className={spec.mobileLayoutClass}
              onOpenProject={onOpenProject}
              onCursorChange={onCursorChange}
            />
          );
        })}
      </div>
    </section>
  );
};
