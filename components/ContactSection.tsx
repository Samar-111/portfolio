'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import ScrollHighlightText from './ScrollHighlightText';
import SlideArrowButton from './SlideArrowButton';

export default function ContactSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = (type: 'email' | 'phone') => {
    if (type === 'email') {
      navigator.clipboard.writeText('samaranand9798@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      navigator.clipboard.writeText('+919798169650');
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      window.location.href = `mailto:samaranand9798@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
        formData.name
      )}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`;
    }, 800);
  };

  return (
    <section
      id="contact"
      className="bg-[#0e0e0e] text-white rounded-t-[20px] pt-14 sm:pt-20 pb-8 border-b border-white/10 relative"
    >
      <div className="ref-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-12 items-center">
          {/* Left Content Column (Pure #0e0e0e Integration, GSAP Word Highlight Grey -> White) */}
          <div className="flex flex-col justify-between gap-10 py-4">
            <div className="space-y-6">
              <div className="ref-mono text-[11.5px] uppercase tracking-[0.08em] text-[#ff4d1f]">
                Connect &amp; Collaborate
              </div>

              <ScrollHighlightText
                as="h2"
                className="ref-h2 max-w-[13ch]"
                fromColor="#5c5a56"
                toColor="#ffffff"
                start="top 88%"
                end="bottom 54%"
                segments={[
                  { text: 'Your next system starts with' },
                  { text: 'one short email.', accent: true },
                ]}
              />

              <ScrollHighlightText
                as="p"
                className="text-[16px] sm:text-[18px] leading-[1.55] max-w-xl"
                fromColor="#5c5a56"
                toColor="#ffffff"
                start="top 90%"
                end="bottom 62%"
                segments={[
                  {
                    text: 'Open to Software Engineering, AI/ML Engineer, Generative AI, and Full-Stack roles. Reach out directly for opportunities, collaborations, or technical discussions.',
                  },
                ]}
              />
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <SlideArrowButton
                  label="Write to me"
                  onClick={() => {
                    setSubmitted(false);
                    setModalOpen(true);
                  }}
                  variant="accent"
                  cursorLabel="Email"
                />

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy('email')}
                    className="h-[46px] px-4 rounded-full border border-white/20 text-[12.5px] ref-mono text-white/85 hover:border-white hover:text-white inline-flex items-center gap-2 transition-colors"
                    title="Copy samaranand9798@gmail.com"
                  >
                    <span>samaranand9798@gmail.com</span>
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-[#22c55e]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-60" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('phone')}
                    className="h-[46px] px-4 rounded-full border border-white/20 text-[12.5px] ref-mono text-white/85 hover:border-white hover:text-white inline-flex items-center gap-2 transition-colors"
                    title="Copy +91-9798169650"
                  >
                    <span>+91-9798169650</span>
                    {copiedPhone ? (
                      <Check className="w-3.5 h-3.5 text-[#22c55e]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-60" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[13px] text-white/90">
                  <span className="live-dot" />
                  <span>Available for SDE &amp; AI roles · 2027 Grad</span>
                </div>

                <div className="flex items-center gap-4 ref-mono text-[12px] text-white/65">
                  <a
                    href="https://github.com/Samar-111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white inline-flex items-center gap-0.5"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/samar-anand-a87642287/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white inline-flex items-center gap-0.5"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href="https://leetcode.com/u/Sam9798/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white inline-flex items-center gap-0.5"
                  >
                    <span>LeetCode</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Bottom Photograph: Original Black-Background Studio Portrait Blended Seamlessly (Zero Circle, Zero Card, Zero Border, Zero Anime Filter!) */}
          <div className="flex items-end justify-center lg:justify-end">
            <img
              src="/avatar.jpg"
              alt="Samar Anand"
              className="w-full max-w-[490px] h-auto object-contain block select-none"
              style={{
                maskImage: 'radial-gradient(ellipse 92% 92% at 50% 48%, black 60%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 92% 92% at 50% 48%, black 60%, transparent 100%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Direct Message Composer Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[160] flex items-center justify-center p-4 bg-[#0e0e0e]/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 0.72, 0.12, 1] }}
              className="bg-white text-[#0e0e0e] border border-black/15 rounded-[20px] p-6 sm:p-9 max-w-lg w-full relative shadow-[0_32px_80px_rgba(14,14,14,0.28)]"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full border border-black/15 flex items-center justify-center text-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-white transition-colors"
                aria-label="Close message composer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-1 mb-6 pr-10">
                <div className="ref-mono text-[11px] uppercase text-[#ff4d1f]">Direct Inquiry</div>
                <h3 className="text-[28px] font-semibold tracking-[-0.04em] leading-tight">
                  Write to Samar Anand
                </h3>
                <p className="text-[13.5px] text-[#6e6a63]">
                  Sends directly to{' '}
                  <span className="text-[#0e0e0e] font-medium">samaranand9798@gmail.com</span>
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-[14px] bg-[#f4f2ee] border border-black/10 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-[#22c55e] text-white flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="text-[18px] font-semibold">Mail Client Ready</h4>
                  <p className="text-[13.5px] text-[#6e6a63]">
                    Opening your email client addressed to samaranand9798@gmail.com.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block ref-mono text-[11px] uppercase text-[#6e6a63] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#f4f2ee] border border-black/10 text-[14px] text-[#0e0e0e] placeholder-[#6e6a63] focus:outline-none focus:border-[#0e0e0e]"
                    />
                  </div>

                  <div>
                    <label className="block ref-mono text-[11px] uppercase text-[#6e6a63] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#f4f2ee] border border-black/10 text-[14px] text-[#0e0e0e] placeholder-[#6e6a63] focus:outline-none focus:border-[#0e0e0e]"
                    />
                  </div>

                  <div>
                    <label className="block ref-mono text-[11px] uppercase text-[#6e6a63] mb-1.5">
                      Message &amp; Scope
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about the engineering role, project, or collaboration..."
                      className="w-full px-4 py-3 rounded-[12px] bg-[#f4f2ee] border border-black/10 text-[14px] text-[#0e0e0e] placeholder-[#6e6a63] focus:outline-none focus:border-[#0e0e0e]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4">
                    <SlideArrowButton label="Send message" type="submit" variant="accent" />
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="ref-ul text-[13px] font-medium text-[#6e6a63]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
