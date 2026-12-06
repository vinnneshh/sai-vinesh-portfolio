import React from 'react';
import { motion } from 'motion/react';
import { SukhaCaseStudyData } from '../data/sukhaCaseStudy';

interface SukhaBehindTheBrandProps {
  study: SukhaCaseStudyData;
}

const ChapterHeader: React.FC<{ num: string; title: string }> = ({ num, title }) => (
  <div className="flex items-baseline gap-3 mb-6">
    <span className="text-sm font-semibold tabular-nums text-[#6B7340]">{num}</span>
    <h3 className="font-[var(--font-forum)] text-2xl sm:text-3xl tracking-tight text-[#6D3A2A]">
      {title}
    </h3>
  </div>
);

export const SukhaBehindTheBrand: React.FC<SukhaBehindTheBrandProps> = ({ study }) => {
  const {
    chapters,
    ideaBehindSukha,
    marketOpportunityAndVision,
    businessModelAndPackages,
    infrastructureAndHospitality,
    businessChallenges,
    customerPainPoints,
    targetAudience,
    brandFoundation,
    brandPositioning,
    selfReflectionGarden,
    wellnessFeatures,
    personalityAndCommunication,
    logoStory,
    visualIdentity,
  } = study;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Sticky Desktop Chapter Navigation */}
      <aside
        aria-label="Sukha Sanctuary chapters"
        className="hidden lg:block lg:col-span-3 sticky top-24 pr-4"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6D3A2A]/75 mb-4">
          Strategy Index
        </p>
        <nav className="space-y-1.5 border-t border-[#6D3A2A]/15 pt-4">
          {chapters.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="flex items-baseline gap-2.5 py-1 text-[13px] text-[#5C5B57] hover:text-[#6D3A2A] transition-colors leading-snug"
            >
              <span className="tabular-nums text-[11px] font-semibold text-[#6B7340] shrink-0">
                {ch.num}
              </span>
              <span>{ch.title}</span>
            </a>
          ))}
        </nav>
      </aside>

      {/* Main 14-Chapter Sanctuary Strategy */}
      <div className="lg:col-span-9 space-y-20">
        {/* 01. The Idea Behind Sukha */}
        <motion.section
          id="chapter-01"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-8"
        >
          <ChapterHeader num="01" title="The Idea Behind Sukha" />

          <div className="p-7 sm:p-9 rounded-2xl bg-[#6D3A2A] text-[#DEC898] space-y-3 max-w-3xl">
            <div className="text-xs uppercase tracking-[0.16em] text-[#DEC898]/80">
              {study.sanskritMeaning}
            </div>
            <p className="font-[var(--font-forum)] text-2xl sm:text-3xl leading-snug text-[#FAF6EC]">
              {ideaBehindSukha.coreInsight}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ideaBehindSukha.whyThisProject.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2"
              >
                <div className="text-xs font-semibold tabular-nums text-[#6B7340]">
                  0{idx + 1} · Origin Thinking
                </div>
                <h4 className="font-[var(--font-forum)] text-xl text-[#6D3A2A]">
                  {item.title}
                </h4>
                <p className="text-sm text-[#383734] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 02. Market Opportunity & Future Vision */}
        <motion.section
          id="chapter-02"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="02" title="Market Opportunity & Future Vision" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Wellness Direction
              </div>
              <p className="text-base text-[#141413] leading-relaxed">
                {marketOpportunityAndVision.wellbeingContext}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-[#FAF6EC] space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6D3A2A]">
                Long-Term Brand Expansion
              </div>
              <p className="text-base text-[#141413] leading-relaxed">
                {marketOpportunityAndVision.futureExpansion}
              </p>
            </div>
          </div>
        </motion.section>

        {/* 03. Business Model & Experience Packages */}
        <motion.section
          id="chapter-03"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-8"
        >
          <ChapterHeader num="03" title="Business Model & Experience Packages" />

          {/* Escape · Restore · Reset Journey */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {businessModelAndPackages.packages.map((pkg) => (
              <div
                key={pkg.phase}
                className="p-7 rounded-2xl border border-[#6D3A2A]/14 bg-white space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-[var(--font-forum)] text-2xl text-[#6D3A2A]">
                    {pkg.phase}
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-[#6B7340]">
                    {pkg.duration}
                  </span>
                </div>
                <div className="text-xs font-medium text-[#5C5B57]">
                  Designed for: {pkg.audienceFocus}
                </div>
                <p className="text-sm sm:text-[15px] text-[#383734] leading-relaxed pt-1">
                  {pkg.description}
                </p>
              </div>
            ))}
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-[#6B7340]/10 border border-[#6B7340]/20 space-y-2 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
              Weekend Corporate Group Strategy · Friday – Sunday
            </div>
            <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
              {businessModelAndPackages.corporateStrategy}
            </p>
          </div>
        </motion.section>

        {/* 04. Infrastructure & Hospitality Experience */}
        <motion.section
          id="chapter-04"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="04" title="Infrastructure & Hospitality Experience" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {infrastructureAndHospitality.pillars.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2"
              >
                <h4 className="font-[var(--font-forum)] text-xl text-[#6D3A2A]">
                  {p.title}
                </h4>
                <p className="text-sm sm:text-[15px] text-[#383734] leading-relaxed">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 05. Business Challenges */}
        <motion.section
          id="chapter-05"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="05" title="Business Challenges" />
          <p className="text-xs font-medium text-[#5C5B57]">
            Research reference: {businessChallenges.source}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {businessChallenges.items.map((item) => (
              <div
                key={item.challenge}
                className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2"
              >
                <h4 className="text-base font-semibold text-[#6D3A2A]">
                  {item.challenge}
                </h4>
                <p className="text-sm text-[#5C5B57] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 06. Understanding Customer Pain Points */}
        <motion.section
          id="chapter-06"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="06" title="Understanding Customer Pain Points" />
          <p className="text-xs font-medium text-[#5C5B57]">
            Research reference: {customerPainPoints.source}
          </p>
          <ul className="divide-y divide-[#6D3A2A]/12 border-y border-[#6D3A2A]/12 max-w-3xl">
            {customerPainPoints.items.map((pain, idx) => (
              <li key={pain} className="py-3.5 flex items-baseline gap-3 text-sm sm:text-base text-[#141413]">
                <span className="tabular-nums text-xs font-semibold text-[#6B7340]">
                  0{idx + 1}
                </span>
                <span>{pain}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        {/* 07. Target Audience */}
        <motion.section
          id="chapter-07"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="07" title="Target Audience" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Demographics
              </div>
              <dl className="divide-y divide-[#6D3A2A]/10 text-sm">
                {targetAudience.demographics.map((d) => (
                  <div key={d.label} className="py-2.5 grid grid-cols-12 gap-3">
                    <dt className="col-span-4 font-semibold text-[#141413]">{d.label}</dt>
                    <dd className="col-span-8 text-[#5C5B57]">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Psychographics
              </div>
              <dl className="divide-y divide-[#6D3A2A]/10 text-sm">
                {targetAudience.psychographics.map((p) => (
                  <div key={p.label} className="py-2.5 grid grid-cols-12 gap-3">
                    <dt className="col-span-4 font-semibold text-[#141413]">{p.label}</dt>
                    <dd className="col-span-8 text-[#5C5B57]">{p.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.section>

        {/* 08. Brand Foundation */}
        <motion.section
          id="chapter-08"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="08" title="Brand Foundation" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Purpose
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {brandFoundation.purpose}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Vision
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {brandFoundation.vision}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Mission
              </div>
              <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                {brandFoundation.mission}
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-[#FAF6EC] space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6D3A2A]">
              Core Values
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm font-medium text-[#141413]">
              {brandFoundation.values.map((val) => (
                <div key={val} className="py-1.5 border-b border-[#6D3A2A]/15">
                  {val}
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 09. Brand Positioning */}
        <motion.section
          id="chapter-09"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="09" title="Brand Positioning" />
          <div className="p-7 sm:p-9 rounded-2xl bg-[#6D3A2A] text-[#FAF6EC] space-y-3 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#DEC898]">
              Positioning Statement
            </div>
            <p className="font-[var(--font-forum)] text-2xl sm:text-3xl leading-snug">
              {brandPositioning.positioningStatement}
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white max-w-3xl space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
              Value Proposition
            </div>
            <p className="text-base sm:text-lg text-[#141413] leading-relaxed">
              {brandPositioning.valueProposition}
            </p>
          </div>
        </motion.section>

        {/* 10. Hero Experience – The Self-Reflection Garden */}
        <motion.section
          id="chapter-10"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-8"
        >
          <ChapterHeader num="10" title="Hero Experience – The Self-Reflection Garden" />

          <p className="font-[var(--font-forum)] text-2xl text-[#6D3A2A] max-w-3xl leading-snug">
            {selfReflectionGarden.headline}
          </p>

          {/* Nature-inspired Spatial Diagram illustrating ~50m tree solitude intervals */}
          <div className="p-6 sm:p-8 rounded-2xl border border-[#6B7340]/25 bg-[#F5F6F0] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Spatial Sanctuary Architecture
              </span>
              <span className="text-xs font-medium text-[#5C5B57] tabular-nums">
                ~50 metres natural separation between trees
              </span>
            </div>
            <svg viewBox="0 0 720 140" fill="none" className="w-full h-auto" aria-label="Diagram showing trees spaced 50 metres apart for private reflection">
              <line x1="60" y1="115" x2="660" y2="115" stroke="#6B7340" strokeOpacity="0.35" strokeWidth="1.5" />
              {[110, 360, 610].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy="58" r="28" fill="#6B7340" fillOpacity="0.2" stroke="#6B7340" strokeWidth="1.5" />
                  <circle cx={cx} cy="50" r="16" fill="#6B7340" fillOpacity="0.28" />
                  <line x1={cx} y1="78" x2={cx} y2="115" stroke="#6D3A2A" strokeWidth="3" strokeLinecap="round" />
                  <circle cx={cx + 16} cy="108" r="4" fill="#6D3A2A" />
                </g>
              ))}
              <line x1="145" y1="92" x2="325" y2="92" stroke="#6D3A2A" strokeDasharray="4 4" strokeWidth="1.2" />
              <text x="235" y="84" textAnchor="middle" fill="#6D3A2A" fontSize="11" fontWeight="600">
                50 METRES SOLITUDE ZONE
              </text>
              <line x1="395" y1="92" x2="575" y2="92" stroke="#6D3A2A" strokeDasharray="4 4" strokeWidth="1.2" />
              <text x="485" y="84" textAnchor="middle" fill="#6D3A2A" fontSize="11" fontWeight="600">
                50 METRES SOLITUDE ZONE
              </text>
            </svg>
            <p className="text-xs text-[#5C5B57] text-center">
              {selfReflectionGarden.guidedProcessNote}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {selfReflectionGarden.pillars.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2"
              >
                <h4 className="text-base font-semibold text-[#6D3A2A]">{p.title}</h4>
                <p className="text-sm text-[#383734] leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>

          <figure className="space-y-2.5">
            <div className="rounded-2xl overflow-hidden border border-[#6D3A2A]/15 bg-[#6D3A2A]">
              <img
                src={selfReflectionGarden.plateImage}
                alt={selfReflectionGarden.plateCaption}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
            <figcaption className="text-xs text-[#5C5B57]">
              {selfReflectionGarden.plateCaption}
            </figcaption>
          </figure>
        </motion.section>

        {/* 11. Wellness Features & Experiences */}
        <motion.section
          id="chapter-11"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="11" title="Wellness Features & Experiences" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {wellnessFeatures.map((feat, idx) => (
              <div
                key={feat}
                className="p-5 rounded-xl border border-[#6D3A2A]/12 bg-white flex items-baseline gap-3"
              >
                <span className="text-xs font-semibold tabular-nums text-[#6B7340]">
                  0{idx + 1}
                </span>
                <span className="text-sm sm:text-base font-medium text-[#141413]">
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 12. Brand Personality & Communication */}
        <motion.section
          id="chapter-12"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="12" title="Brand Personality & Communication" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Brand Archetypes
              </div>
              <p className="font-[var(--font-forum)] text-2xl text-[#6D3A2A]">
                {personalityAndCommunication.archetypes.join(' · ')}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Key Attributes
              </div>
              <p className="text-base font-medium text-[#141413] leading-relaxed">
                {personalityAndCommunication.attributes.join(' · ')}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Tone of Voice
              </div>
              <p className="text-base font-medium text-[#141413] leading-relaxed">
                {personalityAndCommunication.toneOfVoice.join(' · ')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* 13. The Story Behind the Logo */}
        <motion.section
          id="chapter-13"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="13" title="The Story Behind the Logo" />
          <p className="text-base sm:text-lg leading-relaxed text-[#141413] max-w-3xl">
            {logoStory.intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {logoStory.points.map((pt) => (
              <div
                key={pt.title}
                className="p-5 rounded-xl border border-[#6D3A2A]/12 bg-white space-y-2"
              >
                <div className="text-sm font-semibold text-[#6D3A2A]">{pt.title}</div>
                <p className="text-sm text-[#5C5B57] leading-relaxed">{pt.detail}</p>
              </div>
            ))}
          </div>
          <figure className="space-y-2.5">
            <div className="rounded-2xl overflow-hidden border border-[#6D3A2A]/15 bg-[#6D3A2A]">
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

        {/* 14. Visual Identity */}
        <motion.section
          id="chapter-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 pt-8 border-t border-[#6D3A2A]/15 space-y-6"
        >
          <ChapterHeader num="14" title="Visual Identity" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340]">
                Color Palette
              </div>
              <div className="space-y-3">
                {visualIdentity.colors.map((c) => (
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

            <div className="p-6 rounded-2xl border border-[#6D3A2A]/12 bg-white flex flex-col justify-between space-y-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7340] mb-2">
                  Primary Typography
                </div>
                <div className="font-[var(--font-forum)] text-4xl text-[#6D3A2A] mb-2">
                  {visualIdentity.typography}
                </div>
                <p className="text-sm text-[#5C5B57] leading-relaxed">
                  {visualIdentity.typographyNote}
                </p>
              </div>
              <div className="pt-4 border-t border-[#6D3A2A]/12 font-[var(--font-forum)] text-2xl tracking-wide text-[#6D3A2A]">
                SUKHA SANCTUARY
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};
