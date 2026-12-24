// JSON-LD for an audience page: breadcrumb + the page, with every component as
// an ItemList (names, descriptions, brands, links), provided by SSC Control.
export function audienceLd({ site, path, title, description, items }) {
  const url = `${site}${path}`;
  const list = [];
  Object.values(items).filter((g) => !g.hidden).forEach((g) => g.parts.forEach((p) => {
    list.push({
      '@type': 'ListItem',
      position: list.length + 1,
      name: `${p.name} (${g.label})`,
      description: `${p.desc} Brands: ${p.brand}.`,
      url: `${site}${p.links[0]?.href || path}`,
    });
  }));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${site}/#solutions` },
          { '@type': 'ListItem', position: 3, name: title, item: url },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: title,
        description,
        isPartOf: { '@id': `${site}/#localbusiness` },
        about: { '@type': 'Service', name: title, provider: { '@id': `${site}/#localbusiness` }, areaServed: 'IN' },
        mainEntity: { '@type': 'ItemList', name: `Components for ${title.replace(/^For /, '').toLowerCase()}`, numberOfItems: list.length, itemListElement: list },
      },
    ],
  };
}
