// Same card for X/Twitter shares. Route config is declared here (not
// re-exported) because Next.js reads it statically from each file.
import OgImage from './opengraph-image';
import { getAllPosts } from '@/lib/insights';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'SSC Control Insights';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default function Image(props) {
  return OgImage(props);
}
