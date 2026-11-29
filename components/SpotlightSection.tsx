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
} from 'lucide-react';

const cpDistinctions = [
  {
    title: 'Codeforces',
    handle: 'Samar__009',
    detail: 'Specialist on Codeforces with a Peak Rating of 1421. Solved 300+ problems across competitive circuits.',
    badge: 'Specialist • Max: 1421',
    icon: Trophy,
    url: 'https://codeforces.com/profile/Samar__009',
    accent: '#ffdb70',
  },
  {
    title: 'LeetCode',
    handle: 'Sam9798',
    detail: 'Solved 300+ Data Structures & Algorithms challenges across Trees, Dynamic Programming, Graphs & Systems.',
    badge: '300+ Problems Solved',
    icon: Code2,
    url: 'https://leetcode.com/u/Sam9798/',
    accent: '#06b6d4',
  },
  {
    title: 'AlgoUniversity Hall of Fame',
    handle: 'Mentee Inductee',
    detail: 'Selected as a mentee from 60,000+ applicants into the intensive AlgoUniversity Programming Camp.',
    badge: 'Top Mentee / 60k+ applicants',
    icon: Award,
    url: 'https://github.com/Samar-111',
    accent: '#10b981',
  },
  {
    title: 'Hackathons & Competitions',
    handle: '2× Adobe Hackathon',
    detail: 'Competed in 5+ Hackathons including two rounds of Adobe Hackathon engineering rapid prototypes.',
    badge: '5+ Hackathons Competitor',
    icon: Flame,
    url: 'https://github.com/Samar-111',
    accent: '#f43f5e',
  },
];

const credentials = [
  {
    title: 'GirlScript Summer of Code (GSSoC)',
    issuer: 'GirlScript Foundation',
    detail: 'Selected as Open Source Contributor & appointed as Campus Ambassador for GSSoC and Internshala student program.',
    badge: 'Open Source Leader',
    type: 'leadership',
  },
  {
    title: 'Microsoft Azure Fundamentals DP-900',
    issuer: 'Microsoft',
    detail: 'Cloud architecture, security postures, Azure governance, and scalable workload deployment.',
    badge: 'Cloud Certified',
    type: 'cert',
  },
  {
    title: 'MERN Full Stack Development',
    issuer: 'Ethnus',
    detail: 'Comprehensive React, Node.js, Express, MongoDB, and RESTful service engineering.',
    badge: 'Full Stack',
    type: 'cert',
  },
  {
    title: 'Applied Machine Learning in Python',
    issuer: 'University of Michigan',
    detail: 'Supervised & unsupervised learning models, Scikit-learn pipelines, and evaluation metrics.',
    badge: 'ML Certified',
    type: 'cert',
  },
  {
    title: 'Generative AI & Artificial Intelligence',
    issuer: 'Infosys Springboard',
    detail: 'Core LLM concepts, Prompt Engineering, foundational AI algorithms, and intelligent systems design.',
    badge: 'GenAI & AI',
    type: 'cert',
  },
];

export default function SpotlightSection() {
  return (
    <section id="spotlight" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-14">
          <div className="section-tag">
            <Trophy className="w-3.5 h-3.5 text-[#ffdb70]" />
            <span>Spotlight & Distinctions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Competitive Edge & <span className="text-gold-gradient">Credentials</span>
          </h2>
          <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
            Proven algorithmic problem-solving on Codeforces and LeetCode, hackathon prototypes, open-source leadership, and verified industry certifications.
          </p>
        </div>

        {/* CP & Distinctions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {cpDistinctions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.title}
                href={item.url}
                target={item.url.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="glass-card rounded-3xl p-6 flex flex-col justify-between group hover:border-[#ffdb70]/50 transition-all relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-[#ffdb70] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#ffdb70]/10 border border-[#ffdb70]/25 text-[#ffdb70] font-semibold">
                      {item.badge}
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
                  <span>View Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Verified Credentials & Leadership Gallery */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xl font-bold text-white tracking-tight">
              Verified Certifications & Leadership
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {credentials.map((c, idx) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="glass-card rounded-3xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#ffdb70] font-semibold">
                      {c.badge}
                    </span>
                    {c.type === 'leadership' ? (
                      <Users className="w-4 h-4 text-[#ffdb70] group-hover:scale-110 transition-transform" />
                    ) : (
                      <Award className="w-4 h-4 text-[#ffdb70] group-hover:scale-110 transition-transform" />
                    )}
                  </div>

                  <h4 className="text-base font-bold text-white mb-1 group-hover:text-[#ffdb70] transition-colors">
                    {c.title}
                  </h4>
                  <p className="text-xs font-mono text-[#ffdb70] mb-2 font-medium">
                    {c.issuer}
                  </p>
                  <p className="text-xs text-[#a1a1aa] leading-relaxed">
                    {c.detail}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#71717a]">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Credential
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
