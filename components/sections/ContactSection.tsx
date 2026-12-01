'use client';

import { useEffect, useRef, useState, type ComponentType, type FormEvent, type SVGProps } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Send } from 'lucide-react';
import { Annotation } from '@/components/ui/Annotation';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal, StaggerReveal, StaggerItem } from '@/components/ui/ScrollReveal';
import { Tape } from '@/components/ui/Tape';
import { profile } from '@/data/portfolioData';
import { cn } from '@/lib/cn';
import { EmailIcon } from '../icons/EmailIcon';
import { TelegramIcon } from '../icons/TelegramIcon';
import { GitHubIcon } from '../icons/GitHubIcon';
import { PhoneIcon } from '../icons/PhoneIcon';
import { ContactChannel } from '@/types';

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

const noteTopics = ['Project idea', 'Freelance', 'Say hi'] as const;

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
      <ScrollReveal>
        <SectionHeading id="contact-title" title="Say hi" note={`// ${profile.location} · UTC+7`} />
      </ScrollReveal>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <StaggerReveal className="grid gap-4 sm:grid-cols-2" staggerDelay={0.08}>
          {contactChannels.map((channel) => {
            const Icon = channel.icon;
            const isCopied = copiedId === channel.id;

            return (
              <StaggerItem key={channel.id}>
                <div className="group flex flex-col justify-between shadow bg-card p-4 transition-transform hover:-translate-y-0.5">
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
                    <span className="inline-flex min-w-0 items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{channel.value}</span>
                    </span>
                    {channel.external ? <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
                  </a>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <ScrollReveal from="right" delay={0.15}>
          <aside aria-label="Quick Telegram postcard" className="relative shadow bg-card p-6 pt-8 lg:rotate-1">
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
                        'cursor-pointer border px-2.5 py-1 font-mono text-mono-tag transition-colors',
                        isActive
                          ? 'border-ink bg-ink text-paper'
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
                  className="inline-flex cursor-pointer items-center gap-2 border border-ink bg-ink px-4 py-2 font-mono text-mono-tag text-paper transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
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
        </ScrollReveal>
      </div>
    </section>
  );
}
