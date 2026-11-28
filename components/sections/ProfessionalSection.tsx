import { SectionHeading } from '@/components/ui/SectionHeading';

const focusAreas = ['Full-stack application development', 'REST APIs & secure access', 'Exploring mobile development'];

export function ProfessionalSection() {
  return (
    <section id="professional" aria-labelledby="professional-title" className="page-container py-24">
      <SectionHeading id="professional-title" title="Professional" note="// what i do" />

      <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-start">
        <p className="max-w-140 font-sans text-body text-ink-soft">
          I’m a Computer Science student who enjoys building across the stack, from useful interfaces to the services
          behind them. I work with REST APIs and secure access, and I’m exploring mobile app development as well.
        </p>

        <ul className="border-t border-ink">
          {focusAreas.map((area, index) => (
            <li
              key={area}
              className="flex items-center gap-4 border-b border-ink/25 py-3 font-mono text-mono-tag text-ink-soft"
            >
              <span className="text-pen">0{index + 1}</span>
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
