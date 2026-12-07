'use client';

import { useState, useRef } from 'react';
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  Radio,
  Server,
} from 'lucide-react';
import ScrollHighlightText from './ScrollHighlightText';

const stackPills = [
  { name: 'LangGraph', count: '5 agents', icon: Brain },
  { name: 'Next.js 15', count: 'App Router', icon: Globe },
  { name: 'React 18', count: 'Full Stack', icon: Code2 },
  { name: 'Node.js', count: 'REST APIs', icon: Server },
  { name: 'Socket.io', count: 'WebSockets', icon: Radio },
  { name: 'MongoDB', count: 'ACID Locks', icon: Database },
  { name: 'Gemini & RAG', count: 'AI / ML', icon: Cpu },
];

const trailCards = [
  { title: 'CartPilot AI', tag: '01 · LangGraph', bg: 'bg-[#0c3b36] text-white' },
  { title: 'MedQueue AI', tag: '02 · ESI 1-4', bg: 'bg-[#0e0e0e] text-white' },
  { title: 'VibeCode', tag: '03 · WebContainers', bg: 'bg-[#172536] text-white' },
  { title: 'Nexus Cart', tag: '04 · <250ms Voice', bg: 'bg-[#2a1738] text-white' },
  { title: 'Hyperion AI', tag: '06 · NL to SQL', bg: 'bg-[#ff4d1f] text-white' },
];

interface TrailItem {
  id: number;
  x: number;
  y: number;
  rot: number;
  cardIdx: number;
}

export default function IntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lastSpawn = useRef({ x: 0, y: 0, t: 0, idx: 0 });
  const [trails, setTrails] = useState<TrailItem[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(max-width: 900px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = Date.now();
    const dx = x - lastSpawn.current.x;
    const dy = y - lastSpawn.current.y;

    if (Math.hypot(dx, dy) > 135 && now - lastSpawn.current.t > 140) {
      const nextIdx = (lastSpawn.current.idx + 1) % trailCards.length;
      const id = now;
      lastSpawn.current = { x, y, t: now, idx: nextIdx };
      const rot = (Math.random() - 0.5) * 14;
      setTrails((prev) => [...prev.slice(-4), { id, x, y, rot, cardIdx: nextIdx }]);
      setTimeout(() => {
        setTrails((prev) => prev.filter((item) => item.id !== id));
      }, 950);
    }
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative py-[var(--sec)] overflow-hidden"
    >
      {/* Desktop Mouse-Driven Floating Trail Behind Display Statement */}
      <div
        className="hidden md:block absolute inset-0 pointer-events-none z-0"
        style={{
          maskImage: 'linear-gradient(transparent 0%, black 14%, black 70%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(transparent 0%, black 14%, black 70%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        {trails.map((item) => {
          const card = trailCards[item.cardIdx];
          return (
            <div
              key={item.id}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-[190px] h-[126px] rounded-[14px] p-4 flex flex-col justify-between shadow-2xl transition-all duration-700 opacity-80 ${card.bg}`}
              style={{
                left: item.x,
                top: item.y,
                transform: `translate(-50%, -50%) rotate(${item.rot}deg)`,
              }}
            >
              <span className="ref-mono text-[10px] opacity-75">{card.tag}</span>
              <span className="text-[18px] font-semibold tracking-tight">{card.title}</span>
            </div>
          );
        })}
      </div>

      <div className="ref-wrap relative z-10 space-y-10 sm:space-y-14">
        {/* Giant Word-by-Word Scroll-Scrubbed Statement */}
        <div className="text-[#0e0e0e]">
          <ScrollHighlightText
            as="h2"
            className="ref-stmt max-w-[18ch]"
            offset={['start 92%', 'center 42%']}
            segments={[
              {
                text: 'Complex AI pipelines deserve interfaces that feel effortless.',
              },
              {
                text: 'I engineer both end to end.',
                dim: true,
              },
            ]}
          />
        </div>

        {/* 7 Platform / Tech Stack Pills Row */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
          {stackPills.map((item, idx) => {
            const Icon = item.icon;
            const isLastOdd = idx === stackPills.length - 1;
            return (
              <a
                key={item.name}
                href="#skills"
                className={`h-[46px] px-4 rounded-full bg-white border border-black/10 hover:border-[#0e0e0e] transition-colors inline-flex items-center justify-between sm:justify-start gap-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] ${
                  isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#0e0e0e]">
                  <Icon className="w-3.5 h-3.5 text-[#0e0e0e]" />
                  <span>{item.name}</span>
                </span>
                <span className="ref-mono text-[11.5px] text-[#6e6a63] italic">
                  {item.count}
                </span>
              </a>
            );
          })}
        </div>

        {/* 3-Column Editorial Breakdown with Scroll-Linked Word Highlights */}
        <div className="border-t-[1.5px] border-[#0e0e0e] pt-7 sm:pt-9 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-black/10">
          <div className="md:pr-8 space-y-2.5">
            <h3 className="text-[15px] font-semibold text-[#0e0e0e] tracking-tight">
              What I build
            </h3>
            <ScrollHighlightText
              as="p"
              className="text-[14.5px] leading-[1.55] text-[#2a2927]"
              offset={['start 96%', 'end 82%']}
              segments={[
                {
                  text: 'Autonomous multi-agent LangGraph workflows, real-time clinical and developer platforms, and full-stack web applications from architecture to live deployment.',
                },
              ]}
            />
          </div>

          <div className="md:px-8 space-y-2.5">
            <h3 className="text-[15px] font-semibold text-[#0e0e0e] tracking-tight">
              Academic &amp; CP edge
            </h3>
            <ScrollHighlightText
              as="p"
              className="text-[14.5px] leading-[1.55] text-[#2a2927]"
              offset={['start 96%', 'end 82%']}
              segments={[
                {
                  text: 'B.Tech CS (AI & ML) undergraduate at VIT Bhopal University (CGPA 8.69 / 10.00), Codeforces Specialist (1421), 300+ LeetCode solved, and AlgoUniversity Hall of Fame.',
                },
              ]}
            />
          </div>

          <div className="md:pl-8 space-y-2.5">
            <h3 className="text-[15px] font-semibold text-[#0e0e0e] tracking-tight">
              How it ships
            </h3>
            <div className="space-y-2">
              <ScrollHighlightText
                as="p"
                className="text-[14.5px] leading-[1.55] text-[#2a2927]"
                offset={['start 96%', 'end 82%']}
                segments={[
                  {
                    text: 'Deterministic TypeScript schemas, ACID transactions, sub-second SSE and WebSocket streams, and resilient local fallbacks.',
                  },
                ]}
              />
              <a href="#about" className="ref-ul text-[14.5px] font-medium text-[#0e0e0e]">
                About me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
