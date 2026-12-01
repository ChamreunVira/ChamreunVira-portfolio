'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';

import { profile } from '@/data/portfolioData';
import HeaderProfile from '@/public/images/header_logo.png';

interface NavigationLink {
  id: string;
  label: string;
  index: string;
}

const NAVIGATION_LINKS: readonly NavigationLink[] = [
  { id: 'projects', label: 'projects', index: '01' },
  { id: 'journey', label: 'journey', index: '02' },
  { id: 'stack', label: 'stack', index: '03' },
  { id: 'blog', label: 'blog', index: '04' },
  { id: 'contact', label: 'contact', index: '05' },
];

const SECTION_IDS = NAVIGATION_LINKS.map((link) => link.id);
const SCROLLED_THRESHOLD_PX = 8;
const TOP_OF_PAGE_THRESHOLD_PX = 80;
const DESKTOP_MEDIA_QUERY = '(min-width: 768px)';

function useActiveSection(sectionIds: readonly string[]): string {
  const [activeSectionId, setActiveSectionId] = useState<string>('');

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersectingEntry = entries.find((entry) => entry.isIntersecting);
        if (intersectingEntry) setActiveSectionId(intersectingEntry.target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      if (window.scrollY < TOP_OF_PAGE_THRESHOLD_PX) setActiveSectionId('');
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sectionIds]);

  return activeSectionId;
}

function useScrollProgress() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
      }
      setIsScrolled(window.scrollY > SCROLLED_THRESHOLD_PX);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return { isScrolled, progressBarRef };
}

interface NavLinkProps {
  link: NavigationLink;
  isActive: boolean;
  onNavigate?: () => void;
}

function DesktopNavLink({ link, isActive }: NavLinkProps) {
  return (
    <Link
      href={`/#${link.id}`}
      aria-current={isActive ? 'location' : undefined}
      className={`group relative flex items-center gap-1.5 px-1 py-1 transition-colors ${
        isActive ? 'font-semibold text-ink' : 'text-ink-soft hover:text-ink'
      }`}
    >
      {/* Highlighter swipe behind the active link */}
      <span
        aria-hidden
        className={`absolute inset-x-0 bottom-0.5 -z-10 h-2.5 -rotate-1 bg-amber-300/60 transition-all duration-300 ${
          isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
        }`}
      />

      <span
        className={`text-xs transition-transform ${
          isActive ? '-translate-y-0.5 font-bold text-red-500' : 'text-red-500/70 group-hover:-translate-y-0.5'
        }`}
      >
        {link.index}.
      </span>
      <span>{link.label}</span>

      {/* Red-pen underline on hover */}
      <span
        aria-hidden
        className={`absolute -bottom-0.5 left-0 h-0.5 bg-red-500 transition-all duration-300 ${
          isActive ? 'w-0 opacity-0' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
        }`}
      />
    </Link>
  );
}

function MobileNavLink({ link, isActive, onNavigate }: NavLinkProps) {
  return (
    <Link
      href={`/#${link.id}`}
      onClick={onNavigate}
      aria-current={isActive ? 'location' : undefined}
      className={`flex items-center gap-3 border-l-2 py-2 pl-3 transition-colors ${
        isActive
          ? 'border-red-500 bg-amber-200/40 text-ink'
          : 'border-transparent text-ink-soft hover:border-red-500/50 hover:text-ink'
      }`}
    >
      <span className="text-xs font-bold text-red-500">// {link.index}</span>
      <span className="font-hand text-xl font-bold leading-none">{link.label}</span>
      {isActive && <span className="ml-auto pr-3 text-xs text-red-500">← you are here</span>}
    </Link>
  );
}

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const activeSectionId = useActiveSection(SECTION_IDS);
  const { isScrolled, progressBarRef } = useScrollProgress();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleViewportChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleViewportChange);
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 border-dashed bg-paper/90 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        isScrolled ? 'border-ink/30 shadow-[0_6px_0_-4px] shadow-ink/10' : 'border-ink/15'
      }`}
    >
      {/* Scroll progress, drawn like a red-pen line */}
      <div aria-hidden className="h-1 w-full bg-ink/5">
        <div ref={progressBarRef} className="h-full origin-left scale-x-0 bg-red-500 will-change-transform" />
      </div>

      <div className="page-container flex items-center justify-between gap-4 px-4 py-3 sm:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3" aria-label={`${profile.name} – home`}>
          <Image
            src={HeaderProfile}
            alt=""
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-full object-cover transition-transform group-hover:-rotate-6"
          />
          {/* <span className="hidden font-hand text-2xl font-bold leading-none text-ink lg:block">{profile.name}</span> */}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6 font-mono text-sm">
            {NAVIGATION_LINKS.map((link) => (
              <li key={link.id}>
                <DesktopNavLink link={link} isActive={activeSectionId === link.id} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Call to action */}
          <Link
            href="/#contact"
            className="hidden items-center gap-1.5 px-3 py-1.5 font-mono text-sm font-medium text-ink transition-colors hover:text-red-600 lg:inline-flex"
          >
            Say hi
            <span aria-hidden="true" className="inline-block origin-[70%_70%] animate-wave">
              👋
            </span>
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 items-center justify-center border-2 border-ink/30 bg-paper transition-colors hover:bg-ink/5 md:hidden"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5 text-ink" /> : <Menu className="h-5 w-5 text-ink" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        inert={!isMobileMenuOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? 'grid-rows-[1fr] border-t border-dashed border-ink/20' : 'grid-rows-[0fr]'
        }`}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <ul className="flex flex-col gap-1 px-6 py-4 font-mono text-sm">
            {NAVIGATION_LINKS.map((link) => (
              <li key={link.id}>
                <MobileNavLink link={link} isActive={activeSectionId === link.id} onNavigate={closeMobileMenu} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
