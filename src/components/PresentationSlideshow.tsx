import React, { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PresentationSlideshowProps {
  slides: string[];
  projectTitle: string;
  stageBgColor?: string;
}

const AUTOPLAY_INTERVAL_MS = 4500;

export const PresentationSlideshow: React.FC<PresentationSlideshowProps> = ({
  slides,
  projectTitle,
  stageBgColor = '#183630',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = slides.length;

  useEffect(() => {
    setCurrentIndex(0);
    setDirection(1);
  }, [slides]);

  const goTo = useCallback(
    (nextIdx: number) => {
      if (total === 0) return;
      const wrapped = (nextIdx + total) % total;
      setDirection(
        nextIdx > currentIndex || (currentIndex === total - 1 && nextIdx === 0) ? 1 : -1
      );
      setCurrentIndex(wrapped);
    },
    [currentIndex, total]
  );

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Always auto-play presentation slides continuously (no pause/autoplay toggle)
  useEffect(() => {
    if (total <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [total, currentIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  if (total === 0) {
    return (
      <div className="w-full aspect-[16/9] rounded-2xl border border-[#141413]/12 bg-[#F3F3F1] flex flex-col items-center justify-center p-8 text-center">
        <p className="text-sm font-medium text-[#141413] mb-1">
          Presentation Deck Placeholder
        </p>
        <p className="text-sm text-[#5C5B57] max-w-md">
          Add exported presentation slides for {projectTitle} to display the visual highlights slideshow here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Main 16:9 Slide Stage — Preserves original slide artwork untouched */}
      <div
        style={{ backgroundColor: stageBgColor }}
        className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_24px_64px_-22px_rgba(20,20,19,0.28)] select-none"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${projectTitle} presentation highlights`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={slides[currentIndex]}
            src={slides[currentIndex]}
            alt={`${projectTitle} presentation slide ${currentIndex + 1} of ${total}`}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-contain"
          />
        </AnimatePresence>
      </div>

      {/* Minimal External Controls: Arrows, Slide Numbering, and Progress Indicators */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        {/* Slide Number + Minimal Progress Bars */}
        <div className="flex items-center gap-4 min-w-0 flex-1">
          <span className="text-xs font-semibold tabular-nums tracking-wider text-[#141413] shrink-0">
            {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>

          <div
            className="flex items-center gap-1.5 flex-1 max-w-xs"
            role="tablist"
            aria-label="Select slide"
          >
            {slides.map((slideUrl, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={slideUrl}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className="py-2 flex-1 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] rounded-sm"
                >
                  <span
                    className={`block h-[2.5px] w-full rounded-full transition-all duration-300 ${
                      active
                        ? 'bg-[#141413]'
                        : 'bg-[#141413]/18 group-hover:bg-[#141413]/45'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Prev / Next Navigation Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="w-10 h-10 rounded-full border border-[#141413]/15 hover:border-[#141413] hover:bg-[#141413] hover:text-[#fcfcfa] text-[#141413] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="w-10 h-10 rounded-full border border-[#141413]/15 hover:border-[#141413] hover:bg-[#141413] hover:text-[#fcfcfa] text-[#141413] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
