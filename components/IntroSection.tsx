'use client';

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

export default function IntroSection() {
  return (
    <section className="relative pt-6 sm:pt-10 pb-[var(--sec)]">
      <div className="ref-wrap">
        {/* Dark #0e0e0e Editorial Introduction Band: Grey Words Scrub to Bright White on Scroll */}
        <div className="rounded-[22px] bg-[#0e0e0e] text-white p-7 sm:p-12 lg:p-16 space-y-10 sm:space-y-14 shadow-[0_24px_60px_rgba(14,14,14,0.12)]">
          <div className="space-y-4">
            <div className="ref-mono text-[11.5px] uppercase tracking-[0.08em] text-[#ff4d1f]">
              Personal Introduction
            </div>
            <ScrollHighlightText
              as="h2"
              className="ref-stmt max-w-[18ch]"
              fromColor="#5c5a56"
              toColor="#ffffff"
              dimToColor="#b5b0a8"
              start="top 88%"
              end="bottom 55%"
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

          {/* 7 Stack Pills */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
            {stackPills.map((item, idx) => {
              const Icon = item.icon;
              const isLastOdd = idx === stackPills.length - 1;
              return (
                <a
                  key={item.name}
                  href="#skills"
                  className={`h-[44px] px-4 rounded-full bg-white/[0.06] border border-white/15 hover:border-white transition-colors inline-flex items-center justify-between sm:justify-start gap-2.5 ${
                    isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-white">
                    <Icon className="w-3.5 h-3.5 text-[#ff4d1f]" />
                    <span>{item.name}</span>
                  </span>
                  <span className="ref-mono text-[11.5px] text-white/55 italic">
                    {item.count}
                  </span>
                </a>
              );
            })}
          </div>

          {/* 3-Column Editorial Narrative (GSAP Word-by-Word Grey -> Bright White) */}
          <div className="border-t border-white/20 pt-8 sm:pt-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-white/15">
            <div className="md:pr-8 space-y-2.5">
              <h3 className="text-[15px] font-semibold text-white tracking-tight">
                What I build
              </h3>
              <ScrollHighlightText
                as="p"
                className="text-[15px] leading-[1.6]"
                fromColor="#5c5a56"
                toColor="#ffffff"
                start="top 90%"
                end="bottom 62%"
                segments={[
                  {
                    text: 'Autonomous multi-agent LangGraph workflows, generative AI and LLM applications, real-time clinical and developer platforms, and full-stack products from architecture to deployment.',
                  },
                ]}
              />
            </div>

            <div className="md:px-8 space-y-2.5">
              <h3 className="text-[15px] font-semibold text-white tracking-tight">
                Academic &amp; CP edge
              </h3>
              <ScrollHighlightText
                as="p"
                className="text-[15px] leading-[1.6]"
                fromColor="#5c5a56"
                toColor="#ffffff"
                start="top 90%"
                end="bottom 62%"
                segments={[
                  {
                    text: 'B.Tech Computer Science (AI & ML) undergraduate at VIT Bhopal University with an 8.69 / 10.00 CGPA, Codeforces Specialist (1421), 300+ LeetCode solved, and AlgoUniversity Hall of Fame.',
                  },
                ]}
              />
            </div>

            <div className="md:pl-8 space-y-2.5">
              <h3 className="text-[15px] font-semibold text-white tracking-tight">
                Core interests
              </h3>
              <div className="space-y-3">
                <ScrollHighlightText
                  as="p"
                  className="text-[15px] leading-[1.6]"
                  fromColor="#5c5a56"
                  toColor="#ffffff"
                  start="top 90%"
                  end="bottom 62%"
                  segments={[
                    {
                      text: 'Focused on AI/ML, Generative AI, LLM Applications, resilient Backend Engineering, and modern Full-Stack Development.',
                    },
                  ]}
                />
                <a href="#about" className="ref-ul text-[14px] font-medium text-[#ff4d1f]">
                  About me
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
