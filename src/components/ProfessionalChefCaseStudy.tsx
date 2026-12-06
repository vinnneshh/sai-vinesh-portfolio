import React from 'react';
import { motion } from 'motion/react';
import { ProfessionalChefCaseStudyData } from '../data/professionalChefCaseStudy';
import { ProjectCaseStudy } from '../data/portfolioData';

interface ProfessionalChefCaseStudyProps {
  study: ProfessionalChefCaseStudyData;
  project: ProjectCaseStudy;
}

const ChapterHeader: React.FC<{ num: string; title: string }> = ({ num, title }) => (
  <div className="flex items-baseline gap-3 mb-6">
    <span className="text-sm font-semibold tabular-nums text-[#8A4A64]">{num}</span>
    <h3 className="font-[var(--font-serif)] text-2xl sm:text-3xl font-medium tracking-tight text-[#141413]">
      {title}
    </h3>
  </div>
);

export const ProfessionalChefCaseStudy: React.FC<ProfessionalChefCaseStudyProps> = ({
  study,
  project,
}) => {
  const {
    section1Heading,
    centralQuestion,
    editorialIntro,
    strategicPremiseNote,
    section2Heading,
    chapters,
    originalConceptDinnr,
    whyDinnrFailed,
    newMarketOpportunity,
    brandIdentityAndPackaging,
    problemsDesignedToSolve,
    howItWorks,
    chickenBiryaniJourney,
    recipeIngredientBreakdown,
    costComparison,
    deliveryAndAdvertisingStrategy,
    repositioningObjectives,
    businessChallenges,
    customerPainPoints,
    marketSegmentation,
    brandFoundation,
    positioningAndHeroProducts,
    personalityAndAdvertising,
    futureBrandExtensions,
    brandIdentitySpecifications,
  } = study;

  return (
    <div className="space-y-24 lg:space-y-28">
      {/* SECTION 1: PROJECT INTRODUCTION — No Slideshow / No PDF Placeholder */}
      <section aria-labelledby="repositioning-intro-heading" className="pb-16 border-b border-[#141413]/12">
        {/* Clean Unboxed Metadata */}
        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[#5C5B57] font-medium mb-8">
          <span className="tabular-nums font-semibold text-[#481D33]">
            Case Study {project.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{study.brandName}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        {/* Oversized Editorial Heading */}
        <h1
          id="repositioning-intro-heading"
          className="font-[var(--font-display)] text-[clamp(2.6rem,6.5vw,5.75rem)] font-bold tracking-[-0.035em] leading-[0.95] uppercase text-[#141413] max-w-6xl mb-10 [text-wrap:balance]"
        >
          {section1Heading}
        </h1>

        {/* Central Strategic Provocation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-8">
            <blockquote className="font-[var(--font-serif)] italic text-2xl sm:text-3xl lg:text-[34px] leading-[1.28] text-[#481D33] [text-wrap:balance]">
              “{centralQuestion}”
            </blockquote>

            <div className="space-y-5 pt-4 border-t border-[#141413]/10">
              {editorialIntro.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-2xl"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#481D33] text-[#F4EFE6]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C7A56B] mb-2">
                Strategic Premise
              </p>
              <p className="font-[var(--font-serif)] text-lg sm:text-xl leading-relaxed">
                {strategicPremiseNote}
              </p>
            </div>
          </div>

          {/* Editorial Contrast Visual Panel */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl overflow-hidden bg-[#481D33] p-6 sm:p-8 flex flex-col items-center justify-center border border-[#481D33]"
            >
              <img
                src={brandIdentityAndPackaging.logoImage}
                alt="Professional Chef brand emblem"
                referrerPolicy="no-referrer"
                className="w-full max-w-[260px] h-auto object-contain rounded-lg"
              />
              <div className="w-full pt-4 mt-4 border-t border-[#F4EFE6]/15 flex items-center justify-between text-xs text-[#F4EFE6]/80">
                <span>Repositioned Brand</span>
                <span className="font-[var(--font-serif)] italic text-[#C7A56B]">
                  Professional Chef
                </span>
              </div>
            </motion.div>

            <div className="rounded-2xl border border-[#141413]/10 bg-white p-6 space-y-4">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#141413]/8">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C5B57]">
                  Repositioning Arc
                </span>
                <span className="text-xs tabular-nums text-[#481D33] font-semibold">
                  UK → India
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#5C5B57] mb-1">
                    Original Case
                  </p>
                  <p className="font-semibold text-[#141413]">Dinnr (2012–2014)</p>
                  <p className="text-xs text-[#5C5B57] mt-1 leading-relaxed">
                    Low urgency amid UK supermarkets
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#481D33] mb-1">
                    New Market Fit
                  </p>
                  <p className="font-semibold text-[#141413]">Professional Chef</p>
                  <p className="text-xs text-[#5C5B57] mt-1 leading-relaxed">
                    Bachelors, students &amp; working pros
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPLETE STRATEGIC CASE STUDY */}
      <section aria-labelledby="behind-repositioning-heading">
        <div className="mb-12 lg:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#481D33] mb-2">
            Complete Strategic Case Study
          </p>
          <h2
            id="behind-repositioning-heading"
            className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] uppercase text-[#141413]"
          >
            {section2Heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Desktop Chapter Navigation */}
          <aside
            aria-label="Professional Chef chapters"
            className="hidden lg:block lg:col-span-3 sticky top-24 pr-4 max-h-[calc(100vh-7.5rem)] overflow-y-auto"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#481D33]/80 mb-4">
              Strategy Index
            </p>
            <nav className="space-y-1 border-t border-[#141413]/10 pt-4">
              {chapters.map((ch) => (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className="flex items-baseline gap-2.5 py-1 text-[13px] text-[#5C5B57] hover:text-[#481D33] transition-colors leading-snug"
                >
                  <span className="tabular-nums text-[11px] font-semibold opacity-75 shrink-0 text-[#481D33]">
                    {ch.num}
                  </span>
                  <span>{ch.title}</span>
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Chapters */}
          <div className="lg:col-span-9 space-y-20 sm:space-y-24">
            {/* 01. The Original Concept – Dinnr */}
            <section id="pc-01" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="01" title="The Original Concept – Dinnr" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {originalConceptDinnr.launchTimeline.map((item) => (
                  <div
                    key={item.label}
                    className="p-5 rounded-xl border border-[#141413]/10 bg-white"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5B57] mb-1.5">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-[#141413] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl mb-6">
                {originalConceptDinnr.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#F8F5F6] border border-[#481D33]/12">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#481D33] mb-2">
                    Original Business Model
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#2F2E2B]">
                    {originalConceptDinnr.businessModel}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-3">
                    Intended Customer Experience
                  </p>
                  <ul className="space-y-2.5 text-sm text-[#2F2E2B]">
                    {originalConceptDinnr.intendedExperience.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="tabular-nums text-xs font-semibold text-[#481D33] mt-0.5">
                          0{i + 1}
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 02. Understanding Why Dinnr Failed */}
            <section id="pc-02" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="02" title="Understanding Why Dinnr Failed" />
              <p className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl mb-8">
                {whyDinnrFailed.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
                {whyDinnrFailed.failurePillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-2.5"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold tabular-nums text-[#8A4A64]">
                        0{idx + 1}
                      </span>
                      <h4 className="text-base sm:text-lg font-semibold text-[#141413]">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#464541]">
                      {pillar.analysis}
                    </p>
                  </div>
                ))}
              </div>

              {/* Clear Distinction Table: Original Dinnr vs Repositioned Professional Chef */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#481D33] mb-1">
                    Strategic Contrast
                  </p>
                  <h4 className="font-[var(--font-serif)] text-xl sm:text-2xl text-[#141413]">
                    Original Dinnr (UK) vs. Repositioned Concept (Professional Chef · India)
                  </h4>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[#141413]/12 bg-white">
                  <table className="w-full text-left border-collapse min-w-[640px]">
                    <thead>
                      <tr className="border-b border-[#141413]/10 bg-[#F8F5F6]">
                        <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-[#5C5B57] w-[22%]">
                          Strategic Dimension
                        </th>
                        <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-[#5C5B57] w-[39%]">
                          Original Dinnr Business (UK)
                        </th>
                        <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-[#481D33] w-[39%]">
                          Repositioned Professional Chef (India)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#141413]/8 text-sm">
                      {whyDinnrFailed.distinctionComparison.map((row) => (
                        <tr key={row.dimension} className="align-top">
                          <td className="py-4 px-5 font-semibold text-[#141413]">
                            {row.dimension}
                          </td>
                          <td className="py-4 px-5 text-[#5C5B57] leading-relaxed">
                            {row.originalDinnr}
                          </td>
                          <td className="py-4 px-5 text-[#141413] leading-relaxed bg-[#FAF7F8]">
                            {row.repositionedConcept}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* 03. Identifying a New Market Opportunity */}
            <section id="pc-03" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="03" title="Identifying a New Market Opportunity" />
              <p className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl mb-5">
                {newMarketOpportunity.summary}
              </p>
              <p className="text-base leading-relaxed text-[#464541] max-w-3xl mb-10">
                {newMarketOpportunity.whyIndiaMatters}
              </p>

              <div className="space-y-5 mb-10">
                {newMarketOpportunity.targetSegments.map((seg, idx) => (
                  <div
                    key={seg.segment}
                    className="p-6 sm:p-7 rounded-2xl border border-[#141413]/10 bg-white grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
                  >
                    <div className="md:col-span-4">
                      <span className="text-xs font-semibold tabular-nums text-[#8A4A64] block mb-1">
                        Segment 0{idx + 1}
                      </span>
                      <h4 className="font-[var(--font-serif)] text-xl font-medium text-[#141413]">
                        {seg.segment}
                      </h4>
                    </div>
                    <div className="md:col-span-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5B57] mb-1.5">
                        Everyday Friction
                      </p>
                      <p className="text-sm leading-relaxed text-[#464541]">{seg.friction}</p>
                    </div>
                    <div className="md:col-span-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#481D33] mb-1.5">
                        Meal-Kit Opportunity
                      </p>
                      <p className="text-sm leading-relaxed text-[#141413]">
                        {seg.repositionedValue}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-7 sm:p-8 rounded-2xl bg-[#481D33] text-[#F4EFE6]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C7A56B] mb-2">
                  Core Repositioning Insight
                </p>
                <p className="font-[var(--font-serif)] italic text-xl sm:text-2xl leading-relaxed">
                  {newMarketOpportunity.strategicShiftSummary}
                </p>
              </div>
            </section>

            {/* 04. Repositioned Identity & Meal Kit System */}
            <section id="pc-04" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="04" title="Repositioned Identity & Meal Kit System" />
              <p className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl mb-10">
                {brandIdentityAndPackaging.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 items-stretch">
                <figure className="rounded-2xl overflow-hidden bg-[#481D33] p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex-1 flex items-center justify-center py-4">
                    <img
                      src={brandIdentityAndPackaging.logoImage}
                      alt="Professional Chef brand emblem"
                      referrerPolicy="no-referrer"
                      className="w-full max-w-[280px] h-auto object-contain rounded-lg"
                    />
                  </div>
                  <figcaption className="pt-4 mt-4 border-t border-[#F4EFE6]/15 text-xs sm:text-sm text-[#F4EFE6]/85 leading-relaxed">
                    {brandIdentityAndPackaging.logoCaption}
                  </figcaption>
                </figure>

                <figure className="rounded-2xl overflow-hidden bg-[#2D1420] p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex-1 flex items-center justify-center py-4">
                    <img
                      src={brandIdentityAndPackaging.packagingImage}
                      alt="Professional Chef Meal Kit Box structural packaging"
                      referrerPolicy="no-referrer"
                      className="w-full max-w-[260px] h-auto object-contain rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
                    />
                  </div>
                  <figcaption className="pt-4 mt-4 border-t border-[#F4EFE6]/15 text-xs sm:text-sm text-[#F4EFE6]/85 leading-relaxed">
                    {brandIdentityAndPackaging.packagingCaption}
                  </figcaption>
                </figure>
              </div>

              {/* Palette */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {brandIdentityAndPackaging.palette.map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="p-5 rounded-xl border border-[#141413]/10 bg-white flex flex-col gap-3"
                  >
                    <div
                      style={{ backgroundColor: swatch.hex }}
                      className="w-full h-16 rounded-lg border border-[#141413]/10"
                    />
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold text-sm text-[#141413]">
                          {swatch.name}
                        </span>
                        <span className="text-xs font-mono tabular-nums text-[#5C5B57]">
                          {swatch.hex}
                        </span>
                      </div>
                      <p className="text-xs text-[#5C5B57] mt-1 leading-relaxed">
                        {swatch.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 05. Problems Professional Chef Is Designed to Solve */}
            <section id="pc-05" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="05" title="Problems Professional Chef Is Designed to Solve" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {problemsDesignedToSolve.map((problem) => (
                  <article
                    key={problem.id}
                    className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-3"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold tabular-nums text-[#8A4A64]">
                        {problem.num}
                      </span>
                      <h4 className="text-lg font-semibold text-[#141413]">{problem.title}</h4>
                    </div>
                    <div className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#464541]">
                      {problem.details.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                    {problem.bullets && (
                      <ul className="space-y-1.5 pt-1 text-sm text-[#2F2E2B]">
                        {problem.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-baseline gap-2.5">
                            <span className="text-xs font-semibold tabular-nums text-[#481D33]">
                              ·
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </section>

            {/* 06. How Professional Chef Actually Works */}
            <section id="pc-06" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="06" title="How Professional Chef Actually Works" />
              <div className="p-6 sm:p-7 rounded-2xl bg-[#F8F5F6] border border-[#481D33]/12 mb-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#481D33] mb-3">
                  Dual Service Architecture
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  {howItWorks.dualRole.map((role, idx) => (
                    <div
                      key={role}
                      className="p-4 rounded-xl bg-white border border-[#141413]/8 flex items-baseline gap-3"
                    >
                      <span className="text-xs font-semibold tabular-nums text-[#481D33]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#141413]">
                        {role}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#2F2E2B]">
                  {howItWorks.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {howItWorks.components.map((comp, idx) => (
                  <div
                    key={comp.title}
                    className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-2.5"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold tabular-nums text-[#8A4A64]">
                        0{idx + 1}
                      </span>
                      <h4 className="text-base sm:text-lg font-semibold text-[#141413]">
                        {comp.title}
                      </h4>
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#464541]">
                      {comp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 07. The Customer Experience: Chicken Biryani Example */}
            <section id="pc-07" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="07" title="The Customer Experience: Chicken Biryani Example" />
              <p className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl mb-8">
                {chickenBiryaniJourney.intro}
              </p>

              {/* Visual 5-Step Journey */}
              <div className="space-y-4">
                {chickenBiryaniJourney.steps.map((item, idx) => (
                  <div
                    key={item.step}
                    className="p-6 rounded-2xl border border-[#141413]/10 bg-white grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
                  >
                    <div className="md:col-span-4 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#301728] text-[#F4EFE6] flex items-center justify-center shrink-0">
                        {idx === 0 && (
                          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
                            <rect x="6" y="3" width="12" height="18" rx="2" stroke="currentColor" strokeWidth="1.75" />
                            <path d="M9 8h6M9 12h6M9 16h3" stroke="#C7A56B" strokeWidth="1.75" strokeLinecap="round" />
                          </svg>
                        )}
                        {idx === 1 && (
                          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
                            <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M18 17h2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                            <circle cx="16" cy="7" r="2" stroke="#C7A56B" strokeWidth="1.75" />
                            <circle cx="10" cy="12" r="2" stroke="#C7A56B" strokeWidth="1.75" />
                          </svg>
                        )}
                        {idx === 2 && (
                          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
                            <path d="M5 13a7 7 0 0 0 14 0H5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
                            <path d="M8 10c1-2 2-3 4-3s3 1 4 3" stroke="#C7A56B" strokeWidth="1.75" strokeLinecap="round" />
                            <path d="M12 4v2" stroke="#C7A56B" strokeWidth="1.75" strokeLinecap="round" />
                          </svg>
                        )}
                        {idx === 3 && (
                          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
                            <path d="M4 9l8-4 8 4v9l-8 4-8-4V9Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
                            <path d="M4 9l8 4 8-4M12 13v9" stroke="#C7A56B" strokeWidth="1.75" />
                          </svg>
                        )}
                        {idx === 4 && (
                          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
                            <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" stroke="currentColor" strokeWidth="1.75" />
                            <circle cx="12" cy="13" r="3" stroke="#C7A56B" strokeWidth="1.75" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A4A64] tabular-nums">
                          {item.step}
                        </p>
                        <h4 className="font-[var(--font-serif)] text-xl font-medium text-[#141413]">
                          {item.title}
                        </h4>
                      </div>
                    </div>

                    <p className="md:col-span-5 text-sm sm:text-[15px] leading-relaxed text-[#383734]">
                      {item.description}
                    </p>

                    <div className="md:col-span-3 md:text-right">
                      {item.highlight && (
                        <span className="text-xs font-semibold tabular-nums text-[#301728]">
                          {item.highlight}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 08. Recipe Ingredient Breakdown */}
            <section id="pc-08" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="08" title="Recipe Ingredient Breakdown" />
              <p className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl mb-8">
                {recipeIngredientBreakdown.caption}
              </p>

              <div className="overflow-x-auto rounded-2xl border border-[#141413]/12 bg-white">
                <table className="w-full text-left border-collapse min-w-[560px]">
                  <thead>
                    <tr className="border-b border-[#141413]/10 bg-[#301728] text-[#F4EFE6]">
                      <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider w-[38%]">
                        Ingredient
                      </th>
                      <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider w-[34%]">
                        Required Quantity
                      </th>
                      <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider w-[28%]">
                        Original Price Information
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141413]/8 text-sm tabular-nums">
                    {recipeIngredientBreakdown.rows.map((row, idx) => (
                      <tr
                        key={row.ingredient}
                        className={idx % 2 === 1 ? 'bg-[#FAF7F8]' : 'bg-white'}
                      >
                        <td className="py-3.5 px-5 font-medium text-[#141413]">
                          {row.ingredient}
                        </td>
                        <td className="py-3.5 px-5 text-[#383734]">{row.quantity}</td>
                        <td
                          className={`py-3.5 px-5 ${
                            row.originalPriceInfo === 'Not specified'
                              ? 'text-[#5C5B57] italic'
                              : 'font-semibold text-[#301728]'
                          }`}
                        >
                          {row.originalPriceInfo}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 09. Cost Comparison & Customer Savings */}
            <section id="pc-09" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="09" title="Cost Comparison & Customer Savings" />
              <p className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl mb-8">
                {costComparison.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                {costComparison.blocks.map((block) => (
                  <div
                    key={block.label}
                    className={`p-6 sm:p-7 rounded-2xl border flex flex-col justify-between gap-3 ${
                      block.emphasis
                        ? 'bg-[#301728] text-[#F4EFE6] border-[#301728]'
                        : 'bg-white text-[#141413] border-[#141413]/10'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
                          block.emphasis ? 'text-[#C7A56B]' : 'text-[#5C5B57]'
                        }`}
                      >
                        {block.label}
                      </p>
                      <p className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tabular-nums">
                        {block.amount}
                      </p>
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        block.emphasis ? 'text-[#F4EFE6]/85' : 'text-[#464541]'
                      }`}
                    >
                      {block.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-[#F8F5F6] border border-[#301728]/15 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#301728]">
                    Original Working Calculation
                  </span>
                  <span className="font-[var(--font-display)] text-2xl font-bold tabular-nums text-[#301728]">
                    {costComparison.originalCalculation}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#5C5B57] leading-relaxed">
                  {costComparison.dataIntegrityNote}
                </p>
              </div>
            </section>

            {/* 10. Initial Delivery & Advertising Strategy */}
            <section id="pc-10" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="10" title="Initial Delivery & Advertising Strategy" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#141413]/10 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#301728]">
                    {deliveryAndAdvertisingStrategy.initialApproachTitle}
                  </p>
                  <p className="text-base font-medium text-[#141413] leading-relaxed">
                    {deliveryAndAdvertisingStrategy.initialApproachSummary}
                  </p>
                  <ul className="space-y-2.5 text-sm text-[#383734]">
                    {deliveryAndAdvertisingStrategy.initialPoints.map((pt, idx) => (
                      <li key={idx} className="flex items-baseline gap-2.5">
                        <span className="text-xs font-semibold tabular-nums text-[#8A4A64]">
                          0{idx + 1}
                        </span>
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-7 rounded-2xl bg-[#301728] text-[#F4EFE6] flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C7A56B] mb-3">
                      {deliveryAndAdvertisingStrategy.longTermAmbitionTitle}
                    </p>
                    <p className="font-[var(--font-serif)] text-xl sm:text-2xl leading-relaxed">
                      {deliveryAndAdvertisingStrategy.longTermAmbitionDetail}
                    </p>
                  </div>
                  <p className="text-xs text-[#F4EFE6]/70 pt-3 border-t border-[#F4EFE6]/15">
                    Phase separation avoids heavy upfront fleet capital while brand awareness scales.
                  </p>
                </div>
              </div>
            </section>

            {/* 11. Repositioning Objectives */}
            <section id="pc-11" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="11" title="Repositioning Objectives" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {repositioningObjectives.map((obj, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl border border-[#141413]/10 bg-white flex items-start gap-4"
                  >
                    <span className="text-sm font-semibold tabular-nums text-[#301728] shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-base leading-relaxed text-[#141413]">{obj}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 12. Business Challenges */}
            <section id="pc-12" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="12" title="Business Challenges" />
              <div className="divide-y divide-[#141413]/10 rounded-2xl border border-[#141413]/10 bg-white">
                {businessChallenges.map((item, idx) => (
                  <div
                    key={item.title}
                    className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                  >
                    <div className="md:col-span-5 flex items-baseline gap-3">
                      <span className="text-xs font-semibold tabular-nums text-[#8A4A64] shrink-0">
                        0{idx + 1}
                      </span>
                      <h4 className="text-base font-semibold text-[#141413]">{item.title}</h4>
                    </div>
                    <p className="md:col-span-7 text-sm sm:text-[15px] leading-relaxed text-[#464541]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 13. Customer Pain Points */}
            <section id="pc-13" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="13" title="Customer Pain Points" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {customerPainPoints.map((item) => (
                  <div
                    key={item.num}
                    className="p-6 rounded-2xl bg-[#F8F5F6] border border-[#301728]/12 flex items-start gap-3.5"
                  >
                    <span className="text-xs font-semibold tabular-nums text-[#301728] mt-1 shrink-0">
                      {item.num}
                    </span>
                    <p className="text-sm sm:text-base leading-relaxed text-[#141413]">
                      {item.point}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 14. Complete Market Segmentation */}
            <section id="pc-14" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="14" title="Complete Market Segmentation" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#301728]">
                    Primary Audience
                  </p>
                  <ul className="space-y-2 text-sm sm:text-[15px] text-[#141413]">
                    {marketSegmentation.primaryAudience.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span className="text-[#8A4A64]">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
                      Secondary Audience
                    </p>
                    <ul className="space-y-1.5 text-sm sm:text-[15px] text-[#141413]">
                      {marketSegmentation.secondaryAudience.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#141413]/8 text-sm">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5B57] mb-1">
                        Income
                      </p>
                      <p className="font-semibold tabular-nums text-[#301728]">
                        {marketSegmentation.income}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5B57] mb-1">
                        Gender
                      </p>
                      <p className="font-medium text-[#141413]">{marketSegmentation.gender}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 md:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-3">
                    Behaviour
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#2F2E2B]">
                    {marketSegmentation.behaviour.map((b) => (
                      <div key={b} className="flex items-baseline gap-2">
                        <span className="text-[#301728]">·</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
                      Interests
                    </p>
                    <ul className="space-y-1 text-sm text-[#141413]">
                      {marketSegmentation.interests.map((interest) => (
                        <li key={interest}>{interest}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-[#141413]/8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-1">
                      Personality
                    </p>
                    <p className="text-sm text-[#141413]">{marketSegmentation.personality}</p>
                  </div>
                </div>
              </div>

              {/* Initial Audience Hypothesis Preserved */}
              <div className="p-6 sm:p-7 rounded-2xl bg-[#301728] text-[#F4EFE6]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C7A56B] mb-3">
                  {marketSegmentation.initialHypothesisTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-[15px]">
                  {marketSegmentation.initialHypothesis.map((hyp, i) => (
                    <div key={i} className="flex items-baseline gap-2.5 tabular-nums">
                      <span className="text-xs font-semibold text-[#C7A56B]">0{i + 1}</span>
                      <span className="text-[#F4EFE6]/95">{hyp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 15. Brand Foundation */}
            <section id="pc-15" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="15" title="Brand Foundation" />
              <div className="space-y-6">
                {/* Brand Purpose */}
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#141413]/10 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#301728]">
                    Brand Purpose
                  </p>
                  <p className="font-[var(--font-serif)] text-xl sm:text-2xl text-[#141413] leading-relaxed">
                    “{brandFoundation.purpose.statement}”
                  </p>
                  <div className="pt-3 border-t border-[#141413]/8 text-sm text-[#464541]">
                    <span className="font-semibold text-[#141413]">Original Intention: </span>
                    {brandFoundation.purpose.originalIntention}
                  </div>
                </div>

                {/* Brand Vision */}
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#141413]/10 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#301728]">
                    Brand Vision
                  </p>
                  <p className="font-[var(--font-serif)] text-xl sm:text-2xl text-[#141413] leading-relaxed">
                    “{brandFoundation.vision.statement}”
                  </p>
                  <div className="pt-3 border-t border-[#141413]/8 text-sm text-[#464541]">
                    <span className="font-semibold text-[#141413]">Original Idea: </span>
                    {brandFoundation.vision.originalIdea}
                  </div>
                </div>

                {/* Brand Mission */}
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#141413]/10 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#301728]">
                    Brand Mission
                  </p>
                  <p className="font-[var(--font-serif)] text-xl sm:text-2xl text-[#141413] leading-relaxed">
                    “{brandFoundation.mission.statement}”
                  </p>
                  <div className="pt-3 border-t border-[#141413]/8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
                      Original Core Ideas
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#464541]">
                      {brandFoundation.mission.originalIdeas.map((idea) => (
                        <li key={idea} className="flex items-baseline gap-2">
                          <span className="text-[#301728]">·</span>
                          <span>{idea}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Brand Values */}
                <div className="p-6 sm:p-7 rounded-2xl bg-[#F8F5F6] border border-[#301728]/12">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#301728] mb-4">
                    Brand Values
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {brandFoundation.values.map((val, idx) => (
                      <div
                        key={val}
                        className="p-4 rounded-xl bg-white border border-[#141413]/8"
                      >
                        <span className="text-[11px] font-semibold tabular-nums text-[#8A4A64] block mb-1">
                          0{idx + 1}
                        </span>
                        <p className="font-semibold text-base text-[#141413]">{val}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 16. Brand Positioning & Hero Products */}
            <section id="pc-16" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="16" title="Brand Positioning & Hero Products" />
              <div className="p-7 sm:p-8 rounded-2xl bg-[#301728] text-[#F4EFE6] mb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C7A56B] mb-3">
                  Positioning Statement
                </p>
                <p className="font-[var(--font-serif)] italic text-xl sm:text-2xl leading-relaxed">
                  “{positioningAndHeroProducts.positioningStatement}”
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#301728]">
                    Hero Products
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#2F2E2B]">
                    {positioningAndHeroProducts.heroProductsNote}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    Product Benefits
                  </p>
                  <ul className="space-y-2 text-sm sm:text-[15px] text-[#141413]">
                    {positioningAndHeroProducts.productBenefits.map((benefit, idx) => (
                      <li key={benefit} className="flex items-baseline gap-2.5">
                        <span className="text-xs font-semibold tabular-nums text-[#8A4A64]">
                          0{idx + 1}
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 17. Brand Personality & Advertising */}
            <section id="pc-17" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="17" title="Brand Personality & Advertising" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    Brand Archetypes
                  </p>
                  <p className="font-[var(--font-serif)] text-xl text-[#141413]">
                    {personalityAndAdvertising.archetypes.join(' · ')}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    Brand Attributes
                  </p>
                  <p className="text-sm leading-relaxed font-medium text-[#141413]">
                    {personalityAndAdvertising.attributes.join(' · ')}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    Tone of Voice
                  </p>
                  <p className="font-[var(--font-serif)] text-xl text-[#141413]">
                    {personalityAndAdvertising.toneOfVoice.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Dedicated Visual Storytelling Area: Advertising Statement + Home Date Concept */}
              <div className="rounded-2xl overflow-hidden border border-[#301728]/15 bg-[#301728] text-[#F4EFE6] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C7A56B]">
                    Advertising Statement
                  </p>
                  <blockquote className="font-[var(--font-serif)] italic text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#F4EFE6]">
                    “{personalityAndAdvertising.advertisingStatement}”
                  </blockquote>
                  <div className="pt-4 border-t border-[#F4EFE6]/15 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C7A56B]">
                      {personalityAndAdvertising.advertisingConceptTitle}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-[#F4EFE6]/90">
                      {personalityAndAdvertising.advertisingConceptDescription}
                    </p>
                  </div>
                </div>

                {/* Custom Editorial Illustration of the Home Date Concept */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-full max-w-[300px] rounded-xl bg-[#24101E] border border-[#C7A56B]/25 p-6">
                    <svg
                      viewBox="0 0 240 190"
                      fill="none"
                      className="w-full h-auto"
                      aria-label="Illustration of a couple enjoying a home date cooking with Professional Chef"
                    >
                      {/* Warm ambient table arch */}
                      <path
                        d="M25 155h190"
                        stroke="#C7A56B"
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      {/* Left person silhouette */}
                      <circle cx="72" cy="64" r="14" stroke="#F4EFE6" strokeWidth="1.8" />
                      <path
                        d="M46 122c2-22 14-34 26-34s22 10 25 28"
                        stroke="#F4EFE6"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      {/* Right person silhouette */}
                      <circle cx="168" cy="64" r="14" stroke="#F4EFE6" strokeWidth="1.8" />
                      <path
                        d="M143 116c3-18 13-28 25-28s24 12 26 34"
                        stroke="#F4EFE6"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      {/* Shared cooking bowl & rising steam */}
                      <path
                        d="M90 130h60a30 24 0 0 1-60 0Z"
                        fill="#301728"
                        stroke="#C7A56B"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M110 118c-3-8 4-13 1-21M128 116c-3-8 4-13 1-21"
                        stroke="#C7A56B"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      {/* Subtle Meal Kit Box on table */}
                      <rect
                        x="156"
                        y="128"
                        width="32"
                        height="27"
                        rx="3"
                        stroke="#F4EFE6"
                        strokeOpacity="0.7"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M165 128v-4a7 4 0 0 1 14 0v4"
                        stroke="#C7A56B"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </section>

            {/* 18. Future Brand Extensions */}
            <section id="pc-18" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="18" title="Future Brand Extensions" />
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8F5F6] border border-[#301728]/15 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#301728]/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#301728]">
                    {futureBrandExtensions.statusNote}
                  </span>
                </div>
                <p className="font-[var(--font-serif)] text-xl sm:text-2xl text-[#141413] leading-relaxed">
                  {futureBrandExtensions.conceptSummary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {futureBrandExtensions.pillars.map((pillar, idx) => (
                    <div
                      key={pillar}
                      className="p-4 rounded-xl bg-white border border-[#141413]/8 flex items-baseline gap-3"
                    >
                      <span className="text-xs font-semibold tabular-nums text-[#8A4A64]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm text-[#2F2E2B] leading-relaxed">{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 19. Complete Brand Identity Specifications */}
            <section id="pc-19" className="scroll-mt-24 pt-6 border-t border-[#141413]/12">
              <ChapterHeader num="19" title="Complete Brand Identity Specifications" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-1">
                      Brand Name
                    </p>
                    <p className="text-xl font-bold text-[#141413]">
                      {brandIdentitySpecifications.brandName}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#141413]/8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
                      Original Logo Concept
                    </p>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#383734]">
                      {brandIdentitySpecifications.originalLogoConcept}
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#141413]/10 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
                      Typography Specification
                    </p>
                    <p
                      style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 700 }}
                      className="text-2xl sm:text-3xl text-[#301728] tracking-tight"
                    >
                      {brandIdentitySpecifications.typography}
                    </p>
                    <p className="text-xs text-[#5C5B57] mt-1">
                      Specimen set in Poppins Bold (700)
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#141413]/8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-1">
                      Packaging Direction
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#141413]">
                      {brandIdentitySpecifications.packaging}
                    </p>
                  </div>
                </div>
              </div>

              {/* Exact Pantone #301728 / White / Black Specification Swatches */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {brandIdentitySpecifications.paletteSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="p-5 rounded-xl border border-[#141413]/10 bg-white flex flex-col gap-3"
                  >
                    <div
                      style={{ backgroundColor: spec.hex }}
                      className="w-full h-16 rounded-lg border border-[#141413]/15"
                    />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5B57]">
                        {spec.label}
                      </p>
                      <div className="flex items-baseline justify-between gap-2 mt-1">
                        <span className="font-semibold text-sm text-[#141413]">
                          {spec.value}
                        </span>
                        <span className="text-xs font-mono tabular-nums text-[#5C5B57]">
                          {spec.hex}
                        </span>
                      </div>
                      <p className="text-xs text-[#5C5B57] mt-1 leading-relaxed">{spec.usage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
};
