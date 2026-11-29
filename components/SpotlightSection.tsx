'use client';

import { motion } from 'framer-motion';
import {
  Trophy,
  Award,
  Code2,
  Users,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Flame,
  ArrowUpRight,
  Terminal,
  CheckCircle,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const cpDistinctions = [
  {
    title: 'Codeforces',
    handle: 'Samar__009',
    detail: 'Specialist on Codeforces with a Peak Rating of 1421. Solved 300+ problems across competitive programming circuits.',
    badge: 'Specialist • Max: 1421',
    icon: Trophy,
    url: 'https://codeforces.com/profile/Samar__009',
    stat: '1421',
    statLabel: 'Peak Rating',
  },
  {
    title: 'LeetCode',
    handle: 'Sam9798',
    detail: 'Solved 300+ Data Structures & Algorithms challenges across Dynamic Programming, Graph Theory, Trees & Systems.',
    badge: '300+ Problems Solved',
    icon: Code2,
    url: 'https://leetcode.com/u/Sam9798/',
    stat: '300+',
    statLabel: 'Problems Solved',
  },
  {
    title: 'AlgoUniversity Hall of Fame',
    handle: 'Mentee Inductee',
    detail: 'Selected as a mentee from 60,000+ applicants into the intensive AlgoUniversity Programming Camp.',
    badge: 'Top Mentee / 60k+ applicants',
    icon: Award,
    url: 'https://github.com/Samar-111',
    stat: 'Top 0.1%',
    statLabel: 'Selectivity Rate',
  },
  {
    title: 'Hackathons & Competitions',
    handle: '2× Adobe Hackathon',
    detail: 'Competed in 5+ Hackathons including two rounds of Adobe Hackathon engineering rapid prototypes under time constraints.',
    badge: '5+ Hackathons Competitor',
    icon: Flame,
    url: 'https://github.com/Samar-111',
    stat: '5+',
    statLabel: 'Hackathons',
  },
];

const credentials = [
  {
    title: 'GirlScript Summer of Code (GSSoC)',
    issuer: 'GirlScript Foundation',
    detail: 'Selected as Open Source Contributor & appointed as Campus Ambassador for GSSoC and Internshala student program.',
    badge: 'Open Source Leader',
    type: 'leadership',
    year: '2024',
  },
  {
    title: 'Microsoft Azure Fundamentals DP-900',
    issuer: 'Microsoft',
    detail: 'Cloud architecture, security postures, Azure governance, and scalable workload deployment.',
    badge: 'Cloud Certified',
    type: 'cert',
    year: '2024',
  },
  {
    title: 'MERN Full Stack Development',
    issuer: 'Ethnus',
    detail: 'Comprehensive React, Node.js, Express, MongoDB, and RESTful service engineering.',
    badge: 'Full Stack',
    type: 'cert',
    year: '2025',
  },
  {
    title: 'Applied Machine Learning in Python',
    issuer: 'University of Michigan',
    detail: 'Supervised & unsupervised learning models, Scikit-learn pipelines, and evaluation metrics.',
    badge: 'ML Certified',
    type: 'cert',
    year: '2024',
  },
  {
    title: 'Generative AI & Artificial Intelligence',
    issuer: 'Infosys Springboard',
    detail: 'Core LLM concepts, Prompt Engineering, foundational AI algorithms, and intelligent systems design.',
    badge: 'GenAI & AI',
    type: 'cert',
    year: '2024',
  },
];

export default function SpotlightSection() {
  return (
    <section id="spotlight" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="space-y-3 mb-16">
            <div className="section-tag">
              <Trophy className="w-3.5 h-3.5 text-[#ffdb70]" />
              <span>Spotlight & Distinctions</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
              Competitive Edge & <span className="text-gold-gradient">Credentials</span>
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
              Proven algorithmic excellence on Codeforces and LeetCode, competitive hackathons, open-source community leadership, and verified industry certifications.
            </p>
          </div>
        </ScrollReveal>

        {/* Competitive Programming & Distinctions Grid with Scroll-Driven Popups */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {cpDistinctions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={item.title}
                direction="pop"
                distance={25}
                delay={0.1 + idx * 0.08}
              >
                <a
                  href={item.url}
                  target={item.url.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="glass-card rounded-[32px] p-6 sm:p-7 flex flex-col justify-between group hover:border-[#ffdb70]/50 hover:shadow-[0_15px_40px_-10px_rgba(255,219,112,0.18)] transition-all duration-300 relative overflow-hidden h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-[#ffdb70] group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#ffdb70]/10 border border-[#ffdb70]/25 text-[#ffdb70] font-semibold">
                        {item.badge}
                      </span>
                    </div>

                    <div className="mb-3">
                      <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white group-hover:text-[#ffdb70] transition-colors">
                        {item.stat}
                      </div>
                      <span className="text-[10px] font-mono uppercase text-[#71717a] font-semibold">
                        {item.statLabel}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-[#ffdb70] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono text-[#ffdb70] mt-0.5 mb-2 font-semibold">
                      {item.handle}
                    </p>
                    <p className="text-xs text-[#a1a1aa] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-[#71717a] group-hover:text-white transition-colors">
                    <span>Explore Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </a>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Curated Collection of Verified Certifications & Leadership */}
        <div className="space-y-6">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Curated Credentials & Leadership Gallery
                </h3>
              </div>
              <span className="text-xs font-mono text-[#71717a]">
                {credentials.length} Verified Records
              </span>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {credentials.map((c, idx) => (
              <ScrollReveal
                key={c.title}
                direction="up"
                distance={25}
                delay={0.1 + idx * 0.06}
              >
                <div className="glass-card rounded-[32px] p-6 sm:p-7 flex flex-col justify-between group hover:border-[#ffdb70]/40 transition-all duration-300 h-full">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#ffdb70] font-semibold">
                        {c.badge}
                      </span>
                      <span className="text-[10px] font-mono text-[#71717a]">
                        {c.year}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white mb-1 group-hover:text-[#ffdb70] transition-colors leading-snug">
                      {c.title}
                    </h4>
                    <p className="text-xs font-mono text-[#ffdb70] mb-2.5 font-medium">
                      {c.issuer}
                    </p>
                    <p className="text-xs text-[#a1a1aa] leading-relaxed">
                      {c.detail}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#71717a]">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified Credential
                    </span>
                    <CheckCircle className="w-3.5 h-3.5 text-white/20" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
