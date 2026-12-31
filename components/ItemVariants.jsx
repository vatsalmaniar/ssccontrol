'use client';

import { createContext, useContext, useState } from 'react';
import Link from '@/components/SiteLink';
import { enquiryPath } from '@/lib/routes';

// The part code picked on a shared page. The photo, the picker and the enquiry button all follow it.
const Variant = createContext({ pick: null, setPick: () => {} });
export const useVariant = () => useContext(Variant);

export function VariantProvider({ first, children }) {
  const [pick, setPick] = useState(first || null);
  return <Variant.Provider value={{ pick, setPick }}>{children}</Variant.Provider>;
}

// Picture of one part code. A code with no photo of its own shows a plain square of its colour.
export const CodePic = ({ v, size }) => (v.thumb
  ? <img className="it-pic" src={v.thumb} alt="" width={size} height={size} loading="lazy" decoding="async" />
  : <span className="it-pic it-swatch" style={{ '--swatch': v.swatch }} aria-hidden="true" />);

export function VariantChoices({ list }) {
  const { pick, setPick } = useVariant();
  return (
    <ul className="it-codepick">
      {list.map((v) => (
        <li key={v.code}>
          <button type="button" className={`it-size${pick?.code === v.code ? ' is-on' : ''}`} aria-pressed={pick?.code === v.code} onClick={() => setPick(v)}>
            <CodePic v={v} size={48} />
            <span><b>{v.code}</b>{v.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function VariantActions({ brand, mpn, wa }) {
  const code = useVariant().pick?.code || mpn;
  const full = `${brand.name} ${code}`;
  return (
    <div className="it-actions">
      <Link href={enquiryPath(brand.slug, full)} rel="nofollow" className="pd-btn-primary">Enquire about {code}</Link>
      {wa && <a href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hi SSC Control, I have a question about ${full}.`)}`} className="pd-btn-ghost" target="_blank" rel="noopener noreferrer">WhatsApp us</a>}
    </div>
  );
}
