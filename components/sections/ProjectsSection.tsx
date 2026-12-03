'use client';

import { useMemo, useState } from 'react';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal, StaggerReveal, StaggerItem } from '@/components/ui/ScrollReveal';
import { projectFilters, projects } from '@/data/projectData';
import { h1 } from 'framer-motion/client';

export function ProjectsSection() {
  const [activeFilterId, setActiveFilterId] = useState<string>('all');

  const visibleProjects = useMemo(
    () =>
      activeFilterId === 'all' ? projects : projects.filter((project) => project.techStackIds.includes(activeFilterId)),
    [activeFilterId],
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="page-container py-24">
      <ScrollReveal>
        <SectionHeading id="projects-title" title="Projects" note="// stuff i actually built" />
      </ScrollReveal>

      {/* Filter Tabs */}
      <ScrollReveal delay={0.1}>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-ink/20 pb-4">
          <select
            id="project-filter"
            value={activeFilterId}
            onChange={(e) => setActiveFilterId(e.target.value)}
            className="border border-ink bg-paper px-4 py-1.5 font-mono text-mono-tag text-ink outline-none transition-colors hover:bg-card focus:ring-2 focus:ring-ink/20"
          >
            {projectFilters.map((filter) => (
              <option className="flex items-center" key={filter.id} value={filter.id}>
                {filter.icon && <img src={filter.icon} alt="" className="h-4 w-4 object-contain rounded-full" />}
                {filter.label}
              </option>
            ))}
          </select>

          <span className="font-hand text-hand-note text-red-500/90 -rotate-1">// Let's see my work ✦</span>
        </div>
      </ScrollReveal>

      <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8 md:grid-cols-3" staggerDelay={0.07}>
        {visibleProjects.map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerReveal>
    </section>
  );
}
