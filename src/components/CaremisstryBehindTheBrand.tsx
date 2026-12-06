import React from 'react';
import { motion } from 'motion/react';
import { CaremisstryCaseStudyData } from '../data/caremisstryCaseStudy';

interface CaremisstryBehindTheBrandProps {
  study: CaremisstryCaseStudyData;
}

const ChapterHeader: React.FC<{ num: string; title: string }> = ({ num, title }) => (
  <div className="flex items-baseline gap-3 mb-6">
    <span className="text-sm font-semibold tabular-nums text-[#974B3E]">{num}</span>
    <h3 className="font-[var(--font-cinzel)] text-xl sm:text-2xl lg:text-[26px] font-semibold tracking-wide text-[#000000]">
      {title}
    </h3>
  </div>
);

export const CaremisstryBehindTheBrand: React.FC<CaremisstryBehindTheBrandProps> = ({
  study,
}) => {
  const {
    chapters,
    ideaBehindBrand,
    marketOpportunity,
    circadianUnderstanding,
    alternativeDirection,
    objectivesAndChallenges,
    marketResearch,
    consumerInsights,
    targetAudience,
    brandStrategyAndEntry,
    brandFoundation,
    brandPositioning,
    productStrategy,
    personalityAndCommunication,
    storyBehindName,
    logoDirection,
    visualIdentity,
    advertisingAndCommunication,
  } = study;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Sticky Desktop Chapter Navigation */}
      <aside
        aria-label="CAREMISSTRY chapters"
        className="hidden lg:block lg:col-span-3 sticky top-24 pr-4"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#974B3E] mb-4">
          Strategy Index
        </p>
        <nav className="space-y-1.5 border-t border-[#141413]/12 pt-4">
          {chapters.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="flex items-baseline gap-2.5 py-1 text-[12.5px] text-[#5C5B57] hover:text-[#974B3E] transition-colors leading-snug"
            >
              <span className="tabular-nums text-[11px] font-semibold text-[#974B3E] shrink-0">
                {ch.num}
              </span>
              <span>{ch.title}</span>
            </a>
          ))}
        </nav>
      </aside>

      {/* Main 17-Chapter Scientific Brand Strategy Report */}
      <div className="lg:col-span-9 space-y-20">
        {/* 01. The Idea Behind CAREMISSTRY */}
        <motion.section
          id="chapter-01"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="01" title="The Idea Behind CAREMISSTRY" />
          <p className="text-base sm:text-lg leading-relaxed text-[#141413] max-w-3xl">
            {ideaBehindBrand.rationale}
          </p>
          <div className="p-6 sm:p-7 rounded-2xl bg-[#974B3E] text-white max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-white/75 mb-2">
              Strategic Leap
            </div>
            <p className="text-base sm:text-lg leading-relaxed">
              {ideaBehindBrand.strategicDecision}
            </p>
          </div>
        </motion.section>

        {/* 02. Identifying the Market Opportunity */}
        <motion.section
          id="chapter-02"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-8"
        >
          <ChapterHeader num="02" title="Identifying the Market Opportunity" />
          <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">
            {marketOpportunity.circadianGap}
          </p>

          <div className="p-6 sm:p-8 rounded-2xl border border-[#141413]/12 bg-white space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-[var(--font-cinzel)] text-lg font-semibold text-[#000000]">
                Anti-Aging &amp; Prejuvenation Category Benchmarks
              </h4>
              <span className="text-xs text-[#5C5B57]">
                Source: {marketOpportunity.antiAgingStats.source}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 border-t border-[#141413]/10">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#5C5B57] mb-1">
                  2025 / 2026 Market Value
                </div>
                <div className="text-xl font-semibold tabular-nums text-[#974B3E]">
                  {marketOpportunity.antiAgingStats.marketValue2025}
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#5C5B57] mb-1">
                  2033 – 2035 Projection
                </div>
                <div className="text-xl font-semibold tabular-nums text-[#000000]">
                  {marketOpportunity.antiAgingStats.projected2035}
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#5C5B57] mb-1">
                  Growth Rate
                </div>
                <div className="text-xl font-semibold tabular-nums text-[#974B3E]">
                  {marketOpportunity.antiAgingStats.cagr}
                </div>
              </div>
            </div>

            <p className="text-sm text-[#383734] leading-relaxed">
              {marketOpportunity.antiAgingStats.adoption}
            </p>

            <ul className="divide-y divide-[#141413]/8 border-t border-[#141413]/10 text-sm text-[#141413]">
              {marketOpportunity.antiAgingStats.categoryShares.map((share) => (
                <li key={share} className="py-2.5 tabular-nums">
                  {share}
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* 03. Understanding Circadian Skincare */}
        <motion.section
          id="chapter-03"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-8"
        >
          <ChapterHeader num="03" title="Understanding Circadian Skincare" />

          <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">
            {circadianUnderstanding.definition}
          </p>

          {/* Scientific Day / Night Biological Clock Diagram */}
          <div className="p-6 sm:p-8 rounded-2xl border border-[#141413]/12 bg-white space-y-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                24-Hour Skin Bio-Rhythm Cycle
              </span>
              {/* Subtle DNA & Sun/Moon scientific SVG motif */}
              <svg viewBox="0 0 100 28" fill="none" className="w-24 h-7 text-[#974B3E]" aria-hidden="true">
                <circle cx="16" cy="14" r="6" stroke="currentColor" strokeWidth="1.6" />
                <path d="M16 4V6M16 22V24M6 14H8M24 14H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M36 10C44 4 52 24 60 10C68 4 72 20 76 14" stroke="#141413" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M36 18C44 24 52 4 60 18C68 24 72 8 76 14" stroke="#974B3E" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M89 8A6 6 0 1 0 95 19A5 5 0 1 1 89 8Z" stroke="#141413" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {circadianUnderstanding.phases.map((phase, idx) => (
                <div
                  key={phase.title}
                  className="p-5 rounded-xl border border-[#141413]/10 bg-[#fcfcfa] space-y-2"
                >
                  <div className="text-xs font-semibold tabular-nums text-[#974B3E]">
                    0{idx + 1}
                  </div>
                  <h4 className="font-[var(--font-cinzel)] text-base font-semibold text-[#000000]">
                    {phase.title}
                  </h4>
                  <p className="text-sm text-[#5C5B57] leading-relaxed">{phase.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <figure className="space-y-2.5">
            <div className="rounded-2xl overflow-hidden border border-[#141413]/12 bg-[#974B3E]">
              <img
                src={circadianUnderstanding.plateImage}
                alt={circadianUnderstanding.plateCaption}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
            <figcaption className="text-xs text-[#5C5B57]">
              {circadianUnderstanding.plateCaption}
            </figcaption>
          </figure>
        </motion.section>

        {/* 04. Alternative Brand Direction */}
        <motion.section
          id="chapter-04"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="04" title="Alternative Brand Direction" />
          <div className="p-6 sm:p-8 rounded-2xl border border-[#141413]/12 bg-white space-y-4 max-w-3xl">
            <h4 className="font-[var(--font-cinzel)] text-lg font-semibold text-[#974B3E]">
              {alternativeDirection.title}
            </h4>
            <p className="text-base text-[#383734] leading-relaxed">
              {alternativeDirection.concept}
            </p>
            <div className="pt-2 border-t border-[#141413]/10">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
                Core Category Focus Considered
              </div>
              <p className="text-sm font-medium text-[#141413]">
                {alternativeDirection.focusAreas.join(' · ')}
              </p>
            </div>
            <p className="text-sm text-[#5C5B57] leading-relaxed pt-2 border-t border-[#141413]/10">
              <span className="font-semibold text-[#141413]">Decision to Prioritise Circadian Skincare: </span>
              {alternativeDirection.whyCircadianWon}
            </p>
          </div>
        </motion.section>

        {/* 05. Brand Objectives & Business Challenges */}
        <motion.section
          id="chapter-05"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="05" title="Brand Objectives & Business Challenges" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                Strategic Objectives
              </div>
              <ul className="space-y-2.5 text-sm text-[#383734] leading-relaxed">
                {objectivesAndChallenges.objectives.map((obj, idx) => (
                  <li key={obj} className="flex items-baseline gap-2.5">
                    <span className="tabular-nums text-xs font-semibold text-[#974B3E]">
                      0{idx + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#000000]">
                Business Challenges
              </div>
              <ul className="space-y-2.5 text-sm text-[#383734] leading-relaxed">
                {objectivesAndChallenges.challenges.map((ch, idx) => (
                  <li key={ch} className="flex items-baseline gap-2.5">
                    <span className="tabular-nums text-xs font-semibold text-[#5C5B57]">
                      0{idx + 1}
                    </span>
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* 06. Market Research & Competitive Landscape */}
        <motion.section
          id="chapter-06"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-8"
        >
          <ChapterHeader num="06" title="Market Research & Competitive Landscape" />

          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-base font-semibold text-[#141413]">
                Top 5 Recent Skincare Entrants (2024–2026) &amp; Established Natural Leader
              </h4>
              <span className="text-xs text-[#5C5B57]">Source: {marketResearch.source}</span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#141413]/12 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#141413]/10 text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    <th className="py-3.5 px-5">Brand</th>
                    <th className="py-3.5 px-5">Positioning</th>
                    <th className="py-3.5 px-5">Hero Category</th>
                    <th className="py-3.5 px-5">Channel</th>
                    <th className="py-3.5 px-5">Price Tier</th>
                    <th className="py-3.5 px-5">Strategic Edge</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/8 text-sm">
                  {[...marketResearch.recentTopBrands, marketResearch.establishedLeader].map(
                    (row) => (
                      <tr key={row.brand}>
                        <td className="py-3.5 px-5 font-semibold text-[#141413] whitespace-nowrap">
                          {row.brand}
                        </td>
                        <td className="py-3.5 px-5 text-[#383734]">{row.positioning}</td>
                        <td className="py-3.5 px-5 text-[#5C5B57]">{row.heroCategory}</td>
                        <td className="py-3.5 px-5 text-[#5C5B57] whitespace-nowrap">
                          {row.channel}
                        </td>
                        <td className="py-3.5 px-5 font-medium text-[#974B3E] whitespace-nowrap">
                          {row.priceTier}
                        </td>
                        <td className="py-3.5 px-5 text-[#5C5B57]">{row.strategicEdge}</td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Direct Competitor: Oteria + Indirect: Dr Irena Eris */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-6 sm:p-7 rounded-2xl border border-[#974B3E]/25 bg-white space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                    Direct Circadian Competitor
                  </span>
                  <h4 className="font-[var(--font-cinzel)] text-2xl font-semibold text-[#000000]">
                    {marketResearch.directCompetitor.brand}
                  </h4>
                </div>
                <span className="text-xs text-[#5C5B57]">
                  Source: {marketResearch.directCompetitor.source}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#383734] leading-relaxed">
                {marketResearch.directCompetitor.positioning}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {marketResearch.directCompetitor.phases.map((p) => (
                  <div
                    key={p.name}
                    className="p-3.5 rounded-xl border border-[#141413]/10 bg-[#fcfcfa]"
                  >
                    <div className="text-xs font-semibold text-[#974B3E] mb-1">
                      {p.name}
                    </div>
                    <p className="text-xs text-[#5C5B57] leading-snug">{p.focus}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#141413]/10 text-xs">
                <div>
                  <span className="font-semibold text-[#141413] block mb-0.5">Price Range</span>
                  <span className="tabular-nums text-[#5C5B57]">
                    {marketResearch.directCompetitor.priceRange}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-[#141413] block mb-0.5">Hero Category</span>
                  <span className="text-[#5C5B57]">
                    {marketResearch.directCompetitor.heroCategory}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-[#141413] block mb-0.5">Vision</span>
                  <span className="text-[#5C5B57]">{marketResearch.directCompetitor.vision}</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#5C5B57]">
                <span className="font-semibold text-[#141413]">Target Audience: </span>
                {marketResearch.directCompetitor.targetAudience}
              </p>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl border border-[#141413]/12 bg-[#fcfcfa] flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                  Indirect Scientific Benchmark
                </div>
                <h4 className="font-[var(--font-cinzel)] text-xl font-semibold text-[#000000]">
                  {marketResearch.indirectCompetitor.brand}
                </h4>
                <p className="text-sm text-[#5C5B57] leading-relaxed">
                  {marketResearch.indirectCompetitor.note}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 07. Consumer Insights & Market Gaps */}
        <motion.section
          id="chapter-07"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="07" title="Consumer Insights & Market Gaps" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                Customer Pain Points
              </div>
              <ul className="list-disc pl-5 space-y-2 text-sm text-[#383734] leading-relaxed">
                {consumerInsights.painPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#000000]">
                Identified White Space
              </div>
              <ul className="space-y-3 text-sm text-[#383734] leading-relaxed">
                {consumerInsights.identifiedGaps.map((gap, idx) => (
                  <li key={gap} className="flex items-baseline gap-2.5">
                    <span className="tabular-nums text-xs font-semibold text-[#974B3E]">
                      0{idx + 1}
                    </span>
                    <span>{gap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* 08. Target Audience & Market Segmentation */}
        <motion.section
          id="chapter-08"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="08" title="Target Audience & Market Segmentation" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                Primary Audience · Ages 28–40
              </div>
              <dl className="divide-y divide-[#141413]/8 text-sm">
                {targetAudience.primary.map((item) => (
                  <div key={item.label} className="py-2.5 grid grid-cols-12 gap-3">
                    <dt className="col-span-4 font-semibold text-[#141413]">{item.label}</dt>
                    <dd className="col-span-8 text-[#5C5B57]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                Secondary Audience (Expansion) · Ages 16–28
              </div>
              <dl className="divide-y divide-[#141413]/8 text-sm">
                {targetAudience.secondary.map((item) => (
                  <div key={item.label} className="py-2.5 grid grid-cols-12 gap-3">
                    <dt className="col-span-4 font-semibold text-[#141413]">{item.label}</dt>
                    <dd className="col-span-8 text-[#5C5B57]">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="pt-3 border-t border-[#141413]/10 text-xs text-[#5C5B57]">
                <span className="font-semibold text-[#141413]">Purchasing Behaviour: </span>
                {targetAudience.purchasingBehavior}
              </div>
            </div>
          </div>
        </motion.section>

        {/* 09. Brand Strategy & Product Entry */}
        <motion.section
          id="chapter-09"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="09" title="Brand Strategy & Product Entry" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {brandStrategyAndEntry.phasedApproach.map((stage) => (
              <div
                key={stage.phase}
                className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-3"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                  {stage.statusLabel}
                </div>
                <h4 className="font-[var(--font-cinzel)] text-lg font-semibold text-[#000000]">
                  {stage.phase}
                </h4>
                <p className="text-sm text-[#383734] leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#5C5B57] italic max-w-3xl">
            {brandStrategyAndEntry.audienceExpansionNote}
          </p>
        </motion.section>

        {/* 10. Brand Foundation */}
        <motion.section
          id="chapter-10"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="10" title="Brand Foundation" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                Vision
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {brandFoundation.vision}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                Mission
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {brandFoundation.mission}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                Purpose
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {brandFoundation.purpose}
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-3">
              Brand Values
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-[#141413]">
              {brandFoundation.values.map((val) => (
                <div key={val} className="py-1.5 border-b border-[#141413]/10">
                  {val}
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 11. Brand Positioning */}
        <motion.section
          id="chapter-11"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="11" title="Brand Positioning" />
          <div className="p-7 sm:p-9 rounded-2xl bg-[#974B3E] text-white space-y-3 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Positioning Statement
            </div>
            <p className="font-[var(--font-cinzel)] text-xl sm:text-2xl leading-snug">
              {brandPositioning.statement}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            <div className="p-5 rounded-xl border border-[#141413]/12 bg-white">
              <div className="text-xs uppercase tracking-wider text-[#5C5B57] mb-1">
                Value Proposition
              </div>
              <div className="text-sm font-medium text-[#141413]">
                {brandPositioning.valueProposition}
              </div>
            </div>
            <div className="p-5 rounded-xl border border-[#141413]/12 bg-white">
              <div className="text-xs uppercase tracking-wider text-[#5C5B57] mb-1">
                Favorable Image
              </div>
              <div className="text-sm font-medium text-[#141413]">
                {brandPositioning.favorableImage}
              </div>
            </div>
            <div className="p-5 rounded-xl border border-[#141413]/12 bg-white">
              <div className="text-xs uppercase tracking-wider text-[#5C5B57] mb-1">
                Desired Personality
              </div>
              <div className="text-sm font-medium text-[#141413]">
                {brandPositioning.desiredPersonality}
              </div>
            </div>
          </div>
        </motion.section>

        {/* 12. Product Strategy & Features */}
        <motion.section
          id="chapter-12"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-8"
        >
          <ChapterHeader num="12" title="Product Strategy & Features" />

          <div className="space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
              Proposed Hero Circadian Product Concepts (In Development)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {productStrategy.proposedHeroConcepts.map((item) => (
                <div
                  key={item.name}
                  className="p-6 rounded-2xl border border-[#974B3E]/30 bg-white space-y-2"
                >
                  <div className="text-xs font-medium text-[#974B3E]">{item.status}</div>
                  <h4 className="font-[var(--font-cinzel)] text-lg font-semibold text-[#000000]">
                    {item.name}
                  </h4>
                  <p className="text-sm text-[#383734] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-3 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
              Secondary Entry Category · Anti-Aging &amp; Prejuvenation Features
            </div>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#383734]">
              {productStrategy.currentEntryFeatures.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* 13. Brand Personality & Communication */}
        <motion.section
          id="chapter-13"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="13" title="Brand Personality & Communication" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                Archetypes
              </div>
              <p className="font-[var(--font-cinzel)] text-2xl text-[#000000]">
                {personalityAndCommunication.archetypes.join(' · ')}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                Tone of Voice
              </div>
              <p className="text-sm sm:text-base font-medium text-[#141413] leading-relaxed">
                {personalityAndCommunication.toneOfVoice.join(' · ')}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#974B3E]">
                Core Attributes
              </div>
              <p className="text-sm sm:text-base font-medium text-[#141413] leading-relaxed">
                {personalityAndCommunication.attributes.join(' · ')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* 14. The Story Behind the Name */}
        <motion.section
          id="chapter-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="14" title="The Story Behind the Name" />
          <div className="p-6 rounded-2xl bg-[#974B3E] text-white max-w-3xl">
            <div className="font-[var(--font-cinzel)] text-2xl sm:text-3xl tracking-wide">
              {storyBehindName.formula}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {storyBehindName.parts.map((part) => (
              <div
                key={part.token}
                className="p-5 rounded-xl border border-[#141413]/12 bg-white space-y-2"
              >
                <div className="font-[var(--font-cinzel)] text-lg font-semibold text-[#974B3E]">
                  {part.token}
                </div>
                <p className="text-sm text-[#383734] leading-relaxed">{part.meaning}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 15. Idea to Identity – Logo Direction */}
        <motion.section
          id="chapter-15"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="15" title="Idea to Identity – Logo Direction" />
          <p className="text-base sm:text-lg text-[#383734] leading-relaxed max-w-3xl">
            {logoDirection.intro}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {logoDirection.symbols.map((item) => (
              <div
                key={item.symbol}
                className="p-5 rounded-xl border border-[#141413]/12 bg-white space-y-1.5"
              >
                <div className="text-sm font-semibold text-[#974B3E]">{item.symbol}</div>
                <p className="text-sm text-[#5C5B57] leading-relaxed">{item.meaning}</p>
              </div>
            ))}
          </div>
          <figure className="space-y-2.5">
            <div className="rounded-2xl overflow-hidden border border-[#141413]/12 bg-[#974B3E]">
              <img
                src={logoDirection.plateImage}
                alt={logoDirection.plateCaption}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
            <figcaption className="text-xs text-[#5C5B57]">
              {logoDirection.plateCaption}
            </figcaption>
          </figure>
        </motion.section>

        {/* 16. Visual Identity & Brand Elements */}
        <motion.section
          id="chapter-16"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="16" title="Visual Identity & Brand Elements" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                Color Palette
              </div>
              <div className="space-y-3">
                {visualIdentity.colors.map((c) => (
                  <div key={c.hex} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        style={{ backgroundColor: c.hex }}
                        className="w-9 h-9 rounded-lg border border-[#141413]/15 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#141413]">{c.name}</div>
                        <div className="text-xs text-[#5C5B57] truncate">{c.note}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-[#5C5B57] shrink-0">
                      {c.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-[#141413]/12 bg-white space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                  Typography, Mascot &amp; Tagline Slot
                </div>
                <div className="font-[var(--font-cinzel)] text-3xl text-[#000000]">
                  CAREMISSTRY
                </div>
                <p className="text-sm text-[#383734]">
                  <span className="font-semibold text-[#141413]">Typeface: </span>
                  {visualIdentity.typography}
                </p>
                <p className="text-sm text-[#383734]">
                  <span className="font-semibold text-[#141413]">Mascot Concept: </span>
                  {visualIdentity.mascot}
                </p>
              </div>
              <p className="text-xs text-[#5C5B57] italic pt-3 border-t border-[#141413]/10">
                {visualIdentity.taglinePlaceholder}
              </p>
            </div>
          </div>
        </motion.section>

        {/* 17. Advertising & Brand Communication */}
        <motion.section
          id="chapter-17"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/12 space-y-6"
        >
          <ChapterHeader num="17" title="Advertising & Brand Communication" />
          <div className="p-7 sm:p-9 rounded-2xl bg-[#974B3E] text-white max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">
              Core Campaign Statement
            </div>
            <p className="font-[var(--font-cinzel)] text-2xl sm:text-3xl leading-snug">
              {advertisingAndCommunication.adStatement}
            </p>
          </div>
          <ul className="divide-y divide-[#141413]/10 border-y border-[#141413]/10 max-w-3xl">
            {advertisingAndCommunication.strategyPoints.map((pt, idx) => (
              <li key={pt} className="py-3.5 flex items-baseline gap-3 text-sm sm:text-base text-[#141413]">
                <span className="tabular-nums text-xs font-semibold text-[#974B3E]">
                  0{idx + 1}
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
};
