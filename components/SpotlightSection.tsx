'use client';

import { ArrowUpRight, Award, Code2, Flame, ShieldCheck, Trophy } from 'lucide-react';

const certifications = [
  {
    title: 'Microsoft Azure Fundamentals DP-900',
    issuer: 'Microsoft',
    year: '2024',
    detail: 'Cloud architecture, security postures, Azure governance & scalable workloads.',
  },
  {
    title: 'MERN Full Stack Development',
    issuer: 'Ethnus',
    year: '2025',
    detail: 'React, Node.js, Express, MongoDB & RESTful service engineering.',
  },
  {
    title: 'Applied Machine Learning in Python',
    issuer: 'University of Michigan',
    year: '2024',
    detail: 'Supervised/unsupervised models, Scikit-learn pipelines & evaluation metrics.',
  },
  {
    title: 'Generative AI & Artificial Intelligence',
    issuer: 'Infosys Springboard',
    year: '2024',
    detail: 'Core LLM concepts, prompt engineering & intelligent systems design.',
  },
];

export default function SpotlightSection() {
  return (
    <section id="spotlight" className="py-[var(--sec)] relative">
      <div className="ref-wrap">
        {/* Section Header (.shead) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <h2 className="ref-h2 text-[#0e0e0e] max-w-[14ch]">
            Milestones &amp; credentials
          </h2>

          <div className="md:text-right space-y-2 max-w-md">
            <p className="text-[14.5px] text-[#2a2927] leading-relaxed">
              Proven algorithmic problem-solving, competitive hackathons, open-source community
              leadership, and verified certifications.
            </p>
          </div>
        </div>

        {/* Asymmetric 12-Column Bento Grid (.bento2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[12px]">
          {/* Card 1 (Cols 1-7): Dark Gradient Feature Card — Codeforces & LeetCode */}
          <div className="lg:col-span-7 rounded-[20px] overflow-hidden bg-gradient-to-br from-[#0e0e0e] via-[#1c1614] to-[#ff4d1f]/35 text-white p-7 sm:p-10 min-h-[380px] sm:min-h-[440px] flex flex-col justify-between group relative">
            <div className="flex items-center justify-between ref-mono text-[12px] text-white/65">
              <span>01 / Competitive Programming</span>
              <span>Codeforces &amp; LeetCode</span>
            </div>

            <div className="my-auto py-6 space-y-5">
              <div className="flex flex-wrap gap-6 sm:gap-10 items-baseline">
                <div>
                  <div className="text-[44px] sm:text-[56px] font-semibold tracking-[-0.05em] leading-none text-[#ff4d1f]">
                    1421
                  </div>
                  <div className="ref-mono text-[11px] text-white/65 mt-1">
                    CODEFORCES SPECIALIST (MAX)
                  </div>
                </div>
                <div>
                  <div className="text-[44px] sm:text-[56px] font-semibold tracking-[-0.05em] leading-none text-white">
                    300+
                  </div>
                  <div className="ref-mono text-[11px] text-white/65 mt-1">
                    LEETCODE &amp; CP SOLVED
                  </div>
                </div>
              </div>

              <h3 className="text-[clamp(2rem,1rem+2.2vw,3.4rem)] font-[620] tracking-[-0.055em] leading-[0.95]">
                Algorithmic Rigor
              </h3>
              <p className="text-[14.5px] text-white/80 max-w-lg leading-relaxed">
                Specialist on Codeforces (<span className="text-white font-mono">Samar__009</span>)
                and consistent problem solver on LeetCode (
                <span className="text-white font-mono">Sam9798</span>) across Dynamic Programming,
                Graph Theory, Trees, and Systems.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-white/15">
              <a
                href="https://codeforces.com/profile/Samar__009"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white hover:text-[#ff4d1f] transition-colors"
              >
                <Trophy className="w-3.5 h-3.5 text-[#ff4d1f]" />
                <span>Codeforces: Samar__009</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://leetcode.com/u/Sam9798/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white hover:text-[#ff4d1f] transition-colors"
              >
                <Code2 className="w-3.5 h-3.5 text-[#ff4d1f]" />
                <span>LeetCode: Sam9798</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2 (Cols 8-12): Solid Dark #0e0e0e Card — AlgoUniversity Hall of Fame */}
          <div className="lg:col-span-5 rounded-[20px] bg-[#0e0e0e] text-white p-7 sm:p-10 min-h-[380px] sm:min-h-[440px] flex flex-col justify-between">
            <div className="flex items-center justify-between ref-mono text-[12px] text-white/60">
              <span>02 / Top 0.1% Selectivity</span>
              <span>60,000+ Applicants</span>
            </div>

            <div className="space-y-4 my-auto py-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 ref-mono text-[11px] text-[#ff4d1f]">
                <Award className="w-3.5 h-3.5" />
                <span>HALL OF FAME INDUCTEE</span>
              </div>

              <h3 className="text-[clamp(2rem,1rem+2.2vw,3.4rem)] font-[620] tracking-[-0.055em] leading-[0.95]">
                AlgoUniversity
              </h3>

              <p className="text-[14.5px] text-white/75 leading-relaxed">
                Selected as a mentee from among 60,000+ applicants nationwide into the intensive
                AlgoUniversity Programming Camp and inducted into their Hall of Fame.
              </p>
            </div>

            <div className="pt-4 border-t border-white/15 ref-mono text-[12px] text-white/60">
              Mentee Inductee · Intensive Algorithms &amp; Systems Track
            </div>
          </div>

          {/* Card 3 (Cols 1-5): Crisp White Bordered Card — Hackathons & Open Source */}
          <div className="lg:col-span-5 rounded-[20px] bg-white border border-black/10 text-[#0e0e0e] p-7 sm:p-10 min-h-[380px] sm:min-h-[440px] flex flex-col justify-between">
            <div className="flex items-center justify-between ref-mono text-[12px] text-[#6e6a63]">
              <span>03 / Hackathons &amp; Community</span>
              <span>5+ Competitions</span>
            </div>

            <div className="space-y-4 my-auto py-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f2ee] border border-black/10 ref-mono text-[11px] text-[#ff4d1f]">
                <Flame className="w-3.5 h-3.5" />
                <span>2× ADOBE HACKATHON · GSSOC</span>
              </div>

              <h3 className="text-[clamp(2rem,1rem+2.2vw,3.4rem)] font-[620] tracking-[-0.055em] leading-[0.95]">
                Build &amp; Lead
              </h3>

              <p className="text-[14.5px] text-[#2a2927] leading-relaxed">
                Competed in 5+ hackathons including two rounds of Adobe Hackathon shipping rapid
                prototypes. Open Source Contributor &amp; Campus Ambassador for GirlScript Summer of
                Code (GSSoC) and Internshala.
              </p>
            </div>

            <div className="pt-4 border-t border-black/10 flex items-center justify-between ref-mono text-[11.5px] text-[#6e6a63]">
              <span>GSSoC Campus Ambassador</span>
              <span>Internshala Rep</span>
            </div>
          </div>

          {/* Card 4 (Cols 6-12): Warm Sand / Dark Contrast Grid — Verified Certifications */}
          <div className="lg:col-span-7 rounded-[20px] bg-[#ece9e3] border border-black/10 text-[#0e0e0e] p-7 sm:p-10 min-h-[380px] sm:min-h-[440px] flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between ref-mono text-[12px] text-[#6e6a63]">
              <span>04 / Verified Certifications</span>
              <span>4 Industry Credentials</span>
            </div>

            <div className="space-y-3 my-auto">
              <h3 className="text-[clamp(2rem,1rem+2.2vw,3.4rem)] font-[620] tracking-[-0.055em] leading-[0.95] mb-4">
                Credentials
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-4 rounded-[14px] bg-white border border-black/10 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between ref-mono text-[10.5px] text-[#6e6a63]">
                      <span className="text-[#ff4d1f] font-medium">{cert.issuer}</span>
                      <span>{cert.year}</span>
                    </div>
                    <div className="text-[14px] font-semibold tracking-tight leading-snug text-[#0e0e0e]">
                      {cert.title}
                    </div>
                    <p className="text-[12px] text-[#6e6a63] leading-snug">{cert.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 flex items-center gap-2 ref-mono text-[11.5px] text-[#2a2927]">
              <ShieldCheck className="w-4 h-4 text-[#ff4d1f]" />
              <span>All academic &amp; industry credentials verified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
