import React from 'react';
import { motion } from 'motion/react';
import { KonspyreCaseStudyData } from '../data/konspyreCaseStudy';

interface KonspyreBehindTheBrandProps {
  study: KonspyreCaseStudyData;
}

const ChapterHeader: React.FC<{ num: string; title: string }> = ({ num, title }) => (
  <div className="flex items-baseline gap-3 mb-6">
    <span className="text-sm font-semibold tabular-nums text-[#B7934E]">{num}</span>
    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
      {title}
    </h3>
  </div>
);

export const KonspyreBehindTheBrand: React.FC<KonspyreBehindTheBrandProps> = ({
  study,
}) => {
  const {
    chapters,
    strategicApproach,
    brandNameThinking,
    marketResearch,
    competitiveLandscape,
    targetAudience,
    brandPositioning,
    brandFoundation,
    logoStory,
    identityAndPackaging,
    exclusivityAndCommunity,
    uniqueBrandExperience,
    advertisingConcept,
    brandConsistency,
  } = study;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Sticky Desktop Chapter Navigation */}
      <aside
        aria-label="Case study chapters"
        className="hidden lg:block lg:col-span-3 sticky top-24 pr-4"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-4">
          Strategy Index
        </p>
        <nav className="space-y-1.5 border-t border-[#141413]/10 pt-4">
          {chapters.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="flex items-baseline gap-2.5 py-1 text-[13px] text-[#5C5B57] hover:text-[#141413] transition-colors leading-snug"
            >
              <span className="tabular-nums text-[11px] font-semibold text-[#B7934E] shrink-0">
                {ch.num}
              </span>
              <span>{ch.title}</span>
            </a>
          ))}
        </nav>
      </aside>

      {/* Main 13-Chapter Editorial Report */}
      <div className="lg:col-span-9 space-y-20">
        {/* 01. The Strategic Approach */}
        <motion.section
          id="chapter-01"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-8"
        >
          <ChapterHeader num="01" title="The Strategic Approach" />

          <div className="p-6 sm:p-8 rounded-2xl bg-[#183630] text-[#F5F2EB] max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B7934E] mb-2">
              Guiding Philosophy
            </p>
            <p className="font-serif italic text-xl sm:text-2xl leading-relaxed">
              &ldquo;{strategicApproach.philosophy}&rdquo;
            </p>
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">
            {strategicApproach.intro}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl">
            {strategicApproach.workflowPillars.map((pillar, i) => (
              <div
                key={pillar}
                className="p-5 rounded-xl border border-[#141413]/10 bg-white"
              >
                <div className="text-xs font-semibold tabular-nums text-[#B7934E] mb-2">
                  Phase 0{i + 1}
                </div>
                <div className="text-sm font-semibold text-[#141413] leading-snug">
                  {pillar}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-2">
            <h4 className="text-lg font-semibold text-[#141413]">
              Focused Market Entry &amp; Product Architecture
            </h4>
            <p className="text-sm sm:text-base leading-relaxed text-[#5C5B57] max-w-3xl">
              {strategicApproach.entryStrategyIntro}
            </p>

            <div className="overflow-x-auto rounded-2xl border border-[#141413]/10 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#141413]/10 text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    <th className="py-3.5 px-5">Focus</th>
                    <th className="py-3.5 px-5">Product Line</th>
                    <th className="py-3.5 px-5">Price Band</th>
                    <th className="py-3.5 px-5">Strategic Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/8 text-sm">
                  {strategicApproach.productRange.map((row) => (
                    <tr key={row.category}>
                      <td className="py-3.5 px-5 tabular-nums font-semibold text-[#183630]">
                        {row.priority}
                      </td>
                      <td className="py-3.5 px-5 font-semibold text-[#141413] whitespace-nowrap">
                        {row.category}
                      </td>
                      <td className="py-3.5 px-5 tabular-nums font-medium text-[#141413] whitespace-nowrap">
                        {row.priceRange}
                      </td>
                      <td className="py-3.5 px-5 text-[#5C5B57]">{row.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-[#5C5B57] italic max-w-3xl">
              {strategicApproach.seasonalNote}
            </p>
          </div>
        </motion.section>

        {/* 02. Thinking Behind the Brand Name */}
        <motion.section
          id="chapter-02"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-6"
        >
          <ChapterHeader num="02" title="Thinking Behind the Brand Name" />

          <div className="p-8 rounded-2xl bg-[#183630] text-[#F5F2EB] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-[#B7934E] mb-2">
                Brand Name
              </div>
              <div className="font-serif italic text-4xl sm:text-5xl tracking-wide text-[#B7934E]">
                {brandNameThinking.wordmark}
              </div>
            </div>
            <p className="text-sm sm:text-base text-[#F5F2EB]/85 max-w-md leading-relaxed">
              {brandNameThinking.narrative}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {brandNameThinking.etymology.map((item) => (
              <div
                key={item.part}
                className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-2"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-serif italic text-2xl font-semibold text-[#183630]">
                    {item.part}
                  </span>
                  <span className="text-xs font-medium text-[#5C5B57]">
                    · {item.root}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#383734]">
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 03. Market Research & Consumer Insights */}
        <motion.section
          id="chapter-03"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-10"
        >
          <ChapterHeader num="03" title="Market Research & Consumer Insights" />

          <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">
            {marketResearch.intro}
          </p>

          {/* Survey Table 1: Purchase Frequency */}
          <div className="space-y-3">
            <h4 className="text-base font-semibold text-[#141413]">
              Most Frequently Purchased Clothing Categories
            </h4>
            <div className="overflow-x-auto rounded-2xl border border-[#141413]/10 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#141413]/10 text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    <th className="py-3.5 px-5">Category</th>
                    <th className="py-3.5 px-5">Usage Context</th>
                    <th className="py-3.5 px-5 text-right">Responses</th>
                    <th className="py-3.5 px-5 text-right">Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/8 text-sm">
                  {marketResearch.purchaseFrequency.map((row) => (
                    <tr key={row.category}>
                      <td className="py-3.5 px-5 font-semibold text-[#141413]">
                        {row.category}
                      </td>
                      <td className="py-3.5 px-5 text-[#5C5B57]">{row.context}</td>
                      <td className="py-3.5 px-5 text-right tabular-nums text-[#141413]">
                        {row.count}
                      </td>
                      <td className="py-3.5 px-5 text-right tabular-nums font-semibold text-[#183630]">
                        {row.share}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Core Frustrations & Why Current Brands Are Preferred */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-4">
              <h4 className="text-base font-semibold text-[#141413]">
                Primary Purchase Frustrations
              </h4>
              <div className="space-y-4">
                {marketResearch.frustrations.map((f) => (
                  <div key={f.title} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#141413]">{f.title}</span>
                      <span className="text-sm font-semibold tabular-nums text-[#183630]">
                        {f.share}
                      </span>
                    </div>
                    <p className="text-sm text-[#5C5B57] leading-relaxed">{f.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-4">
              <h4 className="text-base font-semibold text-[#141413]">
                Why Consumers Prefer Existing Labels
              </h4>
              <div className="space-y-3.5">
                {marketResearch.preferenceDrivers.map((d) => (
                  <div key={d.driver} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#141413]">{d.driver}</span>
                      <span className="text-sm font-semibold tabular-nums text-[#183630]">
                        {d.share}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#5C5B57] leading-relaxed">
                      {d.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Survey Table 2: Return & Exchange Triggers */}
          <div className="space-y-3">
            <h4 className="text-base font-semibold text-[#141413]">
              What Triggers Returns &amp; Exchanges
            </h4>
            <div className="overflow-x-auto rounded-2xl border border-[#141413]/10 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#141413]/10 text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    <th className="py-3.5 px-5">Return Trigger</th>
                    <th className="py-3.5 px-5 text-right">Share</th>
                    <th className="py-3.5 px-5">Root Cause Reported</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/8 text-sm">
                  {marketResearch.returnTriggers.map((row) => (
                    <tr key={row.reason}>
                      <td className="py-3.5 px-5 font-semibold text-[#141413]">
                        {row.reason}
                      </td>
                      <td className="py-3.5 px-5 text-right tabular-nums font-semibold text-[#183630]">
                        {row.share}
                      </td>
                      <td className="py-3.5 px-5 text-[#5C5B57]">{row.rootCause}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Overpriced Perception & Willingness to Pay More */}
          <div className="space-y-3">
            <h4 className="text-base font-semibold text-[#141413]">
              Where Consumers Feel Overcharged
            </h4>
            <div className="overflow-x-auto rounded-2xl border border-[#141413]/10 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#141413]/10 text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    <th className="py-3.5 px-5">Garment</th>
                    <th className="py-3.5 px-5">Fair Value</th>
                    <th className="py-3.5 px-5">Market Price</th>
                    <th className="py-3.5 px-5">Overpriced Score</th>
                    <th className="py-3.5 px-5">Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/8 text-sm">
                  {marketResearch.overpricedItems.map((row) => (
                    <tr key={row.item}>
                      <td className="py-3.5 px-5 font-semibold text-[#141413]">
                        {row.item}
                      </td>
                      <td className="py-3.5 px-5 tabular-nums text-[#5C5B57] whitespace-nowrap">
                        {row.fairValue}
                      </td>
                      <td className="py-3.5 px-5 tabular-nums text-[#141413] whitespace-nowrap">
                        {row.marketPrice}
                      </td>
                      <td className="py-3.5 px-5 tabular-nums font-semibold text-[#183630] whitespace-nowrap">
                        {row.perception}
                      </td>
                      <td className="py-3.5 px-5 text-[#5C5B57]">{row.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-semibold text-[#141413]">
              What Consumers Will Happily Pay More For
            </h4>
            <div className="overflow-x-auto rounded-2xl border border-[#141413]/10 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#141413]/10 text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                    <th className="py-3.5 px-5">Premium Feature</th>
                    <th className="py-3.5 px-5">Willingness-to-Pay Range</th>
                    <th className="py-3.5 px-5">Core Value Proposition</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/8 text-sm">
                  {marketResearch.willingnessToPay.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-3.5 px-5 font-semibold text-[#141413]">
                        {row.feature}
                      </td>
                      <td className="py-3.5 px-5 tabular-nums font-medium text-[#183630] whitespace-nowrap">
                        {row.premiumRange}
                      </td>
                      <td className="py-3.5 px-5 text-[#5C5B57]">{row.valueProposition}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Wishlist, Hard-to-Find & Switching Drivers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-4">
              <h4 className="text-base font-semibold text-[#141413]">
                Unmet Expectations &amp; Hard-to-Find Pieces
              </h4>
              <ul className="space-y-3 text-sm text-[#383734]">
                {marketResearch.wishlist.map((w) => (
                  <li key={w.title}>
                    <span className="font-semibold text-[#141413]">{w.title}: </span>
                    <span className="text-[#5C5B57]">{w.detail}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#141413]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
                  Hardest Items to Source
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#5C5B57]">
                  {marketResearch.hardToFindProducts.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-4">
              <h4 className="text-base font-semibold text-[#141413]">
                What Motivates Switching to a New Brand
              </h4>
              <div className="space-y-4">
                {marketResearch.switchingDrivers.map((sw) => (
                  <div key={sw.driver} className="space-y-1.5">
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-semibold text-[#141413]">{sw.driver}</span>
                      <span className="tabular-nums font-semibold text-[#183630]">
                        {sw.share}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#141413]/10 overflow-hidden">
                      <div
                        style={{ width: sw.share }}
                        className="h-full bg-[#183630] rounded-full"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-[#5C5B57]">{sw.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* 04. Competitive Landscape */}
        <motion.section
          id="chapter-04"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-8"
        >
          <ChapterHeader num="04" title="Competitive Landscape" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                Direct Competitors
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {competitiveLandscape.directCompetitors}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                Indirect Competitors
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {competitiveLandscape.indirectCompetitors}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-semibold text-[#141413]">
              Existing Market Tiers
            </h4>
            <div className="divide-y divide-[#141413]/10 border-y border-[#141413]/10">
              {competitiveLandscape.tiers.map((t) => (
                <div
                  key={t.tier}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 text-sm"
                >
                  <span className="sm:col-span-4 font-semibold text-[#141413]">
                    {t.tier}
                  </span>
                  <span className="sm:col-span-8 text-[#5C5B57]">{t.brands}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-base font-semibold text-[#141413]">
              Competitor Friction Audit — What Competitors Are Missing
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {competitiveLandscape.competitorGaps.map((comp) => (
                <div
                  key={comp.brand}
                  className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-3"
                >
                  <div>
                    <div className="text-lg font-semibold text-[#141413]">
                      {comp.brand}
                    </div>
                    <div className="text-xs text-[#5C5B57]">Source: {comp.source}</div>
                  </div>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-[#383734] leading-relaxed">
                    {comp.gaps.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-[#EEF3F1] border border-[#183630]/15 space-y-3">
            <h4 className="text-base font-semibold text-[#183630]">
              Operational Standards KONSPYRE Must Protect
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#141413]">
              {competitiveLandscape.strategicGuardrails.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#B7934E] font-bold" aria-hidden="true">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* 05. Understanding the Target Audience */}
        <motion.section
          id="chapter-05"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-8"
        >
          <ChapterHeader num="05" title="Understanding the Target Audience" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                Demographics
              </div>
              <dl className="divide-y divide-[#141413]/8 text-sm">
                {targetAudience.demographics.map((item) => (
                  <div key={item.label} className="py-2.5 grid grid-cols-12 gap-3">
                    <dt className="col-span-4 font-semibold text-[#141413]">{item.label}</dt>
                    <dd className="col-span-8 text-[#5C5B57]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                Psychographics
              </div>
              <dl className="divide-y divide-[#141413]/8 text-sm">
                {targetAudience.psychographics.map((item) => (
                  <div key={item.label} className="py-2.5 grid grid-cols-12 gap-3">
                    <dt className="col-span-4 font-semibold text-[#141413]">{item.label}</dt>
                    <dd className="col-span-8 text-[#5C5B57]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
              Purchasing Behavior
            </div>
            <p className="text-base text-[#141413] leading-relaxed">
              {targetAudience.purchasingBehavior}
            </p>
          </div>
        </motion.section>

        {/* 06. Brand Positioning */}
        <motion.section
          id="chapter-06"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-8"
        >
          <ChapterHeader num="06" title="Brand Positioning" />

          <div className="p-7 sm:p-9 rounded-2xl bg-[#EEF3F1] border border-[#183630]/15 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#183630] mb-3">
              Positioning Statement
            </div>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#141413] leading-snug">
              &ldquo;{brandPositioning.statement}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl border border-[#141413]/10 bg-white">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-1.5">
                Value Proposition
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {brandPositioning.valueProposition}
              </p>
            </div>
            <div className="p-5 rounded-xl border border-[#141413]/10 bg-white">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-1.5">
                Favorable Image
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {brandPositioning.favorableImage}
              </p>
            </div>
            <div className="p-5 rounded-xl border border-[#141413]/10 bg-white">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-1.5">
                Core Message
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {brandPositioning.coreMessage}
              </p>
            </div>
          </div>

          <p className="text-base text-[#383734] leading-relaxed max-w-3xl">
            <span className="font-semibold text-[#141413]">Point of Distinction: </span>
            {brandPositioning.distinctiveness}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {brandPositioning.pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="p-5 rounded-xl border border-[#141413]/10 bg-white space-y-1.5"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[#183630]">
                  {pillar.label}
                </div>
                <p className="text-sm sm:text-[15px] text-[#383734] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 07. Brand Foundation */}
        <motion.section
          id="chapter-07"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-6"
        >
          <ChapterHeader num="07" title="Brand Foundation" />

          <div className="p-6 sm:p-8 rounded-2xl border border-[#141413]/10 bg-white space-y-2 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
              Brand Vision
            </div>
            <p className="text-lg sm:text-xl font-medium text-[#141413] leading-relaxed">
              {brandFoundation.vision}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            <div className="p-5 rounded-xl border border-[#141413]/10 bg-white">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-1">
                Tone
              </div>
              <div className="text-base font-semibold text-[#141413]">
                {brandFoundation.tone}
              </div>
            </div>
            <div className="p-5 rounded-xl border border-[#141413]/10 bg-white">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-1">
                Voice
              </div>
              <div className="text-base font-semibold text-[#141413]">
                {brandFoundation.voice}
              </div>
            </div>
            <div className="p-5 rounded-xl border border-[#141413]/10 bg-white">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-1">
                Personality
              </div>
              <div className="text-base font-semibold text-[#141413]">
                {brandFoundation.personality}
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed max-w-3xl">
            {brandFoundation.communicationRule}
          </p>
        </motion.section>

        {/* 08. The Story Behind the Logo */}
        <motion.section
          id="chapter-08"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-6"
        >
          <ChapterHeader num="08" title="The Story Behind the Logo" />

          <p className="text-base sm:text-lg leading-relaxed text-[#141413] max-w-3xl">
            {logoStory.intro}
          </p>
          <p className="text-base leading-relaxed text-[#5C5B57] max-w-3xl">
            {logoStory.symbolismParagraph}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {logoStory.elements.map((el) => (
              <div
                key={el.title}
                className="p-5 rounded-xl border border-[#141413]/10 bg-white space-y-2"
              >
                <div className="text-sm font-semibold text-[#183630]">{el.title}</div>
                <p className="text-sm text-[#5C5B57] leading-relaxed">{el.description}</p>
              </div>
            ))}
          </div>

          <figure className="space-y-2.5 pt-2">
            <div className="rounded-2xl overflow-hidden border border-[#141413]/10 bg-[#183630]">
              <img
                src={logoStory.plateImage}
                alt={logoStory.plateCaption}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
            <figcaption className="text-xs text-[#5C5B57]">
              {logoStory.plateCaption}
            </figcaption>
          </figure>
        </motion.section>

        {/* 09. Brand Identity & Packaging */}
        <motion.section
          id="chapter-09"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-8"
        >
          <ChapterHeader num="09" title="Brand Identity & Packaging" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
                Color Palette
              </div>
              <div className="space-y-3">
                {identityAndPackaging.colors.map((c) => (
                  <div key={c.hex} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        style={{ backgroundColor: c.hex }}
                        className="w-9 h-9 rounded-lg border border-[#141413]/12 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#141413]">{c.name}</div>
                        <div className="text-xs text-[#5C5B57] truncate">{c.role}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-[#5C5B57] shrink-0">
                      {c.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white flex flex-col justify-between space-y-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-2">
                  Typography &amp; Material Standard
                </div>
                <p className="text-base font-semibold text-[#141413] mb-2">
                  {identityAndPackaging.typography}
                </p>
                <p className="text-sm text-[#5C5B57] leading-relaxed">
                  {identityAndPackaging.packagingMaterial}
                </p>
              </div>

              <div className="pt-4 border-t border-[#141413]/10 font-serif italic text-3xl text-[#183630]">
                KONSPYRE_
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {identityAndPackaging.unboxingSteps.map((step) => (
              <div
                key={step.title}
                className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-2"
              >
                <div className="text-sm font-semibold text-[#183630]">{step.title}</div>
                <p className="text-sm sm:text-[15px] text-[#383734] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <figure className="space-y-2.5">
            <div className="rounded-2xl overflow-hidden border border-[#141413]/10 bg-[#183630]">
              <img
                src={identityAndPackaging.plateImage}
                alt={identityAndPackaging.plateCaption}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
            <figcaption className="text-xs text-[#5C5B57]">
              {identityAndPackaging.plateCaption}
            </figcaption>
          </figure>
        </motion.section>

        {/* 10. Exclusivity Strategy & Community */}
        <motion.section
          id="chapter-10"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-6"
        >
          <ChapterHeader num="10" title="Exclusivity Strategy & Community" />
          <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">
            {exclusivityAndCommunity.intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {exclusivityAndCommunity.pillars.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-2"
              >
                <div className="text-base font-semibold text-[#141413]">{p.title}</div>
                <p className="text-sm text-[#5C5B57] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 11. Unique Brand Experience */}
        <motion.section
          id="chapter-11"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-6"
        >
          <ChapterHeader num="11" title="Unique Brand Experience" />
          <div className="p-7 sm:p-9 rounded-2xl bg-[#183630] text-[#F5F2EB] space-y-4 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#B7934E]">
              {uniqueBrandExperience.olfactoryTitle}
            </div>
            <p className="text-base sm:text-lg leading-relaxed text-[#F5F2EB]/95">
              {uniqueBrandExperience.olfactoryDescription}
            </p>
            <p className="text-sm leading-relaxed text-[#F5F2EB]/75 pt-2 border-t border-[#F5F2EB]/15">
              {uniqueBrandExperience.collarRevealNote}
            </p>
          </div>
        </motion.section>

        {/* 12. Advertising Concept & Creative Direction */}
        <motion.section
          id="chapter-12"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-8"
        >
          <ChapterHeader num="12" title="Advertising Concept & Creative Direction" />

          <div className="space-y-4 max-w-3xl">
            <p className="text-base sm:text-lg leading-relaxed text-[#141413]">
              {advertisingConcept.mediaStrategy}
            </p>
            <p className="text-base leading-relaxed text-[#5C5B57]">
              {advertisingConcept.creativeDirectionIntro}
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-[#383734]">
              {advertisingConcept.environmentDetails.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-base font-semibold text-[#141413]">
              Brand Film Script — Scene-by-Scene Breakdown
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {advertisingConcept.scriptScenes.map((scene) => (
                <div
                  key={scene.scene}
                  className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-2.5"
                >
                  <div className="text-sm font-semibold text-[#183630]">
                    {scene.scene}
                  </div>
                  <div className="text-xs font-medium text-[#5C5B57]">
                    Setting: {scene.setting}
                  </div>
                  <p className="text-sm text-[#383734] leading-relaxed">{scene.action}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-3 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]">
              Mandatory Detail &amp; Close-Up Shots
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#141413]">
              {advertisingConcept.closeupShots.map((shot) => (
                <li key={shot} className="flex items-center gap-2">
                  <span className="text-[#B7934E] font-bold" aria-hidden="true">
                    ·
                  </span>
                  <span>{shot}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* 13. Brand Consistency */}
        <motion.section
          id="chapter-13"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#141413]/10 space-y-6"
        >
          <ChapterHeader num="13" title="Brand Consistency" />
          <p className="text-base sm:text-lg leading-relaxed text-[#383734] max-w-3xl">
            {brandConsistency.summary}
          </p>
          <ul className="divide-y divide-[#141413]/10 border-y border-[#141413]/10 max-w-3xl">
            {brandConsistency.commitments.map((c) => (
              <li key={c} className="py-3.5 text-sm sm:text-base text-[#141413]">
                {c}
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
};
