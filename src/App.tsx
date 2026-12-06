import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsGallery } from './components/ProjectsGallery';
import { ResumeSection } from './components/ResumeSection';
import { FeedbackSection } from './components/FeedbackSection';
import { ContactSection } from './components/ContactSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { CustomCursor } from './components/CustomCursor';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '') return '/';
  return pathname.length > 1 && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setCursorLabel(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (path: string, sectionId?: string) => {
      const targetPath = normalizePath(path);
      setCursorLabel(null);

      if (targetPath !== currentPath) {
        window.history.pushState({}, '', targetPath);
        setCurrentPath(targetPath);
      }

      if (sectionId) {
        // Wait briefly for route switch mount before smooth scrolling
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, targetPath !== currentPath ? 80 : 10);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath]
  );

  const openProject = useCallback(
    (slug: string) => {
      navigate(`/projects/${slug}`);
    },
    [navigate]
  );

  const activeProject = currentPath.startsWith('/projects/')
    ? PROJECTS.find((p) => `/projects/${p.slug}` === currentPath)
    : undefined;

  return (
    <div className="min-h-screen bg-[#fcfcfa] text-[#141413] selection:bg-[#141413] selection:text-[#fcfcfa]">
      <CustomCursor label={cursorLabel} />

      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <AnimatePresence mode="wait">
        {activeProject ? (
          <div key={activeProject.slug}>
            <CaseStudyPage
              project={activeProject}
              onNavigateProject={openProject}
              onBackToAll={() => navigate('/', 'projects')}
            />
            <ContactSection onNavigateHome={() => navigate('/')} />
          </div>
        ) : (
          <motion.main
            key="portfolio-home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <HeroSection
              onOpenProject={openProject}
              onScrollToProjects={() => navigate('/', 'projects')}
            />

            <ProjectsGallery
              onOpenProject={openProject}
              onCursorChange={setCursorLabel}
            />

            <ResumeSection onOpenProject={openProject} />

            <FeedbackSection />

            <ContactSection onNavigateHome={() => navigate('/')} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
