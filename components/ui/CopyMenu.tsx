'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown, Copy, FileText, Sparkles, TriangleAlert, type LucideIcon } from 'lucide-react';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import type { CopyIconName, CopyOption } from '@/lib/copyOption';

const ICONS: Record<CopyIconName, LucideIcon> = {
  markdown: FileText,
  prompt: Sparkles,
};

interface CopyMenuProps {
  options: CopyOption[];
  label?: string;
  className?: string;
}

export function CopyMenu({ options, label = 'Copy page', className = '' }: CopyMenuProps) {
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { status, copy } = useCopyToClipboard();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (open) itemRefs.current[0]?.focus();
  }, [open]);

  if (options.length === 0) return null;

  const single = options.length === 1 ? options[0] : null;

  async function run(option: CopyOption) {
    setOpen(false);
    triggerRef.current?.focus();
    await copy(option.text);
  }

  function onTriggerKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (!single && e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
    }
  }

  function onMenuKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const items = itemRefs.current.filter((el): el is HTMLButtonElement => el !== null);
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    const focusAt = (i: number) => items[(i + items.length) % items.length]?.focus();

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        focusAt(current + 1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        focusAt(current - 1);
        break;
      case 'Home':
        e.preventDefault();
        focusAt(0);
        break;
      case 'End':
        e.preventDefault();
        focusAt(items.length - 1);
        break;
      case 'Escape':
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  }

  const StatusIcon = status === 'copied' ? Check : status === 'error' ? TriangleAlert : Copy;
  const statusText = status === 'copied' ? 'Copied!' : status === 'error' ? 'Copy failed' : label;

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (single ? run(single) : setOpen((v) => !v))}
        onKeyDown={onTriggerKeyDown}
        aria-haspopup={single ? undefined : 'menu'}
        aria-expanded={single ? undefined : open}
        aria-controls={single ? undefined : menuId}
        className="inline-flex items-center gap-2 bg-card px-3 py-1.5 font-mono text-mono-tag uppercase tracking-widest text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <StatusIcon size={14} aria-hidden="true" />
        {statusText}
        {!single && (
          <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        )}
      </button>

      {!single && open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={onMenuKeyDown}
          className="absolute left-0 z-20 mt-1 bg-paper"
        >
          {options.map((option, i) => {
            const Icon = option.icon ? ICONS[option.icon] : Copy;
            return (
              <button
                key={option.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                type="button"
                role="menuitem"
                onClick={() => run(option)}
                className="flex w-full items-start gap-3 border-b border-ink/20 px-3 py-2.5 text-left last:border-b-0 hover:bg-card focus-visible:bg-card focus-visible:outline-none"
              >
                <Icon size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-ink" />
                <span>
                  <span className="block font-sans text-body-sm text-ink">{option.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      <span className="sr-only" aria-live="polite">
        {status === 'copied' ? 'Copied to clipboard' : status === 'error' ? 'Copy failed' : ''}
      </span>
    </div>
  );
}
