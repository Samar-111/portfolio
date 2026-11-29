'use client';

import { ArrowUp, Github, Linkedin, Code2, Trophy, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/5 py-12 bg-[#050507] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          {/* Brand info */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-white tracking-tight flex items-center justify-center md:justify-start gap-2">
              <span>Samar Anand</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </h3>
            <p className="text-xs text-[#a1a1aa] font-mono mt-0.5">
              AI & Full Stack Engineer • VIT Bhopal University (CGPA: 8.69)
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Samar-111"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#d4d4d8] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 transition-all"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/samar-anand-a87642287/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#d4d4d8] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 transition-all"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://leetcode.com/u/Sam9798/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#d4d4d8] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 transition-all"
              title="LeetCode"
            >
              <Code2 className="w-4 h-4" />
            </a>
            <a
              href="https://codeforces.com/profile/Samar__009"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#d4d4d8] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 transition-all"
              title="Codeforces"
            >
              <Trophy className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-[#ffdb70] text-[#0c0d10] font-bold hover:scale-105 active:scale-95 transition-transform ml-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono text-[#71717a]">
          <p>© {new Date().getFullYear()} Samar Anand. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Designed & Engineered with</span>
            <Heart className="w-3.5 h-3.5 text-[#ffdb70] fill-[#ffdb70]" />
            <span>using Next.js 15 & Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
