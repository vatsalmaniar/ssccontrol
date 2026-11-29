import Link from 'next/link';
import { notFound } from 'next/navigation';
import '../insights.css';
import { getPost, getPostSlugs, getRelatedPosts, formatDate } from '@/lib/insights';
import { jsonLd } from '@/lib/jsonLd';
import { ORG_ID } from '@/lib/schema';

export const dynamic = 'force-static';
// Only posts that exist at build time are served; any other slug is a 404.
export const dynamicParams = false;

const SITE_URL = 'https://www.ssccontrol.com';

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const url = `/insights/${slug}`;
  const image = post.cover ? `${SITE_URL}${post.cover}` : undefined;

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
      ...(image ? { images: [{ url: image, alt: post.coverAlt }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.excerpt,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function InsightPost({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, post.category);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    ...(post.cover ? { image: [`${SITE_URL}${post.cover}`] } : {}),
    author: { '@type': 'Organization', '@id': ORG_ID, name: 'SSC Control Pvt Ltd', url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'SSC Control Pvt Ltd',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/ssc-60th-logo-color.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/insights/${slug}/` },
    articleSection: post.category,
    keywords: post.tags.join(', '),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights/` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/insights/${slug}/` },
    ],
  };

  return (
    <main className="page-insights">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd) }} />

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
          <span className="dot">·</span>
          {post.readMins} min read
          <span className="dot">·</span>
          {post.author}
        </div>

        {post.cover && (
          <figure className="ins-cover">
            <img src={post.cover} alt={post.coverAlt} />
            <figcaption>{post.coverAlt}</figcaption>
          </figure>
        )}

        <div className="ins-body" dangerouslySetInnerHTML={{ __html: post.html }} />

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
            <Link href="/contact" className="btn-white">Get in Touch</Link>
          </div>
        </div>
      </div>

    </main>
  );
}
