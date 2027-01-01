// Shared schema.org builders. Every node that refers to the company points at
// ORG_ID, so search engines and AI answer engines see one connected entity
// (organisation -> offices -> brands -> product lines -> tools) instead of
// unrelated JSON-LD fragments.
import { COMPANY, OFFICES, SITE_URL } from '@/data/site';
import { ALL_AWARDS } from '@/data/awards';
import { brands } from '@/data/brands';
import { PRODUCT_PAGES } from '@/data/products';

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const CATALOG_ID = `${SITE_URL}/#catalog`;

export const orgRef = { '@id': ORG_ID };

export const abs = (path = '/') => {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${p.endsWith('/') ? p : `${p}/`}`;
};

const postal = (o) => ({
  '@type': 'PostalAddress',
  streetAddress: o.street,
  addressLocality: o.city,
  addressRegion: 'Gujarat',
  postalCode: o.postalCode,
  addressCountry: 'IN',
});

const HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:30',
    closes: '18:30',
  },
];

export const KNOWS_ABOUT = [
  'Industrial automation',
  'Programmable logic controllers (PLC)',
  'Human machine interfaces (HMI)',
  'Variable frequency drives (VFD) and inverters',
  'Servo systems and motion control',
  'Low-voltage switchgear',
  'Motor starters and IEC 60947-4-1 Type 2 coordination',
  'Electrical enclosures and panel cooling',
  'Machine safety and safety controllers',
  'Industrial robotics and machine vision',
  'SCADA, MES and energy management software',
  'Terminal blocks, cable glands and wiring accessories',
];

const head = OFFICES[0];

// The company itself: one node, typed as both Organization and LocalBusiness.
export const organizationNode = {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': ORG_ID,
  name: COMPANY.name,
  legalName: COMPANY.legalName,
  alternateName: 'SSC Control',
  url: `${SITE_URL}/`,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/ssc-60th-logo-color.png` },
  image: `${SITE_URL}/og-image.png`,
  foundingDate: '1966',
  description:
    'Authorised channel partner and distributor for Mitsubishi Electric, ABB, Schmersal, nVent Hoffman, Hicool, Connectwell and other industrial brands, with engineering support for industrial automation, electrical distribution, machine safety and panel cooling. Based in Ahmedabad and Vadodara, Gujarat, serving all of India since 1966.',
  email: COMPANY.email,
  telephone: COMPANY.phone,
  priceRange: '₹₹',
  address: postal(head),
  geo: { '@type': 'GeoCoordinates', latitude: 23.0152, longitude: 72.5095 },
  openingHoursSpecification: HOURS,
  areaServed: [
    { '@type': 'City', name: 'Ahmedabad' },
    { '@type': 'City', name: 'Vadodara' },
    { '@type': 'State', name: 'Gujarat' },
    { '@type': 'Country', name: 'India' },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: COMPANY.phone,
      email: COMPANY.email,
      areaServed: 'IN',
      url: abs('/contact'),
      hoursAvailable: HOURS,
    },
  ],
  department: OFFICES.slice(1).map((o) => ({
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#office-${o.id}`,
    name: o.name,
    description: o.type,
    address: postal(o),
    telephone: COMPANY.phone,
    email: COMPANY.email,
    parentOrganization: orgRef,
  })),
  knowsAbout: KNOWS_ABOUT,
  award: ALL_AWARDS.map((a) => `${a.title}, ${a.brand} (${a.year})`),
  sameAs: [COMPANY.social.linkedin, COMPANY.social.instagram],
};

export const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: COMPANY.name,
  inLanguage: 'en-IN',
  publisher: orgRef,
};

// Which brand categories have their own detail page.
export const productUrlFor = (brandSlug, catSlug) =>
  PRODUCT_PAGES[`${brandSlug}/${catSlug}`] ? `/partners/${brandSlug}/${catSlug}` : `/partners/${brandSlug}`;

// Everything the company is authorised to sell, by brand -> product line.
// Emitted on the home and partners pages (too large for every page).
export function offerCatalogNode() {
  return {
    '@type': 'OfferCatalog',
    '@id': CATALOG_ID,
    name: 'Authorised brands and product lines',
    offeredBy: orgRef,
    itemListElement: Object.values(brands).filter((b) => !b.supplyOnly).map((b) => ({
      '@type': 'OfferCatalog',
      name: b.name,
      url: abs(`/partners/${b.slug}`),
      // Kept lean: this block ships twice in the page (HTML + React payload).
      itemListElement: (b.categories || []).map((c) => ({
        '@type': 'Offer',
        url: abs(productUrlFor(b.slug, c.slug)),
        itemOffered: { '@type': 'Product', name: `${b.name} ${c.name}` },
      })),
    })),
  };
}

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });

export const breadcrumbNode = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: abs(path),
  })),
});

// A page node tying the URL to the site and the company.
export const webPageNode = ({ type = 'WebPage', path, name, description, extra = {} }) => ({
  '@type': type,
  '@id': `${abs(path)}#webpage`,
  url: abs(path),
  name,
  description,
  isPartOf: { '@id': WEBSITE_ID },
  publisher: orgRef,
  inLanguage: 'en-IN',
  ...extra,
});

export const serviceNode = ({ path, name, serviceType, description, brandsUsed = [] }) => ({
  '@type': 'Service',
  '@id': `${abs(path)}#service`,
  name,
  serviceType,
  description,
  url: abs(path),
  provider: orgRef,
  areaServed: { '@type': 'Country', name: 'India' },
  ...(brandsUsed.length ? { brand: brandsUsed.map((n) => ({ '@type': 'Brand', name: n })) } : {}),
  potentialAction: {
    '@type': 'CommunicateAction',
    name: 'Request a consultation',
    target: abs('/contact'),
  },
});

export const toolNode = ({ path, name, description, featureList }) => ({
  '@type': 'WebApplication',
  '@id': `${abs(path)}#app`,
  name,
  description,
  url: abs(path),
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any (runs in a web browser)',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  featureList,
  provider: orgRef,
});
