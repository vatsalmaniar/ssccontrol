// Insights (blog) content layer.
// Posts are plain markdown files in /content/insights with YAML frontmatter.
// Everything here runs at build time only, so posts cost nothing at runtime.
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const DIR = path.join(process.cwd(), 'content', 'insights');

// Categories drive the filter chips on /insights. Add new ones here so the
// listing page and the post badges stay in sync.
export const CATEGORIES = [
  'News & Awards',
  'Partner Updates',
  'Technical Guides',
  'Company',
];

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
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date || ''),
    category: data.category || 'Company',
    excerpt: data.excerpt || '',
    cover: data.cover || null,
    coverAlt: data.coverAlt || data.title || '',
    author: data.author || 'SSC Control',
    tags: data.tags || [],
    featured: Boolean(data.featured),
    // Related internal links, rendered as a strip at the foot of the post.
    related: data.related || [],
    readMins: readingTime(content),
    markdown: content,
  };
}

// Metadata for every post, newest first. Body markdown is stripped so the
// listing page doesn't ship post bodies it never renders.
export function getAllPosts() {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map(readPost)
    .map(({ markdown, ...meta }) => meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostSlugs() {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''));
}

// Full post including rendered HTML body. Returns null for an unknown slug so
// the route can call notFound().
export async function getPost(slug) {
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const post = readPost(`${slug}.md`);
  const processed = await remark().use(html, { sanitize: false }).process(post.markdown);

  return { ...post, html: processed.toString() };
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
