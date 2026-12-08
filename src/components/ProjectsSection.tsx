import { useRef, useState } from 'react';
import { ProjectItem } from '../data/portfolio';
import { ProjectCarousel } from './ProjectCarousel';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';
import TextType from './TextType';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenDetail = (
    project: ProjectItem,
    triggerEl: HTMLButtonElement | null,
  ) => {
    triggerButtonRef.current = triggerEl;
    setSelectedProject(project);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      triggerButtonRef.current?.focus();
    });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <Reveal>
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl"
            >
              <TextType as="span" text="Projects" startOnVisible showCursor={false} typingSpeed={70} />
            </h2>
          </Reveal>
        </div>

      </div>

      {projects.length > 0 ? (
        <Reveal className="mt-10">
          <ProjectCarousel
            projects={projects}
            onOpenDetail={handleOpenDetail}
          />
        </Reveal>
      ) : null}

      <ProjectModal project={selectedProject} onClose={handleCloseDetail} />
    </section>
  );
}
