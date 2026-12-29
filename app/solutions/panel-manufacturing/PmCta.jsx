import Link from '@/components/SiteLink';
import CadBackdrop from '@/components/CadBackdrop';
import { quotePath } from '@/lib/routes';
import { whatsappHref } from './PmContact';

export default function PmCta({ title = 'Planning a panel? Send us the drawing.', ask = 'Control panel' }) {
  return (
    <div className="sol-cta">
      <CadBackdrop variant="rung" grid={false} />
      <div className="sol-cta-inner">
        <h2>{title}</h2>
        <p>
          Share your single-line diagram or load list, and our engineers will come back with the
          panel design and components.
        </p>
        <div className="sol-cta-btns">
          <Link href={quotePath(ask)} className="btn-w">Share Your Panel Requirement</Link>
          <a href={whatsappHref(ask)} className="btn-ghost" target="_blank" rel="noopener noreferrer">Send Your Drawing on WhatsApp</a>
          <a href="tel:+919313080866" className="btn-ghost">Call +91 93130 80866</a>
        </div>
      </div>
    </div>
  );
}
