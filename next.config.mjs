/** @type {import('next').NextConfig} */

// Security headers for every response. The CSP deliberately carries only
// directives that cannot break the site's inline JSON-LD, GA, Google Maps
// embeds or Turnstile: it blocks other sites from framing ours (clickjacking),
// plugins, <base> hijacking and off-site form posts.
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
];

const nextConfig = {
  // Runs on Vercel's Next.js runtime (serverless) so the contact form can use a
  // real API route (app/api/contact) to send email via Resend.
  // Each page route still keeps a trailing slash (/about/, /contact/) to match the sitemap.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
