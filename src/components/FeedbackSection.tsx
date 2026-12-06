import React from 'react';
import { motion } from 'motion/react';
import { FEEDBACK_ITEMS } from '../data/portfolioData';

export const FeedbackSection: React.FC = () => {
  return (
    <section
      id="feedback"
      aria-labelledby="feedback-heading"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto border-t border-[#141413]/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#5C5B57] mb-3">
            Observations &amp; Feedback
          </p>
          <h2
            id="feedback-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-[#141413] [text-wrap:balance]"
          >
            Perspectives from collaborators, mentors, and peers.
          </h2>
        </div>
        <p className="text-sm text-[#5C5B57] max-w-xs leading-relaxed">
          Editable testimonial slots ready for real project reflections and reviews.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {FEEDBACK_ITEMS.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              delay: idx * 0.08,
              duration: 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="p-7 sm:p-8 rounded-2xl border border-[#141413]/10 bg-white flex flex-col justify-between gap-8 transition-shadow duration-300 hover:shadow-[0_12px_36px_-12px_rgba(20,20,19,0.08)]"
          >
            <p className="text-[15px] sm:text-base leading-relaxed text-[#2c2c2a]">
              &ldquo;{item.feedbackText}&rdquo;
            </p>

            <div className="flex items-center gap-3.5 pt-4 border-t border-[#141413]/8">
              {item.avatarUrl ? (
                <img
                  src={item.avatarUrl}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover shrink-0"
                />
              ) : (
                <div
                  className="w-11 h-11 rounded-full bg-[#F2F0EA] border border-[#141413]/10 flex items-center justify-center text-xs font-semibold text-[#141413] shrink-0"
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
              )}

              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#141413] truncate">
                  {item.name}
                </div>
                <div className="text-xs text-[#5C5B57] truncate">
                  {item.designation}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
