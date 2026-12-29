'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from '@/components/SiteLink';
import { PM_BASE } from '@/data/panels';

const TABS = [
  { key: 'overview', label: 'Overview', href: PM_BASE },
  { key: 'power', label: 'Power Panels', href: `${PM_BASE}#power` },
  { key: 'automation', label: 'Automation Panels', href: `${PM_BASE}#automation` },
  { key: 'factory', label: 'Factory & Quality', href: `${PM_BASE}/factory` },
];

// Sections on the overview page that have their own tab, in page order.
const SECTIONS = ['power', 'automation'];

// The Panel Manufacturing section menu, shown on every page of the section.
// On the overview page the highlighted tab follows the section in view.
export default function PanelNav({ active }) {
  const [current, setCurrent] = useState(active);
  const [thumb, setThumb] = useState(null);
  const inner = useRef(null);
  const hold = useRef(0);

  // Size and place the sliding pill under the selected tab.
  useLayoutEffect(() => {
    const place = () => {
      const el = inner.current?.querySelector(`[data-tab="${current}"]`);
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [current]);

  useEffect(() => {
    if (active !== 'overview') return undefined;
    const update = () => {
      if (Date.now() < hold.current) return;
      const nav = document.querySelector('.pm-subnav');
      const line = (nav ? nav.getBoundingClientRect().bottom : 0) + 120;
      let key = 'overview';
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) key = id;
      }
      setCurrent(key);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
    };
  }, [active]);

  return (
    <nav className="pm-subnav" aria-label="Panel Manufacturing">
      <div className="pm-subnav-inner" ref={inner} data-ready={thumb ? '' : undefined}>
        {thumb && (
          <span className="pm-thumb" aria-hidden="true" style={{ width: thumb.w, transform: `translateX(${thumb.x}px)` }} />
        )}
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={t.href}
            data-tab={t.key}
            onClick={() => { hold.current = Date.now() + 1000; setCurrent(t.key); }}
            className={`pm-tab${current === t.key ? ' active' : ''}`} aria-current={current === t.key ? 'page' : undefined}>
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
