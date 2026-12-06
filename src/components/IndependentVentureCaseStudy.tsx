import React, { useEffect, useRef, useState } from 'react';
import { Clock, ExternalLink, MapPin, Monitor, RotateCw, Smartphone } from 'lucide-react';
import {
  DeliveredWebsiteItem,
  IndependentVentureCaseStudyData,
} from '../data/independentVentureCaseStudy';
import { ProjectCaseStudy } from '../data/portfolioData';

interface IndependentVentureCaseStudyProps {
  study: IndependentVentureCaseStudyData;
  project: ProjectCaseStudy;
}

type ViewportMode = 'both' | 'desktop' | 'mobile';

const ScaledLiveViewport: React.FC<{
  url: string;
  title: string;
  targetWidth: number;
  targetHeight: number;
  reloadNonce: number;
  aspectClass: string;
}> = ({ url, title, targetWidth, targetHeight, reloadNonce, aspectClass }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / targetWidth);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [targetWidth]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${aspectClass} bg-white overflow-hidden`}
    >
      <iframe
        key={`${title}-${reloadNonce}`}
        src={url}
        title={title}
        referrerPolicy="no-referrer"
        className="border-0 origin-top-left block"
        style={{
          width: `${targetWidth}px`,
          height: `${targetHeight}px`,
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
};

const DentalClinicStructuredPreview: React.FC<{
  site: DeliveredWebsiteItem;
  variant: 'desktop' | 'mobile';
}> = ({ site, variant }) => {
  const info = site.verifiedClinicPreview;
  if (!info) return null;

  if (variant === 'mobile') {
    return (
      <div className="w-full aspect-[390/736] bg-[#F8FBFB] text-[#0F292E] flex flex-col justify-between p-4 overflow-hidden select-none">
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#0E7490]/15 pb-2.5">
            <span className="text-[11px] font-bold tracking-tight text-[#0E7490] leading-tight">
              SIRI DENTAL CARE
            </span>
            <span className="text-[10px] font-medium text-[#476369]">Suraram</span>
          </div>

          <div className="space-y-1.5 pt-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0E7490]">
              Cosmetic &amp; General Dentistry
            </p>
            <h4 className="font-[var(--font-display)] text-base font-bold leading-snug text-[#0F292E]">
              {info.tagline}
            </h4>
          </div>

          <div className="space-y-1.5 text-[10px] text-[#3B5459] bg-white rounded-lg p-2.5 border border-[#0E7490]/12">
            <div className="flex items-start gap-1.5">
              <Clock className="w-3 h-3 text-[#0E7490] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{info.hours}</span>
            </div>
            <div className="flex items-start gap-1.5">
              <MapPin className="w-3 h-3 text-[#0E7490] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-snug">{info.location}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#476369]">
              Key Treatments
            </p>
            <div className="grid grid-cols-1 gap-1">
              {info.services.slice(0, 6).map((service) => (
                <div
                  key={service}
                  className="text-[10px] bg-white px-2.5 py-1.5 rounded border border-[#0E7490]/10 text-[#0F292E] font-medium"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>
        </div>

        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 rounded-lg bg-[#0E7490] text-white text-[11px] font-semibold text-center hover:bg-[#0C5E75] transition-colors flex items-center justify-center gap-1.5"
        >
          <span>Open Live Site</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[16/10] bg-[#F8FBFB] text-[#0F292E] flex flex-col justify-between p-6 sm:p-8 overflow-hidden">
      {/* Clinic Top Navigation */}
      <div className="flex items-center justify-between border-b border-[#0E7490]/15 pb-3.5">
        <div>
          <p className="font-[var(--font-display)] text-sm sm:text-base font-bold tracking-tight text-[#0E7490]">
            SIRI COSMETIC DENTAL CARE
          </p>
          <p className="text-[11px] text-[#476369]">Suraram, Hyderabad</p>
        </div>
        <div className="hidden sm:flex items-center gap-5 text-xs font-medium text-[#3B5459]">
          <span>Treatments</span>
          <span>Doctors</span>
          <span>Timings</span>
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-md bg-[#0E7490] text-white font-semibold hover:bg-[#0C5E75] transition-colors"
          >
            Book Visit
          </a>
        </div>
      </div>

      {/* Hero + Clinic Hours */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center my-auto py-3">
        <div className="sm:col-span-7 space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0E7490]">
            Healthcare · Dental Clinic Web Portal
          </p>
          <h4 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold leading-tight text-[#0F292E]">
            {info.tagline}
          </h4>
          <div className="space-y-1 text-xs text-[#3B5459] pt-1">
            <p className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#0E7490] shrink-0" aria-hidden="true" />
              <span>{info.hours}</span>
            </p>
            <p className="flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0E7490] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{info.location}</span>
            </p>
          </div>
        </div>

        <div className="sm:col-span-5 grid grid-cols-2 gap-1.5">
          {info.services.map((service) => (
            <div
              key={service}
              className="p-2 rounded-lg bg-white border border-[#0E7490]/12 text-[11px] font-medium text-[#0F292E] leading-snug"
            >
              {service}
            </div>
          ))}
        </div>
      </div>

      {/* Footer Note explaining why interactive card renders instead of refused iframe */}
      <div className="pt-3 border-t border-[#0E7490]/12 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#476369]">
        <span>
          Host blocks third-party iframe embedding — use Live Website to browse directly.
        </span>
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#0E7490] hover:underline"
        >
          <span>siri-dental-care.vercel.app</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};

const WebsitePreviewShowcase: React.FC<{
  site: DeliveredWebsiteItem;
}> = ({ site }) => {
  const [viewMode, setViewMode] = useState<ViewportMode>('both');
  const [reloadNonce, setReloadNonce] = useState(0);
  const [forceLiveEmbed, setForceLiveEmbed] = useState(false);

  const showDesktop = viewMode === 'both' || viewMode === 'desktop';
  const showMobile = viewMode === 'both' || viewMode === 'mobile';
  const useStructuredFallback = Boolean(site.embedRestricted && !forceLiveEmbed);

  return (
    <article className="border-t border-[#141413]/12 pt-10 lg:pt-12 space-y-7">
      {/* Top Info + Live Action Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5B57] font-medium">
            <span className="tabular-nums font-semibold text-[#141413]">
              {site.code}.
            </span>
            <span>{site.industry}</span>
          </div>
          <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#141413]">
            {site.name}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#383734]">
            {site.purpose}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {/* Desktop / Mobile View Switcher */}
          <div
            role="group"
            aria-label={`${site.name} viewport selector`}
            className="inline-flex items-center p-1 rounded-lg bg-[#EAE8E2] border border-[#141413]/8"
          >
            <button
              type="button"
              onClick={() => setViewMode('both')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'both'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#5C5B57] hover:text-[#141413]'
              }`}
            >
              Desktop &amp; Mobile
            </button>
            <button
              type="button"
              onClick={() => setViewMode('desktop')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'desktop'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#5C5B57] hover:text-[#141413]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'mobile'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#5C5B57] hover:text-[#141413]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>

          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#141413] text-[#FCFCFA] hover:bg-[#2F2E2B] transition-colors text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141413]"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Large Prominent Desktop + Mobile Preview Stage */}
      <div className="rounded-2xl bg-[#EAE8E2]/70 border border-[#141413]/10 p-4 sm:p-6 lg:p-8">
        <div
          className={`grid gap-6 items-start ${
            showDesktop && showMobile
              ? 'grid-cols-1 lg:grid-cols-12'
              : 'grid-cols-1'
          }`}
        >
          {/* Desktop Viewport Frame */}
          {showDesktop && (
            <div
              className={
                showMobile
                  ? 'lg:col-span-8 space-y-2.5'
                  : 'max-w-5xl mx-auto w-full space-y-2.5'
              }
            >
              <div className="flex items-center justify-between text-xs text-[#5C5B57] px-1">
                <span className="font-medium text-[#141413]">Desktop View</span>
                <div className="flex items-center gap-3">
                  {site.embedRestricted && (
                    <button
                      type="button"
                      onClick={() => setForceLiveEmbed((prev) => !prev)}
                      className="text-xs text-[#5C5B57] hover:text-[#141413] underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {forceLiveEmbed ? 'Show verified clinic preview' : 'Try live embed'}
                    </button>
                  )}
                  {!useStructuredFallback && (
                    <button
                      type="button"
                      onClick={() => setReloadNonce((n) => n + 1)}
                      className="inline-flex items-center gap-1 text-xs text-[#5C5B57] hover:text-[#141413] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      aria-label={`Reload ${site.name} desktop preview`}
                    >
                      <RotateCw className="w-3 h-3" aria-hidden="true" />
                      <span>Reload preview</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#141413]/12 bg-white shadow-[0_14px_34px_-18px_rgba(20,20,19,0.2)]">
                {/* Browser Top Bar */}
                <div className="h-9 px-3.5 bg-[#F6F5F1] border-b border-[#141413]/8 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#141413]/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#141413]/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#141413]/15" />
                  </div>
                  <div className="text-[11px] font-mono text-[#5C5B57] truncate bg-white border border-[#141413]/8 rounded px-2.5 py-0.5 max-w-md w-full text-center">
                    {site.url.replace(/^https?:\/\//, '')}
                  </div>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium text-[#141413] hover:underline whitespace-nowrap shrink-0"
                  >
                    Open
                  </a>
                </div>

                {site.desktopScreenshot ? (
                  <img
                    src={site.desktopScreenshot}
                    alt={`${site.name} desktop website screenshot`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/10] object-cover object-top block"
                    loading="lazy"
                  />
                ) : useStructuredFallback ? (
                  <DentalClinicStructuredPreview site={site} variant="desktop" />
                ) : (
                  <ScaledLiveViewport
                    url={site.url}
                    title={`${site.name} live desktop website preview`}
                    targetWidth={1280}
                    targetHeight={800}
                    reloadNonce={reloadNonce}
                    aspectClass="aspect-[16/10]"
                  />
                )}
              </div>
            </div>
          )}

          {/* Mobile Viewport Frame */}
          {showMobile && (
            <div
              className={
                showDesktop
                  ? 'lg:col-span-4 flex flex-col items-center space-y-2.5'
                  : 'max-w-xs mx-auto w-full flex flex-col items-center space-y-2.5'
              }
            >
              <div className="w-full max-w-[260px] flex items-center justify-between text-xs text-[#5C5B57] px-1">
                <span className="font-medium text-[#141413]">Mobile View</span>
                <span className="tabular-nums text-[11px]">390 px</span>
              </div>

              <div className="w-full max-w-[260px] rounded-[26px] border-[5px] border-[#141413] bg-white overflow-hidden shadow-[0_14px_34px_-18px_rgba(20,20,19,0.28)]">
                <div className="h-5 bg-[#141413] flex items-center justify-center" aria-hidden="true">
                  <span className="w-12 h-1 rounded-full bg-white/25" />
                </div>

                {site.mobileScreenshot ? (
                  <img
                    src={site.mobileScreenshot}
                    alt={`${site.name} mobile website screenshot`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[390/736] object-cover object-top block"
                    loading="lazy"
                  />
                ) : useStructuredFallback ? (
                  <DentalClinicStructuredPreview site={site} variant="mobile" />
                ) : (
                  <ScaledLiveViewport
                    url={site.url}
                    title={`${site.name} live mobile website preview`}
                    targetWidth={390}
                    targetHeight={736}
                    reloadNonce={reloadNonce}
                    aspectClass="aspect-[390/736]"
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Key Features Relevant to the Business */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {site.highlights.map((item, idx) => (
          <div
            key={item}
            className="p-4 rounded-xl border border-[#141413]/10 bg-white flex items-baseline gap-2.5"
          >
            <span className="text-xs font-semibold tabular-nums text-[#5C5B57] shrink-0">
              0{idx + 1}
            </span>
            <p className="text-sm text-[#2F2E2B] leading-relaxed">{item}</p>
          </div>
        ))}
      </div>
    </article>
  );
};

export const IndependentVentureCaseStudy: React.FC<IndependentVentureCaseStudyProps> = ({
  study,
  project,
}) => {
  const {
    title,
    subtitle,
    introSummary,
    opportunity,
    approach,
    commercialResults,
    selectedWork,
    execution,
    whatILearned,
  } = study;

  return (
    <div className="space-y-20 lg:space-y-24">
      {/* Project Header */}
      <header className="space-y-5 pb-12 border-b border-[#141413]/12">
        <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#5C5B57] font-medium">
          <span className="tabular-nums font-semibold text-[#141413]">
            Case Study {project.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <div className="space-y-3 max-w-4xl">
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.03] uppercase text-[#141413] [text-wrap:balance]">
            {title}
          </h1>
          <p className="font-[var(--font-serif)] italic text-2xl sm:text-3xl text-[#383734] leading-snug">
            {subtitle}
          </p>
        </div>

        <p className="text-base sm:text-lg text-[#383734] leading-relaxed max-w-3xl pt-2">
          {introSummary}
        </p>
      </header>

      {/* 1. THE OPPORTUNITY */}
      <section aria-labelledby="venture-opportunity" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <h2
            id="venture-opportunity"
            className="font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
          >
            {opportunity.heading}
          </h2>
        </div>
        <div className="lg:col-span-8 space-y-4">
          {opportunity.paragraphs.map((para, i) => (
            <p
              key={i}
              className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl"
            >
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* 2. MY APPROACH */}
      <section aria-labelledby="venture-approach" className="pt-12 border-t border-[#141413]/10 space-y-8">
        <h2
          id="venture-approach"
          className="font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
        >
          {approach.heading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {approach.steps.map((step) => (
            <div
              key={step.num}
              className="p-5 sm:p-6 rounded-2xl border border-[#141413]/10 bg-white space-y-2.5"
            >
              <span className="text-xs font-semibold tabular-nums text-[#5C5B57] block">
                Step {step.num}
              </span>
              <p className="text-sm sm:text-base font-medium text-[#141413] leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. COMMERCIAL RESULTS */}
      <section aria-labelledby="venture-results" className="pt-12 border-t border-[#141413]/10 space-y-8">
        <h2
          id="venture-results"
          className="font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
        >
          {commercialResults.heading}
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {commercialResults.stats.map((stat) => (
            <div
              key={stat.label}
              className={`p-6 sm:p-7 rounded-2xl border flex flex-col justify-between gap-2 ${
                stat.emphasis
                  ? 'bg-[#141413] text-[#FCFCFA] border-[#141413]'
                  : 'bg-white text-[#141413] border-[#141413]/10'
              }`}
            >
              <p className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight tabular-nums leading-none">
                {stat.value}
              </p>
              <p
                className={`text-xs sm:text-sm leading-snug ${
                  stat.emphasis ? 'text-[#FCFCFA]/80' : 'text-[#5C5B57]'
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="text-sm sm:text-base text-[#383734] leading-relaxed max-w-3xl">
          {commercialResults.pricingClarification}
        </p>
      </section>

      {/* 4. SELECTED WORK */}
      <section aria-labelledby="venture-selected-work" className="pt-12 border-t border-[#141413]/10 space-y-12">
        <div className="space-y-3 max-w-3xl">
          <h2
            id="venture-selected-work"
            className="font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
          >
            {selectedWork.heading}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#383734]">
            {selectedWork.intro}
          </p>
        </div>

        <div className="space-y-16">
          {selectedWork.websites.map((site) => (
            <WebsitePreviewShowcase key={site.code} site={site} />
          ))}
        </div>
      </section>

      {/* 5. EXECUTION */}
      <section aria-labelledby="venture-execution" className="pt-12 border-t border-[#141413]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-2">
          <h2
            id="venture-execution"
            className="font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
          >
            {execution.heading}
          </h2>
          <p className="text-sm font-medium text-[#5C5B57]">{execution.turnaroundNote}</p>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <p className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl">
            {execution.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {execution.tools.map((tool) => (
              <div
                key={tool.name}
                className="p-5 rounded-xl border border-[#141413]/10 bg-white space-y-1"
              >
                <p className="font-semibold text-base text-[#141413]">{tool.name}</p>
                <p className="text-xs sm:text-sm text-[#5C5B57] leading-relaxed">{tool.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHAT I LEARNED */}
      <section aria-labelledby="venture-learned" className="pt-12 border-t border-[#141413]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <h2
            id="venture-learned"
            className="font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
          >
            {whatILearned.heading}
          </h2>
        </div>

        <div className="lg:col-span-8 space-y-4">
          {whatILearned.paragraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg leading-relaxed text-[#2F2E2B] max-w-3xl"
            >
              {para}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
};
