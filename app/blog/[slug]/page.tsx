import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, ChevronRight, Clock, CalendarDays } from 'lucide-react';
import { Annotation } from '@/components/ui/Annotation';
import { CopyMenu } from '@/components/ui/CopyMenu';
import { SketchDivider } from '@/components/ui/SketchDivider';
import { Tape } from '@/components/ui/Tape';
import { BlogSection } from '@/types';
import { blogPosts, formatBlogDate, getBlogPostBySlug } from '@/data/blogData';
import { getPostCopyOptions } from '@/lib/blogExport';

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: 'Post not found' };
  return { title: post.title, description: post.excerpt };
}

const tagStyles: Record<string, string> = {
  dev: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  backend: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  frontend: 'bg-sky-50 text-sky-700 border-sky-200',
  career: 'bg-amber-50 text-amber-700 border-amber-200',
  tools: 'bg-purple-50 text-purple-700 border-purple-200',
  thoughts: 'bg-rose-50 text-rose-700 border-rose-200',
  tutorial: 'bg-teal-50 text-teal-700 border-teal-200',
};

function BlogBody({ sections }: { sections: BlogSection[] }) {
  return (
    <div className="space-y-6 font-sans text-body text-ink-soft">
      {sections.map((section, i) => {
        switch (section.type) {
          case 'paragraph':
            return (
              <p key={i} className="max-w-prose leading-relaxed">
                {section.content}
              </p>
            );

          case 'heading':
            return (
              <h2 key={i} className="font-hand text-hand-heading text-ink mt-10 first:mt-0">
                {section.content}
              </h2>
            );

          case 'list':
            return (
              <div key={i}>
                {section.content && <p className="mb-3 max-w-prose leading-relaxed">{section.content}</p>}
                <ul className="space-y-2.5 pl-1">
                  {section.items?.map((item, j) => (
                    <li key={j} className="flex gap-3 font-sans text-body-sm text-ink">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-pen" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );

          case 'code':
            return (
              <div key={i} className="relative overflow-hidden border-2 border-ink shadow-crisp-sm">
                {section.language && (
                  <div className="border-b border-ink/20 bg-ink px-4 py-1.5 font-mono text-mono-tag text-paper/70">
                    {section.language}
                  </div>
                )}
                <pre className="overflow-x-auto bg-ink/95 p-5 font-mono text-sm leading-relaxed text-paper/90">
                  <code>{section.content}</code>
                </pre>
              </div>
            );

          case 'quote':
            return (
              <blockquote
                key={i}
                className="relative border-l-4 border-pen bg-card pl-5 pr-4 py-4 font-hand text-hand-note text-ink shadow-crisp-sm"
              >
                <span className="absolute -top-3 -left-1 font-hand text-5xl text-pen/30 select-none" aria-hidden="true">
                  "
                </span>
                {section.content}
              </blockquote>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const nextPost = blogPosts[post.index % blogPosts.length];
  const copyOptions = getPostCopyOptions(post, { formatDate: formatBlogDate });

  return (
    <article className="page-container pb-20 pt-8">
      {/* Back link */}
      <Link href="/#blog" className="flex items-center font-hand text-3xl text-ink underline-offset-4 hover:underline">
        <ChevronLeft size={24} /> back to blog
      </Link>

      {/* Header */}
      <header className="mt-8">
        {/* Tags */}
        <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="Tags">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className={`border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-widest ${tagStyles[tag] ?? 'bg-card text-ink-soft border-ink/20'}`}
            >
              {tag}
            </li>
          ))}
        </ul>

        <h1 className="font-sans text-title text-ink">{post.title}</h1>
        <p className="mt-3 max-w-2xl font-sans text-body text-ink-soft">{post.excerpt}</p>

        {/* Meta */}
        <div className="mt-5 flex justify-between flex-wrap items-center gap-5 font-mono text-mono-tag text-ink-soft">
          <div>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={13} />
              {formatBlogDate(post.date)}
            </span>
            <span className="ml-2 inline-flex items-center gap-1.5">
              <Clock size={13} />
              {post.readingTime} min read
            </span>
          </div>
          <CopyMenu options={copyOptions} />
        </div>
      </header>

      {/* Cover image */}
      <figure className="relative mb-16 mt-10 shadow">
        <Tape className="-top-3 left-10 -rotate-1" />
        <Image
          src={post.cover}
          alt={post.coverAlt}
          width={1920}
          height={1080}
          className="h-auto max-h-120 w-full object-cover border border-ink/20"
          priority
        />
        <Annotation className="absolute -bottom-10 right-2" tilt="right">
          scroll down ✦
        </Annotation>
      </figure>

      {/* Body */}
      <div className="mt-4 max-w-3xl">
        <BlogBody sections={post.body} />
      </div>

      <div className="my-16">
        <SketchDivider />
      </div>

      {/* Next post nav */}
      <nav aria-label="Next post" className="border-t border-ink pt-6">
        <Link
          href={`/blog/${nextPost.slug}`}
          className="flex items-center font-hand text-3xl text-ink underline-offset-4 hover:underline"
        >
          next up: {nextPost.title} <ChevronRight />
        </Link>
      </nav>
    </article>
  );
}
