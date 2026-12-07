import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import IntroSection from '@/components/IntroSection';
import PortfolioSection from '@/components/PortfolioSection';
import SkillsSection from '@/components/SkillsSection';
import SpotlightSection from '@/components/SpotlightSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />

      <main className="relative bg-[#f4f2ee] text-[#0e0e0e]">
        <HeroSection />
        <IntroSection />
        <PortfolioSection />
        <SkillsSection />
        <SpotlightSection />
        <AboutSection />
        <ExperienceSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
