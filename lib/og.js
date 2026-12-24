import { COMPANY } from '@/data/site';

// Share cards: gives a page its own og:url, title, description and image.
// Next.js replaces (not merges) the layout's openGraph, so the image is repeated here.
const IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: COMPANY.name };

// Pass ownImage for routes with their own opengraph-image file, or this image would replace it.
export function withOg(meta, { ownImage = false } = {}) {
  const title = `${typeof meta.title === 'string' ? meta.title : meta.title?.absolute || COMPANY.name}`;
  const full = /SSC Control/.test(title) ? title : `${title} | SSC Control`;
  const { description } = meta;
  return {
    ...meta,
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: COMPANY.name,
      url: meta.alternates?.canonical,
      title: full,
      description,
      ...(ownImage ? {} : { images: [IMAGE] }),
      ...meta.openGraph,
    },
    twitter: { card: 'summary_large_image', title: full, description, ...(ownImage ? {} : { images: [IMAGE.url] }), ...meta.twitter },
  };
}
