'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Copy,
  Sparkles,
  Github,
  Linkedin,
  Code2,
  Trophy,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      window.location.href = `mailto:samaranand9798@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
        formData.name
      )}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`;
    }, 1000);
  };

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

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-[#ffdb70]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="space-y-3 mb-14">
          <div className="section-tag">
            <Mail className="w-3.5 h-3.5 text-[#ffdb70]" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something <span className="text-gold-gradient">Extraordinary</span>
          </h2>
          <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
            Interested in collaborating on AI agents, distributed software architecture, or exploring full-time and internship engineering opportunities? Let's connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold text-white tracking-tight mb-2">
              Direct Contact Channels
            </h3>

            {/* Email Card */}
            <div className="glass-card p-5 rounded-3xl flex items-center justify-between group">
              <div className="flex items-center gap-3.5 overflow-hidden">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-[#ffdb70] group-hover:scale-110 transition-transform shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <p className="text-[10px] font-mono text-[#71717a] uppercase tracking-wider font-semibold">
                    EMAIL ADDRESS
                  </p>
                  <p className="text-sm font-bold text-white font-mono truncate">
                    samaranand9798@gmail.com
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleCopy('email')}
                className="p-2 text-[#71717a] hover:text-[#ffdb70] transition-colors shrink-0"
                title="Copy Email Address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-card p-5 rounded-3xl flex items-center justify-between group">
              <div className="flex items-center gap-3.5 overflow-hidden">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-[#ffdb70] group-hover:scale-110 transition-transform shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <p className="text-[10px] font-mono text-[#71717a] uppercase tracking-wider font-semibold">
                    PHONE NUMBER
                  </p>
                  <p className="text-sm font-bold text-white font-mono truncate">
                    +91-9798169650
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleCopy('phone')}
                className="p-2 text-[#71717a] hover:text-[#ffdb70] transition-colors shrink-0"
                title="Copy Phone Number"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location Card */}
            <div className="glass-card p-5 rounded-3xl flex items-center gap-3.5 group">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-[#ffdb70] group-hover:scale-110 transition-transform shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-[#71717a] uppercase tracking-wider font-semibold">
                  LOCATION & UNIVERSITY
                </p>
                <p className="text-sm font-bold text-white">
                  Madhya Pradesh, India • VIT Bhopal
                </p>
              </div>
            </div>

            {/* Social Grid */}
            <div className="pt-2">
              <p className="text-xs font-mono text-[#71717a] mb-3">Professional Profiles:</p>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="https://github.com/Samar-111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#121418] border border-white/5 hover:border-[#ffdb70]/40 flex items-center justify-between text-xs font-mono text-[#d4d4d8] hover:text-white transition-all group"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-[#ffdb70]" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <a
                  href="https://www.linkedin.com/in/samar-anand-a87642287/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#121418] border border-white/5 hover:border-[#ffdb70]/40 flex items-center justify-between text-xs font-mono text-[#d4d4d8] hover:text-white transition-all group"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-[#ffdb70]" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <a
                  href="https://leetcode.com/u/Sam9798/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#121418] border border-white/5 hover:border-[#ffdb70]/40 flex items-center justify-between text-xs font-mono text-[#d4d4d8] hover:text-white transition-all group"
                >
                  <span className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-[#ffdb70]" />
                    <span>LeetCode</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <a
                  href="https://codeforces.com/profile/Samar__009"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#121418] border border-white/5 hover:border-[#ffdb70]/40 flex items-center justify-between text-xs font-mono text-[#d4d4d8] hover:text-white transition-all group"
                >
                  <span className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-[#ffdb70]" />
                    <span>Codeforces</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Message Form (Right 7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <span>Send a Direct Message</span>
                <Sparkles className="w-4 h-4 text-[#ffdb70]" />
              </h3>
              <p className="text-xs text-[#a1a1aa] mb-6">
                Fill in the details below to dispatch your message directly to Samar Anand's primary inbox.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                  <Check className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="text-lg font-bold text-white">Transmission Prepared</h4>
                  <p className="text-xs text-[#d4d4d8] max-w-md mx-auto leading-relaxed">
                    Opening your default mail client to dispatch your transmission directly to <strong className="text-white">samaranand9798@gmail.com</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                  <div>
                    <label className="block text-[11px] font-mono text-[#71717a] uppercase mb-1.5 font-semibold">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#0d0f13] border border-white/10 text-white placeholder-[#71717a] focus:outline-none focus:border-[#ffdb70] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-[#71717a] uppercase mb-1.5 font-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#0d0f13] border border-white/10 text-white placeholder-[#71717a] focus:outline-none focus:border-[#ffdb70] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-[#71717a] uppercase mb-1.5 font-semibold">
                      Message & Details
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project, engineering role, or collaboration scope..."
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#0d0f13] border border-white/10 text-white placeholder-[#71717a] focus:outline-none focus:border-[#ffdb70] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="futuristic-btn w-full py-4 rounded-2xl flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(255,219,112,0.3)] text-xs font-mono font-bold"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Samar</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
