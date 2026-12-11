'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import SlideArrowButton from './SlideArrowButton';
import ScrollHighlightText from './ScrollHighlightText';

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category:
    | 'AI Outreach & NLP'
    | 'Multi-Agent & Autonomous AI'
    | 'AI & WebContainers'
    | 'Real-Time & Clinical AI'
    | 'Voice & NLP'
    | 'Full Stack & Microservices';
  description: string;
  fullDetails: string[];
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
  metrics: { label: string; value: string }[];
  featuredStat: string;
  featuredCaption: string;
  cardTheme: 'white' | 'dark' | 'sand';
  visualMock: {
    header: string;
    status: string;
    tags: string[];
    details: string;
    canvasBg: string;
    highlightLine: string;
  };
}

export const projectsData: Project[] = [
  {
    id: 'founderreach',
    index: '01',
    title: 'FounderReach',
    subtitle: 'AI-Powered Outreach Platform · 90 Startups & 176 Founders',
    category: 'AI Outreach & NLP',
    description:
      'Orchestrated a full-stack AI outreach platform featuring 90 Indian startups and 176 founders, featuring multi-format resume parsing, an explainable 100-point TF-IDF matching engine, and grounded Ollama cold email generation.',
    fullDetails: [
      'Orchestrated a full-stack AI outreach platform featuring 90 Indian startups and 176 founders, with resume parsing to extract skills, education, experience, and interests from PDF, DOCX, and TXT files.',
      'Optimized an explainable 100-point founder matching engine using 5 weighted factors and TF-IDF cosine similarity to rank opportunities based on skills, domain, experience, role, and location.',
      'Developed REST APIs and database workflows using Next.js API Routes, Prisma ORM, and SQLite, implementing Zod validation, founder discovery, filtering, and outreach tracking.',
      'Streamed optional Ollama LLM inference with deterministic fallback for factually grounded cold email generation, enforcing 80–130 word limits and transparent DNS MX-based email checks.',
    ],
    tech: ['Next.js 15', 'TypeScript', 'Prisma', 'SQLite', 'TF-IDF', 'Ollama', 'Zod'],
    githubUrl: 'https://github.com/Samar-111/-cold-emailing-tool',
    demoUrl: 'https://cold-emailing-tool.vercel.app/',
    metrics: [
      { label: 'Startups', value: '90 Indexed' },
      { label: 'Founders', value: '176 Profiles' },
      { label: 'Match Score', value: '100-Pt TF-IDF' },
    ],
    featuredStat: '176',
    featuredCaption: 'founders across 90 Indian startups · 100-pt explainable match',
    cardTheme: 'white',
    visualMock: {
      header: 'EXPLAINABLE TF-IDF FOUNDER MATCHER',
      status: 'OLLAMA + DETERMINISTIC FALLBACK',
      tags: ['Resume Parser (PDF/DOCX)', '5-Factor Match Score', '80–130w Cold Email', 'DNS MX Check'],
      details: '90 Indian startups & 176 founders · Prisma ORM + SQLite outreach workflow',
      canvasBg: 'bg-gradient-to-br from-[#1b1410] via-[#3a2010] to-[#ff4d1f]/45',
      highlightLine: 'Match talent to founders with transparent 100-point scoring.',
    },
  },
  {
    id: 'medqueue-ai',
    index: '02',
    title: 'MedQueue AI',
    subtitle: 'Real-Time Clinical Triage & Priority Queue Platform',
    category: 'Real-Time & Clinical AI',
    description:
      'Designed a real-time clinical intake platform using React, Node.js, Express, Socket.io, and MongoDB to manage patient intake, triage, and queue prioritization across 3 concurrent dashboards.',
    fullDetails: [
      'Designed a real-time clinical intake platform using React, Node.js, Express, Socket.io, and MongoDB to manage patient intake, triage, and queue prioritization across 3 dashboards.',
      'Established a local rule-based fallback engine that maintains triage functionality when external AI APIs encounter HTTP 429 rate limits or network failures.',
      'Automated real-time queue prioritization using MongoDB transactions, allowing higher-priority ESI 1–4 patients to automatically move ahead in the queue.',
      'Connected Nurse Station, Doctor Workbench, and ER Lobby dashboards through bi-directional Socket.io communication, with the frontend deployed on Vercel and backend on Render.',
    ],
    tech: ['React 18', 'Node.js', 'Express.js', 'Socket.io', 'Zod', 'MongoDB', 'ACID Locks'],
    githubUrl: 'https://github.com/Samar-111/MedQueue-AI',
    demoUrl: 'https://med-queue-ai.vercel.app/',
    metrics: [
      { label: 'Triage Tiers', value: 'ESI 1-4' },
      { label: 'Dashboards', value: '3 Workbenches' },
      { label: 'Safety Engine', value: 'ACID Locks' },
    ],
    featuredStat: '3',
    featuredCaption: 'live Socket.io clinical workbenches with ACID priority locks',
    cardTheme: 'dark',
    visualMock: {
      header: 'CLINICAL INTAKE TELEMETRY HUD',
      status: 'REAL-TIME WEBSOCKETS',
      tags: ['Nurse Station', 'Doctor Workbench', 'ER Lobby Board'],
      details: 'Emergency Severity Index (ESI 1–4) · Zero-downtime HTTP 429 local rule fallback',
      canvasBg: 'bg-gradient-to-br from-[#1f1210] via-[#4a1c12] to-[#ff4d1f]/40',
      highlightLine: 'Deterministic ER triage & real-time queue reprioritization.',
    },
  },
  {
    id: 'vibecode',
    index: '03',
    title: 'VibeCode',
    subtitle: 'AI-Powered Browser-Based Web IDE Sandbox',
    category: 'AI & WebContainers',
    description:
      'Engineered a browser-based AI development environment using Next.js 15 and WebContainers, supporting code execution across 6 frameworks: React, Next.js, Express, Hono, Vue, and Angular.',
    fullDetails: [
      'Engineered a browser-based AI development environment using Next.js 15 and WebContainers, supporting code execution across 6 frameworks: React, Next.js, Express, Hono, Vue, and Angular.',
      'Integrated Google Gemini API with a local Ollama fallback to provide AI-powered code completion and context-aware project refactoring assistance.',
      'Configured Google and GitHub OAuth authentication using NextAuth v5 and persisted user workspaces and project data with Prisma and MongoDB.',
      'Created an interactive terminal and file explorer using xterm.js and WebContainers, supporting browser-based file creation, editing, and project execution without local setup.',
    ],
    tech: ['Next.js 15', 'TypeScript', 'WebContainers', 'Monaco Editor', 'Prisma', 'MongoDB', 'xterm.js'],
    githubUrl: 'https://github.com/Samar-111/VibeCode',
    demoUrl: 'https://vibe-code-sage.vercel.app/',
    metrics: [
      { label: 'Frameworks', value: '6 Supported' },
      { label: 'Sandbox', value: 'WebContainers' },
      { label: 'Compilation', value: 'In-Browser' },
    ],
    featuredStat: '6',
    featuredCaption: 'full frameworks executing live inside the browser',
    cardTheme: 'white',
    visualMock: {
      header: 'WEBCONTAINERS SANDBOX RUNTIME',
      status: 'SUB-SECOND COMPILATION',
      tags: ['React', 'Next.js', 'Express', 'Hono', 'Vue', 'Angular'],
      details: 'xterm.js interactive terminal · Dual-mode Gemini + local Ollama completion',
      canvasBg: 'bg-gradient-to-br from-[#0f172a] via-[#162844] to-[#0284c7]/40',
      highlightLine: 'Run Node & frontend sandboxes natively with zero local setup.',
    },
  },
  {
    id: 'cartpilot-ai',
    index: '04',
    title: 'CartPilot AI',
    subtitle: 'Autonomous Multi-Agent Grocery Assistant & Workforce',
    category: 'Multi-Agent & Autonomous AI',
    description:
      'Orchestrated an autonomous multi-agent grocery shopping platform using LangGraph, Next.js 14, and TypeScript, coordinating a 5-agent pipeline to assemble constraint-based grocery carts under strict budget caps and live inventory limits.',
    fullDetails: [
      'Orchestrated an autonomous multi-agent grocery shopping platform using LangGraph, Next.js 14, and TypeScript, coordinating a 5-agent pipeline (Planner, Researcher, Recommender, Cart Manager, Validator) to assemble constraint-based grocery carts.',
      'Optimized a self-healing replanning cycle with LangGraph conditional routing, dynamically adjusting product quantities and replacing high-cost items to satisfy deterministic budget caps and live inventory limits.',
      'Connected multi-city fulfillment across 20 Indian dark stores by querying real-time MongoDB catalog stock and localized pricing based on delivery pincodes, with resilient multi-tier query fallbacks.',
      'Streamed real-time agent execution events to the frontend via Server-Sent Events (SSE), providing a live workflow timeline and an interactive proposal approval checkpoint before cart transfer.',
    ],
    tech: ['LangGraph', 'Next.js 14', 'TypeScript', 'MongoDB Atlas', 'SSE', 'Gemini API'],
    githubUrl: 'https://github.com/Samar-111/CartPilot-AI',
    metrics: [
      { label: 'Dark Stores', value: '20 Cities' },
      { label: 'Workforce', value: '5 Agents' },
      { label: 'Replanning', value: 'Self-Healing' },
    ],
    featuredStat: '5',
    featuredCaption: 'autonomous LangGraph agents across 20 dark stores',
    cardTheme: 'sand',
    visualMock: {
      header: 'LANGGRAPH MULTI-AGENT STATEGRAPH',
      status: 'LIVE SSE STREAMING',
      tags: ['Planner', 'Researcher', 'Recommender', 'Cart Manager', 'Validator'],
      details:
        'Deterministic integer paise calculation · Automated replanning loops (max 3 retries)',
      canvasBg: 'bg-gradient-to-br from-[#064e44] via-[#065f52] to-[#022c26]',
      highlightLine: 'Assemble budget-capped carts across 20 Indian dark stores.',
    },
  },
  {
    id: 'nexus-cart',
    index: '05',
    title: 'Nexus Cart',
    subtitle: 'Voice-Powered Shopping Assistant & NLP Engine',
    category: 'Voice & NLP',
    description:
      'Pioneered a voice-driven E-commerce assistant using React, Node.js, and Web Speech API, achieving low-latency (<250ms) speech-to-text conversion and real-time state synchronization.',
    fullDetails: [
      'Leveraged Google Gemini API for Natural Language Processing (NLP) to parse complex commands, achieving high classification accuracy across item categorization, unit conversion, and localized price estimations.',
      'Optimized MongoDB Atlas data operations using Mongoose upsert logic, improving database query efficiency while preventing duplicate shopping records.',
      'Orchestrated an automated inventory restock scheduling engine covering 35+ products, deploying exponential backoff handlers for 99.9% API integration uptime.',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Web Speech API', 'Gemini API'],
    githubUrl: 'https://github.com/Samar-111/voice-shopping-assistant',
    metrics: [
      { label: 'Voice Latency', value: '< 250ms' },
      { label: 'NLP Precision', value: '94%' },
      { label: 'API Uptime', value: '99.9%' },
    ],
    featuredStat: '<250ms',
    featuredCaption: 'speech-to-intent command classification · 94% precision',
    cardTheme: 'white',
    visualMock: {
      header: 'SPEECH NLP COMMAND PIPELINE',
      status: '94% NLP PRECISION',
      tags: ['Web Speech API', 'Gemini NLP', 'Mongoose Upserts'],
      details: 'Automated inventory restock scheduling across 35+ products · 99.9% uptime',
      canvasBg: 'bg-gradient-to-br from-[#1f162b] via-[#2e1e42] to-[#7c3aed]/35',
      highlightLine: 'Hands-free voice shopping with instant semantic command parsing.',
    },
  },
  {
    id: 'job-portal',
    index: '06',
    title: 'Job Portal',
    subtitle: 'Remote Job Aggregator & Microservices Search',
    category: 'Full Stack & Microservices',
    description:
      'Established a full-stack job search portal integrating the Remotive API to dynamically ingest and index 1,000+ live remote job listings alongside user-submitted entries.',
    fullDetails: [
      'Programmed secure JWT authentication, password hashing (bcrypt), and schema-level validation protecting user data and profile records.',
      'Conceptualized a responsive glassmorphism client dashboard with debounced search input, reducing API fetch calls by 40% and boosting rendering performance.',
      'Decoupled and deployed microservice components, hosting the React client on Vercel and the Express API server on Render with 99.8% availability.',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Remotive API', 'JWT'],
    githubUrl: 'https://github.com/Samar-111/job-portal',
    metrics: [
      { label: 'Jobs Indexed', value: '1,000+' },
      { label: 'Fetch Saved', value: '40%' },
      { label: 'Availability', value: '99.8%' },
    ],
    featuredStat: '1,000+',
    featuredCaption: 'live remote jobs indexed with 40% fewer API fetches',
    cardTheme: 'dark',
    visualMock: {
      header: 'REMOTIVE API INGESTION PIPELINE',
      status: '99.8% AVAILABILITY',
      tags: ['1,000+ Jobs', 'JWT Auth', 'Debounced Search'],
      details: 'Decoupled React + Express microservices deployed on Vercel & Render',
      canvasBg: 'bg-gradient-to-br from-[#141e18] via-[#1c3326] to-[#10b981]/30',
      highlightLine: 'High-throughput remote listings with debounced real-time search.',
    },
  },
  {
    id: 'hyperion-ai',
    index: '07',
    title: 'Hyperion AI',
    subtitle: 'Natural Language to SQL Database Assistant',
    category: 'Real-Time & Clinical AI',
    description:
      'Intelligent application allowing users to converse with SQL databases using natural language prompts, instantly generating and executing optimized SQL queries.',
    fullDetails: [
      'Built with FastAPI backend and React frontend, automatically detecting database schemas and converting plain text queries to standard SQL.',
      'Supports complex joins, group aggregations, and subqueries with automated schema validation and execution safety guards.',
      'Renders instant interactive data tables and query performance insights.',
    ],
    tech: ['React', 'Python', 'FastAPI', 'SQLite', 'OpenAI API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Samar-111/AI-database-assistant',
    metrics: [
      { label: 'Query Gen', value: 'Instant' },
      { label: 'Database', value: 'SQLite' },
      { label: 'UI Stack', value: 'React' },
    ],
    featuredStat: 'SQL',
    featuredCaption: 'natural language compiled to safe relational queries',
    cardTheme: 'white',
    visualMock: {
      header: 'NATURAL LANGUAGE TO SQL COMPILER',
      status: 'INSTANT GENERATION',
      tags: ['FastAPI', 'SQLite', 'Schema Validation'],
      details: 'Automated join detection and read-safe SQL execution guards',
      canvasBg: 'bg-gradient-to-br from-[#191817] via-[#2c251f] to-[#d97706]/30',
      highlightLine: 'Query relational tables through conversational intent.',
    },
  },
];

const categories = [
  'All',
  'AI Outreach & NLP',
  'Real-Time & Clinical AI',
  'AI & WebContainers',
  'Multi-Agent & Autonomous AI',
  'Voice & NLP',
  'Full Stack & Microservices',
];

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-[var(--sec)] relative">
      <div className="ref-wrap">
        {/* Section Header (.shead) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <h2 className="ref-h2 text-[#0e0e0e] flex items-start gap-2">
            <span>Selected work</span>
            <sup className="ref-mono text-[13px] text-[#6e6a63] font-normal mt-2">
              ({String(filteredProjects.length).padStart(2, '0')})
            </sup>
          </h2>

          <div className="md:text-right space-y-2 max-w-md">
            <p className="text-[14.5px] text-[#2a2927] leading-relaxed">
              Seven production-grade architectures across AI outreach, multi-agent systems, clinical
              triage, and browser sandboxes.
            </p>
            <a
              href="https://github.com/Samar-111"
              target="_blank"
              rel="noopener noreferrer"
              className="ref-ul text-[13.5px] font-medium text-[#0e0e0e]"
            >
              All GitHub repositories
            </a>
          </div>
        </div>

        {/* Minimalist Reference-Matched Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 sm:mb-10 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`h-[38px] px-4 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#0e0e0e] text-white'
                    : 'bg-white border border-black/10 text-[#0e0e0e] hover:border-[#0e0e0e]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Sticky Stacking Case Study Cards (.wkc) */}
        <div className="space-y-6 lg:space-y-8">
          {filteredProjects.map((project, idx) => {
            const isDark = project.cardTheme === 'dark';
            const isSand = project.cardTheme === 'sand';
            const cardBg = isDark
              ? 'bg-[#0e0e0e] text-white border-white/15'
              : isSand
              ? 'bg-[#ece9e3] text-[#0e0e0e] border-black/10'
              : 'bg-white text-[#0e0e0e] border-black/10';
            const muteText = isDark ? 'text-white/60' : 'text-[#6e6a63]';
            const borderColor = isDark ? 'border-white/15' : 'border-black/10';
            const tagBorder = isDark
              ? 'border-white/25 text-white/90'
              : 'border-black/20 text-[#0e0e0e]';

            return (
              <article
                key={project.id}
                className={`wkc wkc-sticky ${cardBg} group`}
                style={{ zIndex: idx + 1 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] lg:min-h-[min(74svh,700px)]">
                  {/* Left Column: Editorial Meta, Title, Description, Tags, Metric + CTA */}
                  <div className="p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-6 order-2 lg:order-1">
                    {/* Top Index & Category */}
                    <div className={`flex items-center justify-between ref-mono text-[12px] ${muteText}`}>
                      <span>
                        {String(idx + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                      </span>
                      <span>{project.category}</span>
                    </div>

                    {/* Title, Subtitle, Description, Pill Tags */}
                    <div className="space-y-5 my-auto">
                      <div>
                        <h3 className="text-[clamp(2.4rem,1rem+3.5vw,4.8rem)] font-[620] leading-[0.9] tracking-[-0.06em]">
                          {project.title}
                        </h3>
                        <p className={`ref-mono text-[12px] mt-2.5 ${muteText}`}>
                          {project.subtitle}
                        </p>
                      </div>

                      <ScrollHighlightText
                        as="p"
                        className="text-[14.5px] leading-[1.55] max-w-md"
                        fromColor={isDark ? '#66635e' : '#a8a29e'}
                        toColor={isDark ? '#ffffff' : '#0e0e0e'}
                        start="top 90%"
                        end="bottom 62%"
                        segments={[{ text: project.description }]}
                      />

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className={`px-3 py-1 rounded-full border text-[12px] font-medium ${tagBorder}`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Hairline + Orange Stat + Actions */}
                    <div className={`pt-5 border-t ${borderColor} flex flex-wrap items-end justify-between gap-4`}>
                      <div>
                        <div className="text-[36px] sm:text-[42px] font-semibold leading-none tracking-[-0.04em] text-[#ff4d1f]">
                          {project.featuredStat}
                        </div>
                        <div className={`text-[12px] mt-1 max-w-[200px] leading-snug ${muteText}`}>
                          {project.featuredCaption}
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <SlideArrowButton
                          label="View case study"
                          onClick={() => setActiveModalProject(project)}
                          variant={isDark ? 'inverted' : 'dark'}
                          cursorLabel="Inspect"
                        />
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`w-[46px] h-[46px] rounded-full border ${tagBorder} flex items-center justify-center hover:bg-[#ff4d1f] hover:border-[#ff4d1f] hover:text-white transition-colors`}
                            title={`Open ${project.title} Live Demo`}
                            aria-label={`Open ${project.title} Live Demo`}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-[46px] h-[46px] rounded-full border ${tagBorder} flex items-center justify-center hover:bg-[#ff4d1f] hover:border-[#ff4d1f] hover:text-white transition-colors`}
                          title={`View ${project.title} on GitHub`}
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Rich Editorial Architectural Showcase (Zooms 1.04x on Hover) */}
                  <div className="p-3 sm:p-4 lg:p-4 order-1 lg:order-2">
                    <div
                      onClick={() => setActiveModalProject(project)}
                      data-cursor="Case study"
                      className={`w-full h-full min-h-[280px] sm:min-h-[360px] rounded-[14px] overflow-hidden relative cursor-pointer ${project.visualMock.canvasBg} text-white p-6 sm:p-9 flex flex-col justify-between`}
                    >
                      <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,0.72,0.12,1)] group-hover:scale-[1.03] flex flex-col justify-between h-full gap-6">
                        {/* Top Header Strip */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="ref-mono text-[11px] uppercase tracking-wider text-white/75">
                            {project.visualMock.header}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm ref-mono text-[10.5px] text-white font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                            {project.visualMock.status}
                          </span>
                        </div>

                        {/* Center Editorial Feature Statement */}
                        <div className="space-y-4 my-auto">
                          <h4 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.04em] leading-[1.02] max-w-md">
                            {project.visualMock.highlightLine}
                          </h4>

                          {/* Active Architecture Pipeline Chips */}
                          <div className="flex flex-wrap gap-2">
                            {project.visualMock.tags.map((tag, i) => (
                              <span
                                key={tag}
                                className="px-3 py-1 rounded-full bg-black/30 border border-white/20 ref-mono text-[11.5px] text-white"
                              >
                                {String(i + 1).padStart(2, '0')} · {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Metrics Bar Inside Mock */}
                        <div className="rounded-[12px] bg-black/30 backdrop-blur-md border border-white/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <p className="ref-mono text-[11.5px] text-white/85 leading-snug max-w-sm">
                            {project.visualMock.details}
                          </p>
                          <div className="flex items-center gap-4 shrink-0">
                            {project.metrics.map((m) => (
                              <div key={m.label} className="text-left sm:text-right">
                                <div className="ref-mono text-[9.5px] uppercase text-white/55">
                                  {m.label}
                                </div>
                                <div className="ref-mono text-[12px] font-semibold text-white">
                                  {m.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Architecture Modal (Crisp Editorial Reference Surface) */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-[160] flex items-center justify-center p-4 bg-[#0e0e0e]/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 0.72, 0.12, 1] }}
              className="bg-white text-[#0e0e0e] border border-black/15 rounded-[20px] p-6 sm:p-9 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[0_32px_80px_rgba(14,14,14,0.3)] relative"
            >
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full border border-black/15 flex items-center justify-center text-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-10 space-y-1.5 mb-6">
                <div className="ref-mono text-[11.5px] uppercase text-[#ff4d1f] font-medium">
                  {activeModalProject.index} · {activeModalProject.category}
                </div>
                <h3 className="text-[32px] sm:text-[38px] font-semibold tracking-[-0.04em] leading-none">
                  {activeModalProject.title}
                </h3>
                <p className="ref-mono text-[12px] text-[#6e6a63] pt-1">
                  {activeModalProject.subtitle}
                </p>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-[14px] bg-[#f4f2ee] border border-black/10 mb-6">
                {activeModalProject.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="ref-mono text-[10px] uppercase text-[#6e6a63]">{m.label}</div>
                    <div className="text-[15px] font-semibold text-[#ff4d1f] mt-0.5">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="space-y-3 mb-6">
                <div className="ref-mono text-[11px] uppercase text-[#6e6a63] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff4d1f]" />
                  <span>System Architecture &amp; Engineering Highlights</span>
                </div>
                <ul className="divide-y divide-black/10 border-t border-b border-black/10">
                  {activeModalProject.fullDetails.map((detail, i) => (
                    <li
                      key={i}
                      className="py-3 text-[13.5px] leading-relaxed text-[#2a2927] flex items-start gap-3"
                    >
                      <span className="ref-mono text-[11px] text-[#ff4d1f] mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mb-7">
                <div className="ref-mono text-[11px] uppercase text-[#6e6a63] mb-2.5">
                  Technologies Implemented
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-[#f4f2ee] border border-black/10 text-[12px] font-medium text-[#0e0e0e]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/10">
                <div className="flex flex-wrap items-center gap-3">
                  <SlideArrowButton
                    label="View GitHub Repository"
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="accent"
                  />
                  {activeModalProject.demoUrl && (
                    <SlideArrowButton
                      label="Live Demo"
                      href={activeModalProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                    />
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  className="ref-ul text-[13.5px] font-medium text-[#0e0e0e]"
                >
                  Close preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
