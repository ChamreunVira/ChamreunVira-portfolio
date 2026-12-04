import { DeveloperIllustration } from '@/components/ui/DeveloperIllustration';
import { ScrollReveal, StaggerReveal, StaggerItem } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tape } from '../ui/Tape';

const experienceHighlights = [
  { label: 'FULL STACK', detail: 'Next.js and React interfaces with Laravel, Spring Boot, and Express APIs' },
  { label: 'PRODUCTS', detail: 'Ecommerce carts, checkout, order management, KHQR, and cash on delivery' },
  { label: 'ENGINEERING', detail: 'JWT, role-based access, OAuth 2.0, PostgreSQL, MongoDB, and AWS' },
];

export function ProfessionalSection() {
  return (
    <section id="professional" aria-labelledby="professional-title" className="page-container py-24">
      <ScrollReveal>
        <SectionHeading id="professional-title" title="Professional" note="// what i do" />
      </ScrollReveal>

      <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-12">
        <div>
          <ScrollReveal delay={0.1}>
            <p className="max-w-140 font-sans text-body text-ink-soft">
              I'm a third-year Computer Science student at the Royal University of Phnom Penh (RUPP) and a full-stack
              developer passionate about building practical software solutions.
            </p>

            <p className="mt-4 max-w-140 font-sans text-body text-ink-soft">
              I enjoy solving real-world problems, designing reliable systems, and creating user-friendly applications.
              I'm continuously learning, improving my engineering skills, and turning ideas into working products.
            </p>

            <a
              href="/images/ChamreunVira_Software_Developer_Intern.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex border-b border-ink pb-1 font-mono text-mono-tag text-ink transition-colors hover:border-pen hover:text-pen focus-visible:text-pen"
            >
              View résumé{' '}
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </a>
          </ScrollReveal>

          {/* <StaggerReveal className="mt-10 border-t border-ink" staggerDelay={0.1} threshold={0.1}>
            {experienceHighlights.map(({ label, detail }, index) => (
              <StaggerItem key={label}>
                <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-ink/25 py-4">
                  <span className="font-mono text-mono-tag text-pen">
                    0{index + 1} / {label}
                  </span>
                  <span className="font-sans text-body-sm text-ink-soft">{detail}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal> */}
        </div>

        <ScrollReveal delay={0.2}>
          <figure className="relatives bg-paper p-4 shadow-[6px_6px_0_0] shadow-ink/15 sm:p-6">
            <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-1" />
            <DeveloperIllustration />
            <figcaption className="mt-3 border-t border-dashed border-ink/25 pt-3 font-mono text-mono-tag text-ink-soft">
              FIG. 01 — <span className="text-pen">typing</span> ideas into reality
            </figcaption>
          </figure>
        </ScrollReveal>
      </div>
    </section>
  );
}
