import { useState } from 'react';
import { BrandLogoProvider } from './components/BrandMark';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactAndFooter, type ServiceChoice } from './components/ContactAndFooter';
import { HeroSection } from './components/HeroSection';
import { LogoEditorModal } from './components/LogoEditorModal';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { StudioAndTeamSection } from './components/StudioAndTeamSection';
import { WorkSection } from './components/WorkSection';
import { PROJECTS, type ProjectItem } from './data/krowtechData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [logoEditorOpen, setLogoEditorOpen] = useState(false);
  const [preferredService, setPreferredService] = useState<ServiceChoice>('Web Development');
  const [prefillNote, setPrefillNote] = useState('');

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      document.getElementById('inquiry-name')?.focus({ preventScroll: true });
    }, 450);
  };

  const handleNavigateModal = (direction: 'prev' | 'next') => {
    if (!selectedProject) {
      return;
    }
    const currentIndex = PROJECTS.findIndex((item) => item.id === selectedProject.id);
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % PROJECTS.length
        : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  const handleDiscussSimilar = (project: ProjectItem) => {
    setPreferredService(project.primaryService);
    setPrefillNote(`Interested in a project similar to "${project.title}" (${project.category}).`);
    setSelectedProject(null);
    window.setTimeout(() => {
      scrollToContact();
    }, 80);
  };

  return (
    <BrandLogoProvider>
      <div className="min-h-screen bg-[#08090a] text-[#f2f3f5]">
        <Navbar onStartProject={scrollToContact} />

        <main id="main-content">
          <HeroSection
            onStartProject={scrollToContact}
            onInspectProject={setSelectedProject}
          />
          <WorkSection onSelectProject={setSelectedProject} />
          <ServicesSection />
          <StudioAndTeamSection />
          <ContactAndFooter
            preferredService={preferredService}
            prefillNote={prefillNote}
            onOpenLogoEditor={() => setLogoEditorOpen(true)}
          />
        </main>

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={handleNavigateModal}
          onDiscussSimilar={handleDiscussSimilar}
        />

        <LogoEditorModal
          open={logoEditorOpen}
          onClose={() => setLogoEditorOpen(false)}
        />
      </div>
    </BrandLogoProvider>
  );
}
