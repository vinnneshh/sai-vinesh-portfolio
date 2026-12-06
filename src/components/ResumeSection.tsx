import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Download } from 'lucide-react';
import { PROJECTS, RESUME_DATA } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

interface ResumeSectionProps {
  onOpenProject: (slug: string) => void;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ onOpenProject }) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    downloadResumePdf();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto border-t border-[#141413]/10"
    >
      {/* Top Row: Heading + Download Resume CTA */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-18">
        <div>
          <p className="text-[13px] font-medium text-[#5C5B57] mb-3">
            Curriculum Vitae
          </p>
          <h2
            id="resume-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-[#141413]"
          >
            Background &amp; Capabilities
          </h2>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-2.5 self-start md:self-auto px-5 py-3 rounded-full bg-[#141413] text-[#fcfcfa] text-sm font-medium hover:bg-[#2c2c2a] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141413]"
        >
          {downloaded ? (
            <>
              <Check className="w-4 h-4" />
              <span>Resume Downloaded</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </>
          )}
        </button>
      </div>

      {/* Editorial Resume Layout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-16"
      >
        {/* 1. Professional Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pt-8 border-t border-[#141413]/10">
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5C5B57]">
              Professional Introduction
            </h3>
          </div>
          <div className="lg:col-span-8">
            <p className="text-lg sm:text-xl leading-relaxed text-[#141413] max-w-3xl">
              {RESUME_DATA.introduction}
            </p>
          </div>
        </div>

        {/* 2. Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pt-8 border-t border-[#141413]/10">
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5C5B57]">
              Experience
            </h3>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#141413]/10">
            {RESUME_DATA.experience.map((item, idx) => (
              <div
                key={`${item.role}-${idx}`}
                className={`${idx === 0 ? 'pb-7' : 'py-7'} grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6`}
              >
                <div className="sm:col-span-4 space-y-1">
                  <div className="text-sm text-[#5C5B57] tabular-nums">
                    {item.period}
                  </div>
                  <div className="text-xs text-[#5C5B57]/85">
                    {item.category}
                  </div>
                </div>
                <div className="sm:col-span-8 space-y-2">
                  <div className="text-lg font-semibold text-[#141413] tabular-nums">
                    {item.role} | {item.period}
                  </div>
                  <div className="text-sm font-medium text-[#5C5B57]">
                    {item.organization}
                  </div>
                  <ul className="list-disc pl-4 space-y-2 text-sm sm:text-[15px] text-[#383734] leading-relaxed pt-1">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pt-8 border-t border-[#141413]/10">
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5C5B57]">
              Education
            </h3>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#141413]/10">
            {RESUME_DATA.education.map((edu, idx) => (
              <div
                key={`${edu.degree}-${idx}`}
                className={`${idx === 0 ? 'pb-7' : 'py-7'} grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6`}
              >
                <div className="sm:col-span-4 space-y-1 text-sm text-[#5C5B57] tabular-nums">
                  <div>{edu.period}</div>
                  <div>{edu.cgpa}</div>
                </div>
                <div className="sm:col-span-8 space-y-1.5">
                  <div className="text-lg font-semibold text-[#141413]">
                    {edu.degree}
                  </div>
                  <div className="text-sm font-medium text-[#5C5B57]">
                    {edu.institution}
                  </div>
                  <div className="text-sm text-[#383734]">
                    {edu.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Skills and Capabilities (Clean unboxed editorial columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pt-8 border-t border-[#141413]/10">
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5C5B57]">
              Skills &amp; Capabilities
            </h3>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {RESUME_DATA.skillsGrouped.map((group) => (
              <div key={group.group} className="space-y-3">
                <h4 className="text-base font-semibold text-[#141413]">
                  {group.group}
                </h4>
                <ul className="space-y-2 text-sm text-[#383734]">
                  {group.items.map((skill) => (
                    <li key={skill} className="leading-snug">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Relevant Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pt-8 border-t border-[#141413]/10">
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5C5B57]">
              Relevant Projects
            </h3>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#141413]/10 border-b border-[#141413]/10">
            {PROJECTS.filter((project) => project.id !== 'project-06').map((project) => (
              <a
                key={project.id}
                href={`/projects/${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(project.slug);
                }}
                className="group py-4 flex items-center justify-between gap-4 hover:pl-1.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] rounded"
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span
                    style={{ color: project.accentColor }}
                    className="text-xs font-semibold tabular-nums shrink-0"
                  >
                    {project.number}
                  </span>
                  <span className="text-base font-medium text-[#141413] truncate">
                    {project.title}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0 text-xs text-[#5C5B57]">
                  <span className="hidden sm:inline">{project.category}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#141413] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
