/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutEducationSection } from './components/AboutEducationSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceAchievementsSection } from './components/ExperienceAchievementsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#12203B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#12203B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceAchievementsSection />
        <ResumeSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
