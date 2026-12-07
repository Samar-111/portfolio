'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Plus, X } from 'lucide-react';
import SlideArrowButton from './SlideArrowButton';

const capabilityPreviews = [
  {
    num: '01',
    title: 'AI & Multi-Agent Systems',
    desc: 'LangGraph 5-agent pipelines, deterministic safety guards, RAG, and Gemini structured tooling.',
    href: '#skills',
    tag: 'LangGraph · Gemini · RAG',
    bg: 'from-[#181512] via-[#261a12] to-[#ff4d1f]/25',
  },
  {
    num: '02',
    title: 'Web & Real-Time Systems',
    desc: 'Next.js 15 App Router, React 18, Socket.io bi-directional WebSockets, and Server-Sent Events.',
    href: '#skills',
    tag: 'Next.js 15 · Socket.io · SSE',
    bg: 'from-[#0f1722] via-[#132234] to-[#0ea5e9]/20',
  },
  {
    num: '03',
    title: 'Languages & Core CS',
    desc: 'C++ STL, TypeScript, Python, Java, DSA (300+ LeetCode), and Codeforces Specialist (1421).',
    href: '#skills',
    tag: 'C++ · TypeScript · Python',
    bg: 'from-[#17121e] via-[#23192f] to-[#a855f7]/20',
  },
  {
    num: '04',
    title: 'Databases, Cloud & DevOps',
    desc: 'MongoDB ACID transactions, PostgreSQL, Prisma ORM, Docker containers, and Azure DP-900.',
    href: '#skills',
    tag: 'MongoDB · Prisma · Azure',
    bg: 'from-[#101c16] via-[#14291e] to-[#22c55e]/20',
  },
];

