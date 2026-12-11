'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface SkillItem {
  name: string;
  level: string;
  tag: string;
  details: string;
}

interface SkillCategory {
  id: string;
  num: string;
  title: string;
  shortDesc: string;
  subtitle: string;
  dockBg: string;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    id: 'ai-agents',
    num: '01',
    title: 'AI & Multi-Agent Systems',
    shortDesc: 'Autonomous LangGraph pipelines, LLM reasoning, RAG & deterministic validation.',
    subtitle: 'Autonomous workflows, LLMs & deterministic safety',
    dockBg: 'bg-[#0e0e0e] text-white',
    skills: [
      {
        name: 'LangGraph.js & Multi-Agent Workflows',
        level: '95%',
        tag: 'Primary Core',
        details:
          'StateGraph coordination, self-healing replanning loops, human-in-the-loop checkpoints',
      },
      {
        name: 'Google Gemini API & LLMs',
        level: '94%',
        tag: 'Production',
        details: 'Structured JSON parsing, Zod schema validation, multi-modal reasoning',
      },
      {
        name: 'RAG, LangChain & Tool Use',
        level: '90%',
        tag: 'Advanced',
        details: 'Contextual retrieval, deterministic tool calling, document embeddings',
      },
      {
        name: 'TF-IDF & Explainable Matching',
        level: '90%',
        tag: 'IR & Ranking',
        details: '5-factor weighted scoring, cosine similarity ranking, multi-format PDF/DOCX/TXT parsing',
      },
      {
        name: 'Scikit-learn & Python ML',
        level: '85%',
        tag: 'Applied ML',
        details: 'Supervised/unsupervised models, feature engineering, classification evaluation',
      },
      {
        name: 'Hugging Face Ecosystem',
        level: '82%',
        tag: 'Ecosystem',
        details: 'Pretrained transformer pipelines, model inference, tokenization',
      },
    ],
  },
  {
    id: 'web-realtime',
    num: '02',
    title: 'Web & Real-Time',
    shortDesc: 'Next.js 15 App Router, Socket.io WebSockets, FastAPI, REST APIs & Tailwind CSS.',
    subtitle: 'Low-latency distributed communications & full-stack apps',
    dockBg: 'bg-[#ece9e3] text-[#0e0e0e]',
    skills: [
      {
        name: 'React.js, Next.js 15 & HTML/CSS',
        level: '95%',
        tag: 'Primary Core',
        details: 'App Router, Server Components, API Routes, responsive modern UI engineering',
      },
      {
        name: 'Node.js & Express.js',
        level: '90%',
        tag: 'Backend Core',
        details: 'RESTful API architecture, JWT authentication, RBAC middleware security',
      },
      {
        name: 'Socket.io & WebSockets',
        level: '88%',
        tag: 'Real-Time',
        details: 'Bi-directional multi-client broadcasting, live dashboard telemetry',
      },
      {
        name: 'FastAPI & REST APIs',
        level: '85%',
        tag: 'Python API',
        details: 'High-performance asynchronous endpoints, Zod & Pydantic schemas',
      },
      {
        name: 'Tailwind CSS',
        level: '94%',
        tag: 'Styling',
        details: 'Editorial typography, responsive utility architecture, bespoke tokens',
      },
    ],
  },
  {
    id: 'languages-cs',
    num: '03',
    title: 'Languages & Core CS',
    shortDesc: 'C++, Python, JavaScript, TypeScript, SQL & algorithmic problem solving (300+ DSA).',
    subtitle: 'Algorithmic problem-solving & core computer science',
    dockBg: 'bg-[#0e0e0e] text-white',
    skills: [
      {
        name: 'C++',
        level: '92%',
        tag: 'Competitive',
        details: 'High-speed STL, pointer arithmetic, competitive programming optimization',
      },
      {
        name: 'TypeScript / JavaScript',
        level: '94%',
        tag: 'Production',
        details: 'Strict type contracts, modern ES6+, async concurrency, Zod integration',
      },
      {
        name: 'Python',
        level: '88%',
        tag: 'AI / ML',
        details: 'FastAPI backends, data processing, machine learning pipelines',
      },
      {
        name: 'SQL',
        level: '88%',
        tag: 'Queries',
        details: 'Relational modeling, schema normalization, analytical joins & query optimization',
      },
      {
        name: 'DSA, OOP, DBMS & Operating Systems',
        level: '90%',
        tag: 'Core CS',
        details: 'Core computer science foundations backed by 300+ LeetCode & Codeforces 1421',
      },
    ],
  },
  {
    id: 'cloud-db',
    num: '04',
    title: 'Databases & Cloud',
    shortDesc: 'MongoDB, PostgreSQL, MySQL, SQLite, Prisma ORM, Docker, AWS, Vercel & Render.',
    subtitle: 'Scalable persistent data & automated continuous deployment',
    dockBg: 'bg-[#ece9e3] text-[#0e0e0e]',
    skills: [
      {
        name: 'MongoDB & PostgreSQL',
        level: '90%',
        tag: 'Databases',
        details: 'Mongoose schemas, 25% query optimization, ACID transactions, relational joins',
      },
      {
        name: 'MySQL, SQLite & Prisma ORM',
        level: '88%',
        tag: 'ORM & Storage',
        details: 'Type-safe database migrations, schema workflows, relational models',
      },
      {
        name: 'Docker & AWS',
        level: '84%',
        tag: 'Cloud & Containers',
        details: 'Containerization, AWS cloud infrastructure, environment isolation',
      },
      {
        name: 'Microsoft Azure Fundamentals DP-900',
        level: '85%',
        tag: 'Cloud Certified',
        details: 'Azure cloud data workloads, security postures, cloud governance',
      },
      {
        name: 'Git, GitHub, Vercel & Render',
        level: '95%',
        tag: 'DevOps & CI/CD',
        details: 'Version control branching, automated continuous deployment pipelines, live edge hosting',
      },
    ],
  },
];

