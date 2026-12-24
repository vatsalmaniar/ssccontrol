import { withOg } from '@/lib/og';
import { notFound } from 'next/navigation';
import { getBrand } from '@/data/brands';
import { PRODUCT_PAGES, getProductPage } from '@/data/products';
import ProductDetail from '@/components/ProductDetail';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode, webPageNode } from '@/lib/schema';
import { productFaqs } from '@/data/product-faqs';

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
  return withOg({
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
  }, { ownImage: true });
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

  const faqs = productFaqs(params.brand, params.product);

  const ld = graph(
    breadcrumbNode([
      ['Home', '/'],
      ['Partners', '/partners'],
      [brand.name, `/partners/${params.brand}`],
      [product.category, path],
    ]),
    webPageNode({ type: 'ItemPage', path, name, description, extra: { mainEntity: { '@id': `${url}#product` } } }),
    // A page covers a range of models with no public prices, so it is a ProductGroup without
    // an offer: an Offer needs a price, and stock is confirmed per enquiry.
    {
      '@type': 'ProductGroup',
      '@id': `${url}#product`,
      name,
      productGroupID: path.slice('/partners/'.length),
      category: product.category,
      description,
      brand: { '@type': 'Brand', name: brand.name },
      url,
      ...(product.heroImage ? { image: new URL(product.heroImage, BASE).href } : {}),
      hasVariant: product.series.map((s) => ({
        '@type': 'Product',
        name: `${brand.name} ${s.name}`,
        description: s.desc,
        brand: { '@type': 'Brand', name: brand.name },
        ...(s.image ? { image: new URL(s.image, BASE).href } : {}),
      })),
    },
    ...(faqs.length ? [{
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }] : []),
  );

  return (
    <>
      <JsonLd data={ld} />
      <ProductDetail product={product} brand={brand} />
    </>
  );
}
