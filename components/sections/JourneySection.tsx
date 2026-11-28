'use client';

import { useState } from 'react';
import { Award, BriefcaseBusiness, ChevronDown, ChevronRight, GraduationCap, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { experienceItems, type ExperienceCategory } from '@/data/portfolioData';
import { cn } from '@/lib/cn';

const iconByCategory: Record<ExperienceCategory, LucideIcon> = {
  EDUCATION: GraduationCap,
  CAREER: BriefcaseBusiness,
  AWARD: Award,
};

export function JourneySection() {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  function handleToggleItem(itemId: string) {
    setExpandedIds((currentIds) =>
      currentIds.includes(itemId) ? currentIds.filter((id) => id !== itemId) : [...currentIds, itemId],
    );
  }

  return (
    <section id="journey" aria-labelledby="journey-title" className="page-container py-24">
      <SectionHeading id="journey-title" title="The Journey" note="// school, work and everything in between" />

      <ol className="relative ml-2 space-y-8 border-l-2 border-ink pl-8 sm:ml-3 sm:pl-10">
        {experienceItems.map((item) => {
          const isExpanded = expandedIds.includes(item.id);
          const drawerId = `journey-drawer-${item.id}`;
          const CategoryIcon = iconByCategory[item.category];

          return (
            <li key={item.id} className="group relative">
              <span
                role="img"
                aria-label={`${item.category.toLowerCase()} timeline entry`}
                className="absolute -left-[3rem] top-4 flex h-7 w-7 items-center justify-center border border-ink bg-paper text-ink shadow-crisp-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-pen sm:-left-[3.5rem]"
              >
                <CategoryIcon className="h-4 w-4" aria-hidden="true" />
              </span>
              <article className="border border-ink bg-card p-5 shadow-crisp-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-crisp sm:p-6">
                <p className="font-mono text-mono-tag text-ink-soft">{item.period}</p>
                <h3 className="mt-3 font-sans text-subtitle text-ink transition-colors group-hover:text-pen">
                  {item.title}
                </h3>
                <p className="font-sans text-body-sm text-ink-soft">{item.organization}</p>
                <p className="mt-3 max-w-160 font-sans text-body-sm text-ink">{item.summary}</p>

                <div
                  id={drawerId}
                  inert={!isExpanded}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300',
                    isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <ul className="mt-4 space-y-2 border-t border-dashed border-ink pt-4">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex gap-3 font-sans text-body-sm text-ink-soft">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-pen" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={drawerId}
                  onClick={() => handleToggleItem(item.id)}
                  className="mt-4 cursor-pointer font-mono text-mono-tag text-ink underline underline-offset-4 transition-colors hover:text-pen"
                >
                  <div className="flex gap-2">
                    {isExpanded ? 'View less' : 'View more'}
                    {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </div>
                </button>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
