'use client';

import { useState } from 'react';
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
} from 'lucide-react';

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
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeNode = flagshipNodes[activeNodeIndex];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('samaranand9798@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="home" className="pt-28 pb-16 sm:pb-24 relative overflow-hidden">
      {/* Background ambient lighting glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#ffdb70]/10 via-[#0080ff]/10 to-transparent rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Availability Badge */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14161a] border border-white/10 shadow-inner">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs text-[#d6d6d6]">
              Available for Software Engineering & AI Roles • 2027 Grad
            </span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[11px] font-mono text-[#9ba1a5]">
            <Sparkles className="w-3 h-3 text-[#ffdb70]" />
            <span>VIT Bhopal CGPA: <strong className="text-white">8.69 / 10.00</strong></span>
          </div>
        </div>

        {/* Main Grid: Hero Bio + Avatar + Interactive Mesh */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Editorial Headline & Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#ffdb70] font-semibold flex items-center gap-2">
                <span>AI & Full Stack Engineer</span>
                <span className="w-8 h-[1px] bg-[#ffdb70]/40" />
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
                Hi, I'm <span className="text-gold-gradient">Samar Anand</span>.
              </h1>

              <p className="text-lg sm:text-xl text-[#d4d4d8] font-normal leading-relaxed pt-1">
                Translating complex distributed systems & agentic AI architectures into resilient, high-performance digital platforms.
              </p>
            </div>

            <div className="space-y-3.5 text-sm text-[#a1a1aa] leading-relaxed border-l-2 border-[#ffdb70]/30 pl-4 py-1">
              <p>
                Computer Science undergraduate at <strong className="text-white font-medium">VIT Bhopal University</strong> (CGPA: <strong className="text-white font-mono">8.69 / 10.00</strong>) specializing in <span className="text-[#ffdb70] font-semibold">Artificial Intelligence & Machine Learning</span>.
              </p>
              <p>
                Selected into the prestigious <strong className="text-white">AlgoUniversity Programming Camp</strong> from among 60,000+ applicants and inducted into their Hall of Fame. Codeforces Specialist (Max: 1421) with 300+ solved problems across LeetCode & competitive programming.
              </p>
            </div>

            {/* Quick Actions & Contact Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="futuristic-btn px-6 py-3 rounded-2xl text-xs font-mono font-bold flex items-center gap-2 shadow-[0_4px_25px_rgba(255,219,112,0.3)] hover:scale-105 active:scale-95 transition-all"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="/resume.pdf"
                download="Samar_Anand_Resume.pdf"
                className="futuristic-outline-btn px-5 py-3 rounded-2xl text-xs font-mono font-semibold flex items-center gap-2"
              >
                <FileDown className="w-3.5 h-3.5 text-[#ffdb70]" />
                <span>Resume (PDF)</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="px-4 py-3 rounded-2xl bg-[#14161a] border border-white/10 text-xs font-mono text-[#d6d6d6] hover:text-white hover:border-[#ffdb70]/40 transition-all flex items-center gap-2 group"
                title="Copy samaranand9798@gmail.com"
              >
                <Mail className="w-3.5 h-3.5 text-[#ffdb70]" />
                <span className="hidden sm:inline">samaranand9798@gmail.com</span>
                <span className="sm:hidden">Email</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#9ba1a5] group-hover:text-white transition-colors" />
                )}
              </button>
            </div>

            {/* Social Links Dock */}
            <div className="flex items-center gap-2 pt-2">
              <span className="text-[11px] font-mono text-[#71717a] mr-2">Connect:</span>
              <a
                href="https://github.com/Samar-111"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#14161a] border border-white/10 text-[#d6d6d6] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 hover:scale-110 transition-all"
                title="GitHub: Samar-111"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/samar-anand-a87642287/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#14161a] border border-white/10 text-[#d6d6d6] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 hover:scale-110 transition-all"
                title="LinkedIn: Samar Anand"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://leetcode.com/u/Sam9798/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#14161a] border border-white/10 text-[#d6d6d6] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 hover:scale-110 transition-all"
                title="LeetCode: Sam9798"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href="https://codeforces.com/profile/Samar__009"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#14161a] border border-white/10 text-[#d6d6d6] hover:text-[#ffdb70] hover:border-[#ffdb70]/40 hover:scale-110 transition-all"
                title="Codeforces: Samar__009 (Specialist)"
              >
                <Trophy className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Avatar + Flagship Architecture Mesh HUD */}
          <div className="lg:col-span-5 space-y-5">
            {/* Profile Avatar Card */}
            <div className="glass-card rounded-3xl p-5 relative overflow-hidden flex items-center gap-5">
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#1c1e24] border border-white/10 p-1.5 shadow-xl relative overflow-hidden group">
                  <img
                    src="/avatar.jpg"
                    alt="Samar Anand"
                    className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#111215] shadow-[0_0_10px_#34d399]" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-white tracking-wide truncate">
                    Samar Anand
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    Online
                  </span>
                </div>
                <p className="text-xs text-[#9ba1a5] font-mono mt-0.5 truncate">
                  B.Tech CS (AI & ML) • 2023–2027
                </p>
                <p className="text-[11px] text-[#ffdb70] font-mono mt-1 font-semibold">
                  VIT Bhopal University (8.69)
                </p>
                <p className="text-[11px] text-[#71717a] font-mono">
                  Madhya Pradesh, India
                </p>
              </div>
            </div>

            {/* Interactive Engineering Architecture Mesh */}
            <div className="glass-panel rounded-3xl p-5 relative overflow-hidden border border-white/10">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Network className="w-4 h-4 text-[#ffdb70]" />
                  <span className="text-xs font-mono font-bold text-white tracking-wide uppercase">
                    Flagship Systems Mesh
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#ffdb70] animate-pulse" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
              </div>

              {/* Node selector tabs */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {flagshipNodes.map((node, idx) => {
                  const Icon = node.icon;
                  const isSelected = activeNodeIndex === idx;
                  return (
                    <button
                      key={node.id}
                      onClick={() => setActiveNodeIndex(idx)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'bg-[#1e2026] border-[#ffdb70] shadow-[0_0_20px_rgba(255,219,112,0.15)]'
                          : 'bg-[#121418]/80 border-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-[#ffdb70]' : 'text-[#71717a]'}`} />
                        <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#ffdb70]' : 'bg-transparent'}`} />
                      </div>
                      <h4 className="text-xs font-bold text-white truncate">{node.title}</h4>
                      <p className="text-[10px] font-mono text-[#9ba1a5] truncate">{node.tag}</p>
                    </button>
                  );
                })}
              </div>

              {/* Active Node Detail Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-2xl bg-[#15171d] border border-white/5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-[#ffdb70] uppercase font-semibold block">
                        {activeNode.role}
                      </span>
                      <h3 className="text-sm font-bold text-white">{activeNode.title}</h3>
                    </div>
                    <a
                      href={activeNode.link}
                      className="p-1.5 rounded-xl bg-white/5 text-[#9ba1a5] hover:text-white hover:bg-white/10 transition-colors"
                      title="View Project Details"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs text-[#a1a1aa] leading-relaxed">
                    {activeNode.description}
                  </p>

                  <div className="grid grid-cols-3 gap-1.5 pt-1 text-center font-mono">
                    {activeNode.metrics.map((m) => (
                      <div key={m.label} className="p-2 rounded-xl bg-black/30 border border-white/5">
                        <span className="text-[9px] text-[#71717a] uppercase block">{m.label}</span>
                        <span className="text-xs font-bold text-[#ffdb70]">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {activeNode.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/5 text-[#d4d4d8]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
