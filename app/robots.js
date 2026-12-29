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

// Every part code links to the enquiry form with its own ?product= address. They are all the
// same form, so crawlers skip those and read only the plain /enquiry/ page.
const OFF_LIMITS = ['/api/', '/enquiry?', '/enquiry/?'];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: OFF_LIMITS },
      { userAgent: AI_AGENTS, allow: '/', disallow: OFF_LIMITS },
      { userAgent: 'AhrefsBot', disallow: '/' }, // SEO tool crawler: uses requests, brings no visitors
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
