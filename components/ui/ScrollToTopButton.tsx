'use client';

import { useEffect, useState } from 'react';

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(!entry.isIntersecting);
    });

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed bottom-6 right-5 z-40 transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <button
        type="button"
        aria-label="Scroll to top"
        tabIndex={isVisible ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
        className="group flex min-h-20 w-12 cursor-pointer flex-col items-center justify-center gap-1 bg-transparent text-ink transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen"
      >
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
          <path className="scroll-cue-up" d="m4.5 9.5 3.5-3.5 3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 24 40" className="h-10 w-6" fill="none" aria-hidden="true">
          <rect x="1.5" y="1.5" width="21" height="37" rx="10.5" stroke="currentColor" strokeWidth="1.5" />
          <path className="scroll-cue-wheel" d="M12 8v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 16 16" className="h-3 w-3 opacity-30" fill="none" aria-hidden="true">
          <path d="m4.5 6.5 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
