import BackgroundCanvas from '@/components/BackgroundCanvas';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PortfolioSection from '@/components/PortfolioSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import SpotlightSection from '@/components/SpotlightSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050507] text-white selection:bg-[#ffdb70]/20 selection:text-white overflow-hidden">
      {/* Background Interactive Canvas & Grid Pattern */}
      <BackgroundCanvas />
      <div className="fixed inset-0 bg-dot-pattern opacity-40 pointer-events-none z-0" />

      {/* Floating Island Navigation Dock */}
      <Navbar />

      {/* Main Page Flow */}
      <div className="relative z-10">
        <HeroSection />
        <PortfolioSection />
        <ExperienceSection />
        <SkillsSection />
        <SpotlightSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
