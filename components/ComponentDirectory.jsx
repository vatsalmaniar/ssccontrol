import Link from 'next/link';

// Server-rendered list of every component shown in the 3D explorer, grouped by
// panel / machine. The 3D view is interactive and client-side; this section puts
// the same information in plain HTML so search engines, AI agents, screen
// readers and people who prefer text can read all of it.
export default function ComponentDirectory({ items, heading, label }) {
  const groups = Object.entries(items).filter(([, v]) => !v.hidden);
  return (
    <section className="sol-section alt" aria-labelledby="cd-heading">
      <div className="sol-wrap">
        <div className="sec-label">{label}</div>
        <h2 id="cd-heading" className="sec-title">{heading}</h2>
        <div className="cd-groups">
          {groups.map(([key, g], gi) => (
            <details key={key} className="cd-group" open={gi === 0}>
              <summary className="cd-summary">
                <h3 className="cd-title">{g.label}</h3>
                <span className="cd-count">{g.parts.length} components</span>
              </summary>
              <p className="cd-intro">{g.intro}</p>
              <ul className="cd-list">
                {g.parts.map((p) => (
                  <li key={p.id} className="cd-item">
                    <h4 className="cd-name">{p.name}</h4>
                    <p className="cd-brand">{p.brand}</p>
                    <p className="cd-desc">{p.desc}</p>
                    <p className="cd-links">
                      {p.links.map((l) => <Link key={l.href + l.label} href={l.href}>{l.label}</Link>)}
                      {p.tool && <Link href={p.tool.href}>{p.tool.label}</Link>}
                    </p>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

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
