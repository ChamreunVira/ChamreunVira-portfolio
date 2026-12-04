'use client';

import { useEffect, useState } from 'react';

const TOP_OF_PAGE_THRESHOLD_PX = 80;

export function useActiveSection(sectionIds: readonly string[]): string {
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
