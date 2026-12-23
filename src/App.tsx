import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceEducation } from './components/ExperienceEducation';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { PROFILE } from './data/portfolioData';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#07090D] bg-grid-pattern text-slate-100">
      <div className="print:hidden">
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <ProjectsShowcase />
          <SkillsSection />
          <ExperienceEducation />
          <CertificationsSection />
          <ContactSection />
        </main>
        <footer className="border-t border-white/8 bg-[#05070A] py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6">
            <p className="font-mono">
              © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript & Tailwind CSS.
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="transition hover:text-emerald-300"
              >
                Resume View
              </button>
              <a href="#top" className="transition hover:text-emerald-300">
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
