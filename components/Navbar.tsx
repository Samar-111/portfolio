'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  FolderGit2,
  Briefcase,
  Cpu,
  Award,
  Mail,
  FileDown,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home', icon: Home, href: '#home' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, href: '#projects' },
  { id: 'experience', label: 'Experience', icon: Briefcase, href: '#experience' },
  { id: 'skills', label: 'Skills', icon: Cpu, href: '#skills' },
  { id: 'spotlight', label: 'Spotlight', icon: Award, href: '#spotlight' },
  { id: 'contact', label: 'Contact', icon: Mail, href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#181a20] to-[#111215] border border-white/10 flex items-center justify-center shadow-lg group-hover:border-[#ffdb70]/60 transition-all">
                <span className="font-mono text-sm font-extrabold text-white group-hover:text-[#ffdb70] transition-colors">
                  SA
                </span>
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-sm font-bold tracking-tight text-white group-hover:text-[#ffdb70] transition-colors">
                  Samar Anand
                </span>
                <span className="text-[10px] font-mono text-[#9ba1a5]">
                  AI & Full Stack Engineer
                </span>
              </div>
            </a>

            {/* Desktop Floating Island Dock (Inspired by Sujit Pradhan) */}
            <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#101216]/85 border border-white/10 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 flex items-center gap-1.5 ${
                      isActive
                        ? 'text-[#0c0d10] font-bold'
                        : 'text-[#9ba1a5] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeDockIndicator"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ffdb70] to-[#ffc93e] shadow-[0_0_15px_rgba(255,219,112,0.4)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Right actions: Resume download button & Mobile Menu trigger */}
            <div className="flex items-center gap-3">
              <a
                href="/resume.pdf"
                download="Samar_Anand_Resume.pdf"
                className="futuristic-btn px-4 py-2 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 shadow-[0_4px_20px_rgba(255,219,112,0.25)] hover:scale-105 active:scale-95 transition-transform"
                title="Download Samar Anand's Updated Resume"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Resume</span>
                <span className="text-[10px] opacity-75 font-normal">PDF</span>
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl bg-[#14161a] border border-white/10 text-[#d6d6d6] hover:text-white hover:border-[#ffdb70]/40 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden p-5 rounded-3xl bg-[#0f1115]/95 border border-white/10 backdrop-blur-2xl shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2 mb-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`p-3 rounded-2xl flex items-center gap-2.5 text-xs font-mono transition-all ${
                      isActive
                        ? 'bg-[#ffdb70] text-[#0c0d10] font-bold shadow-md'
                        : 'bg-white/5 text-[#d6d6d6] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            <a
              href="/resume.pdf"
              download="Samar_Anand_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="futuristic-btn w-full py-3 rounded-2xl text-xs font-mono font-bold flex items-center justify-center gap-2"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Full Resume (PDF)</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
