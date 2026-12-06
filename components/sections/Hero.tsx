import { ArrowDown } from 'lucide-react';
import { Annotation } from '@/components/ui/Annotation';
import { Tape } from '@/components/ui/Tape';
import { profile } from '@/data/profileData';
import RocketIcon from '../icons/RocketIcon';
import Image from 'next/image';
import { OpenToWorkRibbon } from '../OpenToWorkBanner';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="page-container grid gap-12 py-24 md:grid-cols-[3fr_2fr] md:items-center"
    >
      <div>
        <Annotation className="mb-2">hi there, i&apos;m</Annotation>
        <h1 id="hero-title" className="font-hand text-hand-hero text-ink">
          {profile.name}
        </h1>
        <p className="mt-4 font-mono text-mono-tag text-ink-soft">{profile.role}</p>
        <p className="mt-6 max-w-136 font-sans text-body text-ink-soft">
          {profile.intro} Based in {profile.location} 📍
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 font-mono text-mono-tag text-paper transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            See projects
            <ArrowDown className="size-5 animate-bounce" aria-hidden="true" />
          </a>
          <a
            href="/images/ChamreunVira_Software_Developer_Intern.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white bg-linear-to-br from-purple-600 to-indigo-500 px-5 py-2.5 font-mono text-mono-tag transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <RocketIcon className="rotate-30 size-5 fill-white" />
            Hire Me
          </a>
        </div>

        {/* social contacts */}
        <nav aria-label="Social contacts" className="mt-12 flex items-center gap-3">
          <a
            href={`https://t.me/${profile.telegramHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            title="Telegram"
            className="flex h-10 w-10 items-center justify-center text-[#229ED9] transition-transform hover:-translate-y-0.5 focus-visible:text-[#229ED9]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0h-.056zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/chamreun-vira-110a40414/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="flex h-10 w-10 items-center justify-center text-[#0A66C2] transition-transform hover:-translate-y-0.5 focus-visible:text-[#0A66C2]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM3.56 9h3.555v11.452H3.56zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
            </svg>
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            title="Email"
            className="flex h-10 w-10 items-center justify-center text-[#d93025] transition-transform hover:-translate-y-0.5 focus-visible:text-[#d93025]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="square"
              strokeLinejoin="miter"
              className="h-7 w-7"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" />
              <path d="m2 6 10 7 10-7" />
            </svg>
          </a>
        </nav>
      </div>

      <div className="space-y-10">
        <figure className="relative mx-auto max-w-md rotate-1">
          <Tape className="-top-3 left-1/2 z-10 -translate-x-1/2 -rotate-2" />
          <div className="relative overflow-hidden shadow-[6px_6px_0_0] shadow-ink/15">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              priority
              sizes="(min-width: 768px) 28rem, 90vw"
              className="block h-auto w-full"
            />
            {profile.isOpenToWork && <OpenToWorkRibbon />}
            {profile.isOpenToWork && <span className="sr-only">Open to work</span>}
          </div>
          <figcaption className="mt-3 font-hand text-hand-note text-pen">{profile.photo.caption}</figcaption>
        </figure>
      </div>

      {/* <aside aria-label="What is on my desk" className="relative mt-4 rotate-1 border border-ink bg-card p-6 pt-8 shadow-crisp md:mt-0">
        <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
        <p className="mb-4 font-hand text-hand-note text-pen">on my desk right now</p>
        <dl className="space-y-3">
          {profile.desk.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-mono-tag text-ink-soft">{item.label}</dt>
              <dd className="font-sans text-body-sm text-ink">{item.value}</dd>
            </div>  
          ))}
        </dl>
      </aside> */}
    </section>
  );
}