export default function SkillsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCategory = skillCategories[activeIdx];

  return (
    <section id="skills" className="py-[var(--sec)] relative">
      <div className="ref-wrap">
        {/* Section Header (.shead) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <h2 className="ref-h2 text-[#0e0e0e]">Four things I do well</h2>

          <div className="md:text-right space-y-2 max-w-md">
            <p className="text-[14.5px] text-[#2a2927] leading-relaxed">
              Full-stack craft across multi-agent orchestration, real-time web architecture,
              algorithmic rigor, and cloud data layers.
            </p>
            <a href="#experience" className="ref-ul text-[13.5px] font-medium text-[#0e0e0e]">
              Experience &amp; toolkit
            </a>
          </div>
        </div>

        {/* 2-Column Interactive Rows + Sticky Preview Dock (.ix-wrap) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(320px,36%)] gap-8 lg:gap-10 items-start">
          {/* Left Interactive List with Sliding Dark Highlight */}
          <div className="border-t-[1.5px] border-[#0e0e0e] relative">
            {skillCategories.map((cat, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`ix-r cursor-pointer py-6 sm:py-7 px-3 sm:px-5 rounded-[12px] transition-colors duration-300 ${
                    isActive
                      ? 'bg-[#0e0e0e] text-white is-active'
                      : 'text-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-white'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-[52px_1fr_auto] items-center gap-4">
                    <span
                      className={`ref-mono text-[12px] ${
                        isActive ? 'text-white/60' : 'text-[#6e6a63]'
                      }`}
                    >
                      {cat.num}
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-2 md:gap-6 items-center">
                      <h3 className="text-[clamp(1.8rem,1rem+2.2vw,3.4rem)] font-[620] tracking-[-0.055em] leading-[0.95] transition-transform duration-300">
                        {cat.title}
                      </h3>
                      <p
                        className={`text-[13.5px] leading-snug ${
                          isActive ? 'text-white/75' : 'text-[#6e6a63]'
                        }`}
                      >
                        {cat.shortDesc}
                      </p>
                    </div>

                    <span
                      className={`hidden sm:grid w-9 h-9 rounded-full place-items-center transition-colors shrink-0 ${
                        isActive
                          ? 'bg-[#ff4d1f] text-white'
                          : 'bg-black/5 text-[#0e0e0e]'
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Mobile Inline Expandable Skills Breakdown */}
                  {isActive && (
                    <div className="lg:hidden mt-5 pt-4 border-t border-white/15 space-y-2.5">
                      {cat.skills.map((s) => (
                        <div
                          key={s.name}
                          className="p-3 rounded-[10px] bg-white/5 border border-white/10"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13px] font-semibold text-white">{s.name}</span>
                            <span className="ref-mono text-[11px] text-[#ff4d1f] font-semibold">
                              {s.level}
                            </span>
                          </div>
                          <p className="text-[12px] text-white/70 mt-1">{s.details}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Sticky Preview Dock (.dock) on Desktop */}
          <div className="hidden lg:block sticky top-[104px]">
            <div
              key={activeCategory.id}
              className={`dock-anim rounded-[20px] p-6 border border-black/10 min-h-[500px] flex flex-col justify-between gap-5 shadow-[0_18px_50px_rgba(14,14,14,0.08)] ${activeCategory.dockBg}`}
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white text-[#0e0e0e] ref-mono text-[11px] font-medium shadow-sm">
                  {activeCategory.num} / 04
                </span>
                <span className="ref-mono text-[11px] opacity-70 uppercase">
                  {activeCategory.skills.length} Verified Capabilities
                </span>
              </div>

              <div>
                <h4 className="text-[22px] font-semibold tracking-[-0.03em] leading-tight">
                  {activeCategory.title}
                </h4>
                <p className="text-[12.5px] opacity-70 mt-1">{activeCategory.subtitle}</p>
              </div>

              {/* Full Skill Breakdown Preserved */}
              <div className="space-y-2.5 my-auto">
                {activeCategory.skills.map((skill) => {
                  const isDarkDock = activeCategory.dockBg.includes('bg-[#0e0e0e]');
                  return (
                    <div
                      key={skill.name}
                      className={`p-3 rounded-[12px] border ${
                        isDarkDock
                          ? 'bg-white/[0.04] border-white/10'
                          : 'bg-white border-black/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold tracking-tight">
                          {skill.name}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={`ref-mono text-[10px] px-2 py-0.5 rounded-full ${
                              isDarkDock ? 'bg-white/10 text-white/80' : 'bg-[#f4f2ee] text-[#6e6a63]'
                            }`}
                          >
                            {skill.tag}
                          </span>
                          <span className="ref-mono text-[11.5px] font-semibold text-[#ff4d1f]">
                            {skill.level}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11.5px] opacity-75 mt-1 leading-snug">{skill.details}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
