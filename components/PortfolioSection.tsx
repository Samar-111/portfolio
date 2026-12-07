'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Eye,
  X,
  CheckCircle2,
  Activity,
  Zap,
  Layers,
  ArrowUpRight,
  Terminal,
  Bot,
  Cpu,
  Radio,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category:
    | 'Multi-Agent & Autonomous AI'
    | 'AI & WebContainers'
    | 'Real-Time & Clinical AI'
    | 'Voice & NLP'
    | 'Full Stack & Microservices';
  description: string;
  fullDetails: string[];
  tech: string[];
  githubUrl: string;
  metrics: { label: string; value: string }[];
  visualMock: {
    header: string;
    status: string;
    tags: string[];
    details: string;
  };
}

export const projectsData: Project[] = [
  {
    id: 'cartpilot-ai',
    index: '01',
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
    tech: [
      'LangGraph',
      'Next.js 14',
      'TypeScript',
      'Express.js',
      'MongoDB Atlas',
      'SSE',
      'Zod',
      'Gemini API',
    ],
    githubUrl: 'https://github.com/Samar-111/CartPilot-AI',
    metrics: [
      { label: 'Dark Stores', value: '20 Cities' },
      { label: 'Workforce', value: '5 Agents' },
      { label: 'Replanning', value: 'Self-Healing' },
    ],
    visualMock: {
      header: 'LANGGRAPH MULTI-AGENT STATEGRAPH',
      status: 'LIVE SSE STREAMING',
      tags: ['Planner', 'Researcher', 'Recommender', 'Cart Manager', 'Validator'],
      details: 'Deterministic integer paise calculation • Automated replanning loops (max 3 retries)',
    },
  },
  {
    id: 'medqueue-ai',
    index: '02',
    title: 'MedQueue AI',
    subtitle: 'Real-Time Clinical Triage & Priority Queue Platform',
    category: 'Real-Time & Clinical AI',
    description:
      'Designed a real-time clinical intake platform using React, Node.js, Express, Socket.io, and MongoDB to manage patient intake, triage, and queue prioritization across 3 dashboards.',
    fullDetails: [
      'Designed a real-time clinical intake platform using React, Node.js, Express, Socket.io, and MongoDB to manage patient intake, triage, and queue prioritization across 3 dashboards.',
      'Established a local rule-based fallback engine that maintains triage functionality when external AI APIs encounter HTTP 429 rate limits or network failures.',
      'Automated real-time queue prioritization using MongoDB transactions, allowing higher-priority ESI 1–4 patients to automatically move ahead in the queue.',
      'Connected Nurse Station, Doctor Workbench, and ER Lobby dashboards through bi-directional Socket.io communication, with the frontend deployed on Vercel and backend on Render.',
    ],
    tech: [
      'React 18',
      'Node.js',
      'Express.js',
      'Socket.io',
      'Zod',
      'MongoDB',
      'ACID Locks',
      'WebSockets',
    ],
    githubUrl: 'https://github.com/Samar-111/MedQueue-AI',
    metrics: [
      { label: 'Triage Tiers', value: 'ESI 1-4' },
      { label: 'Dashboards', value: '3 Workbenches' },
      { label: 'Safety Engine', value: 'ACID Locks' },
    ],
    visualMock: {
      header: 'CLINICAL INTAKE TELEMETRY HUD',
      status: 'REAL-TIME WEBSOCKETS',
      tags: ['Nurse Station', 'Doctor Workbench', 'ER Lobby Board'],
      details: 'Emergency Severity Index classification • Zero-downtime local fallback engine',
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
    tech: [
      'Next.js 15',
      'TypeScript',
      'WebContainers',
      'Monaco Editor',
      'Prisma',
      'MongoDB',
      'Gemini API',
      'Ollama',
      'xterm.js',
    ],
    githubUrl: 'https://github.com/Samar-111/VibeCode',
    metrics: [
      { label: 'Frameworks', value: '6 Supported' },
      { label: 'Sandbox', value: 'WebContainers' },
      { label: 'Compilation', value: 'In-Browser' },
    ],
    visualMock: {
      header: 'WEBCONTAINERS SANDBOX RUNTIME',
      status: 'SUB-SECOND COMPILATION',
      tags: ['React', 'Next.js', 'Express', 'Hono', 'Vue', 'Angular'],
      details: 'xterm.js interactive terminal • Dual-mode Gemini 2.5 Flash + Ollama code completion',
    },
  },
  {
    id: 'nexus-cart',
    index: '04',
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
    tech: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Gemini API',
      'Web Speech API',
      'NLP',
      'Mongoose',
    ],
    githubUrl: 'https://github.com/Samar-111/voice-shopping-assistant',
    metrics: [
      { label: 'Voice Latency', value: '< 250ms' },
      { label: 'NLP Precision', value: '94%' },
      { label: 'API Uptime', value: '99.9%' },
    ],
    visualMock: {
      header: 'SPEECH NLP COMMAND PIPELINE',
      status: '< 250MS VOICE LATENCY',
      tags: ['Web Speech API', 'Gemini NLP', 'Mongoose Upserts'],
      details: 'Automated inventory restock scheduling engine covering 35+ products',
    },
  },
  {
    id: 'job-portal',
    index: '05',
    title: 'Full Stack Job Portal',
    subtitle: 'Remote Job Aggregator & Microservices Search',
    category: 'Full Stack & Microservices',
    description:
      'Established a full-stack job search portal integrating the Remotive API to dynamically ingest and index 1,000+ live remote job listings alongside user-submitted entries.',
    fullDetails: [
      'Programmed secure JWT authentication, password hashing (bcrypt), and schema-level validation protecting user data and profile records.',
      'Conceptualized a responsive glassmorphism client dashboard with debounced search input, reducing API fetch calls by 40% and boosting rendering performance.',
      'Decoupled and deployed microservice components, hosting the React client on Vercel and the Express API server on Render with 99.8% availability.',
    ],
    tech: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Remotive API',
      'JWT',
      'bcrypt',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/Samar-111/job-portal',
    metrics: [
      { label: 'Jobs Indexed', value: '1,000+' },
      { label: 'Fetch Saved', value: '40%' },
      { label: 'Availability', value: '99.8%' },
    ],
    visualMock: {
      header: 'REMOTIVE API INGESTION PIPELINE',
      status: '99.8% AVAILABILITY',
      tags: ['1,000+ Jobs', 'JWT Auth', 'Debounced Search'],
      details: 'Decoupled microservice architecture deployed across Vercel & Render',
    },
  },
  {
    id: 'hyperion-ai',
    index: '06',
    title: 'Hyperion AI — DB Engine',
    subtitle: 'Natural Language to SQL Database Assistant',
    category: 'Real-Time & Clinical AI',
    description:
      'Intelligent application allowing users to converse with SQL databases using natural language prompts, instantly generating and executing optimized SQL queries.',
    fullDetails: [
      'Built with FastAPI backend and React frontend, automatically detecting database schemas and converting plain text queries to standard SQL.',
      'Supports complex joins, group aggregations, and subqueries with automated schema validation and execution safety guards.',
      'Renders instant interactive data tables and query performance insights.',
    ],
    tech: ['React', 'Python', 'FastAPI', 'SQLite', 'OpenAI API', 'LLM', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Samar-111/AI-database-assistant',
    metrics: [
      { label: 'Query Gen', value: 'Instant' },
      { label: 'Database', value: 'SQLite' },
      { label: 'UI Stack', value: 'React' },
    ],
    visualMock: {
      header: 'NATURAL LANGUAGE TO SQL COMPILER',
      status: 'INSTANT GENERATION',
      tags: ['FastAPI', 'SQLite', 'Schema Validation'],
      details: 'Automated table join detection and execution safety guards',
    },
  },
];

const categories = [
  'All',
  'Multi-Agent & Autonomous AI',
  'Real-Time & Clinical AI',
  'AI & WebContainers',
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
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <div className="section-tag">
                <Zap className="w-3.5 h-3.5 text-[#ffdb70]" />
                <span>Selected Works</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                Featured <span className="text-gold-gradient">Case Studies</span>
              </h2>
              <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
                Explore deep architectural case studies across multi-agent workforces, emergency clinical queue engines, and in-browser developer runtimes.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#9ba1a5]">
              <Layers className="w-4 h-4 text-[#ffdb70]" />
              <span>{filteredProjects.length} Architectural Systems</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filter Pills (Fluid Dock) */}
        <ScrollReveal direction="up" delay={0.15}>
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-full font-mono text-xs whitespace-nowrap transition-all duration-300 ${
                    isSelected
                      ? 'text-[#0c0d10] font-bold shadow-[0_0_20px_rgba(255,219,112,0.35)]'
                      : 'bg-[#121418] border border-white/5 text-[#a1a1aa] hover:text-white hover:border-white/20'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ffdb70] to-[#ffc93e]"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Scroll-Driven Popup Project Cards */}
        <div className="space-y-12">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              distance={35}
              delay={0.1}
            >
              <div className="glass-card rounded-[32px] p-6 sm:p-10 border border-white/10 relative overflow-hidden group hover:border-[#ffdb70]/50 hover:shadow-[0_20px_60px_-15px_rgba(255,219,112,0.18)] transition-all duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Editorial Content */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white/25 group-hover:text-[#ffdb70]/60 transition-colors">
                        {project.index}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#ffdb70] font-semibold">
                        <Zap className="w-3 h-3 text-[#ffdb70]" />
                        <span>{project.category}</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:text-[#ffdb70] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-mono text-[#9ba1a5] mt-1 font-medium">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
                      {project.description}
                    </p>

                    {/* 3 Metrics HUD */}
                    <div className="grid grid-cols-3 gap-2.5 p-3 rounded-2xl bg-[#0c0e12] border border-white/5 font-mono text-center">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="flex flex-col">
                          <span className="text-[10px] text-[#71717a] uppercase">{m.label}</span>
                          <span className="text-xs sm:text-sm font-bold text-[#ffdb70]">{m.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech stack tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-xl text-xs font-mono bg-white/5 border border-white/5 text-[#d4d4d8] group-hover:border-white/15 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="futuristic-btn px-5 py-2.5 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 shadow-md hover:scale-105 active:scale-95 transition-all"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>System Architecture</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-xs font-mono text-white flex items-center gap-2 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Repository</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    </div>
                  </div>

                  {/* Right Floating Visual Simulation Window */}
                  <div className="lg:col-span-5">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                      className="p-5 rounded-2xl bg-[#090b0e] border border-white/10 relative overflow-hidden space-y-4 group-hover:border-[#ffdb70]/40 group-hover:shadow-[0_10px_35px_rgba(255,219,112,0.1)] transition-all duration-500 shadow-xl"
                    >
                      {/* Window Title Bar */}
                      <div className="flex items-center justify-between pb-3 border-b border-white/5 font-mono text-[11px]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                          <span className="text-[#71717a] ml-2 truncate max-w-[150px]">
                            {project.visualMock.header}
                          </span>
                        </div>
                        <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          {project.visualMock.status}
                        </span>
                      </div>

                      {/* Simulation Terminal Content */}
                      <div className="space-y-3 font-mono text-xs">
                        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                          <span className="text-[10px] text-[#71717a] uppercase block mb-1.5">
                            Active Architecture Pipeline:
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {project.visualMock.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded text-[10px] bg-[#ffdb70]/10 border border-[#ffdb70]/30 text-[#ffdb70] font-semibold"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] text-[#9ba1a5] leading-relaxed">
                          <p className="text-[#ffdb70] mb-1 font-semibold">
                            &gt; Verified Production Specifications:
                          </p>
                          <p>{project.visualMock.details}</p>
                        </div>
                      </div>

                      {/* Bottom Telemetry Chip */}
                      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-[#71717a]">
                        <span>Source: Verified Engine</span>
                        <button
                          onClick={() => setActiveModalProject(project)}
                          className="text-[#ffdb70] hover:underline flex items-center gap-1"
                        >
                          <span>Inspect Specs</span>
                          <span>&rarr;</span>
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Deep-Dive Architecture Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 25 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="glass-panel p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative rounded-3xl border border-[#ffdb70]/30 shadow-[0_25px_80px_rgba(0,0,0,0.9)]"
            >
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-5 right-5 p-2 rounded-2xl bg-white/5 text-[#a1a1aa] hover:text-white border border-white/10 hover:border-[#ffdb70]/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-5 pr-8">
                <span className="text-xs font-mono text-[#ffdb70] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <Activity className="w-3.5 h-3.5" />
                  {activeModalProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
                  {activeModalProject.title}
                </h3>
                <p className="text-xs font-mono text-[#9ba1a5] mt-1">
                  {activeModalProject.subtitle}
                </p>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-3 gap-2.5 mb-6 p-3 rounded-2xl bg-[#0d0f13] border border-white/5 font-mono text-center">
                {activeModalProject.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <span className="text-[10px] text-[#71717a] uppercase">{m.label}</span>
                    <span className="text-sm font-bold text-[#ffdb70]">{m.value}</span>
                  </div>
                ))}
              </div>

              {/* Architectural Highlights */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase text-[#a1a1aa] mb-3 flex items-center gap-2 font-semibold tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-[#ffdb70]" />
                  System Architecture & Production Highlights
                </h4>
                <ul className="space-y-2.5">
                  {activeModalProject.fullDetails.map((detail, i) => (
                    <li
                      key={i}
                      className="text-xs text-[#d4d4d8] leading-relaxed flex items-start gap-2.5 bg-[#14161a] p-3.5 rounded-2xl border border-white/5"
                    >
                      <span className="text-[#ffdb70] font-bold mt-0.5">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase text-[#a1a1aa] mb-2.5 font-semibold tracking-wider">
                  Tech Stack Implemented
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-xl text-xs font-mono bg-[#181a1f] border border-white/10 text-[#ffdb70]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                <a
                  href={activeModalProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="futuristic-btn px-5 py-2.5 rounded-2xl text-xs font-mono font-bold flex items-center gap-2 shadow-lg"
                >
                  <Github className="w-4 h-4" />
                  <span>View GitHub Repository</span>
                </a>

                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-4 py-2 rounded-2xl text-xs font-mono text-[#a1a1aa] hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
