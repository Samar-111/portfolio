'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const wordLetters = ['S', 'a', 'm', 'a', 'r'];

export default function Footer() {
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="site-footer"
      className="bg-[#0e0e0e] text-white rounded-t-[20px] pt-14 sm:pt-20 pb-8 overflow-hidden relative z-10"
    >
      <div className="ref-wrap">
        {/* Top Grid (.ft-grid: 1.15fr 1fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 pb-14 sm:pb-20 border-b border-white/15">
          {/* Left Mail & Status Block */}
          <div className="space-y-4">
            <div className="ref-mono text-[12px] text-white/55">Say hello</div>

            <a
              href="mailto:samaranand9798@gmail.com"
              className="group inline-flex flex-wrap items-center gap-3 sm:gap-4 text-[clamp(1.35rem,1rem+1.8vw,2.6rem)] font-medium tracking-[-0.04em] leading-tight text-white hover:text-[#ff4d1f] transition-colors"
            >
              <span className="break-all">samaranand9798@gmail.com</span>
              <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#ff4d1f] text-white grid place-items-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
            </a>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[13px]">
              <span className="inline-flex items-center gap-2 text-white">
                <span className="live-dot" />
                <span>Available for SDE &amp; AI roles</span>
              </span>
              <span className="text-white/50">
                VIT Bhopal University · CGPA 8.69 / 10.00
              </span>
            </div>
          </div>

          {/* Right 3-Column Links (Site / Flagship / Profiles) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="ref-mono text-[11.5px] text-white/50">Site</div>
              <ul className="space-y-2 text-[14px] font-medium">
                <li>
                  <a href="#projects" className="text-white/90 hover:text-[#ff4d1f] transition-colors">
                    Works
                  </a>
                </li>
                <li>
                  <a href="#skills" className="text-white/90 hover:text-[#ff4d1f] transition-colors">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#experience" className="text-white/90 hover:text-[#ff4d1f] transition-colors">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-white/90 hover:text-[#ff4d1f] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-white/90 hover:text-[#ff4d1f] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="ref-mono text-[11.5px] text-white/50">Flagship</div>
              <ul className="space-y-2 text-[14px] font-medium">
                <li>
                  <a
                    href="https://github.com/Samar-111/CartPilot-AI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#ff4d1f] transition-colors"
                  >
                    CartPilot AI
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Samar-111/MedQueue-AI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#ff4d1f] transition-colors"
                  >
                    MedQueue AI
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Samar-111/VibeCode"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#ff4d1f] transition-colors"
                  >
                    VibeCode
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Samar-111/voice-shopping-assistant"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#ff4d1f] transition-colors"
                  >
                    Nexus Cart
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Samar-111/job-portal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#ff4d1f] transition-colors"
                  >
                    Job Portal
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <div className="ref-mono text-[11.5px] text-white/50">Profiles</div>
              <ul className="space-y-2 text-[14px] font-medium">
                <li>
                  <a
                    href="https://github.com/Samar-111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#ff4d1f] transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/samar-anand-a87642287/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#ff4d1f] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://leetcode.com/u/Sam9798/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#ff4d1f] transition-colors"
                  >
                    LeetCode
                  </a>
                </li>
                <li>
                  <a
                    href="https://codeforces.com/profile/Samar__009"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#ff4d1f] transition-colors"
                  >
                    Codeforces
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Interactive Variable-Weight Wordmark (.ft-word) */}
        <div
          className="pt-10 pb-8 sm:pt-14 sm:pb-10 flex items-center justify-center overflow-hidden"
          onMouseLeave={() => setHoveredLetter(null)}
        >
          <div className="ft-word flex items-baseline justify-center">
            {wordLetters.map((char, idx) => {
              const dist = hoveredLetter === null ? 3 : Math.abs(hoveredLetter - idx);
              const weight =
                hoveredLetter === null ? 550 : dist === 0 ? 850 : dist === 1 ? 680 : 420;
              return (
                <span
                  key={idx}
                  onMouseEnter={() => setHoveredLetter(idx)}
                  style={{ fontWeight: weight }}
                  className="inline-block transition-[font-weight,color] duration-300 ease-[cubic-bezier(0.22,0.72,0.12,1)] hover:text-[#ff4d1f]"
                >
                  {char}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bottom Copyright & Utilities Bar (.ft-bot) */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-white/60">
          <p>© {new Date().getFullYear()} Samar Anand. AI &amp; Full Stack Engineer.</p>

          <div className="flex items-center gap-6">
            <a
              href="/resume.pdf"
              download="Samar_Anand_Resume.pdf"
              className="hover:text-white transition-colors"
            >
              Resume (PDF)
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-white transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
