import { withOg } from '@/lib/og';
import { notFound } from 'next/navigation';
import { getBrand } from '@/data/brands';
import { PRODUCT_PAGES, getProductPage } from '@/data/products';
import ProductDetail from '@/components/ProductDetail';
import SeriesDetail from '@/components/SeriesDetail';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode, webPageNode } from '@/lib/schema';
import { productFaqs } from '@/data/product-faqs';
import ItemDetail from '@/components/ItemDetail';
import { ITEMS, getItem, itemPath, codesOnPage } from '@/data/items';
import { itemNode, itemTitle, itemDescription } from '@/lib/items';

// All slugs are known at build time; any other path is a 404.
export const dynamicParams = false;

// Description that fits a search result (about 155 characters): as many series names as fit.
const TAIL = '. Genuine, with warranty and selection help from SSC Control.';
const PLAIN_TAIL = '. Selection help and supply from SSC Control.';
function metaDescription(base, names, tail = TAIL, max = 155) {
  let list = '';
  for (let i = 0; i < names.length; i++) {
    const next = list ? `${list}, ${names[i]}` : names[i];
    const more = i < names.length - 1 ? ' and more' : '';
    if (`${base}: ${next}${more}${tail}`.length > max) break;
    list = next;
  }
  if (!list) return `${base}${tail}`;
  const shown = list.split(', ').length;
  return `${base}: ${list}${shown < names.length ? ' and more' : ''}${tail}`;
}

export function generateStaticParams() {
  return [
    ...Object.values(PRODUCT_PAGES).map((p) => ({ brand: p.brandSlug, product: p.slug })),
    ...ITEMS.map((i) => ({ brand: i.brandSlug, product: i.slug })),
  ];
}

function itemMetadata(item, brand) {
  const title = itemTitle(item, brand);
  const description = itemDescription(item, brand);
  const url = itemPath(item);
  return withOg({
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'SSC Control Pvt Ltd' },
    twitter: { card: 'summary_large_image', title, description },
  }, { image: `/partners/${brand.slug}/opengraph-image/` });
}

function ItemPage({ item, brand }) {
  const parent = getProductPage(item.brandSlug, item.page);
  const path = itemPath(item);
  const description = itemDescription(item, brand);
  const ld = graph(
    breadcrumbNode([
      ['Home', '/'],
      ['Partners', '/partners'],
      [brand.name, `/partners/${brand.slug}`],
      [parent.category, `/partners/${brand.slug}/${item.page}`],
      [item.mpn, path],
    ]),
    webPageNode({ type: 'ItemPage', path, name: itemTitle(item, brand), description, extra: { mainEntity: { '@id': `${BASE}${path}/#product` } } }),
    itemNode(item, brand, description),
  );
  return (
    <>
      <JsonLd data={ld} />
      <ItemDetail item={item} brand={brand} />
    </>
  );
}

export async function generateMetadata(props) {
  const params = await props.params;
  const product = getProductPage(params.brand, params.product);
  const brand = getBrand(params.brand);
  const item = getItem(params.brand, params.product);
  if (item && brand) return itemMetadata(item, brand);
  if (!product || !brand) return {};
  // Search results show about 60 characters of title (with " | SSC Control") and 155 of description.
  const base = `${brand.name} ${product.category}`;
  const title = product.metaTitle || (base.length <= 26 ? `${base}: Models and Selection` : base);
  const description = product.metaDescription || metaDescription(base, product.series.map((s) => s.name), brand.supplyOnly ? PLAIN_TAIL : TAIL);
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
      ...(brand.supplyOnly ? [] : [`${brand.name} ${product.category} distributor`]),
      `${brand.name} ${product.category} Ahmedabad`,
      `${brand.name} ${product.category} Baroda`,
      `${brand.name} ${product.category} Gujarat`,
    ],
  }, { image: `${url}/share.png` });
}

const BASE = 'https://www.ssccontrol.com';

export default async function Page(props) {
  const params = await props.params;
  const product = getProductPage(params.brand, params.product);
  const brand = getBrand(params.brand);
  const item = getItem(params.brand, params.product);
  if (item && brand) return <ItemPage item={item} brand={brand} />;
  if (!product || !brand) notFound();

  const url = `${BASE}/partners/${params.brand}/${params.product}/`;
  const seriesNames = product.series.map((s) => s.name).join(', ');

  const path = `/partners/${params.brand}/${params.product}`;
  const name = `${brand.name} ${product.category}`;
  const description = `${name}: ${seriesNames}. Available from SSC Control${brand.supplyOnly ? '' : ', authorised channel partner and distributor'} in Ahmedabad, Vadodara, Gujarat and across India.`;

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
      {codesOnPage(params.brand, params.product).length
        ? <SeriesDetail product={product} brand={brand} />
        : <ProductDetail product={product} brand={brand} />}
    </>
  );
}
