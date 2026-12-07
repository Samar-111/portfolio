'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 18) + 14;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setVisible(false), 260);
      } else {
        setProgress(current);
      }
    }, 55);

    const safety = setTimeout(() => {
      setProgress(100);
      setVisible(false);
    }, 1150);

    return () => {
      clearInterval(interval);
      clearTimeout(safety);
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.22, 0.72, 0.12, 1] }}
          className="fixed inset-0 z-[200] bg-[#0e0e0e] text-white flex flex-col justify-between p-5 sm:p-8 select-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Top mono bar */}
          <div className="flex items-center justify-between ref-mono text-[12px] text-white/70">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#ff4d1f] animate-pulse" />
              <span>SAMAR ANAND — PORTFOLIO</span>
            </div>
            <span className="tabular-nums text-white">{String(progress).padStart(3, '0')}%</span>
          </div>

          {/* Oversized ultra-thin wordmark */}
          <div className="flex items-center justify-center my-auto overflow-hidden">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 0.72, 0.12, 1] }}
              className="font-sans font-thin tracking-[-0.06em] text-white leading-[0.82]"
              style={{ fontSize: 'clamp(76px, 23vw, 390px)' }}
            >
              Samar
            </motion.span>
          </div>

          {/* Bottom 1px progress track */}
          <div className="space-y-3">
            <div className="flex items-center justify-between ref-mono text-[11px] text-white/50">
              <span>AI & FULL STACK ENGINEER</span>
              <span>VIT BHOPAL · CGPA 8.69</span>
            </div>
            <div className="w-full h-[1px] bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#ff4d1f] transition-all duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
