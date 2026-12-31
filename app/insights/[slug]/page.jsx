import Link from '@/components/SiteLink';
import { notFound } from 'next/navigation';
import '../insights.css';
import { getPost, getPostSlugs, getRelatedPosts, formatDate } from '@/lib/insights';
import JsonLd from '@/components/JsonLd';
import { PRODUCT_PAGES } from '@/data/products';
import { getBrand } from '@/data/brands';
import { COMPANY } from '@/data/site';
import { ORG_ID, WEBSITE_ID, orgRef, graph, breadcrumbNode } from '@/lib/schema';
import { enquiryPath } from '@/lib/routes';

export const dynamic = 'force-static';
// Only posts that exist at build time are served; any other slug is a 404.
export const dynamicParams = false;

const SITE_URL = 'https://www.ssccontrol.com';

// Product pages a post links to (frontmatter `related` first, then body links),
// shown as picture cards so readers can go straight to the range.
const PRODUCT_LINK = /^\/partners\/([a-z0-9-]+)\/([a-z0-9-]+)\/?$/;
function productsInPost(post) {
  const hrefs = [
    ...post.related.map((r) => r.href),
    ...[...post.markdown.matchAll(/\]\((\/partners\/[^)\s#?]+)\)/g)].map((m) => m[1]),
  ];
  const seen = new Set();
  const out = [];
  for (const href of hrefs) {
    const m = PRODUCT_LINK.exec(href);
    if (!m) continue;
    const key = `${m[1]}/${m[2]}`;
    const page = PRODUCT_PAGES[key];
    const brand = getBrand(m[1]);
    if (!page || !brand || !page.heroImage || seen.has(key)) continue;
    seen.add(key);
    out.push({
      href: `/partners/${key}`,
      brand: brand.name,
      brandSlug: m[1],
      category: page.category,
      name: `${brand.name} ${page.category}`,
      image: page.heroImage,
    });
  }
  return out.slice(0, 4);
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const url = `/insights/${slug}`;

  return {
    title: post.metaTitle,
    description: post.excerpt,
    alternates: { canonical: url },
    keywords: post.tags,
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.excerpt,
    },
  };
}

export default async function InsightPost({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, post.category);

  const url = `${SITE_URL}/insights/${slug}/`;
  const products = productsInPost(post);
  // Guides are technical articles; announcements are news.
  const articleType =
    post.category === 'Technical Guides' ? 'TechArticle' : post.category === 'News & Awards' ? 'NewsArticle' : 'Article';
  // A named engineer is a Person who works for SSC; a team byline is the company itself.
  const isOrgByline = /^SSC Control/i.test(post.author);
  const author = isOrgByline
    ? { '@type': 'Organization', '@id': ORG_ID, name: COMPANY.name, url: `${SITE_URL}/` }
    : {
        '@type': 'Person',
        name: post.author,
        ...(post.authorRole ? { jobTitle: post.authorRole } : {}),
        worksFor: orgRef,
      };

  const ld = graph(
    {
      '@type': articleType,
      '@id': `${url}#article`,
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      image: [...(post.cover ? [`${SITE_URL}${post.cover}`] : []), `${url}opengraph-image`],
      ...(products.length
        // WebPage, not Product: Google asks every Product for a price, review or rating.
        ? { mentions: products.map((p) => ({ '@type': 'WebPage', name: p.name, url: `${SITE_URL}${p.href}/` })) }
        : {}),
      author,
      ...(post.reviewedBy ? { reviewedBy: { '@type': 'Person', name: post.reviewedBy, worksFor: orgRef } } : {}),
      publisher: {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: COMPANY.name,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/ssc-60th-logo-color.png` },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      isPartOf: { '@id': WEBSITE_ID },
      inLanguage: 'en-IN',
      articleSection: post.category,
      keywords: post.tags.join(', '),
      ...(post.summary.length ? { abstract: post.summary.join(' ') } : {}),
      wordCount: post.markdown.trim().split(/\s+/).length,
    },
    breadcrumbNode([
      ['Home', '/'],
      ['Insights', '/insights'],
      [post.title, `/insights/${slug}`],
    ]),
    post.faq.length && {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  );

  return (
    <main className="page-insights">
      <JsonLd data={ld} />

      {/* HERO */}
      <div className="hero hero-sub">
        <div className="hero-bg"></div>
        <div className="hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/insights">Insights</Link><span>/</span>
            <span style={{ color: 'rgba(255,255,255,0.65)' }}>{post.category}</span>
          </div>
          <div className="hero-tag">{post.category}</div>
          <h1>{post.title}</h1>
        </div>
      </div>

      {/* ARTICLE */}
      <article className="ins-post">
        <div className="ins-post-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && post.updated !== post.date && (
            <>
              <span className="dot">·</span>
              Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </>
          )}
          <span className="dot">·</span>
          {post.readMins} min read
          <span className="dot">·</span>
          {post.author}
          {post.authorRole && `, ${post.authorRole}`}
          {post.reviewedBy && (
            <>
              <span className="dot">·</span>
              Reviewed by {post.reviewedBy}
            </>
          )}
        </div>

        {post.draft && <div className="ins-draft">Draft: visible on the local dev server only, not published.</div>}

        {post.summary.length > 0 && (
          <aside className="ins-summary" aria-label="Key takeaways">
            <h2>Key takeaways</h2>
            <ul>
              {post.summary.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </aside>
        )}

        {post.cover && (
          <figure className="ins-cover">
            <img src={post.cover} alt={post.coverAlt} width={800} height={450} />
            <figcaption>{post.coverCaption}</figcaption>
          </figure>
        )}

        <div className="ins-body" dangerouslySetInnerHTML={{ __html: post.html }} />

        {post.faq.length > 0 && (
          <section className="ins-faq" aria-labelledby="faq-heading">
            <h2 id="faq-heading">Frequently asked questions</h2>
            {post.faq.map((f) => (
              <div className="ins-faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        )}

        {products.length > 0 && (
          <section className="ins-products" aria-labelledby="products-heading">
            <h2 id="products-heading">Products in this guide</h2>
            <div className="ins-prod-grid">
              {products.map((p) => (
                <Link key={p.href} href={p.href} className="ins-prod">
                  <div className="ins-prod-img">
                    <img src={p.image} alt={p.name} loading="lazy" />
                  </div>
                  <div className="ins-prod-body">
                    <span className="ins-prod-brand">{p.brand}</span>
                    <span className="ins-prod-name">{p.category}</span>
                    <span className="ins-prod-more">View the range &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {post.tags.length > 0 && (
          <div className="ins-tags">
            {post.tags.map((t) => (
              <span className="ins-tag" key={t}>{t}</span>
            ))}
          </div>
        )}

        {post.related.length > 0 && (
          <div className="ins-links">
            {post.related.map((r) => (
              <Link key={r.href} href={r.href}>{r.label} &rarr;</Link>
            ))}
          </div>
        )}
      </article>

      {/* MORE */}
      {related.length > 0 && (
        <div className="ins-more">
          <div className="ins-more-inner">
            <h2>More from SSC Control</h2>
            <div className="ins-grid">
              {related.map((p) => (
                <Link key={p.slug} href={`/insights/${p.slug}`} className="ins-card">
                  {p.cover && (
                    <div className="ins-card-media">
                      <img src={p.cover} alt={p.coverAlt} loading="lazy" />
                    </div>
                  )}
                  <div className="ins-card-body">
                    <span className="ins-cat">{p.category}</span>
                    <div className="ins-card-title">{p.title}</div>
                    <p className="ins-card-excerpt">{p.excerpt}</p>
                    <div className="ins-card-meta">{formatDate(p.date)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="cta-section">
        <div className="cta-inner">
          <h2>Let&apos;s Build Something Great Together</h2>
          <p>Partner with SSC Control for your next automation, electrical, or safety project.</p>
          <div className="cta-btns">
            <Link href={products[0] ? enquiryPath(products[0].brandSlug, products[0].name) : '/enquiry'} rel="nofollow" className="btn-white">
              {products[0] ? `Enquire about ${products[0].name}` : 'Get in Touch'}
            </Link>
          </div>
        </div>
      </div>

    </main>
  );
}
