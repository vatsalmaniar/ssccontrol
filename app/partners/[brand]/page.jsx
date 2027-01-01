import { withOg } from '@/lib/og';
import { notFound } from 'next/navigation';
import BrandPage from '@/components/BrandPage';
import { brandSlugs, getBrand } from '@/data/brands';
import { buildBrandFaq } from '@/lib/brandFaq';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode, webPageNode, abs, productUrlFor } from '@/lib/schema';

// All slugs are known at build time; any other path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return brandSlugs.map((brand) => ({ brand }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const b = getBrand(params.brand);
  if (!b) return {};
  const title = b.metaTitle || `${b.name} Authorised Channel Partner & Distributor`;
  // about 155 characters, so search results show it whole
  const long = `Authorised ${b.name} channel partner and distributor in Ahmedabad and Vadodara, Gujarat: ${b.titleEm}. Genuine products, warranty and selection help.`;
  const description = b.metaDescription || (long.length <= 158 ? long : `Authorised ${b.name} channel partner and distributor in Ahmedabad and Vadodara, Gujarat. Genuine products, warranty and selection help.`);
  const url = `/partners/${params.brand}`;
  return withOg({
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'SSC Control Pvt Ltd' },
    twitter: { card: 'summary_large_image', title, description },
    keywords: [
      b.name,
      ...(b.supplyOnly ? [] : [`${b.name} distributor`, `${b.name} authorised partner`, `${b.name} dealer`, `${b.name} channel partner`]),
      `${b.name} Ahmedabad`,
      `${b.name} Baroda`,
      `${b.name} Vadodara`,
      `${b.name} Gujarat`,
      `${b.name} India`,
    ],
  }, { ownImage: true });
}

export default async function Page(props) {
  const params = await props.params;
  const b = getBrand(params.brand);
  if (!b) notFound();
  const path = `/partners/${params.brand}`;
  const ld = graph(
    breadcrumbNode([
      ['Home', '/'],
      ['Partners', '/partners'],
      [b.name, path],
    ]),
    webPageNode({
      type: 'CollectionPage',
      path,
      name: b.supplyOnly ? `${b.name} products from SSC Control` : `${b.name} authorised channel partner, SSC Control`,
      description: b.partnerNote || b.heroSub,
      extra: { about: { '@type': 'Brand', name: b.name }, mainEntity: { '@id': `${abs(path)}#lines` } },
    }),
    {
      '@type': 'ItemList',
      '@id': `${abs(path)}#lines`,
      name: `${b.name} product lines supplied by SSC Control`,
      itemListElement: (b.categories || []).map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${b.name} ${c.name}`,
        description: c.desc,
        url: abs(productUrlFor(b.slug, c.slug)),
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: buildBrandFaq(b).map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  );
  return (
    <>
      <JsonLd data={ld} />
      <BrandPage brand={b} />
    </>
  );
}
