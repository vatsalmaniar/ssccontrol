import { brandSlugs } from '@/data/brands';
import { PANELS, PM_BASE } from '@/data/panels';
import { PRODUCT_PAGES } from '@/data/products';
import { ITEMS, itemPath } from '@/data/items';
import { getAllPosts } from '@/lib/insights';

export const dynamic = 'force-static';

const BASE = 'https://www.ssccontrol.com';

// All hand-authored (non-dynamic) routes. Dynamic brand and product routes are
// derived from data below so new partners/products appear automatically.
const STATIC_ROUTES = [
  '',
  '/about',
  '/about/awards',
  '/about/heritage',
  '/about/leadership',
  '/careers',
  '/contact',
  '/enquiry',
  '/downloads',
  '/insights',
  '/partners',
  '/privacy',
  '/terms',
  '/solutions/industrial-automation',
  '/solutions/panel-manufacturing',
  '/solutions/industrial-safety',
  '/solutions/industrial-software',
  '/solutions/product-distribution',
  '/solutions/robotics',
  '/solutions/panel-builders',
  '/solutions/machine-builders',
  '/tools',
  '/tools/motor-starter',
  '/tools/panel-ac',
  '/tools/vfd',
  '/tools/hp-to-kw',
  '/tools/cable-size',
];

function priorityFor(path) {
  if (path === '') return 1.0;
  if (path.startsWith('/tools')) return 0.9;
  if (path.startsWith('/partners/')) return 0.8; // brand + product pages
  if (path.startsWith('/solutions')) return 0.8;
  if (path === '/partners' || path === '/about' || path === '/contact') return 0.7;
  if (path === '/insights') return 0.7;
  if (path.startsWith('/insights/')) return 0.6; // individual posts
  return 0.5; // legal / sub-pages
}

export default function sitemap() {
  const lastModified = new Date();

  const brandRoutes = brandSlugs.map((s) => `/partners/${s}`);
  // PRODUCT_PAGES keys are already `${brandSlug}/${productSlug}`.
  const productRoutes = Object.keys(PRODUCT_PAGES).map((k) => `/partners/${k}`);
  const itemRoutes = ITEMS.map(itemPath);
  const posts = getAllPosts();
  const postDates = Object.fromEntries(posts.map((p) => [`/insights/${p.slug}`, p.date]));
  const insightRoutes = Object.keys(postDates);

  const panelRoutes = [`${PM_BASE}/factory`, ...PANELS.map((p) => `${PM_BASE}/${p.slug}`)];
  const allRoutes = [...STATIC_ROUTES, ...panelRoutes, ...brandRoutes, ...productRoutes, ...itemRoutes, ...insightRoutes];

  return allRoutes.map((path) => ({
    url: `${BASE}${path}/`,
    // Posts carry their real publish date; everything else the build date.
    lastModified: postDates[path] ? new Date(postDates[path]) : lastModified,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: priorityFor(path),
  }));
}
