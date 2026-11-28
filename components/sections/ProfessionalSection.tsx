import { SectionHeading } from '@/components/ui/SectionHeading';

const experienceHighlights = [
  { label: 'FULL STACK', detail: 'Next.js and React interfaces with Laravel, Spring Boot, and Express APIs' },
  { label: 'PRODUCTS', detail: 'Ecommerce carts, checkout, order management, KHQR, and cash on delivery' },
  { label: 'ENGINEERING', detail: 'JWT, role-based access, OAuth 2.0, PostgreSQL, MongoDB, and AWS' },
];

export function ProfessionalSection() {
  return (
    <section id="professional" aria-labelledby="professional-title" className="page-container py-24">
      <SectionHeading id="professional-title" title="Professional" note="// what i do" />
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-start md:gap-12">
        <div>
          <p className="max-w-140 font-sans text-body text-ink-soft">
            I’m a Computer Science student at RUPP with full-stack experience using Next.js, PHP, Java, and Node.js. As a
            Teaching Assistant on the Academic Journal Platform, I’ve worked on authentication, dashboard interfaces,
            and AWS deployment.
          </p>
          <p className="mt-4 max-w-140 font-sans text-body text-ink-soft">
            My projects include eSt4re and vSt4re ecommerce platforms, plus Khmer Social. I build REST APIs and features
            for checkout, orders, and social interactions, with secure access and database integration.
          </p>
          <a
            href="/images/ChamreunVira_Full_Stack_Developer_Intern.pdf"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex border-b border-ink pb-1 font-mono text-mono-tag text-ink transition-colors hover:border-pen hover:text-pen focus-visible:text-pen"
          >
            View résumé <span aria-hidden="true" className="ml-2">↗</span>
          </a>
        </div>

        <ul className="border-t border-ink">
          {experienceHighlights.map(({ label, detail }, index) => (
            <li
              key={label}
              className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-ink/25 py-4"
            >
              <span className="font-mono text-mono-tag text-pen">0{index + 1} / {label}</span>
              <span className="font-sans text-body-sm text-ink-soft">{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
