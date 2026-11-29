'use client';

import { motion } from 'framer-motion';
import { Code2, Globe, Brain, Cloud, Cpu, Terminal, Sparkles } from 'lucide-react';

const skillCategories = [
  {
    title: 'AI & Multi-Agent Systems',
    subtitle: 'Autonomous workflows & LLM orchestration',
    icon: Brain,
    accent: '#ffdb70',
    skills: [
      { name: 'LangGraph.js & Multi-Agent Workflows', level: 95 },
      { name: 'Google Gemini API & LLMs', level: 94 },
      { name: 'RAG, LangChain & Tool Use', level: 90 },
      { name: 'NLP & StateGraph Workflows', level: 88 },
      { name: 'Scikit-learn & Python ML', level: 85 },
      { name: 'Hugging Face Ecosystem', level: 82 },
    ],
  },
  {
    title: 'Web & Real-Time Engineering',
    subtitle: 'Low-latency systems & reactive UI',
    icon: Globe,
    accent: '#06b6d4',
    skills: [
      { name: 'ReactJS & Next.js 15', level: 95 },
      { name: 'Node.js & Express.js', level: 90 },
      { name: 'Socket.io & WebSockets', level: 88 },
      { name: 'FastAPI & REST APIs', level: 85 },
      { name: 'Tailwind CSS & Material UI', level: 94 },
    ],
  },
  {
    title: 'Languages & Core Computer Science',
    subtitle: 'Data structures, algorithms & architecture',
    icon: Code2,
    accent: '#a855f7',
    skills: [
      { name: 'C++', level: 92 },
      { name: 'TypeScript / JavaScript', level: 94 },
      { name: 'Python', level: 88 },
      { name: 'Java', level: 82 },
      { name: 'SQL', level: 86 },
    ],
  },
  {
    title: 'Databases, Cloud & DevOps',
    subtitle: 'Distributed storage & CI/CD deployment',
    icon: Cloud,
    accent: '#10b981',
    skills: [
      { name: 'MongoDB & PostgreSQL', level: 90 },
      { name: 'MySQL & Prisma ORM', level: 88 },
      { name: 'Docker & Microservices', level: 82 },
      { name: 'Microsoft Azure DP-900', level: 85 },
      { name: 'Git, GitHub, Vercel & Render', level: 95 },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-14">
          <div className="section-tag">
            <Cpu className="w-3.5 h-3.5 text-[#ffdb70]" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Technical <span className="text-gold-gradient">Proficiency Matrix</span>
          </h2>
          <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
            Core technical competencies across AI agent orchestration, distributed full-stack architecture, high-concurrency WebSockets, and database optimizations.
          </p>
        </div>

        {/* 4-Category Bento Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card rounded-3xl p-6 sm:p-7 relative overflow-hidden group"
              >
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/5">
                  <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-[#ffdb70] group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white group-hover:text-[#ffdb70] transition-colors">
                      {cat.title}
                    </h4>
                    <p className="text-[11px] font-mono text-[#71717a]">
                      {cat.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((s) => (
                    <div key={s.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-[#d4d4d8] font-medium">{s.name}</span>
                        <span className="text-[#ffdb70] font-bold">{s.level}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#0d0f13] border border-white/5 overflow-hidden p-[1px]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-[#ffdb70] to-[#ffc93e] rounded-full shadow-[0_0_10px_rgba(255,219,112,0.4)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
