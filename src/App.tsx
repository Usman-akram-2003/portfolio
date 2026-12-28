import { useState } from 'react';
import type { AppProject } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { CraftAndAbout } from './components/CraftAndAbout';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';

export function App() {
  const [selectedProject, setSelectedProject] = useState<AppProject | null>(null);
  const [modalInitialPart, setModalInitialPart] = useState<string | undefined>(undefined);

  const handleSelectProject = (project: AppProject, initialPart?: string) => {
    setSelectedProject(project);
    setModalInitialPart(initialPart);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F]">
      <Navbar />
      <main>
        <Hero />
        <WorkSection onSelectProject={handleSelectProject} />
        <CraftAndAbout />
        <ContactSection />
      </main>
      <ProjectModal
        project={selectedProject}
        initialPart={modalInitialPart}
        onClose={() => {
          setSelectedProject(null);
          setModalInitialPart(undefined);
        }}
      />
    </div>
  );
}

export default App;
