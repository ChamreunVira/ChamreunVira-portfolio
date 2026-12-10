import type { BlogPost, BlogSection } from '@/types';
import type { CopyOption } from '@/lib/copyOption';

const CODING_TAGS: ReadonlySet<string> = new Set(['dev', 'backend', 'frontend', 'tools', 'tutorial']);

type DateFormatter = (isoDate: string) => string;

export function isCodingPost(post: BlogPost): boolean {
  return post.tags.some((t) => CODING_TAGS.has(t)) || post.body.some((s) => s.type === 'code');
}

function fencedCode(code: string, language = ''): string {
  const longestRun = Math.max(0, ...(code.match(/`+/g) ?? []).map((m) => m.length));
  const fence = '`'.repeat(Math.max(3, longestRun + 1));
  return `${fence}${language}\n${code.replace(/\n+$/, '')}\n${fence}`;
}

function sectionToMarkdown(section: BlogSection): string | null {
  const content = section.content ?? '';

  switch (section.type) {
    case 'heading':
      return `## ${content}`;
    case 'paragraph':
      return content;
    case 'list': {
      const items = (section.items ?? []).map((item) => `- ${item}`).join('\n');
      return [content, items].filter(Boolean).join('\n\n');
    }
    case 'code':
      return fencedCode(content, section.language);
    case 'quote':
      return content
        .split('\n')
        .map((line) => `> ${line}`)
        .join('\n');
    default: {
      const _exhaustive: never = section.type;
      void _exhaustive;
      return null;
    }
  }
}

export function postToMarkdown(post: BlogPost, formatDate: DateFormatter = (d) => d): string {
  const blocks = [
    `# ${post.title}`,
    `*${formatDate(post.date)} · ${post.readingTime} min read · ${post.tags.join(', ')}*`,
    `> ${post.excerpt}`,
    ...post.body.map(sectionToMarkdown),
  ];

  return blocks.filter((b): b is string => Boolean(b)).join('\n\n') + '\n';
}

export function postToPrompt(post: BlogPost, markdown: string): string {
  const hasCode = post.body.some((s) => s.type === 'code');

  const tasks = [
    'Summarize the key technical ideas in the article in 5 bullet points or fewer.',
    hasCode
      ? 'Review the code snippets: point out bugs, security risks, edge cases, and improvements (error handling, idempotency, transactions, testing).'
      : 'Point out the main decisions and trade-offs described, and what is missing or could be challenged.',
    'Suggest concrete next steps I can take to implement or improve this in my own project.',
    'Before writing any code, ask me for my stack, versions, and relevant files if you need them.',
  ];

  return [
    'You are a senior software engineer helping me apply the ideas from a technical blog post I wrote.',
    '',
    '## Context',
    `- Post title: ${post.title}`,
    `- Topics: ${post.tags.join(', ')}`,
    '',
    '## Your tasks',
    ...tasks.map((task, i) => `${i + 1}. ${task}`),
    '',
    'Keep answers practical and concise.',
    '',
    '<article>',
    markdown.trim(),
    '</article>',
    '',
  ].join('\n');
}

export function getPostCopyOptions(post: BlogPost, { formatDate }: { formatDate?: DateFormatter } = {}): CopyOption[] {
  const markdown = postToMarkdown(post, formatDate);

  const options: CopyOption[] = [{ id: 'markdown', label: 'Markdown', icon: 'markdown', text: markdown }];

  if (isCodingPost(post)) {
    options.push({
      id: 'prompt',
      label: 'AI prompt',
      icon: 'prompt',
      text: postToPrompt(post, markdown),
    });
  }

  return options;
}