export default function Navbar() {
  const [pastHero, setPastHero] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hoveredCap, setHoveredCap] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('home');
      const footerEl = document.getElementById('site-footer');

      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setPastHero(rect.bottom <= 110);
      } else {
        setPastHero(window.scrollY > window.innerHeight * 0.75);
      }

      if (footerEl) {
        const fRect = footerEl.getBoundingClientRect();
        setOverFooter(fRect.top <= 90);
      }
    };

    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const onOpenMobileMenu = () => setMobileOpen(true);
    window.addEventListener('open-mobile-drawer', onOpenMobileMenu);
    return () => window.removeEventListener('open-mobile-drawer', onOpenMobileMenu);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const showHeader = pastHero && !overFooter;
  const activePreview = capabilityPreviews[hoveredCap];

  return (
    <>
      {/* Fixed Wordmark Bar (visible past hero, before footer) */}
      <div
        className={`fixed top-0 left-0 right-0 z-[95] pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,0.72,0.12,1)] ${
          showHeader ? 'translate-y-0' : '-translate-y-[120%]'
        }`}
      >
        <div className="ref-wrap h-[64px] md:h-[76px] flex items-center justify-between">
          <a
            href="#home"
            className="pointer-events-auto inline-flex items-center h-10 px-4 rounded-full bg-white/90 backdrop-blur-xl border border-black/10 text-[16px] font-semibold tracking-[-0.03em] text-[#0e0e0e] shadow-[0_10px_30px_rgba(14,14,14,0.06)] hover:border-[#0e0e0e] transition-colors"
          >
            Samar
          </a>
        </div>
      </div>

      {/* Fixed Translucent Pill Nav & CTA */}
      <header
        className={`fixed top-0 left-0 right-0 z-[100] pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,0.72,0.12,1)] ${
          showHeader ? 'translate-y-0' : '-translate-y-[120%]'
        }`}
      >
        <div className="ref-wrap h-[64px] md:h-[76px] flex items-center justify-end gap-3">
          {/* Desktop Floating Frosted Pill */}
          <div ref={dropdownRef} className="relative hidden md:flex items-center gap-3 pointer-events-auto">
            <nav
              aria-label="Primary Navigation"
              className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/85 backdrop-blur-xl border border-black/10 shadow-[0_10px_30px_rgba(14,14,14,0.06)]"
            >
              <a
                href="#projects"
                className="px-4 py-1.5 rounded-full text-[13.5px] font-medium text-[#0e0e0e] hover:bg-black/5 transition-colors"
              >
                Works
              </a>

              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className={`px-4 py-1.5 rounded-full text-[13.5px] font-medium flex items-center gap-1 transition-colors ${
                  dropdownOpen ? 'bg-black/5 text-[#0e0e0e]' : 'text-[#0e0e0e] hover:bg-black/5'
                }`}
              >
                <span>Skills</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <a
                href="#experience"
                className="px-4 py-1.5 rounded-full text-[13.5px] font-medium text-[#0e0e0e] hover:bg-black/5 transition-colors"
              >
                Experience
              </a>

              <a
                href="#about"
                className="px-4 py-1.5 rounded-full text-[13.5px] font-medium text-[#0e0e0e] hover:bg-black/5 transition-colors"
              >
                About
              </a>

              <a
                href="#contact"
                className="px-4 py-1.5 rounded-full text-[13.5px] font-medium text-[#0e0e0e] hover:bg-black/5 transition-colors"
              >
                Contact
              </a>
            </nav>

            <SlideArrowButton label="Get in touch" href="#contact" variant="accent" />

            {/* 2-Column Floating Mega Dropdown (Matches Reference .dd-p) */}
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 0.72, 0.12, 1] }}
                  className="absolute right-0 top-[calc(100%+12px)] w-[min(780px,94vw)] rounded-[20px] bg-white border border-black/10 shadow-[0_24px_64px_rgba(14,14,14,0.16)] p-4 grid grid-cols-12 gap-4"
                >
                  {/* Left Capability List */}
                  <div className="col-span-7 divide-y divide-black/10">
                    {capabilityPreviews.map((cap, idx) => (
                      <a
                        key={cap.num}
                        href={cap.href}
                        onMouseEnter={() => setHoveredCap(idx)}
                        onClick={() => setDropdownOpen(false)}
                        className={`flex items-center justify-between gap-4 p-3.5 rounded-xl transition-colors ${
                          hoveredCap === idx ? 'bg-[#f4f2ee]' : 'hover:bg-[#f4f2ee]/60'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="ref-mono text-[11px] text-[#6e6a63] mt-1">{cap.num}</span>
                          <div>
                            <div className="text-[14px] font-semibold text-[#0e0e0e] tracking-tight">
                              {cap.title}
                            </div>
                            <div className="text-[12px] text-[#6e6a63] leading-snug mt-0.5 line-clamp-2">
                              {cap.desc}
                            </div>
                          </div>
                        </div>

                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            hoveredCap === idx
                              ? 'bg-[#0e0e0e] text-white'
                              : 'bg-black/5 text-[#0e0e0e]'
                          }`}
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </a>
                    ))}
                  </div>

                  {/* Right Live Preview Card + Footer Actions */}
                  <div className="col-span-5 flex flex-col justify-between gap-3">
                    <div
                      className={`flex-1 rounded-[14px] p-5 bg-gradient-to-br ${activePreview.bg} text-white flex flex-col justify-between relative overflow-hidden`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="ref-mono text-[11px] text-white/70">
                          {activePreview.num} / 04
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] ref-mono text-white">
                          VERIFIED STACK
                        </span>
                      </div>

                      <div className="space-y-2 my-auto py-4">
                        <h4 className="text-xl font-semibold tracking-tight leading-tight">
                          {activePreview.title}
                        </h4>
                        <p className="text-[12px] text-white/75 leading-relaxed">
                          {activePreview.desc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/15">
                        <span className="inline-block px-2.5 py-1 rounded-full bg-black/45 ref-mono text-[11px] text-white font-medium">
                          {activePreview.tag}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <a
                        href="#skills"
                        onClick={() => setDropdownOpen(false)}
                        className="ref-ul text-[13px] font-medium text-[#0e0e0e]"
                      >
                        All capabilities
                      </a>
                      <SlideArrowButton
                        label="Start a project"
                        href="#contact"
                        onClick={() => setDropdownOpen(false)}
                        variant="accent"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Pill Button (<900px) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="md:hidden pointer-events-auto inline-flex items-center gap-2.5 h-10 px-4 rounded-full bg-white/90 backdrop-blur-xl border border-black/15 text-[#0e0e0e] text-[13px] font-medium shadow-sm"
            aria-label="Open menu"
          >
            <span>Menu</span>
            <span className="flex flex-col gap-[3.5px] w-3.5">
              <span className="w-full h-[1.5px] bg-[#0e0e0e]" />
              <span className="w-full h-[1.5px] bg-[#0e0e0e]" />
            </span>
          </button>
        </div>
      </header>

      {/* Full-Screen Dark Mobile Navigation Drawer (.mnav) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 0.72, 0.12, 1] }}
            className="fixed inset-0 z-[150] bg-[#0e0e0e] text-white flex flex-col justify-between p-5 overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="text-[18px] font-semibold tracking-tight text-white"
              >
                Samar
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white text-[#0e0e0e] text-[13px] font-medium"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Oversized Stacked Navigation Links */}
            <nav className="my-8 divide-y divide-white/15 border-b border-white/15">
              <a
                href="#projects"
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between py-4 text-[40px] font-medium tracking-[-0.04em] leading-none hover:text-[#ff4d1f] transition-colors"
              >
                <span className="flex items-start gap-2">
                  <span>Works</span>
                  <span className="ref-mono text-[12px] text-white/50">06</span>
                </span>
              </a>

              <a
                href="#skills"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 text-[40px] font-medium tracking-[-0.04em] leading-none hover:text-[#ff4d1f] transition-colors"
              >
                <span className="flex items-start gap-2">
                  <span>Skills</span>
                  <span className="ref-mono text-[12px] text-white/50">04</span>
                </span>
                <Plus className="w-6 h-6 text-white/60" />
              </a>

              <a
                href="#experience"
                onClick={() => setMobileOpen(false)}
                className="block py-4 text-[40px] font-medium tracking-[-0.04em] leading-none hover:text-[#ff4d1f] transition-colors"
              >
                Experience
              </a>

              <a
                href="#about"
                onClick={() => setMobileOpen(false)}
                className="block py-4 text-[40px] font-medium tracking-[-0.04em] leading-none hover:text-[#ff4d1f] transition-colors"
              >
                About
              </a>

              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block py-4 text-[40px] font-medium tracking-[-0.04em] leading-none hover:text-[#ff4d1f] transition-colors"
              >
                Contact
              </a>
            </nav>

            {/* Bottom Actions & Meta */}
            <div className="space-y-6">
              <SlideArrowButton
                label="Get in touch"
                href="#contact"
                onClick={() => setMobileOpen(false)}
                variant="accent"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div>
                  <div className="ref-mono text-[11px] text-white/45 mb-1">Where</div>
                  <div className="text-white/90 leading-snug">
                    VIT Bhopal University · India
                  </div>
                </div>
                <div>
                  <div className="ref-mono text-[11px] text-white/45 mb-1">Say hello</div>
                  <a
                    href="mailto:samaranand9798@gmail.com"
                    className="text-white/90 hover:text-[#ff4d1f] whitespace-nowrap"
                  >
                    samaranand9798@gmail.com
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center gap-2.5 text-[12px] text-white/70">
                <span className="live-dot" />
                <span>Available for SDE &amp; AI Engineering · 2027 Grad</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
