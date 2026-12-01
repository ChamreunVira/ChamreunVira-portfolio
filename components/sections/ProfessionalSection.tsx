import { DeveloperIllustration } from '@/components/ui/DeveloperIllustration';
import { ScrollReveal, StaggerReveal, StaggerItem } from '@/components/ui/ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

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
              I'm a Computer Science student at RUPP with full-stack experience using Next.js, PHP, Java, and Node.js.
              As a Teaching Assistant on the Academic Journal Platform, I've worked on authentication, dashboard
              interfaces, and AWS deployment.
            </p>
            <p className="mt-4 max-w-140 font-sans text-body text-ink-soft">
              My projects include eSt4re and vSt4re ecommerce platforms, plus Khmer Social. I build REST APIs and
              features for checkout, orders, and social interactions, with secure access and database integration.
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
          <figure className="relative border border-ink bg-paper p-4 shadow-[6px_6px_0_0] shadow-ink/15 sm:p-6">
            <span
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-amber-200/70"
            />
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
