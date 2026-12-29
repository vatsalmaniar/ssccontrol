import { withOg } from '@/lib/og';
import Link from '@/components/SiteLink';
import '../about.css';
import CadBackdrop from '@/components/CadBackdrop';
import AboutNav from '@/components/AboutNav';
import AwardsShowcase from '@/components/AwardsShowcase';

export const metadata = withOg({
  title: 'Awards & Recognitions',
  alternates: { canonical: '/about/awards' },
  description:
    'Awards SSC Control has won from Mitsubishi Electric, Schmersal, nVent Hoffman, Hicool and other principals for sales performance and partnership.',
});

export default function AwardsPage() {
  return (
    <main className="page-about">

      {/* HERO */}
      <div className="hero hero-sub">
        <CadBackdrop variant="grid" align="right" />
        <div className="hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/about">About</Link><span>/</span>
            <span>Awards &amp; Recognitions</span>
          </div>
          <div className="hero-tag">Recognition</div>
          <h1>Awards &amp; Recognitions</h1>
          <div className="hero-tagline">Honoured by the brands we represent for sales performance, growth and partnership, a reflection of the trust we&apos;ve built over six decades.</div>
        </div>
      </div>

      <AboutNav />

      {/* AWARDS */}
      <div className="section section-grey">
        <div className="section-inner">
          <div className="sec-label">Awards &amp; Recognition</div>
          <h2 className="sec-title">Recognised by the brands we represent</h2>
          <p className="sec-body sec-body-intro">
            Our principals have repeatedly recognised SSC Control for sales performance, growth and
            partnership, a reflection of the trust we&apos;ve built over six decades.
          </p>
          <AwardsShowcase />
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section">
        <CadBackdrop variant="rung" grid={false} />
        <div className="cta-inner">
          <h2>Let&apos;s Build Something Great Together</h2>
          <p>Partner with SSC Control for your next automation, electrical, or safety project.</p>
          <div className="cta-btns">
            <Link href="/enquiry" className="ui-btn ui-btn-primary">Get in Touch</Link>
          </div>
        </div>
      </div>

    </main>
  );
}
