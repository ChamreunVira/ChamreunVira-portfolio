import { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-i-am-focusing-on-laravel-again',
    index: 1,
    title: 'Why I Am Focusing on Laravel Again',
    cover: '/blog-thumbnail/spring-2-laravel.png',
    coverAlt: 'vSt4re project screenshot showing the KHQR checkout flow',
    date: '2026-10-15',
    readingTime: 5,
    tags: ['backend', 'career'],
    excerpt:
      'After spending time building projects with Java and Spring Boot, I decided to focus on Laravel again. Not because I lost interest in Java, but because I want to align my skills with internship opportunities in Cambodia while continuing to grow as a backend developer.',
    body: [
      {
        type: 'paragraph',
        content:
          'Over the past few years, I have spent a lot of time learning Java and building backend applications with Spring Boot. I became comfortable working with REST APIs, database relationships, authentication, service layers, and backend architecture. I genuinely enjoy the structure and strong type system that Java provides.',
      },
      {
        type: 'paragraph',
        content:
          'However, when I started looking for software engineering internships in Cambodia, I noticed that Laravel and PHP appeared frequently in local job requirements. That made me reconsider where I should invest my learning time. I realized that having technical knowledge is important, but understanding what the local job market needs is important too.',
      },
      {
        type: 'heading',
        content: 'Why I am returning to Laravel',
      },
      {
        type: 'paragraph',
        content:
          'I have worked with Laravel before, especially while building projects like vPOS and eSt4re. Returning to Laravel does not feel like starting from zero. Instead, I can use what I already understand about backend development and apply it to the Laravel ecosystem.',
      },
      {
        type: 'list',
        content: 'What I want to improve in Laravel:',
        items: [
          'Writing clean and maintainable code using Laravel conventions',
          'Understanding service classes, actions, and application architecture',
          'Building secure REST APIs with authentication and authorization',
          'Working with Eloquent ORM, database transactions, and relationships',
          'Applying design patterns to solve real business problems',
        ],
      },
      {
        type: 'heading',
        content: 'I am not leaving Java and Spring Boot',
      },
      {
        type: 'paragraph',
        content:
          'One thing I want to make clear is that I am not giving up on Java or Spring Boot. I have already invested significant time in understanding the ecosystem, and I do not want that knowledge to go to waste. The concepts I learned, such as dependency injection, layered architecture, DTOs, exception handling, and security, are still useful regardless of the framework I use.',
      },
      {
        type: 'quote',
        content:
          'Learning a new technology does not mean forgetting the old one. Sometimes, it means choosing the right direction for your next opportunity.',
      },
      {
        type: 'heading',
        content: 'My current direction',
      },
      {
        type: 'paragraph',
        content:
          'For now, I want to prioritize Laravel, strengthen my practical backend development skills, and prepare myself for software engineering internship opportunities in Cambodia. At the same time, I will continue maintaining and improving my Java and Spring Boot knowledge through personal projects and practice.',
      },
      {
        type: 'paragraph',
        content:
          'I believe being a good developer is not about being loyal to one programming language or framework. It is about understanding problems, adapting to different environments, and continuously improving. My goal is to become a stronger software engineer, one project at a time.',
      },
    ],
  },
  {
    slug: 'bakong-khqr-integration-lessons',
    index: 2,
    title: 'Lessons from Integrating Bakong KHQR Payments',
    cover: '/projects/vstore_khqr_checkout.png',
    coverAlt: 'KHQR QR code checkout screen on mobile',
    date: '2026-09-02',
    readingTime: 7,
    tags: ['backend', 'tutorial'],
    excerpt:
      "Real-world lessons from wiring up Cambodia's national QR payment standard — including HMAC webhooks, idempotency, and the edge cases nobody documents.",
    body: [
      {
        type: 'paragraph',
        content:
          "Bakong KHQR is Cambodia's national interoperable QR payment scheme. When I integrated it into vSt4re, the official SDK handled QR generation cleanly — but the payment confirmation webhook was a different story.",
      },
      {
        type: 'heading',
        content: 'Webhook reliability: idempotency first',
      },
      {
        type: 'paragraph',
        content:
          'Payment gateways can fire the same webhook multiple times. Without idempotency, a customer could receive two orders for a single scan. My solution was a unique payment reference stored in the database with a unique constraint — any duplicate webhook call would throw a constraint violation that I caught and returned HTTP 200 to silence retries.',
      },
      {
        type: 'code',
        language: 'java',
        content: `// Idempotency guard in the webhook handler
@Transactional
public void handlePayment(PaymentWebhookDto dto) {
    if (paymentRepository.existsByReference(dto.getReference())) {
        return; // already processed — silent 200
    }
    orderService.confirmOrder(dto);
    paymentRepository.save(Payment.from(dto));
}`,
      },
      {
        type: 'heading',
        content: 'HMAC signature verification',
      },
      {
        type: 'paragraph',
        content:
          'Every incoming webhook must be verified against an HMAC-SHA512 signature using a shared secret. Skipping this step means anyone could POST fake payment confirmations to your endpoint. I created a small utility that reconstructs the expected signature and does a constant-time comparison to avoid timing attacks.',
      },
      {
        type: 'list',
        content: 'Checklist before going live with any QR payment integration:',
        items: [
          'Verify HMAC signature on every webhook call',
          'Implement idempotency using the payment reference',
          'Store raw webhook payload for debugging and disputes',
          'Test with both successful and failed payment scenarios',
          'Handle network timeouts between your server and the payment gateway',
        ],
      },
      {
        type: 'quote',
        content: 'Money bugs are the worst bugs. Write the idempotency layer before you write the business logic.',
      },
    ],
  },
  {
    slug: 'building-bacii-getting-google-search-traffic',
    index: 3,
    title: 'How bacii.online Got 2.5K Google Clicks in 28 Days',
    cover: '/projects/bacii_01.png',
    coverAlt: 'bacii.online score calculator interface',
    date: '2026-08-20',
    readingTime: 4,
    tags: ['career', 'thoughts'],
    excerpt:
      'I built a BAC II exam calculator for Cambodian students mostly for fun. Then Google noticed. Here is what I did right — and what I would change.',
    body: [
      {
        type: 'paragraph',
        content:
          "bacii.online started as a weekend project. BAC II is Cambodia's national high school exit exam, and every student has to calculate their own weighted score from multiple subjects. The math is not hard but it is tedious — especially on exam result day when anxiety is high.",
      },
      {
        type: 'heading',
        content: 'Start with a real problem',
      },
      {
        type: 'paragraph',
        content:
          'The key to organic search traffic is solving a problem people are already searching for. "BAC II grade calculator" was an underserved query — a few Facebook posts, no clean tool. I made the calculator the entire first screen, with zero distractions.',
      },
      {
        type: 'list',
        content: 'What drove the traffic:',
        items: [
          'Fast page load — React with minimal dependencies, deployed on Vercel',
          'Mobile-first layout — most Cambodian students browse on Android phones',
          'Khmer language support in labels and error messages',
          'Local Storage history so students could revisit results without an account',
          'Semantic HTML that Google could index and render as a rich result',
        ],
      },
      {
        type: 'heading',
        content: 'What I would do differently',
      },
      {
        type: 'paragraph',
        content:
          'I would add Open Graph tags and a proper sitemap on day one. I added them three weeks after launch and saw a noticeable uptick within days. I would also set up analytics earlier — I was flying blind for the first two weeks.',
      },
      {
        type: 'quote',
        content:
          'Your first real users are the best product managers you will ever have. Watch what they search for, not what they tell you they want.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function formatBlogDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
