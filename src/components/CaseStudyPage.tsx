import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Grid } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '../data/portfolioData';
import { PresentationSlideshow } from './PresentationSlideshow';
import { KonspyreBehindTheBrand } from './KonspyreBehindTheBrand';
import { SukhaBehindTheBrand } from './SukhaBehindTheBrand';
import { CaremisstryBehindTheBrand } from './CaremisstryBehindTheBrand';
import { ProfessionalChefCaseStudy } from './ProfessionalChefCaseStudy';
import { IndependentVentureCaseStudy } from './IndependentVentureCaseStudy';

interface CaseStudyPageProps {
  project: ProjectCaseStudy;
  onNavigateProject: (slug: string) => void;
  onBackToAll: () => void;
}

const DEFAULT_CHAPTERS = [
  { id: 'chapter-01', num: '01', title: 'Project Introduction' },
  { id: 'chapter-02', num: '02', title: 'Why I Chose This Project' },
  { id: 'chapter-03', num: '03', title: 'Research and Market Analysis' },
  { id: 'chapter-04', num: '04', title: 'Problem Identification' },
  { id: 'chapter-05', num: '05', title: 'Target Audience' },
  { id: 'chapter-06', num: '06', title: 'Brand Positioning' },
  { id: 'chapter-07', num: '07', title: 'Brand Vision, Mission and Values' },
  { id: 'chapter-08', num: '08', title: 'Brand Personality' },
  { id: 'chapter-09', num: '09', title: 'Brand Architecture and Strategy' },
  { id: 'chapter-10', num: '10', title: 'Unique Selling Proposition' },
  { id: 'chapter-11', num: '11', title: 'Creative Direction' },
  { id: 'chapter-12', num: '12', title: 'Logo and Visual Identity Concepts' },
  { id: 'chapter-13', num: '13', title: 'Packaging and Advertising Ideas' },
  { id: 'chapter-14', num: '14', title: 'Business Model & Recommendations' },
  { id: 'chapter-15', num: '15', title: 'Final Thoughts and Key Learnings' },
];

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  project,
  onNavigateProject,
  onBackToAll,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setImgError(false);
  }, [project.slug]);

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const { sections } = project;
  const slides = project.presentationSlides ?? [];

  const titleFontClass = project.sukhaStudy
    ? 'font-[var(--font-forum)] font-normal tracking-[-0.01em]'
    : project.caremisstryStudy
      ? 'font-[var(--font-cinzel)] font-semibold tracking-[0.01em]'
      : 'font-semibold tracking-[-0.03em]';

  const sectionHeadingFontClass = project.sukhaStudy
    ? 'font-[var(--font-forum)] font-normal tracking-wide'
    : project.caremisstryStudy
      ? 'font-[var(--font-cinzel)] font-semibold tracking-wider'
      : 'font-semibold tracking-[-0.025em]';

  return (
    <motion.main
      key={project.slug}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="pt-28 pb-24 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto"
    >
      {/* Top Back Navigation */}
      <div className="mb-10">
        <button
          type="button"
          onClick={onBackToAll}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5C5B57] hover:text-[#141413] transition-colors py-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] rounded"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Projects</span>
        </button>
      </div>

      {project.professionalChefStudy ? (
        <ProfessionalChefCaseStudy
          study={project.professionalChefStudy}
          project={project}
        />
      ) : project.independentVentureStudy ? (
        <IndependentVentureCaseStudy
          study={project.independentVentureStudy}
          project={project}
        />
      ) : (
        <>
          {/* Case Study Header */}
          <header className="space-y-5 mb-14 lg:mb-18">
        <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#5C5B57] font-medium">
          <span
            style={{ color: project.accentColor }}
            className="tabular-nums font-semibold"
          >
            Case Study {project.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.storytellingTone}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <h1 className={`text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-[#141413] max-w-4xl [text-wrap:balance] ${titleFontClass}`}>
          {project.title}
        </h1>

        <p className="text-lg sm:text-xl text-[#5C5B57] leading-relaxed max-w-3xl">
          {project.shortDescription}
        </p>
      </header>

      {/* SECTION 1: HIGHLIGHTS OF BEHIND THE BRAND */}
      <section
        aria-labelledby="highlights-heading"
        className="mb-24 lg:mb-28 pb-16 border-b border-[#141413]/10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5B57] mb-2">
              Visual Presentation
            </p>
            <h2
              id="highlights-heading"
              className={`text-2xl sm:text-3xl lg:text-4xl uppercase text-[#141413] ${sectionHeadingFontClass}`}
            >
              HIGHLIGHTS OF BEHIND THE BRAND
            </h2>
          </div>
          {slides.length > 0 && (
            <p className="text-xs sm:text-sm text-[#5C5B57]">
              Original presentation deck · Use arrows or keys to navigate
            </p>
          )}
        </div>

        <PresentationSlideshow
          slides={slides}
          projectTitle={project.title}
          stageBgColor={project.accentColor}
        />
      </section>

      {/* SECTION 2: BEHIND THE BRAND (Complete Written Strategy) */}
      <section aria-labelledby="behind-the-brand-heading">
        <div className="mb-12 lg:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5B57] mb-2">
            Complete Brand Strategy
          </p>
          <h2
            id="behind-the-brand-heading"
            className={`text-3xl sm:text-4xl lg:text-5xl uppercase text-[#141413] ${sectionHeadingFontClass}`}
          >
            BEHIND THE BRAND
          </h2>
        </div>

        {project.konspyreStudy ? (
          <KonspyreBehindTheBrand study={project.konspyreStudy} />
        ) : project.sukhaStudy ? (
          <SukhaBehindTheBrand study={project.sukhaStudy} />
        ) : project.caremisstryStudy ? (
          <CaremisstryBehindTheBrand study={project.caremisstryStudy} />
        ) : (
          <div className="space-y-16">
            {/* Cover reference visual for template projects */}
            <div className="relative w-full aspect-[16/9] max-h-[540px] overflow-hidden rounded-2xl bg-[#EAE8E2]">
              {!imgError ? (
                <img
                  src={project.coverImage}
                  alt={project.coverAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  style={{ backgroundColor: project.accentSoftBg }}
                  className="w-full h-full flex flex-col items-center justify-center p-8 text-center"
                >
                  <span
                    style={{ color: project.accentColor }}
                    className="font-serif italic text-5xl mb-3"
                  >
                    {project.number}
                  </span>
                  <span className="text-base font-medium text-[#141413]">
                    {project.title}
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <aside
                aria-label="Case study chapters"
                className="hidden lg:block lg:col-span-3 sticky top-24 pr-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-4">
                  Strategy Index
                </p>
                <nav className="space-y-1.5 border-t border-[#141413]/10 pt-4">
                  {DEFAULT_CHAPTERS.map((ch) => (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      className="flex items-baseline gap-2.5 py-1 text-[13px] text-[#5C5B57] hover:text-[#141413] transition-colors leading-snug"
                    >
                      <span className="tabular-nums text-[11px] font-semibold opacity-70 shrink-0">
                        {ch.num}
                      </span>
                      <span>{ch.title}</span>
                    </a>
                  ))}
                </nav>
              </aside>

              <div className="lg:col-span-9 space-y-16 sm:space-y-20">
                <section id="chapter-01" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">01</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Project Introduction</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.projectIntroduction}</p>
                </section>

                <section id="chapter-02" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">02</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Why I Chose This Project</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.whyIChoseThisProject}</p>
                </section>

                <section id="chapter-03" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">03</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Research and Market Analysis</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.researchAndMarketAnalysis}</p>
                </section>

                <section id="chapter-04" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">04</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Problem Identification</h3>
                  </div>
                  <div style={{ backgroundColor: project.accentSoftBg }} className="p-6 sm:p-8 rounded-2xl border border-[#141413]/8 max-w-3xl">
                    <p className="font-serif italic text-xl sm:text-2xl text-[#141413] leading-relaxed">&ldquo;{sections.problemIdentification}&rdquo;</p>
                  </div>
                </section>

                <section id="chapter-05" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">05</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Target Audience</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.targetAudience}</p>
                </section>

                <section id="chapter-06" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">06</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Brand Positioning</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.brandPositioning.statement}</p>
                </section>

                <section id="chapter-07" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-6">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">07</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Brand Vision, Mission and Values</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">Vision</div>
                      <p className="text-base text-[#141413] leading-relaxed">{sections.visionMissionValues.vision}</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">Mission</div>
                      <p className="text-base text-[#141413] leading-relaxed">{sections.visionMissionValues.mission}</p>
                    </div>
                  </div>
                </section>

                <section id="chapter-08" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">08</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Brand Personality</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.brandPersonality.summary}</p>
                </section>

                <section id="chapter-09" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">09</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Brand Architecture and Strategy</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.brandArchitectureAndStrategy.summary}</p>
                </section>

                <section id="chapter-10" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">10</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Unique Selling Proposition</h3>
                  </div>
                  <p className="text-xl sm:text-2xl font-medium tracking-tight leading-snug text-[#141413] max-w-3xl">{sections.uniqueSellingProposition}</p>
                </section>

                <section id="chapter-11" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">11</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Creative Direction</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.creativeDirection}</p>
                </section>

                <section id="chapter-12" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">12</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Logo and Visual Identity Concepts</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.logoAndVisualIdentity.summary}</p>
                </section>

                <section id="chapter-13" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">13</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Packaging and Advertising Ideas</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.packagingAndAdvertising}</p>
                </section>

                <section id="chapter-14" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">14</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Business Model or Strategic Recommendations</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.businessModelRecommendations}</p>
                </section>

                <section id="chapter-15" className="scroll-mt-24 pt-6 border-t border-[#141413]/10">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span style={{ color: project.accentColor }} className="text-sm font-semibold tabular-nums">15</span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">Final Thoughts and Key Learnings</h3>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">{sections.finalThoughtsAndLearnings}</p>
                </section>
              </div>
            </div>
          </div>
        )}
      </section>
        </>
      )}

      {/* Bottom Case Study Navigation: Previous / All Projects / Next */}
      <nav
        aria-label="Case study pagination"
        className="mt-24 pt-12 border-t border-[#141413]/12 grid grid-cols-1 md:grid-cols-3 gap-6 items-center"
      >
        <button
          type="button"
          onClick={() => onNavigateProject(prevProject.slug)}
          className="group text-left p-5 rounded-2xl border border-[#141413]/10 hover:border-[#141413]/30 bg-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-[#5C5B57] mb-1">
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Previous Project</span>
          </div>
          <div className="text-base font-semibold text-[#141413] truncate">
            {prevProject.number} · {prevProject.badgeShortTitle}
          </div>
        </button>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={onBackToAll}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#141413]/15 hover:border-[#141413] text-sm font-medium text-[#141413] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
          >
            <Grid className="w-4 h-4" />
            <span>Back to All Projects</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigateProject(nextProject.slug)}
          className="group text-right p-5 rounded-2xl border border-[#141413]/10 hover:border-[#141413]/30 bg-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
        >
          <div className="flex items-center justify-end gap-2 text-xs font-medium text-[#5C5B57] mb-1">
            <span>Next Project</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </div>
          <div className="text-base font-semibold text-[#141413] truncate">
            {nextProject.number} · {nextProject.badgeShortTitle}
          </div>
        </button>
      </nav>
    </motion.main>
  );
};
