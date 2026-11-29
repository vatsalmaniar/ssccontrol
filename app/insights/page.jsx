import Link from 'next/link';
import './insights.css';
import { getAllPosts, formatDate } from '@/lib/insights';
import InsightsList from '@/components/InsightsList';
import CadBackdrop from '@/components/CadBackdrop';

export const dynamic = 'force-static';

export const metadata = {
  title: 'Insights, News & Awards',
  alternates: { canonical: '/insights' },
  description:
    'News, awards, partner updates and technical guides from SSC Control, industrial automation and electrical distribution specialists in Ahmedabad since 1966.',
  openGraph: {
    type: 'website',
    title: 'Insights, News & Awards | SSC Control',
    description:
      'News, awards, partner updates and technical guides from SSC Control, industrial automation and electrical distribution specialists since 1966.',
  },
};

export default function InsightsPage() {
  // Dates and read times are resolved here so the client list component stays
  // free of the build-time (fs-backed) helpers.
  const posts = getAllPosts().map((p) => ({ ...p, displayDate: formatDate(p.date) }));

  return (
    <main className="page-insights">

      {/* HERO */}
      <div className="hero hero-sub">
        <CadBackdrop variant="grid" align="right" />
        <div className="hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <span>Insights</span>
          </div>
          <div className="hero-tag">Insights</div>
          <h1>News, Awards &amp; Engineering Notes</h1>
          <div className="hero-tagline">
            What&apos;s happening at SSC Control, recognition from our principals, partner updates,
            and practical guidance from six decades in industrial automation and electrical distribution.
          </div>
        </div>
      </div>

      {/* POSTS */}
      <div className="section">
        <div className="section-inner">
          <InsightsList posts={posts} />
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section">
        <CadBackdrop variant="rung" grid={false} />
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
