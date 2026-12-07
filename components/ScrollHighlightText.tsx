'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionValue,
} from 'framer-motion';

export interface TextSegment {
  text: string;
  dim?: boolean;
  accent?: boolean;
  bold?: boolean;
}

interface ScrollWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  dim?: boolean;
  accent?: boolean;
  bold?: boolean;
}

function ScrollWord({ word, progress, range, dim, accent, bold }: ScrollWordProps) {
  const maxOpacity = dim ? 0.55 : 1;
  const opacity = useTransform(progress, range, [0.16, maxOpacity]);

  return (
    <span className="inline-block mr-[0.24em]">
      <motion.span
        style={{ opacity }}
        className={`inline-block ${accent ? 'text-[#ff4d1f]' : ''} ${
          bold ? 'font-semibold' : ''
        }`}
      >
        {word}
      </motion.span>
    </span>
  );
}

interface ScrollHighlightTextProps {
  segments: TextSegment[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  offset?: [any, any];
}

export default function ScrollHighlightText({
  segments,
  className = '',
  as = 'p',
  offset = ['start 90%', 'center 48%'],
}: ScrollHighlightTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset,
  });

  const words: { word: string; dim?: boolean; accent?: boolean; bold?: boolean }[] = [];
  segments.forEach((seg) => {
    seg.text.split(/\s+/).forEach((w) => {
      if (w) {
        words.push({
          word: w,
          dim: seg.dim,
          accent: seg.accent,
          bold: seg.bold,
        });
      }
    });
  });

  const Tag = as as any;

  if (prefersReducedMotion) {
    return (
      <Tag ref={containerRef} className={className}>
        {segments.map((seg, i) => (
          <span
            key={i}
            className={`${seg.dim ? 'opacity-60' : ''} ${
              seg.accent ? 'text-[#ff4d1f]' : ''
            } ${seg.bold ? 'font-semibold' : ''}`}
          >
            {seg.text}{' '}
          </span>
        ))}
      </Tag>
    );
  }

  const total = Math.max(words.length, 1);

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((item, idx) => {
        const start = idx / total;
        const end = Math.min(1, (idx + 1.4) / total);
        return (
          <ScrollWord
            key={idx}
            word={item.word}
            progress={scrollYProgress}
            range={[start, end]}
            dim={item.dim}
            accent={item.accent}
            bold={item.bold}
          />
        );
      })}
    </Tag>
  );
}
