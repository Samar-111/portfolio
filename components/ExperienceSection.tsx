'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, Sparkles, Building2 } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    role: 'MERN Stack Intern',
    company: 'Ethnus',
    location: 'Remote',
    period: 'May 2025 – Jul 2025',
    badge: 'Internship',
    highlights: [
      'Delivered RESTful backend services for core platform modules.',
      'Optimized MongoDB schemas and queries, improving query performance by 25% and enhancing database efficiency.',
      'Crafted 12+ responsive React interfaces across key application pages, enhancing user experience and rendering performance.',
      'Secured application endpoints through authentication and role-based access control (RBAC), managing user roles and permissions.',
    ],
  },
  {
    type: 'work',
    role: 'Virtual Internship Program',
    company: 'ServiceNow (ServiceNow University, AICTE & SmartBridge)',
    location: 'Remote',
    period: 'May 2026 – Jun 2026',
    badge: 'Platform Engineering',
    highlights: [
      'Applied ServiceNow administration concepts including user management, platform configuration, workflow automation, reporting, and dashboard creation.',
      'Explored Agentic AI capabilities and automated workflow development within the ServiceNow platform.',
      'Validated custom application logic using ServiceNow Automated Test Framework (ATF) configurations.',
    ],
  },
];

const education = {
  role: 'B.Tech in Computer Science (Artificial Intelligence & Machine Learning)',
  company: 'VIT Bhopal University',
  location: 'Bhopal, Madhya Pradesh, India',
  period: 'Aug 2023 – Aug 2027',
  cgpa: '8.69 / 10.00',
  highlights: [
    'Cumulative Grade Point Average (CGPA): 8.69 / 10.00.',
    'Advanced specialized focus in Natural Language Processing, Deep Learning, Distributed Systems, Data Structures & Algorithms, and DBMS.',
  ],
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-14">
          <div className="section-tag">
            <Briefcase className="w-3.5 h-3.5 text-[#ffdb70]" />
            <span>Career & Academics</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Work Experience & <span className="text-gold-gradient">Education</span>
          </h2>
          <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
            Professional engineering internships, automated workflow testing, and academic excellence in Artificial Intelligence & Machine Learning.
          </p>
        </div>

        {/* 2-Column Bento: Work Experience vs Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Work Experience (Left 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 pb-2">
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-[#ffdb70]">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Engineering Experience
              </h3>
            </div>

            <div className="relative border-l-2 border-white/10 ml-4 pl-6 sm:pl-8 space-y-8">
              {experiences.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Glowing Dot */}
                  <div className="absolute -left-[33px] sm:-left-[41px] top-2 w-4 h-4 rounded-full bg-[#ffdb70] shadow-[0_0_15px_rgba(255,219,112,0.6)] border-4 border-[#050507]" />

                  <div className="glass-card rounded-3xl p-6 sm:p-7 relative overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffdb70]/10 border border-[#ffdb70]/25 text-xs font-mono font-semibold text-[#ffdb70]">
                        <Calendar className="w-3 h-3" />
                        {item.period}
                      </span>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#9ba1a5]">
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white group-hover:text-[#ffdb70] transition-colors">
                      {item.role}
                    </h4>
                    <p className="text-xs font-mono text-[#ffdb70] mb-4">
                      {item.company} • <span className="text-[#71717a]">{item.location}</span>
                    </p>

                    <ul className="space-y-2.5">
                      {item.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="text-xs text-[#d4d4d8] flex items-start gap-2.5 leading-relaxed"
                        >
                          <span className="text-[#ffdb70] font-bold mt-0.5">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education & Academic Rigor (Right 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 pb-2">
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-[#ffdb70]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Academic Background
              </h3>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-3xl p-6 sm:p-7 space-y-5 border border-white/10"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffdb70]/10 border border-[#ffdb70]/25 text-xs font-mono font-semibold text-[#ffdb70]">
                  <Calendar className="w-3 h-3" />
                  {education.period}
                </span>

                <div className="p-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-mono text-xs font-bold">
                  CGPA: {education.cgpa}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-white leading-snug">
                  {education.role}
                </h4>
                <p className="text-xs font-mono text-[#ffdb70] mt-1 font-semibold">
                  {education.company}
                </p>
                <p className="text-[11px] font-mono text-[#71717a] mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {education.location}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0e1013] border border-white/5 space-y-2">
                <span className="text-[10px] font-mono uppercase text-[#71717a] font-semibold tracking-wider block">
                  Core Specializations
                </span>
                <p className="text-xs text-[#d4d4d8] leading-relaxed">
                  Advanced specialized coursework in Natural Language Processing, Deep Learning, Distributed Systems, Data Structures & Algorithms, and Database Management Systems.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="/resume.pdf"
                  download="Samar_Anand_Resume.pdf"
                  className="futuristic-outline-btn w-full py-3 rounded-2xl text-xs font-mono font-semibold flex items-center justify-center gap-2"
                >
                  <GraduationCap className="w-4 h-4 text-[#ffdb70]" />
                  <span>Verify Credentials on Resume (PDF)</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
