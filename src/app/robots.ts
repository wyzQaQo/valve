import { MetadataRoute } from 'next';
import { SITE_CONTACT } from '@/data/valves';

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/zh/'],
      },
      {
        userAgent: AI_CRAWLERS,
        allow: '/',
        disallow: ['/api/', '/_next/', '/zh/'],
      },
    ],
    sitemap: `${SITE_CONTACT.url}/sitemap.xml`,
    host: SITE_CONTACT.url,
  };
}
