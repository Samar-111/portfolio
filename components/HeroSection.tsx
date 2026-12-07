'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const openMobileDrawer = () => {
    window.dispatchEvent(new Event('open-mobile-drawer'));
  };

  return (
    <section id="home" className="ahw">
      <div className="ah-hero !p-0 md:!p-[var(--ah-gap)] !bg-[#fa6406]">
        {/* Left/Main Stage: Full-Bleed Supplied Anime-Style Portrait (Zero Cards, Borders, or Overlays) */}
        <div
          className="relative flex flex-col justify-between overflow-hidden rounded-t-[22px] md:rounded-[16px]"
          style={{
            background: 'linear-gradient(180deg, #fa6406 0%, #fd6406 55%, #fd7505 100%)',
          }}
        >
          {/* Minimal Top Bar Above Artwork (Never Overlapping SAMAR or Face) */}
          <div className="relative z-20 flex items-center justify-between px-5 pt-5 pb-2 sm:px-8 sm:pt-6">
            <a
              href="#home"
              className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.03em] text-white"
            >
              Samar
            </a>

            <button
              type="button"
              onClick={openMobileDrawer}
              className="md:hidden w-10 h-10 rounded-full bg-white text-[#1d0902] flex flex-col items-center justify-center gap-[4px] shadow-md"
              aria-label="Open menu"
            >
              <span className="w-4 h-[1.5px] bg-[#1d0902]" />
              <span className="w-4 h-[1.5px] bg-[#1d0902]" />
            </button>
          </div>

          {/* Supplied Anime Artwork (Original Proportions Preserved, Seamless Orange Top Merge) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 0.72, 0.12, 1] }}
            className="relative w-full mt-auto flex items-end justify-center"
          >
            <img
              src="/hero-anime.jpg"
              alt="Samar Anand — Computer Science Student, AI/ML & Full Stack Developer"
              className="w-full h-auto block object-contain object-bottom select-none"
              style={{
                maskImage: 'linear-gradient(to bottom, transparent 0%, black 1.5%, black 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, black 1.5%, black 100%)',
              }}
            />
          </motion.div>
        </div>

        {/* Right Floating Cream Inset Panel (.ah-panel) */}
        <motion.aside
          initial={prefersReducedMotion ? false : { x: 32, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 0.72, 0.12, 1] }}
          className="ah-panel-font relative z-30 bg-[#fffaf5] text-[#1d0902] rounded-[16px] m-2 md:m-0 p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_24px_64px_rgba(42,12,2,0.22)]"
        >
          {/* Top Inline Panel Nav */}
          <div className="hidden md:flex items-center justify-end gap-5 text-[13px] font-medium text-[#1d0902]">
            <a href="#projects" className="hover:text-[#bd5105] transition-colors">
              Work
            </a>
            <a href="#skills" className="hover:text-[#bd5105] transition-colors">
              Skills
            </a>
            <a href="#about" className="hover:text-[#bd5105] transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-[#bd5105] transition-colors">
              Contact
            </a>
          </div>

          {/* Identity, Role, Interests & Action Links */}
          <div className="space-y-5 my-auto">
            <div className="space-y-2.5">
              <div className="ah-mono-font text-[10.5px] uppercase tracking-[0.06em] text-[#bd5105]">
                Computer Science Student | AI/ML &amp; Full Stack Developer
              </div>
              <p className="text-[23px] sm:text-[26px] leading-[1.2] tracking-[-0.03em] font-medium text-[#1d0902]">
                Hi, I&apos;m <em className="not-italic text-[#bd5105]">Samar Anand</em>. Building{' '}
                <em className="not-italic text-[#bd5105]">LLM applications</em>, backend systems &amp;
                full-stack products.
              </p>
            </div>

            <ul className="space-y-2 ah-mono-font text-[11px] uppercase tracking-[0.04em] text-[#7d5a47]">
              <li className="flex items-center gap-2.5">
                <span className="w-3 h-[1px] bg-[#bd5105]" />
                <span>AI/ML &amp; Generative AI</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-3 h-[1px] bg-[#bd5105]" />
                <span>LLM Applications &amp; LangGraph</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-3 h-[1px] bg-[#bd5105]" />
                <span>Backend &amp; Full-Stack Development</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#projects"
                data-cursor="Explore"
                className="group inline-flex items-center gap-3 h-[44px] pl-4 pr-1.5 rounded-full bg-[#ff4d1f] text-white text-[13.5px] font-semibold tracking-[-0.01em] hover:bg-[#ff6a3d] transition-colors"
              >
                <span>View my work</span>
                <span className="relative w-[32px] h-[32px] rounded-full bg-white text-[#1d0902] grid place-items-center overflow-hidden">
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-[32px]" />
                  <ArrowRight className="w-3.5 h-3.5 absolute -translate-x-[32px] transition-transform duration-300 group-hover:translate-x-0" />
                </span>
              </a>

              <a
                href="#contact"
                className="ref-ul text-[13.5px] font-semibold text-[#1d0902] hover:text-[#bd5105]"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Résumé Download Card + Availability Status */}
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="ah-mono-font text-[10.5px] uppercase tracking-[0.08em] text-[#7d5a47]">
                RÉSUMÉ
              </div>

              <div className="rounded-[14px] bg-[#f6ece3] hover:bg-[#f1e2d5] transition-colors p-4 space-y-3.5">
                <div>
                  <div className="text-[15px] font-semibold text-[#1d0902] tracking-tight">
                    Samar Anand
                  </div>
                  <div className="text-[12px] text-[#7d5a47] mt-0.5">
                    VIT Bhopal University · B.Tech CS (CGPA 8.69)
                  </div>
                </div>

                <a
                  href="/resume.pdf"
                  download="Samar_Anand_Resume.pdf"
                  data-cursor="PDF"
                  className="group w-full h-[44px] pl-4 pr-1.5 rounded-full bg-[#1d0902] text-white text-[13px] font-semibold flex items-center justify-between hover:bg-[#2d1208] transition-colors"
                >
                  <span>Download CV</span>
                  <span className="relative w-[32px] h-[32px] rounded-full bg-[#ff4d1f] text-white grid place-items-center overflow-hidden">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-[32px]" />
                    <ArrowRight className="w-3.5 h-3.5 absolute -translate-x-[32px] transition-transform duration-300 group-hover:translate-x-0" />
                  </span>
                </a>
              </div>

              <div className="flex items-center justify-between ah-mono-font text-[10.5px] text-[#7d5a47] pt-0.5">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1d0902] underline underline-offset-4"
                >
                  VIEW PDF · RESUME
                </a>
                <span>CF 1421 · 300+ DSA</span>
              </div>
            </div>

            <div className="pt-3.5 border-t border-[#1d0902]/10 space-y-0.5">
              <div className="flex items-center gap-2 ah-mono-font text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#bd5105]">
                <span className="w-2 h-2 rounded-full bg-[#ff4d1f] animate-pulse" />
                <span>Available for work</span>
              </div>
              <p className="text-[12px] text-[#7d5a47] pl-4">
                SDE &amp; AI Roles · 2027 Grad
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
