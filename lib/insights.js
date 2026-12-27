// Insights (blog) content layer.
// Posts are plain markdown files in /content/insights with YAML frontmatter.
// Everything here runs at build time only, so posts cost nothing at runtime.
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';

const DIR = path.join(process.cwd(), 'content', 'insights');

// Post slugs are lowercase words joined by hyphens (the .md filename).
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// A same-site path: starts with one "/" and is not "//host" or "/\\host"
// (browsers treat both as another site). Used for frontmatter links and images.
const isSitePath = (v) => typeof v === 'string' && /^\/(?![\/\\])[^\s]*$/.test(v);

// Markdown may contain raw HTML (e.g. <figure> blocks for images). Sanitize it
// with GitHub's allowlist plus the figure markup posts use, so a post can never
// carry <script>, event handlers or javascript: URLs onto the site.
const SANITIZE_SCHEMA = {
  ...defaultSchema,
  tagNames: [...defaultSchema.tagNames, 'figure', 'figcaption'],
  attributes: {
    ...defaultSchema.attributes,
    img: [...(defaultSchema.attributes.img || []), 'loading', 'width', 'height'],
  },
};

// Categories drive the filter chips on /insights. Add new ones here so the
// listing page and the post badges stay in sync.
export const CATEGORIES = [
  'News & Awards',
  'Partner Updates',
  'Technical Guides',
  'Project Stories',
  'Company',
];

const isoDay = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v) : '');
const strList = (v) => (Array.isArray(v) ? v.map((x) => String(x).trim()).filter(Boolean) : []);

// Drafts (`draft: true`) show on the local dev server for review but are left
// out of production builds, so a file can sit in the folder until it is approved.
const SHOW_DRAFTS = process.env.NODE_ENV !== 'production';

function readPost(filename) {
  const slug = filename.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(DIR, filename), 'utf8');
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title || slug,
    // Shorter headline for <title>/search results; falls back to the H1.
    metaTitle: data.metaTitle || data.title || slug,
    // Frontmatter dates parse to Date objects; normalise to an ISO day string.
    date: isoDay(data.date),
    // Set when the content is materially revised; drives dateModified.
    updated: isoDay(data.updated),
    draft: Boolean(data.draft),
    category: data.category || 'Company',
    excerpt: data.excerpt || '',
    // Same-site image paths only (it is also prefixed with the site URL for OG tags).
    cover: isSitePath(data.cover) ? data.cover : null,
    coverAlt: data.coverAlt || data.title || '',
    // Short visible caption; alt text stays the full description for search and screen readers.
    coverCaption: data.coverCaption || data.coverAlt || '',
    author: data.author || 'SSC Control',
    authorRole: data.authorRole || '',
    reviewedBy: data.reviewedBy || '',
    tags: data.tags || [],
    featured: Boolean(data.featured),
    // "Key takeaways": 3 to 5 one-sentence answers shown above the body.
    // The block search engines and AI assistants are most likely to quote.
    summary: strList(data.summary),
    // Visible FAQ at the foot of the post, mirrored into FAQPage JSON-LD.
    faq: (Array.isArray(data.faq) ? data.faq : [])
      .filter((f) => f && f.q && f.a)
      .map((f) => ({ q: String(f.q).trim(), a: String(f.a).trim() })),
    // Related internal links, rendered as a strip at the foot of the post.
    // Internal paths only, so a frontmatter typo or javascript: URL can never
    // become a link.
    related: (data.related || []).filter((r) => r && isSitePath(r.href)),
    readMins: readingTime(content),
    markdown: content,
  };
}

const postFiles = () => (fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.md')) : []);
const visible = (p) => SHOW_DRAFTS || !p.draft;

// Metadata for every published post, newest first. Body markdown is stripped
// so the listing page doesn't ship post bodies it never renders.
export function getAllPosts() {
  return postFiles()
    .map(readPost)
    .filter(visible)
    .map(({ markdown, ...meta }) => meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostSlugs() {
  return getAllPosts().map((p) => p.slug);
}

// Full post including rendered HTML body. Returns null for an unknown slug so
// the route can call notFound().
export async function getPost(slug) {
  if (typeof slug !== 'string' || !SLUG_RE.test(slug)) return null;
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const post = readPost(`${slug}.md`);
  if (!visible(post)) return null;
  // markdown -> HTML tree, parse any raw HTML into real elements, then strip
  // everything not on the allowlist before serialising.
  const processed = await remark()
    .use(remarkGfm) // tables, used by the technical guides
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize, SANITIZE_SCHEMA)
    .use(rehypeStringify)
    .process(post.markdown);

  return { ...post, html: processed.toString().replaceAll('<a href="/enquiry/?', '<a rel="nofollow" href="/enquiry/?') };
}

// Up to `limit` other posts, preferring the same category.
export function getRelatedPosts(slug, category, limit = 3) {
  const others = getAllPosts().filter((p) => p.slug !== slug);
  const sameCat = others.filter((p) => p.category === category);
  return [...sameCat, ...others.filter((p) => p.category !== category)].slice(0, limit);
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

// Rough reading time, used as a secondary meta line on cards and posts.
export function readingTime(markdown) {
  const words = markdown.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
