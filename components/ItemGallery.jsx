'use client';

import { useEffect, useState } from 'react';
import { useVariant } from '@/components/ItemVariants';

// Large picture with small ones below it. Every view is in the page from the start, so it also reads without scripts.
export default function ItemGallery({ views: base }) {
  const [on, setOn] = useState(0);
  // On a shared page the photo follows the part code that was picked.
  const { pick } = useVariant();
  useEffect(() => { setOn(0); }, [pick]);
  const views = !pick?.caption ? base : base.map((v, n) => (n ? v : { ...v, src: pick.photo || v.src, alt: pick.photo ? pick.alt : v.alt, caption: pick.caption }));
  return (
    <div className="it-gallery">
      <div className="it-stage">
        {views.map((v, n) => (
          <figure key={v.label} className={n === on ? 'it-view is-on' : 'it-view'} aria-hidden={n !== on}>
            {v.src ? <img src={v.src} alt={v.alt} width="1000" height="1000" fetchPriority={n === 0 ? 'high' : undefined} /> : v.node}
          </figure>
        ))}
      </div>
      <p className="it-caption" aria-live="polite">{views[on].caption}</p>
      {views.length > 1 && (
        <div className="it-thumbs">
          {views.map((v, n) => (
            <button key={v.label} type="button" className="it-thumb" aria-pressed={n === on} onClick={() => setOn(n)}>
              <span className="it-thumb-pic" aria-hidden="true">{v.src ? <img src={v.src} alt="" width="64" height="64" /> : v.node}</span>
              {v.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
