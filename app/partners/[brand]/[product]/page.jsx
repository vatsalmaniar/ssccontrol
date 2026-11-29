import { notFound } from 'next/navigation';
import { getBrand } from '@/data/brands';
import { PRODUCT_PAGES, getProductPage } from '@/data/products';
import ProductDetail from '@/components/ProductDetail';
import { jsonLd } from '@/lib/jsonLd';

// All slugs are known at build time; any other path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(PRODUCT_PAGES).map((p) => ({ brand: p.brandSlug, product: p.slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const product = getProductPage(params.brand, params.product);
  const brand = getBrand(params.brand);
  if (!product || !brand) return {};
  const seriesNames = product.series.map((s) => s.name).join(', ');
  const title = `${brand.name} ${product.category}, Full Series & Lineup`;
  const description = `${brand.name} ${product.category}: ${seriesNames}. Authorised channel partner and distributor SSC Control, genuine products, warranty and technical support in Ahmedabad, Baroda (Vadodara), Gujarat and across India.`;
  const url = `/partners/${params.brand}/${params.product}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'SSC Control Pvt Ltd' },
    twitter: { card: 'summary_large_image', title, description },
    keywords: [
      `${brand.name} ${product.category}`,
      ...product.series.map((s) => s.name),
      `${brand.name} ${product.category} distributor`,
      `${brand.name} ${product.category} Ahmedabad`,
      `${brand.name} ${product.category} Baroda`,
      `${brand.name} ${product.category} Gujarat`,
    ],
  };
}

const BASE = 'https://www.ssccontrol.com';

export default async function Page(props) {
  const params = await props.params;
  const product = getProductPage(params.brand, params.product);
  const brand = getBrand(params.brand);
  if (!product || !brand) notFound();

  const url = `${BASE}/partners/${params.brand}/${params.product}/`;
  const seriesNames = product.series.map((s) => s.name).join(', ');

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: 'Partners', item: `${BASE}/partners/` },
      { '@type': 'ListItem', position: 3, name: brand.name, item: `${BASE}/partners/${params.brand}/` },
      { '@type': 'ListItem', position: 4, name: product.category, item: url },
    ],
  };

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${brand.name} ${product.category}`,
    category: product.category,
    description: `${brand.name} ${product.category}: ${seriesNames}. Available from SSC Control, authorised channel partner and distributor in Ahmedabad, Vadodara, Gujarat and across India.`,
    brand: { '@type': 'Brand', name: brand.name },
    url,
    offers: {
      '@type': 'AggregateOffer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'INR',
      seller: { '@type': 'Organization', name: 'SSC Control Pvt Ltd' },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productLd) }} />
      <ProductDetail product={product} brand={brand} />
    </>
  );
}
