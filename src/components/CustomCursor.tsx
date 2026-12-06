import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

interface CustomCursorProps {
  label: string | null;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ label }) => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.4 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setEnabled(mediaQuery.matches && !reducedMotion.matches);

    const handleChange = () => {
      setEnabled(mediaQuery.matches && !reducedMotion.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, visible, x, y]);

  if (!enabled || !visible || !label) return null;

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.65 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.65 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 z-[100] pointer-events-none -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <div className="px-4 py-2 rounded-full bg-[#141413] text-[#fcfcfa] text-xs font-medium tracking-wide shadow-lg whitespace-nowrap flex items-center gap-1.5">
        <span>{label}</span>
        <span aria-hidden="true">→</span>
      </div>
    </motion.div>
  );
};
