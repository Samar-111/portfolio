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
  FolderGit2,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

export interface Project {
  id: string;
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
}

export const projectsData: Project[] = [
  {
    id: 'cartpilot-ai',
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
  },
  {
    id: 'medqueue-ai',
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
  },
  {
    id: 'vibecode',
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
  },
  {
    id: 'nexus-cart',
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
  },
  {
    id: 'job-portal',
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
  },
  {
    id: 'hyperion-ai',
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
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="section-tag">
              <Zap className="w-3.5 h-3.5 text-[#ffdb70]" />
              <span>Engineered Systems</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Featured <span className="text-gold-gradient">Projects</span>
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
              Production-ready platforms spanning multi-agent autonomous coordination, real-time clinical triage engines, and in-browser developer sandboxes.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#9ba1a5]">
            <Layers className="w-4 h-4 text-[#ffdb70]" />
            <span>Showing {filteredProjects.length} of {projectsData.length} Platforms</span>
          </div>
        </div>

        {/* Category Filter Pills (Fluid Dock) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-2xl font-mono text-xs whitespace-nowrap transition-all duration-300 ${
                  isSelected
                    ? 'text-[#0c0d10] font-bold shadow-[0_0_20px_rgba(255,219,112,0.35)]'
                    : 'bg-[#121418] border border-white/5 text-[#a1a1aa] hover:text-white hover:border-white/20'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#ffdb70] to-[#ffc93e]"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card rounded-3xl p-6 flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                {/* Header: Tag + Actions */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-[#ffdb70] uppercase font-semibold">
                    <Zap className="w-3 h-3 text-[#ffdb70]" />
                    <span className="truncate max-w-[170px]">{project.category}</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="p-2 rounded-xl bg-white/5 border border-white/10 text-[#a1a1aa] hover:text-white hover:border-[#ffdb70]/50 transition-all"
                      title="Inspect System Architecture"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-white/5 border border-white/10 text-[#a1a1aa] hover:text-[#ffdb70] hover:border-[#ffdb70]/50 transition-all"
                      title="Open GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-bold text-white group-hover:text-[#ffdb70] transition-colors mb-1">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-[#9ba1a5] mb-3 leading-relaxed">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="text-xs text-[#a1a1aa] leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Key Metrics HUD */}
                <div className="grid grid-cols-3 gap-2 mb-4 p-2.5 rounded-2xl bg-[#0e1013] border border-white/5 font-mono text-center">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col">
                      <span className="text-[9px] text-[#71717a] uppercase truncate">{m.label}</span>
                      <span className="text-xs font-bold text-[#ffdb70] truncate">{m.value}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-xl text-[10px] font-mono bg-white/5 border border-white/5 text-[#d4d4d8] group-hover:border-white/10 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="px-2 py-1 rounded-xl text-[10px] font-mono bg-white/5 border border-white/5 text-[#71717a]">
                      +{project.tech.length - 5}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="text-xs font-mono font-semibold text-[#ffdb70] hover:text-white flex items-center gap-1 group/btn transition-colors"
                >
                  <span>System Architecture</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#71717a] hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>Repository</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Architecture Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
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
