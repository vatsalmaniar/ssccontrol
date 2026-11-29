import { SITE_URL } from '@/data/site';

export const dynamic = 'force-static';

// Search engines and AI assistants are welcome everywhere except the form API.
// AI crawlers are named explicitly: some only crawl when a rule names them,
// and it records the decision to be visible in AI answers (ChatGPT, Claude,
// Perplexity, Gemini, Copilot). To opt out of AI model training only, move
// GPTBot, Google-Extended, Applebot-Extended and CCBot to a Disallow rule.
const AI_AGENTS = [
  'GPTBot', // OpenAI crawler
  'OAI-SearchBot', // ChatGPT search
  'ChatGPT-User', // ChatGPT fetching a page for a user
  'ClaudeBot', // Anthropic crawler
  'Claude-SearchBot', // Claude search
  'Claude-User', // Claude fetching a page for a user
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended', // Gemini
  'Applebot-Extended',
  'Bingbot', // also feeds Copilot
  'DuckAssistBot',
  'meta-externalagent',
  'MistralAI-User',
  'CCBot', // Common Crawl
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      { userAgent: AI_AGENTS, allow: '/', disallow: '/api/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
