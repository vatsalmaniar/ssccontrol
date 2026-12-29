'use client';

import { useMemo, useState } from 'react';
import Link from '@/components/SiteLink';

function Card({ post }) {
  return (
    <Link href={`/insights/${post.slug}`} className="ins-card">
      {post.cover && (
        <div className="ins-card-media">
          <img src={post.cover} alt={post.coverAlt} loading="lazy" />
        </div>
      )}
      <div className="ins-card-body">
        <span className="ins-cat">{post.category}</span>
        <div className="ins-card-title">{post.title}</div>
        <p className="ins-card-excerpt">{post.excerpt}</p>
        <div className="ins-card-meta">
          {post.displayDate}
          <span>·</span>
          {post.readMins} min read
        </div>
      </div>
    </Link>
  );
}

// `posts` arrives pre-formatted from the server component (dates + read times
// already resolved) so nothing here needs the build-time helpers.
export default function InsightsList({ posts }) {
  const [active, setActive] = useState('All');

  const categories = useMemo(() => {
    const present = [];
    for (const p of posts) if (!present.includes(p.category)) present.push(p.category);
    return present;
  }, [posts]);

  const shown = active === 'All' ? posts : posts.filter((p) => p.category === active);
  const [lead, ...rest] = shown;

  return (
    <>
      {categories.length > 1 && (
        <div className="ins-filters">
          {['All', ...categories].map((c) => (
            <button
              key={c}
              type="button"
              className={`ins-chip${active === c ? ' active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {!shown.length && <p className="ins-empty">No posts in this category yet.</p>}

      {lead && (
        <Link href={`/insights/${lead.slug}`} className="ins-featured">
          {lead.cover && (
            <div className="ins-featured-media">
              <img src={lead.cover} alt={lead.coverAlt} />
            </div>
          )}
          <div className="ins-featured-body">
            <span className="ins-cat">{lead.category}</span>
            <h2>{lead.title}</h2>
            <p>{lead.excerpt}</p>
            <div className="ins-card-meta ins-featured-meta">
              {lead.displayDate}
              <span>·</span>
              {lead.readMins} min read
            </div>
            <span className="ins-read">Read the story &rarr;</span>
          </div>
        </Link>
      )}

      {rest.length > 0 && (
        <div className="ins-grid">
          {rest.map((p) => (
            <Card key={p.slug} post={p} />
          ))}
        </div>
      )}
    </>
  );
}
