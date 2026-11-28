'use client';

import { useEffect, useRef, useState, type ComponentType, type FormEvent, type SVGProps } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Send } from 'lucide-react';
import { Annotation } from '@/components/ui/Annotation';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tape } from '@/components/ui/Tape';
import { profile } from '@/data/portfolioData';
import { cn } from '@/lib/cn';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

function EmailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="square"
      strokeLinejoin="miter"
      {...props}
    >
      <rect x="2" y="4" width="20" height="16" />
      <path d="m2 6 10 7 10-7" />
    </svg>
  );
}

function TelegramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="square"
      strokeLinejoin="miter"
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  copyValue?: string;
  icon: IconComponent;
}

const contactChannels: ContactChannel[] = [
  {
    id: 'email',
    label: 'EMAIL',
    value: profile.email,
    href: `mailto:${profile.email}`,
    copyValue: profile.email,
    icon: EmailIcon,
  },
  {
    id: 'telegram',
    label: 'TELEGRAM',
    value: `@${profile.telegramHandle}`,
    href: `https://t.me/${profile.telegramHandle}`,
    external: true,
    copyValue: `@${profile.telegramHandle}`,
    icon: TelegramIcon,
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: `github.com/${profile.githubHandle}`,
    href: profile.githubUrl,
    external: true,
    icon: GitHubIcon,
  },
  {
    id: 'phone',
    label: 'PHONE',
    value: profile.phone,
    href: `tel:${profile.phone.replaceAll(' ', '')}`,
    copyValue: profile.phone,
    icon: PhoneIcon,
  },
];

const noteTopics = ['Project idea', 'Freelance', 'Feedback', 'Say hi'] as const;

type NoteTopic = (typeof noteTopics)[number];
type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<NoteTopic>('Project idea');
  const [senderName, setSenderName] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) {
      setSubmitStatus('error');
      setErrorMessage('Write a short note first.');
      return;
    }

    setSubmitStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: selectedTopic,
          name: senderName,
          replyTo,
          message,
          website: honeypot,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setSubmitStatus('error');
        setErrorMessage(data.error ?? 'Failed to send. Try again.');
        return;
      }

      setSubmitStatus('sent');
      setMessage('');
    } catch {
      setSubmitStatus('error');
      setErrorMessage('Network error. Try one of the direct links.');
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="page-container py-24">
      <SectionHeading id="contact-title" title="Say hi" note={`// ${profile.location} · UTC+7`} />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="grid gap-4 sm:grid-cols-2">
          {contactChannels.map((channel) => {
            const Icon = channel.icon;
            const isCopied = copiedId === channel.id;

            return (
              <div
                key={channel.id}
                className="group flex flex-col justify-between border border-ink bg-card p-4 shadow-crisp-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-crisp"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-tag text-ink-soft">{channel.label}</span>
                  {channel.copyValue ? (
                    <button
                      type="button"
                      onClick={() => handleCopy(channel.id, channel.copyValue!)}
                      aria-label={`Copy ${channel.label.toLowerCase()}`}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1 border px-1.5 py-0.5 font-mono text-mono-tag transition-colors',
                        isCopied
                          ? 'border-pen bg-pen text-paper'
                          : 'border-ink/40 bg-paper text-ink-soft hover:border-ink hover:text-ink',
                      )}
                    >
                      {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {isCopied ? 'Copied' : 'Copy'}
                    </button>
                  ) : null}
                </div>

                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="mt-4 inline-flex items-center justify-between gap-2 border-t border-dashed border-ink/30 pt-3 font-mono text-mono-tag text-ink group-hover:text-pen"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5 truncate">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{channel.value}</span>
                  </span>
                  {channel.external ? <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
                </a>
              </div>
            );
          })}
        </div>

        <aside
          aria-label="Quick Telegram postcard"
          className="relative border border-ink bg-card p-6 pt-8 shadow-crisp lg:rotate-1"
        >
          <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />

          <div className="flex items-baseline justify-between gap-2">
            <Annotation tilt="none">quick note</Annotation>
            <span className="font-mono text-mono-tag text-ink-soft">@{profile.telegramHandle}</span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-4">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              aria-hidden="true"
              className="hidden"
            />

            <div role="group" aria-label="Message topic" className="flex flex-wrap gap-2">
              {noteTopics.map((topic) => {
                const isActive = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedTopic(topic)}
                    className={cn(
                      'cursor-pointer border px-2.5 py-1 font-mono text-mono-tag transition-all',
                      isActive
                        ? 'border-ink bg-ink text-paper shadow-crisp-sm -translate-y-0.5'
                        : 'border-ink/40 bg-paper text-ink-soft hover:border-ink hover:text-ink',
                    )}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-mono-tag text-ink-soft">
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1 w-full border-b border-dashed border-ink bg-transparent py-1.5 font-sans text-body-sm text-ink placeholder:text-ink-soft/50 focus:border-solid focus:border-pen focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-reply" className="block font-mono text-mono-tag text-ink-soft">
                    REPLY TO
                  </label>
                  <input
                    id="contact-reply"
                    type="text"
                    value={replyTo}
                    onChange={(e) => setReplyTo(e.target.value)}
                    placeholder="@handle or email"
                    className="mt-1 w-full border-b border-dashed border-ink bg-transparent py-1.5 font-sans text-body-sm text-ink placeholder:text-ink-soft/50 focus:border-solid focus:border-pen focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-mono-tag text-ink-soft">
                  MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitStatus !== 'idle') setSubmitStatus('idle');
                  }}
                  placeholder="Write your note..."
                  className="mt-1 w-full resize-none border-b border-dashed border-ink bg-transparent py-1.5 font-sans text-body-sm text-ink placeholder:text-ink-soft/50 focus:border-solid focus:border-pen focus:outline-none"
                />
              </div>
            </div>

            {submitStatus === 'error' && errorMessage ? (
              <p role="alert" className="mt-3 font-mono text-mono-tag text-pen">
                {errorMessage}
              </p>
            ) : null}

            {submitStatus === 'sent' ? (
              <p role="status" className="mt-3 font-mono text-mono-tag text-ink">
                ✓ Sent to Telegram.
              </p>
            ) : null}

            <div className="mt-5">
              <button
                type="submit"
                disabled={submitStatus === 'sending'}
                className="inline-flex cursor-pointer items-center gap-2 border border-ink bg-ink px-4 py-2 font-mono text-mono-tag text-paper shadow-crisp-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitStatus === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send
                  </>
                )}
              </button>
            </div>
          </form>
        </aside>
      </div>
    </section>
  );
}
