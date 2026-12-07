'use client';

import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  Building2,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const experiences = [
  {
    role: 'Virtual Internship Program',
    company: 'ServiceNow (ServiceNow University, AICTE & SmartBridge)',
    location: 'Remote',
    period: 'May 2026 – Jun 2026',
    year: '2026',
    tag: 'Platform & Agentic AI',
    highlights: [
      'Applied ServiceNow administration concepts including user management, platform configuration, workflow automation, reporting, and dashboard creation.',
      'Explored Agentic AI capabilities and automated workflow development within the ServiceNow platform.',
      'Validated custom application logic using ServiceNow Automated Test Framework (ATF) configurations.',
    ],
  },
  {
    role: 'MERN Stack Intern',
    company: 'Ethnus',
    location: 'Remote',
    period: 'May 2025 – Jul 2025',
    year: '2025',
    tag: 'Full Stack Engineering',
    highlights: [
      'Delivered RESTful backend services for core platform modules.',
      'Optimized MongoDB schemas and queries, improving query performance by 25% and enhancing database efficiency.',
      'Crafted 12+ responsive React interfaces across key application pages, enhancing user experience and rendering performance.',
      'Secured application endpoints through authentication and role-based access control (RBAC), managing user roles and permissions.',
    ],
  },
];

const education = {
  role: 'B.Tech in Computer Science (Artificial Intelligence & Machine Learning)',
  company: 'VIT Bhopal University',
  location: 'Bhopal, Madhya Pradesh, India',
  period: 'Aug 2023 – Aug 2027',
  year: '2023 – 2027',
  cgpa: '8.69 / 10.00',
  highlights: [
    'Cumulative Grade Point Average (CGPA): 8.69 / 10.00.',
    'Advanced specialized focus in Natural Language Processing, Deep Learning, Distributed Systems, Data Structures & Algorithms, and DBMS.',
  ],
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="space-y-3 mb-16">
            <div className="section-tag">
              <Briefcase className="w-3.5 h-3.5 text-[#ffdb70]" />
              <span>Career Journey</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
              Experience & <span className="text-gold-gradient">Education</span>
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
              Hands-on software engineering internships, automated testing workflows, and rigorous academic study in artificial intelligence and distributed systems.
            </p>
          </div>
        </ScrollReveal>

        {/* Editorial Journey Timeline Cards */}
        <div className="space-y-8">
          {experiences.map((item, idx) => (
            <ScrollReveal
              key={idx}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              distance={35}
              delay={0.1 + idx * 0.08}
            >
              <div className="glass-card rounded-[32px] p-6 sm:p-10 border border-white/10 group hover:border-[#ffdb70]/50 hover:shadow-[0_20px_50px_-15px_rgba(255,219,112,0.15)] transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Meta Column: Prominent Date & Company */}
                  <div className="lg:col-span-4 space-y-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffdb70]/10 border border-[#ffdb70]/25 text-xs font-mono font-bold text-[#ffdb70]">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>

                    <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight pt-1">
                      {item.company}
                    </h4>

                    <p className="text-xs font-mono text-[#71717a] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location}</span>
                    </p>

                    <span className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#9ba1a5]">
                      {item.tag}
                    </span>
                  </div>

                  {/* Right Content Column: Role & High-Impact Bullets */}
                  <div className="lg:col-span-8 space-y-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#ffdb70] transition-colors">
                      {item.role}
                    </h3>

                    <ul className="space-y-3">
                      {item.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="text-xs sm:text-sm text-[#d4d4d8] flex items-start gap-3 leading-relaxed"
                        >
                          <span className="text-[#ffdb70] font-bold mt-1">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}

          {/* Education Spotlight Card */}
          <ScrollReveal direction="pop" distance={30} delay={0.2}>
            <div className="glass-card rounded-[32px] p-6 sm:p-10 border border-white/10 group hover:border-[#ffdb70]/50 hover:shadow-[0_20px_50px_-15px_rgba(255,219,112,0.15)] transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Meta Column */}
                <div className="lg:col-span-4 space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono font-bold text-emerald-400">
                    <GraduationCap className="w-3.5 h-3.5" />
                    {education.period}
                  </span>

                  <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight pt-1">
                    {education.company}
                  </h4>

                  <p className="text-xs font-mono text-[#71717a] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{education.location}</span>
                  </p>

                  <div className="inline-block text-xs font-mono font-bold text-[#ffdb70] px-3 py-1 rounded-full bg-[#ffdb70]/10 border border-[#ffdb70]/25">
                    CGPA: {education.cgpa}
                  </div>
                </div>

                {/* Right Content Column */}
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#ffdb70] transition-colors">
                    {education.role}
                  </h3>

                  <ul className="space-y-3">
                    {education.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-[#d4d4d8] flex items-start gap-3 leading-relaxed"
                      >
                        <span className="text-[#ffdb70] font-bold mt-1">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <a
                      href="/resume.pdf"
                      download="Samar_Anand_Resume.pdf"
                      className="futuristic-outline-btn px-5 py-2.5 rounded-full text-xs font-mono font-semibold inline-flex items-center gap-2"
                    >
                      <GraduationCap className="w-4 h-4 text-[#ffdb70]" />
                      <span>View Academic Credentials on Resume</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
