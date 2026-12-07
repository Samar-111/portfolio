'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Globe,
  Code2,
  Cloud,
  Cpu,
  Sparkles,
  Terminal,
  Database,
  Layers,
  Server,
  Workflow,
  CheckCircle2,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface SkillItem {
  name: string;
  level: string;
  tag: string;
  details: string;
}

interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    id: 'ai-agents',
    title: 'AI & Multi-Agent Systems',
    subtitle: 'Autonomous workflows, LLMs & deterministic safety',
    icon: Brain,
    skills: [
      {
        name: 'LangGraph.js & Multi-Agent Workflows',
        level: '95%',
        tag: 'Primary Core',
        details: 'StateGraph coordination, self-healing replanning loops, human-in-the-loop checkpoints',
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
        name: 'NLP & StateGraph Workflows',
        level: '88%',
        tag: 'Specialized',
        details: 'TF-IDF, Web Speech intent classification, localized NLP command parsing',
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
    title: 'Web & Real-Time Engineering',
    subtitle: 'Low-latency distributed communications & full-stack apps',
    icon: Globe,
    skills: [
      {
        name: 'React.js & Next.js 15 (App Router)',
        level: '95%',
        tag: 'Primary Core',
        details: 'Server Components, SSR/SSG, edge middleware, responsive modern UI',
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
        details: 'High-performance asynchronous endpoints, Pydantic data schemas',
      },
      {
        name: 'Tailwind CSS & Material UI',
        level: '94%',
        tag: 'Styling',
        details: 'Dark glassmorphism, responsive utility architecture, bespoke tokens',
      },
    ],
  },
  {
    id: 'languages-cs',
    title: 'Languages & Core Computer Science',
    subtitle: 'Algorithmic problem-solving & systems foundations',
    icon: Code2,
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
        name: 'Java',
        level: '82%',
        tag: 'OOP',
        details: 'Object-oriented programming, design patterns, core collections',
      },
      {
        name: 'SQL & Core Computer Science',
        level: '86%',
        tag: 'Core CS',
        details: 'Data Structures & Algorithms, OOP, Operating Systems, DBMS schema normalization',
      },
    ],
  },
  {
    id: 'cloud-db',
    title: 'Databases, Cloud & DevOps',
    subtitle: 'Scalable persistent data & automated continuous deployment',
    icon: Cloud,
    skills: [
      {
        name: 'MongoDB & PostgreSQL',
        level: '90%',
        tag: 'Databases',
        details: 'Mongoose schemas, 25% query optimization, ACID transactions, relational joins',
      },
      {
        name: 'MySQL & Prisma ORM',
        level: '88%',
        tag: 'ORM & Storage',
        details: 'Type-safe database migrations, relational schema models, query caching',
      },
      {
        name: 'Docker & Microservices',
        level: '82%',
        tag: 'Containers',
        details: 'Containerization, environment isolation, microservice decoupling',
      },
      {
        name: 'Microsoft Azure Fundamentals DP-900',
        level: '85%',
        tag: 'Cloud Certified',
        details: 'Azure cloud workloads, security postures, cloud governance',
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
  const [activeTab, setActiveTab] = useState<string>('all');

  const displayedCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <div className="section-tag">
                <Cpu className="w-3.5 h-3.5 text-[#ffdb70]" />
                <span>Technical Capabilities</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                Skills & <span className="text-gold-gradient">Expertise</span>
              </h2>
              <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
                Curated capabilities across agent orchestration, full-stack systems, algorithmic rigor, and database optimizations.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#101216] border border-white/10 overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
                  activeTab === 'all'
                    ? 'bg-[#ffdb70] text-[#0c0d10] font-bold shadow-md'
                    : 'text-[#9ba1a5] hover:text-white'
                }`}
              >
                All Domains
              </button>
              {skillCategories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveTab(c.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium whitespace-nowrap transition-all ${
                    activeTab === c.id
                      ? 'bg-[#ffdb70] text-[#0c0d10] font-bold shadow-md'
                      : 'text-[#9ba1a5] hover:text-white'
                  }`}
                >
                  {c.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Editorial Typographic Bento Matrix with Scroll-Driven Popups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <ScrollReveal
                key={cat.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                distance={30}
                delay={0.1 + idx * 0.08}
              >
                <div className="glass-card rounded-[32px] p-6 sm:p-8 border border-white/10 group hover:border-[#ffdb70]/50 hover:shadow-[0_20px_50px_-15px_rgba(255,219,112,0.15)] transition-all duration-300">
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5 pb-5 mb-6 border-b border-white/5">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-[#ffdb70] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#ffdb70] transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs font-mono text-[#71717a]">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Typographic Skills List */}
                  <div className="space-y-4">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3.5 rounded-2xl bg-[#0d0f13] border border-white/5 hover:border-white/20 hover:scale-[1.01] transition-all group/item"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="text-sm font-bold text-white group-hover/item:text-[#ffdb70] transition-colors">
                            {skill.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-[#9ba1a5]">
                              {skill.tag}
                            </span>
                            <span className="text-xs font-mono font-bold text-[#ffdb70]">
                              {skill.level}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-[#a1a1aa] leading-relaxed">
                          {skill.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
