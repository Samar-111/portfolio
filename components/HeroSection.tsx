'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowDown,
  FileDown,
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  Code2,
  Trophy,
  Brain,
  Activity,
  Terminal,
  Zap,
  Network,
  ChevronRight,
  ExternalLink,
  Layers,
} from 'lucide-react';

const rotatingRoles = [
  'AI & Full Stack Engineer',
  'Multi-Agent System Architect',
  'Codeforces Specialist (1421)',
  'Creator of CartPilot AI & MedQueue',
];

const flagshipNodes = [
  {
    id: 'cartpilot',
    title: 'CartPilot AI',
    tag: '5-Agent Workforce • LangGraph',
    role: 'Autonomous Multi-Agent Grocery Platform',
    icon: Brain,
    accent: '#ffdb70',
    color: 'from-amber-500/20 via-emerald-500/10 to-transparent border-amber-500/40 text-amber-400',
    description:
      'Coordinating a 5-agent LangGraph.js pipeline (Planner, Researcher, Recommender, Cart Manager, Validator) with self-healing replanning loops, deterministic integer paise budgets, and real-time SSE streaming across 20 dark stores.',
    metrics: [
      { label: 'Workforce', value: '5 Agents' },
      { label: 'Orchestrator', value: 'LangGraph' },
      { label: 'Fulfillment', value: '20 Dark Stores' },
    ],
    tech: ['LangGraph', 'Next.js 14', 'TypeScript', 'MongoDB Atlas', 'SSE', 'Gemini API'],
    link: '#projects',
  },
  {
    id: 'medqueue',
    title: 'MedQueue AI',
    tag: 'Clinical Intake • ESI 1-4',
    role: 'Real-Time Triage & Priority Queue',
    icon: Activity,
    accent: '#f43f5e',
    color: 'from-rose-500/20 via-amber-500/10 to-transparent border-rose-500/40 text-rose-400',
    description:
      'Emergency department intake platform streaming live bi-directional WebSockets across 3 concurrent dashboards (Nurse, Doctor, ER Lobby) with local rule fallbacks and ACID transactions.',
    metrics: [
      { label: 'Triage Tiers', value: 'ESI 1-4' },
      { label: 'Dashboards', value: '3 Workbenches' },
      { label: 'Locks', value: 'ACID Transactions' },
    ],
    tech: ['React 18', 'Node.js', 'Socket.io', 'MongoDB', 'Zod', 'Gemini API'],
    link: '#projects',
  },
  {
    id: 'vibecode',
    title: 'VibeCode',
    tag: 'Browser Sandbox • WebContainers',
    role: 'AI-Powered In-Browser Web IDE',
    icon: Terminal,
    accent: '#06b6d4',
    color: 'from-cyan-500/20 via-blue-500/10 to-transparent border-cyan-500/40 text-cyan-400',
    description:
      'In-browser developer environment executing code sub-second across 6 frameworks (React, Next.js, Express, Hono, Vue, Angular) via WebContainers, xterm.js terminal, and dual-mode Gemini + Ollama AI.',
    metrics: [
      { label: 'Frameworks', value: '6 Supported' },
      { label: 'Latency Cut', value: '45%' },
      { label: 'Runtime', value: 'WebContainers' },
    ],
    tech: ['Next.js 15', 'TypeScript', 'WebContainers', 'Monaco Editor', 'Prisma', 'MongoDB'],
    link: '#projects',
  },
  {
    id: 'nexus',
    title: 'Nexus Cart',
    tag: 'Voice Assistant • <250ms',
    role: 'Voice-Driven E-Commerce NLP Engine',
    icon: Zap,
    accent: '#a855f7',
    color: 'from-purple-500/20 via-pink-500/10 to-transparent border-purple-500/40 text-purple-400',
    description:
      'Sub-250ms speech-to-text shopping assistant with 94% NLP classification precision using Web Speech API, Google Gemini NLP parsing, and automated inventory restock scheduling.',
    metrics: [
      { label: 'Latency', value: '< 250ms' },
      { label: 'Precision', value: '94% NLP' },
      { label: 'Uptime', value: '99.9%' },
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Web Speech API', 'Gemini API'],
    link: '#projects',
  },
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const activeNode = flagshipNodes[activeNodeIndex];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('samaranand9798@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="home" className="pt-32 pb-20 sm:pb-28 relative overflow-hidden">
      {/* Editorial ambient radial glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-[#ffdb70]/10 via-[#0080ff]/8 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Availability & Distinction Header Pills */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121418] border border-white/10 shadow-inner">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs text-[#d6d6d6]">
              Available for Software Engineering & AI Roles • 2027 Grad
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-xs font-mono text-[#9ba1a5]">
            <Sparkles className="w-3.5 h-3.5 text-[#ffdb70]" />
            <span>VIT Bhopal CGPA: <strong className="text-white">8.69 / 10.00</strong></span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-xs font-mono text-[#9ba1a5]">
            <Trophy className="w-3.5 h-3.5 text-[#ffdb70]" />
            <span>Codeforces Specialist (1421)</span>
          </div>
        </div>

        {/* Hero Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Left Column: Oversized Intro & Rotating Role Ticker */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#ffdb70] font-semibold flex items-center gap-2">
                <span>Personal Developer Portfolio</span>
                <span className="w-10 h-[1px] bg-[#ffdb70]/40" />
              </p>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.04]">
                Hi, I'm <br className="hidden sm:block" />
                <span className="text-gold-gradient">Samar Anand</span>.
              </h1>

              {/* Dynamic Animated Role Headline */}
              <div className="h-10 sm:h-12 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={rotatingRoles[roleIndex]}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="text-lg sm:text-2xl font-mono font-bold text-[#d4d4d8] flex items-center gap-2"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffdb70]" />
                    <span>{rotatingRoles[roleIndex]}</span>
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="text-base sm:text-lg text-[#a1a1aa] font-normal leading-relaxed pt-2 max-w-2xl">
                Translating complex distributed systems & agentic AI architectures into resilient, high-performance digital platforms.
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#71717a] leading-relaxed border-l-2 border-[#ffdb70]/30 pl-4 py-1 max-w-2xl">
              <p>
                Computer Science undergraduate at <strong className="text-white font-medium">VIT Bhopal University</strong> (CGPA: <strong className="text-white font-mono">8.69 / 10.00</strong>) specializing in <span className="text-[#ffdb70] font-semibold">Artificial Intelligence & Machine Learning</span>.
              </p>
              <p>
                Selected into the prestigious <strong className="text-white">AlgoUniversity Programming Camp</strong> from among 60,000+ applicants and inducted into their Hall of Fame. Solved 300+ problems across LeetCode & competitive programming circuits.
              </p>
            </div>

            {/* Quick Actions Dock */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#projects"
                className="futuristic-btn px-6 py-3.5 rounded-full text-xs font-mono font-bold flex items-center gap-2 shadow-[0_4px_25px_rgba(255,219,112,0.3)] hover:scale-105 active:scale-95 transition-all"
              >
                <span>Explore Selected Works</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="/resume.pdf"
                download="Samar_Anand_Resume.pdf"
                className="futuristic-outline-btn px-5 py-3.5 rounded-full text-xs font-mono font-semibold flex items-center gap-2"
              >
                <FileDown className="w-3.5 h-3.5 text-[#ffdb70]" />
                <span>Resume (PDF)</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="px-4 py-3.5 rounded-full bg-[#121418] border border-white/10 text-xs font-mono text-[#d6d6d6] hover:text-white hover:border-[#ffdb70]/40 transition-all flex items-center gap-2 group"
                title="Copy samaranand9798@gmail.com"
              >
                <Mail className="w-3.5 h-3.5 text-[#ffdb70]" />
                <span className="hidden sm:inline">samaranand9798@gmail.com</span>
                <span className="sm:hidden">Copy Email</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#71717a] group-hover:text-white transition-colors" />
                )}
              </button>
            </div>

            {/* Social Links Dock */}
            <div className="flex items-center gap-2 pt-2">
              <span className="text-xs font-mono text-[#71717a] mr-2">Profiles:</span>
              <a
                href="https://github.com/Samar-111"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-[#121418] border border-white/10 text-[#d6d6d6] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 hover:scale-110 transition-all shadow-sm"
                title="GitHub: Samar-111"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/samar-anand-a87642287/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-[#121418] border border-white/10 text-[#d6d6d6] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 hover:scale-110 transition-all shadow-sm"
                title="LinkedIn: Samar Anand"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://leetcode.com/u/Sam9798/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-[#121418] border border-white/10 text-[#d6d6d6] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 hover:scale-110 transition-all shadow-sm"
                title="LeetCode: Sam9798"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href="https://codeforces.com/profile/Samar__009"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-[#121418] border border-white/10 text-[#d6d6d6] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 hover:scale-110 transition-all shadow-sm"
                title="Codeforces: Samar__009 (Specialist)"
              >
                <Trophy className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Distinctive Layered Portrait Composition */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="relative group w-full max-w-[340px]">
              {/* Illuminated back glow */}
              <div className="absolute -inset-2 rounded-[36px] bg-gradient-to-tr from-[#ffdb70]/25 via-transparent to-[#0080ff]/20 opacity-60 blur-xl group-hover:opacity-100 transition-opacity duration-700" />

              {/* Main Portrait Card */}
              <div className="glass-card rounded-[32px] p-4 relative overflow-hidden border border-white/10 shadow-2xl">
                <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden bg-[#181a20] relative">
                  <img
                    src="/avatar.jpg"
                    alt="Samar Anand"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                  {/* Overlaid Bottom Card Badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-2xl bg-[#0e1014]/90 backdrop-blur-md border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-white">Samar Anand</span>
                      <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Active
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-[#ffdb70] mt-0.5">
                      VIT Bhopal • CGPA 8.69
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Pill Badge 1 */}
              <div className="absolute -top-3 -left-4 px-3 py-1.5 rounded-full bg-[#121418]/95 border border-white/10 backdrop-blur-md shadow-xl text-[11px] font-mono font-medium text-white flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5 text-[#ffdb70]" />
                <span>Multi-Agent AI</span>
              </div>

              {/* Floating Pill Badge 2 */}
              <div className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-full bg-[#121418]/95 border border-white/10 backdrop-blur-md shadow-xl text-[11px] font-mono font-medium text-white flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-[#ffdb70]" />
                <span>AlgoUniversity HoF</span>
              </div>
            </div>
          </div>
        </div>

        {/* Flagship Systems Mesh (Horizontal Interactive Strip) */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-6 border-b border-white/5 gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-white/5 text-[#ffdb70]">
                <Network className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
                  Core Engineering Systems Mesh
                </span>
                <span className="text-[11px] font-mono text-[#71717a]">
                  Click to inspect live system specifications
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#ffdb70] animate-pulse" />
              <span className="text-xs font-mono text-[#9ba1a5]">4 Flagship Architectures</span>
            </div>
          </div>

          {/* 4 System Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {flagshipNodes.map((node, idx) => {
              const Icon = node.icon;
              const isSelected = activeNodeIndex === idx;
              return (
                <button
                  key={node.id}
                  onClick={() => setActiveNodeIndex(idx)}
                  className={`p-4 rounded-2xl border text-left transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#1b1e24] border-[#ffdb70] shadow-[0_0_25px_rgba(255,219,112,0.18)]'
                      : 'bg-[#101216]/80 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#ffdb70]' : 'text-[#71717a]'}`} />
                    <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#ffdb70] shadow-[0_0_8px_#ffdb70]' : 'bg-transparent'}`} />
                  </div>
                  <h4 className="text-sm font-bold text-white truncate">{node.title}</h4>
                  <p className="text-[10px] font-mono text-[#9ba1a5] truncate mt-0.5">{node.tag}</p>
                </button>
              );
            })}
          </div>

          {/* Active System Readout Banner */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="p-5 sm:p-6 rounded-2xl bg-[#0c0e12] border border-white/5 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#ffdb70] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#ffdb70]/10 border border-[#ffdb70]/25">
                    {activeNode.role}
                  </span>
                  <span className="text-xs font-mono text-white font-bold">{activeNode.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
                  {activeNode.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeNode.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/5 text-[#d4d4d8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metrics & Link */}
              <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-4 shrink-0 border-t sm:border-t-0 sm:border-l border-white/5 pt-4 sm:pt-0 sm:pl-6">
                <div className="grid grid-cols-3 sm:grid-cols-1 gap-2 text-center sm:text-right font-mono">
                  {activeNode.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                      <span className="text-[10px] text-[#71717a] uppercase">{m.label}:</span>
                      <span className="text-xs font-bold text-[#ffdb70]">{m.value}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={activeNode.link}
                  className="futuristic-outline-btn px-4 py-2 rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5"
                >
                  <span>Explore Case Study</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
