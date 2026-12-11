'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const faqs = [
  {
    q: 'What roles and opportunities are you currently targeting?',
    a: 'I am targeting Software Engineering, AI Engineering, and Full-Stack / Distributed Systems roles (full-time 2027 grad as well as high-impact engineering internships).',
  },
  {
    q: 'How does FounderReach match candidates with startup founders without hallucinations?',
    a: 'FounderReach parses PDF, DOCX, and TXT resumes and runs a transparent 100-point scoring engine across 5 weighted factors with TF-IDF cosine similarity over 90 Indian startups and 176 founders, streaming optional Ollama LLM cold emails (80–130 words) with deterministic fallback and DNS MX verification.',
  },
  {
    q: 'How does MedQueue AI handle external AI rate limits or concurrent updates?',
    a: 'If external AI endpoints trigger HTTP 429 rate limits or timeouts, a local rule-based ESI 1–4 triage engine immediately takes over without downtime. Concurrent queue promotions are protected by MongoDB ACID transactions and streamed across 3 Socket.io dashboards.',
  },
  {
    q: 'How does VibeCode execute 6 web frameworks directly inside the browser?',
    a: 'VibeCode boots Node.js environments inside WebContainers directly in the browser tab alongside Monaco Editor and an xterm.js interactive shell, backed by Google Gemini and local Ollama code intelligence.',
  },
  {
    q: 'How does CartPilot AI prevent LLM budget or stock hallucinations?',
    a: 'CartPilot AI separates LLM reasoning from financial calculations by computing prices strictly in deterministic integer paise, enforcing Zod schemas, and running a self-healing LangGraph validation loop against live MongoDB catalog inventory across 20 dark stores.',
  },
  {
    q: 'What is your background in competitive programming and core CS?',
    a: 'I am a Specialist on Codeforces (peak rating 1421), solved 300+ algorithmic problems on LeetCode, maintain an 8.69 / 10.00 CGPA in CS (AI & ML) at VIT Bhopal, and was selected from 60,000+ applicants into the AlgoUniversity Hall of Fame.',
  },
  {
    q: 'How can a recruiter or engineering team reach you quickly?',
    a: 'Email samaranand9798@gmail.com or call +91-9798169650 directly. You can also download my latest PDF résumé right from the top hero panel or the experience section.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-[var(--sec)] relative">
      <div className="ref-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-start">
          {/* Left Column: Title + Mini Contact Card (.faq-card) */}
          <div className="space-y-8">
            <h2 className="ref-h2 text-[#0e0e0e]">
              Questions,
              <br />
              answered
            </h2>

            <div className="p-4 sm:p-5 rounded-[16px] bg-white border border-black/10 flex items-center gap-4 max-w-md shadow-[0_8px_24px_rgba(14,14,14,0.04)]">
              <div className="w-[72px] h-[72px] rounded-[12px] shrink-0 bg-[#0e0e0e] text-white flex flex-col items-center justify-center">
                <span className="text-[22px] font-semibold tracking-tight leading-none">SA</span>
                <span className="ref-mono text-[9px] text-[#ff4d1f] mt-1">DIRECT</span>
              </div>
              <div className="space-y-2">
                <p className="text-[13.5px] leading-snug text-[#2a2927]">
                  Exploring a software engineering role or collaboration? Write a few lines and
                  I&apos;ll reply promptly.
                </p>
                <a href="#contact" className="ref-ul text-[13px] font-semibold text-[#0e0e0e]">
                  Write to me
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Expandable Accordion (.acc-i) */}
          <div className="border-t-[1.5px] border-[#0e0e0e] divide-y divide-black/10">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="acc-item py-5" data-open={isOpen}>
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[17px] sm:text-[19px] font-medium tracking-[-0.02em] text-[#0e0e0e] group-hover:text-[#ff4d1f] transition-colors">
                      {item.q}
                    </span>

                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isOpen
                          ? 'bg-[#ff4d1f] text-white'
                          : 'bg-white border border-black/15 text-[#0e0e0e] group-hover:border-[#0e0e0e]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <div className="acc-body">
                    <div className="acc-inner">
                      <p className="pt-3 pr-10 text-[14.5px] leading-relaxed text-[#6e6a63]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
