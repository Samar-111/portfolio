'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface TextSegment {
  text: string;
  dim?: boolean;
  accent?: boolean;
  bold?: boolean;
}

interface ScrollHighlightTextProps {
  segments: TextSegment[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  fromColor?: string;
  toColor?: string;
  dimToColor?: string;
  accentColor?: string;
  start?: string;
  end?: string;
}

export default function ScrollHighlightText({
  segments,
  className = '',
  as = 'p',
  fromColor = '#5e5c58',
  toColor = '#ffffff',
  dimToColor = '#a8a29e',
  accentColor = '#ff4d1f',
  start = 'top 86%',
  end = 'bottom 52%',
}: ScrollHighlightTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);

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

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const wordNodes = container.querySelectorAll<HTMLElement>('[data-scroll-word]');
    if (!wordNodes.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      wordNodes.forEach((el) => {
        el.style.color = el.dataset.targetColor || toColor;
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(wordNodes, { color: fromColor });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start,
          end,
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });

      tl.to(wordNodes, {
        color: (_idx: number, target: HTMLElement) => target.dataset.targetColor || toColor,
        stagger: 0.14,
        duration: 0.4,
        ease: 'none',
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [fromColor, toColor, start, end, segments]);

  const Tag = as as any;

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((item, idx) => {
        const targetColor = item.accent
          ? accentColor
          : item.dim
          ? dimToColor
          : toColor;

        return (
          <span key={idx}>
            <span
              data-scroll-word
              data-target-color={targetColor}
              style={{ color: fromColor }}
              className={item.bold ? 'font-semibold' : undefined}
            >
              {item.word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Tag>
  );
}
