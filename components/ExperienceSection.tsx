'use client';

import SlideArrowButton from './SlideArrowButton';
import ScrollHighlightText from './ScrollHighlightText';

const experiences = [
  {
    kicker: 'May – Jun 2026',
    role: 'Virtual Internship Program, ServiceNow',
    meta: 'ServiceNow University, AICTE & SmartBridge · Remote',
    desc: 'Applied ServiceNow administration, workflow automation, Agentic AI capabilities, and Automated Test Framework (ATF) validation across custom application logic.',
  },
  {
    kicker: 'May – Jul 2025',
    role: 'MERN Stack Intern, Ethnus',
    meta: 'Full Stack Engineering · Remote',
    desc: 'Delivered RESTful backend services, optimized MongoDB queries by 25%, built 12+ responsive React UIs, and implemented JWT + RBAC endpoint security.',
  },
  {
    kicker: '2023 – 2027',
    role: 'B.Tech CS (AI & ML), VIT Bhopal University',
    meta: 'CGPA: 8.69 / 10.00 · Bhopal, MP, India',
    desc: 'Focused on Natural Language Processing, Deep Learning, Distributed Systems, Data Structures & Algorithms, and Database Management Systems.',
  },
];

const tools = [
  'Next.js 15',
  'TypeScript',
  'React 18',
  'Node.js',
  'Express.js',
  'FastAPI',
  'LangGraph',
  'TF-IDF',
  'Ollama',
  'Socket.io',
  'MongoDB',
  'PostgreSQL',
  'SQLite',
  'Prisma ORM',
  'C++',
  'Python',
  'Docker',
  'AWS',
  'Azure DP-900',
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-[var(--sec)] relative">
      <div className="ref-wrap">
        {/* Section Header (.shead) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <h2 className="ref-h2 text-[#0e0e0e]">Experience &amp; résumé</h2>

          <div className="md:text-right max-w-md">
            <p className="text-[14.5px] text-[#2a2927] leading-relaxed">
              The short version: internships, academic engineering at VIT Bhopal, and core tools.
            </p>
          </div>
        </div>

        {/* 2-Column Split (.cv-in: 5fr 7fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-8 lg:gap-12 items-start">
          {/* Left Dark CTA Card (.cv-card) */}
          <div className="rounded-[20px] bg-[#0e0e0e] text-white p-7 sm:p-10 flex flex-col justify-between gap-8 shadow-[0_24px_60px_rgba(14,14,14,0.16)]">
            <div className="space-y-4">
              <div className="ref-mono text-[12px] text-white/60">Samar Anand</div>
              <ScrollHighlightText
                as="h3"
                className="text-[28px] sm:text-[34px] font-medium tracking-[-0.04em] leading-[1.1]"
                fromColor="#5c5a56"
                toColor="#ffffff"
                start="top 88%"
                end="bottom 54%"
                segments={[
                  {
                    text: 'AI & Full Stack Engineer, building multi-agent pipelines and resilient web platforms end to end.',
                  },
                ]}
              />
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-5">
                <SlideArrowButton
                  label="Download CV"
                  href="/resume.pdf"
                  download="Samar_Anand_Resume.pdf"
                  variant="accent"
                  cursorLabel="PDF"
                />

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-ul text-[13.5px] font-medium text-white"
                >
                  View in browser
                </a>
              </div>

              <div className="pt-5 border-t border-white/15 ref-mono text-[11.5px] text-white/55">
                PDF · B.Tech CS (AI &amp; ML) · CGPA 8.69 / 10.00 · VIT Bhopal
              </div>
            </div>
          </div>

          {/* Right Definition List (.cv-list) */}
          <dl className="border-t-[1.5px] border-[#0e0e0e] divide-y divide-black/10">
            {experiences.map((item) => (
              <div
                key={item.role}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-2 sm:gap-6 items-start"
              >
                <dt className="ref-mono text-[12px] text-[#6e6a63] pt-1">{item.kicker}</dt>
                <dd className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-[18px] sm:text-[20px] font-semibold tracking-tight text-[#0e0e0e]">
                      {item.role}
                    </h4>
                  </div>
                  <div className="ref-mono text-[11.5px] text-[#ff4d1f]">{item.meta}</div>
                  <ScrollHighlightText
                    as="p"
                    className="text-[14px] leading-relaxed pt-1"
                    fromColor="#a19c94"
                    toColor="#0e0e0e"
                    start="top 90%"
                    end="bottom 64%"
                    segments={[{ text: item.desc }]}
                  />
                </dd>
              </div>
            ))}

            {/* Tools Row */}
            <div className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-3 sm:gap-6 items-start">
              <dt className="ref-mono text-[12px] text-[#6e6a63] pt-1.5">Toolkit</dt>
              <dd className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-[12.5px] font-medium text-[#0e0e0e]"
                  >
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
