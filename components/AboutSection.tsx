'use client';

import ScrollHighlightText from './ScrollHighlightText';

const profileHighlights = [
  { label: 'University', value: 'VIT Bhopal University' },
  { label: 'Degree', value: 'B.Tech CS (AI & ML) · 2023–2027' },
  { label: 'CGPA', value: '8.69 / 10.00' },
  { label: 'Codeforces', value: 'Specialist · Peak Rating 1421' },
  { label: 'LeetCode', value: '300+ Problems Solved' },
  { label: 'Distinction', value: 'AlgoUniversity Hall of Fame (60k+)' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-[var(--sec)] relative">
      <div className="ref-wrap">
        {/* Dark #0e0e0e About Section: Word-by-Word Grey -> Bright White Scroll Reveal */}
        <div className="rounded-[22px] bg-[#0e0e0e] text-white p-7 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 items-start shadow-[0_24px_60px_rgba(14,14,14,0.12)]">
          {/* Left Column: Clean Editorial Identity & Verified Stats Table (No Image 1/2 Duplication) */}
          <div className="space-y-6">
            <div className="ref-mono text-[11.5px] uppercase tracking-[0.08em] text-[#ff4d1f]">
              About Me
            </div>

            <dl className="border-t border-white/20 divide-y divide-white/10">
              {profileHighlights.map((row) => (
                <div key={row.label} className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="ref-mono text-[11.5px] text-white/50">{row.label}</dt>
                  <dd className="text-[14px] font-medium text-white text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Progressive Word-by-Word Grey -> Bright White Scroll Highlighting */}
          <div className="space-y-7">
            <ScrollHighlightText
              as="h2"
              className="ref-h2"
              fromColor="#5c5a56"
              toColor="#ffffff"
              dimToColor="#c8c3bb"
              start="top 86%"
              end="bottom 54%"
              segments={[
                { text: "I'm Samar Anand." },
                {
                  text: 'I care about the architecture details nobody notices until systems scale.',
                  dim: true,
                },
              ]}
            />

            <div className="space-y-5 max-w-2xl">
              <ScrollHighlightText
                as="p"
                className="text-[18px] sm:text-[20px] leading-[1.55] font-normal"
                fromColor="#5c5a56"
                toColor="#ffffff"
                start="top 88%"
                end="bottom 58%"
                segments={[
                  { text: 'I am a Computer Science undergraduate at' },
                  { text: 'VIT Bhopal University', bold: true },
                  { text: 'holding a' },
                  { text: '8.69 / 10.00 CGPA', bold: true },
                  {
                    text: 'specializing in Artificial Intelligence & Machine Learning — architecting multi-agent pipelines, real-time clinical platforms, and browser-based developer environments.',
                  },
                ]}
              />

              <ScrollHighlightText
                as="p"
                className="text-[18px] sm:text-[20px] leading-[1.55] font-normal"
                fromColor="#5c5a56"
                toColor="#ffffff"
                start="top 90%"
                end="bottom 60%"
                segments={[
                  { text: 'My core interests span' },
                  {
                    text: 'AI/ML, Generative AI, LLM Applications, Backend Engineering, and Full-Stack Development.',
                    bold: true,
                  },
                  {
                    text: 'Selected from 60,000+ applicants into the AlgoUniversity Programming Camp and inducted into their Hall of Fame, I combine algorithmic rigor with resilient production engineering.',
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
