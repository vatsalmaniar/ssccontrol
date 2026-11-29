import { buildLlmsFullTxt } from '@/lib/llms';

export const dynamic = 'force-static';

// Plain-text guide to this site for AI assistants and agents (llmstxt.org).
export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
