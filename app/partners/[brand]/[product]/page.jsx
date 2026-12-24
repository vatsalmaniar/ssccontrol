import { notFound } from 'next/navigation';
import { getBrand } from '@/data/brands';
import { PRODUCT_PAGES, getProductPage } from '@/data/products';
import ProductDetail from '@/components/ProductDetail';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode, webPageNode, orgRef } from '@/lib/schema';
import { quotePath } from '@/lib/routes';

// All slugs are known at build time; any other path is a 404.
export const dynamicParams = false;

// Description that fits a search result (about 155 characters): as many series names as fit.
const TAIL = '. Genuine, with warranty and selection help from SSC Control.';
function metaDescription(base, names, max = 155) {
  let list = '';
  for (let i = 0; i < names.length; i++) {
    const next = list ? `${list}, ${names[i]}` : names[i];
    const more = i < names.length - 1 ? ' and more' : '';
    if (`${base}: ${next}${more}${TAIL}`.length > max) break;
    list = next;
  }
  if (!list) return `${base}${TAIL}`;
  const shown = list.split(', ').length;
  return `${base}: ${list}${shown < names.length ? ' and more' : ''}${TAIL}`;
}

export function generateStaticParams() {
  return Object.values(PRODUCT_PAGES).map((p) => ({ brand: p.brandSlug, product: p.slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const product = getProductPage(params.brand, params.product);
  const brand = getBrand(params.brand);
  if (!product || !brand) return {};
  // Search results show about 60 characters of title (with " | SSC Control") and 155 of description.
  const base = `${brand.name} ${product.category}`;
  const title = base.length <= 26 ? `${base}: Models and Selection` : base;
  const description = metaDescription(base, product.series.map((s) => s.name));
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

  const path = `/partners/${params.brand}/${params.product}`;
  const name = `${brand.name} ${product.category}`;
  const description = `${name}: ${seriesNames}. Available from SSC Control, authorised channel partner and distributor in Ahmedabad, Vadodara, Gujarat and across India.`;

  const ld = graph(
    breadcrumbNode([
      ['Home', '/'],
      ['Partners', '/partners'],
      [brand.name, `/partners/${params.brand}`],
      [product.category, path],
    ]),
    webPageNode({ type: 'ItemPage', path, name, description, extra: { mainEntity: { '@id': `${url}#product` } } }),
    {
      '@type': 'Product',
      '@id': `${url}#product`,
      name,
      category: product.category,
      description,
      brand: { '@type': 'Brand', name: brand.name },
      url,
      ...(product.heroImage ? { image: product.heroImage } : {}),
      // Each series is a model line within this category.
      hasVariant: product.series.map((s) => ({
        '@type': 'Product',
        name: s.name,
        description: s.desc,
        brand: { '@type': 'Brand', name: brand.name },
      })),
      // Prices are quoted per enquiry, so the offer says who sells it and where,
      // and points at the pre-filled quote form.
      offers: {
        '@type': 'Offer',
        seller: orgRef,
        availability: 'https://schema.org/InStock',
        priceCurrency: 'INR',
        areaServed: { '@type': 'Country', name: 'India' },
        url: `${BASE}${quotePath(name)}`,
      },
    },
  );

  return (
    <>
      <JsonLd data={ld} />
      <ProductDetail product={product} brand={brand} />
    </>
  );
}
