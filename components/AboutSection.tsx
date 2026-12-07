'use client';

import MaskedWords from './MaskedWords';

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

          {/* Right Column: Masked Word-Rise Headline + Editorial Lead Bio */}
          <div className="space-y-6 lg:pb-4">
            <MaskedWords
              as="h2"
              className="ref-h2 text-[#0e0e0e]"
              segments={[
                { text: "I'm Samar." },
                {
                  text: 'I care about the architecture details nobody notices until systems scale.',
                  dim: true,
                },
              ]}
            />

            <div className="space-y-4 max-w-2xl">
              <p className="ref-lead">
                I&apos;m a Computer Science undergraduate at{' '}
                <strong className="font-semibold text-[#0e0e0e]">VIT Bhopal University</strong>{' '}
                (CGPA: <strong className="font-semibold text-[#0e0e0e]">8.69 / 10.00</strong>)
                specializing in Artificial Intelligence &amp; Machine Learning — designing and
                shipping multi-agent pipelines, clinical real-time platforms, and browser IDEs.
              </p>

              <p className="ref-lead">
                Selected from 60,000+ applicants into the{' '}
                <strong className="font-semibold text-[#0e0e0e]">
                  AlgoUniversity Programming Camp
                </strong>{' '}
                and inducted into their Hall of Fame, I bring algorithmic discipline (Codeforces
                Specialist 1421, 300+ LeetCode) to every full-stack system I build.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
