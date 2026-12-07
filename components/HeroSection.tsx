'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const heroLetters = ['S', 'A', 'M', 'A', 'R'];

const particles = [
  { left: '14%', top: '26%', size: 4, delay: '0s', dur: '7s' },
  { left: '28%', top: '62%', size: 3, delay: '1.4s', dur: '8.5s' },
  { left: '66%', top: '22%', size: 5, delay: '0.8s', dur: '6.5s' },
  { left: '78%', top: '54%', size: 3, delay: '2.1s', dur: '9s' },
  { left: '44%', top: '18%', size: 4, delay: '1.1s', dur: '7.5s' },
  { left: '84%', top: '78%', size: 4, delay: '2.6s', dur: '8s' },
];

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 16, y: ny * 10 });
  };

  const handleStageMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const openMobileDrawer = () => {
    window.dispatchEvent(new Event('open-mobile-drawer'));
  };

  return (
    <section id="home" className="ahw">
      <div className="ah-hero">
        {/* Left/Main Full-Bleed Orange Atmospheric Stage */}
        <div
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative min-h-[560px] sm:min-h-[640px] md:min-h-full flex flex-col justify-between p-5 sm:p-8 lg:p-10 overflow-hidden rounded-[16px]"
        >
          {/* Reference Atmospheric Glow, Screen Haze, Rim Aura & Subtle Ember Particles */}
          <div className="ah-glow" />
          <div className="ah-haze" />
          <div className="ah-vignette" />

          {/* Anime-Inspired Directional Warm Rim Glow Behind Subject */}
          <div
            className="absolute bottom-[-8%] left-1/2 -translate-x-1/2 lg:left-[56%] w-[78%] max-w-[680px] aspect-square rounded-full pointer-events-none mix-blend-screen opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 224, 150, 0.72) 0%, rgba(255, 132, 32, 0.32) 45%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          {/* Subtle Drifting Light Embers */}
          {!prefersReducedMotion && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
              {particles.map((pt, i) => (
                <span
                  key={i}
                  className="absolute rounded-full bg-[#ffe6b3]/70 blur-[0.5px] animate-pulse"
                  style={{
                    left: pt.left,
                    top: pt.top,
                    width: pt.size,
                    height: pt.size,
                    animationDelay: pt.delay,
                    animationDuration: pt.dur,
                  }}
                />
              ))}
            </div>
          )}

          {/* Top Bar inside Stage: Small Avatar + Wordmark & Mobile Menu Trigger */}
          <div className="relative z-30 flex items-center justify-between">
            <a href="#home" className="inline-flex items-center gap-2.5 group">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white/80 shadow-sm shrink-0 bg-[#e0560b]">
                <img
                  src="/hero-anime-cutout.png"
                  alt="Samar Anand"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="text-[16px] sm:text-[18px] font-semibold tracking-[-0.03em] text-white">
                Samar
              </span>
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

          {/* Giant Condensed Uppercase Display Name Behind Cutout Portrait */}
          <div className="relative z-10 mt-2 sm:mt-4 mb-auto flex flex-col items-center justify-start pointer-events-none">
            <div className="w-full relative flex items-center justify-center pt-5 pb-2 sm:pt-2 sm:pb-0">
              <span
                className="ah-mono-font text-[10px] sm:text-[11px] text-white/70 absolute top-0 left-0 select-none"
                aria-hidden="true"
              >
                &lt;h1&gt;
              </span>

              <h1 className="ah-name flex items-center justify-center overflow-hidden">
                {heroLetters.map((char, idx) => (
                  <motion.span
                    key={idx}
                    initial={prefersReducedMotion ? false : { y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.1 + idx * 0.055,
                      ease: [0.3, 0.72, 0.12, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>

              <span
                className="ah-mono-font text-[10px] sm:text-[11px] text-white/70 absolute -bottom-3 sm:bottom-0 right-0 select-none"
                aria-hidden="true"
              >
                &lt;/h1&gt;
              </span>
            </div>
          </div>

          {/* Edge-to-Edge Full-Height Transparent Cutout Portrait (Zero Card/Border/Box!) */}
          <motion.div
            initial={prefersReducedMotion ? false : { y: 48, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              x: mouseOffset.x,
            }}
            transition={{
              y: { duration: 1.05, delay: 0.18, ease: [0.22, 0.72, 0.12, 1] },
              opacity: { duration: 0.85, delay: 0.18 },
              x: { type: 'spring', stiffness: 100, damping: 22 },
            }}
            className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-20 flex justify-center lg:justify-end lg:pr-[2%]"
          >
            <img
              src="/hero-anime-cutout.png"
              alt="Samar Anand"
              className="w-auto h-[350px] sm:h-[460px] md:h-[580px] lg:h-[min(78svh,720px)] max-w-full lg:max-w-[96%] object-contain object-bottom contrast-[1.03] saturate-[1.05] drop-shadow-[0_12px_45px_rgba(42,12,2,0.38)]"
            />
          </motion.div>

          {/* Subtle Bottom Scrim so CTA text stays crisp without tinting upper torso */}
          <div
            className="absolute inset-x-0 bottom-0 h-[30%] pointer-events-none z-[25] bg-gradient-to-t from-[#3b1202]/80 via-[#6b2004]/35 to-transparent lg:w-[54%] lg:h-[40%] lg:bg-gradient-to-tr lg:from-[#5a1b03]/70 lg:via-transparent"
            aria-hidden="true"
          />

          {/* Bottom-Left Stage Lede, CTAs & Proof */}
          <div className="relative z-30 flex flex-col gap-3.5 sm:gap-4 max-w-md pt-40 sm:pt-48 md:pt-0">
            <div className="ah-mono-font text-[11px] sm:text-[11.5px] uppercase tracking-[0.08em] text-white/95 flex items-center gap-2.5">
              <span className="w-4 h-[1px] bg-white/75" />
              <span>AI &amp; FULL STACK ENGINEER</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                data-cursor="Explore"
                className="group inline-flex items-center gap-3 h-[46px] pl-5 pr-1.5 rounded-full bg-white text-[#1d0902] text-[14px] font-semibold tracking-[-0.01em] shadow-[0_12px_28px_rgba(42,12,2,0.28)] hover:scale-[1.02] transition-transform"
              >
                <span>View my work</span>
                <span className="relative w-[34px] h-[34px] rounded-full bg-[#ff4d1f] text-white grid place-items-center overflow-hidden">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-[34px]" />
                  <ArrowRight className="w-4 h-4 absolute -translate-x-[34px] transition-transform duration-300 group-hover:translate-x-0" />
                </span>
              </a>

              <a
                href="#contact"
                className="ref-ul text-[14px] font-medium text-white hover:text-white/90"
              >
                Get in touch
              </a>
            </div>

            {/* Proof Meta Row */}
            <div className="hidden sm:flex items-center gap-3 pt-1">
              <div className="flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-[#2a0c02]/65 backdrop-blur-sm border border-white/25 text-[11px] ah-mono-font text-white font-medium">
                  8.69 CGPA
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#2a0c02]/65 backdrop-blur-sm border border-white/25 text-[11px] ah-mono-font text-white font-medium">
                  CF 1421
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#2a0c02]/65 backdrop-blur-sm border border-white/25 text-[11px] ah-mono-font text-white font-medium">
                  300+ DSA
                </span>
              </div>
              <p className="text-[12px] text-white/90 leading-tight max-w-[230px]">
                AlgoUniversity Hall of Fame · VIT Bhopal CS (AI &amp; ML)
              </p>
            </div>
          </div>
        </div>

        {/* Right Floating Cream Inset Panel (.ah-panel) */}
        <motion.aside
          initial={prefersReducedMotion ? false : { x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.3, 0.72, 0.12, 1] }}
          className="ah-panel-font relative z-30 bg-[#fffaf5] text-[#1d0902] rounded-[16px] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_24px_64px_rgba(42,12,2,0.22)]"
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

          {/* Editorial Intro Copy & 3 Mono Traits */}
          <div className="space-y-6 my-auto">
            <p className="text-[24px] sm:text-[27px] leading-[1.2] tracking-[-0.03em] font-medium text-[#1d0902]">
              Hi, I&apos;m <em className="not-italic text-[#bd5105]">Samar</em>. I build{' '}
              <em className="not-italic text-[#bd5105]">multi-agent AI</em> and scalable full-stack
              platforms.
            </p>

            <ul className="space-y-2 ah-mono-font text-[11px] uppercase tracking-[0.04em] text-[#7d5a47]">
              <li className="flex items-center gap-2.5">
                <span className="w-3 h-[1px] bg-[#bd5105]" />
                <span>LangGraph Multi-Agent AI</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-3 h-[1px] bg-[#bd5105]" />
                <span>Real-Time WebSockets &amp; SSE</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-3 h-[1px] bg-[#bd5105]" />
                <span>Responsive Full-Stack Code</span>
              </li>
            </ul>
          </div>

          {/* Résumé Preview / Download Card + Availability Status */}
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="ah-mono-font text-[10.5px] uppercase tracking-[0.08em] text-[#7d5a47]">
                RÉSUMÉ
              </div>

              <div className="rounded-[14px] bg-[#f6ece3] hover:bg-[#f1e2d5] transition-colors p-4 sm:p-5 space-y-4">
                <div>
                  <div className="text-[15px] font-semibold text-[#1d0902] tracking-tight">
                    Samar Anand
                  </div>
                  <div className="text-[12.5px] text-[#7d5a47] mt-0.5">
                    AI &amp; Full Stack Engineer · VIT Bhopal University
                  </div>
                </div>

                <a
                  href="/resume.pdf"
                  download="Samar_Anand_Resume.pdf"
                  data-cursor="PDF"
                  className="group w-full h-[46px] pl-5 pr-1.5 rounded-full bg-[#1d0902] text-white text-[13.5px] font-semibold flex items-center justify-between hover:bg-[#2d1208] transition-colors"
                >
                  <span>Download CV</span>
                  <span className="relative w-[34px] h-[34px] rounded-full bg-[#ff4d1f] text-white grid place-items-center overflow-hidden">
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-[34px]" />
                    <ArrowRight className="w-4 h-4 absolute -translate-x-[34px] transition-transform duration-300 group-hover:translate-x-0" />
                  </span>
                </a>
              </div>

              <div className="flex items-center justify-between ah-mono-font text-[10.5px] text-[#7d5a47] pt-1">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1d0902] underline underline-offset-4"
                >
                  VIEW PDF · RESUME
                </a>
                <span>CGPA 8.69</span>
              </div>
            </div>

            {/* Bottom Availability Bar */}
            <div className="pt-4 border-t border-[#1d0902]/10 space-y-0.5">
              <div className="flex items-center gap-2 ah-mono-font text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#bd5105]">
                <span className="w-2 h-2 rounded-full bg-[#ff4d1f] animate-pulse" />
                <span>Available for work</span>
              </div>
              <p className="text-[12.5px] text-[#7d5a47] pl-4">
                SDE &amp; AI Roles · 2027 Grad
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
