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
  const title = `${b.name} Authorised Channel Partner & Distributor`;
  const description = `SSC Control, authorised channel partner, distributor and dealer for ${b.name} (${b.titleEm}) in Ahmedabad, Baroda (Vadodara), Gujarat and across India. ${b.heroSub}`;
  const url = `/partners/${params.brand}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'SSC Control Pvt Ltd' },
    twitter: { card: 'summary_large_image', title, description },
    keywords: [
      b.name,
      `${b.name} distributor`,
      `${b.name} authorised partner`,
      `${b.name} dealer`,
      `${b.name} channel partner`,
      `${b.name} Ahmedabad`,
      `${b.name} Baroda`,
      `${b.name} Vadodara`,
      `${b.name} Gujarat`,
      `${b.name} India`,
    ],
  };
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
      name: `${b.name} authorised channel partner, SSC Control`,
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
