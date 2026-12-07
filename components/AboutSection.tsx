'use client';

import ScrollHighlightText from './ScrollHighlightText';

export default function AboutSection() {
  return (
    <section id="about" className="py-[var(--sec)] relative">
      <div className="ref-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-8 lg:gap-16 items-end">
          {/* Left Column: Clean 4/5 Portrait Frame (Zero Overlays) */}
          <div className="w-full max-w-[460px] lg:max-w-none">
            <div className="aspect-[4/5] rounded-[20px] overflow-hidden border border-black/10 bg-[#0a0a0c] shadow-[0_20px_50px_rgba(14,14,14,0.08)]">
              <img
                src="/avatar.jpg"
                alt="Samar Anand"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Scroll-Synchronized Word-by-Word Reveal Headline & Paragraphs */}
          <div className="space-y-6 lg:pb-4">
            <ScrollHighlightText
              as="h2"
              className="ref-h2 text-[#0e0e0e]"
              offset={['start 90%', 'center 48%']}
              segments={[
                { text: "I'm Samar." },
                {
                  text: 'I care about the architecture details nobody notices until systems scale.',
                  dim: true,
                },
              ]}
            />

            <div className="space-y-5 max-w-2xl">
              <ScrollHighlightText
                as="p"
                className="ref-lead text-[#0e0e0e]"
                offset={['start 96%', 'end 78%']}
                segments={[
                  { text: "I'm a Computer Science undergraduate at" },
                  { text: 'VIT Bhopal University', bold: true },
                  { text: '(CGPA:' },
                  { text: '8.69 / 10.00)', bold: true },
                  {
                    text: 'specializing in Artificial Intelligence & Machine Learning — designing and shipping multi-agent pipelines, clinical real-time platforms, and browser IDEs.',
                  },
                ]}
              />

              <ScrollHighlightText
                as="p"
                className="ref-lead text-[#0e0e0e]"
                offset={['start 96%', 'end 80%']}
                segments={[
                  { text: 'Selected from 60,000+ applicants into the' },
                  { text: 'AlgoUniversity Programming Camp', bold: true },
                  {
                    text: 'and inducted into their Hall of Fame, I bring algorithmic discipline (Codeforces Specialist 1421, 300+ LeetCode) to every full-stack system I build.',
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
