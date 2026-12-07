'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

interface WordSegment {
  text: string;
  dim?: boolean;
  accent?: boolean;
}

interface MaskedWordsProps {
  segments: WordSegment[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  delayOffset?: number;
}

export default function MaskedWords({
  segments,
  className = '',
  as = 'h2',
  delayOffset = 0,
}: MaskedWordsProps) {
  const containerRef = useRef<HTMLHeadingElement | HTMLParagraphElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  const words: { word: string; dim?: boolean; accent?: boolean }[] = [];
  segments.forEach((seg) => {
    seg.text.split(' ').forEach((w) => {
      if (w.trim()) {
        words.push({ word: w, dim: seg.dim, accent: seg.accent });
      }
    });
  });

  if (prefersReducedMotion) {
    return (
      <Tag ref={containerRef as any} className={className}>
        {segments.map((s, i) => (
          <span
            key={i}
            className={`${s.dim ? 'dim2' : ''} ${s.accent ? 'text-[#ff4d1f]' : ''}`}
          >
            {s.text}{' '}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={containerRef as any} className={className}>
      {words.map((item, idx) => (
        <span
          key={idx}
          className="inline-block overflow-hidden align-bottom mr-[0.22em] pb-[0.08em]"
        >
          <motion.span
            initial={{ y: '110%', opacity: 0 }}
            animate={isInView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
            transition={{
              duration: 0.6,
              delay: delayOffset + Math.min(idx * 0.03, 0.4),
              ease: [0.22, 0.72, 0.12, 1],
            }}
            className={`inline-block ${item.dim ? 'dim2' : ''} ${
              item.accent ? 'text-[#ff4d1f]' : ''
            }`}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
