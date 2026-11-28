'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, CodeXml, Globe } from 'lucide-react';
import { getTechSkills } from '@/data/portfolioData';
import { Tape } from '@/components/ui/Tape';
import { useRouter } from 'next/navigation';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const techList = getTechSkills(project.techStackIds);

  const router = useRouter();

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden border-2 border-ink bg-card shadow-crisp-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <div>
        <div className="relative">
          <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-1" />

          <div className="relative aspect-video overflow-hidden border border-ink/40 bg-paper shadow-sm">
            <Image
              onClick={() => router.push(`/projects/${project.slug}`)}
              src={project.thumbnail}
              alt={`${project.title} preview`}
              width={800}
              height={450}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102 cursor-pointer"
            />
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <h3 className="font-hand text-2xl font-bold tracking-wide text-red-600">{project.title}</h3>

          <p className="mt-2 line-clamp-2 font-sans text-body-sm leading-relaxed text-ink">
            {project.tagline || project.summary}
          </p>

          <ul
            aria-label={`${project.title} technology stack`}
            className="mt-3 flex flex-wrap items-center -space-x-0.5"
          >
            {techList.map((tech) => (
              <li key={tech.id} title={tech.name}>
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="h-5 w-5 object-contain border border-gray-200 p-0.5 rounded-full"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-dashed border-ink/20 bg-paper/30 px-4 py-3 sm:px-5">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 border border-ink bg-ink px-3 py-1.5 font-mono text-mono-tag text-paper shadow-sm transition-transform hover:-translate-y-0.5"
        >
          <span>details</span>
          <span>
            <ChevronRight size={16} />
          </span>
        </Link>

        <div className="inline-flex gap-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex group items-center gap-1 font-mono text-mono-tag text-ink-soft underline underline-offset-4 hover:text-ink"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                alt="github-svg"
                className="w-4 h-4 object-contain"
              />
            </a>
          ) : (
            <span className="font-mono text-[11px] text-ink-soft/60">private release</span>
          )}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex group items-center gap-1 font-mono text-mono-tag text-ink-soft underline underline-offset-4 hover:text-ink"
            >
              <Globe size={16} className="group-hover:scale-105" />
            </a>
          ) : (
            <span className="font-mono text-[11px] text-ink-soft/60">private release</span>
          )}
        </div>
      </div>
    </article>
  );
}
