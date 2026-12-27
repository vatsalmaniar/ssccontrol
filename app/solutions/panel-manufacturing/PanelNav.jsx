import Link from 'next/link';
import { PM_BASE } from '@/data/panels';

const TABS = [
  { key: 'overview', label: 'Overview', href: PM_BASE },
  { key: 'power', label: 'Power Panels', href: `${PM_BASE}#power` },
  { key: 'automation', label: 'Automation Panels', href: `${PM_BASE}#automation` },
  { key: 'factory', label: 'Factory & Quality', href: `${PM_BASE}/factory` },
];

// The Panel Manufacturing section menu, shown on every page of the section.
export default function PanelNav({ active }) {
  return (
    <nav className="pm-subnav" aria-label="Panel Manufacturing">
      <div className="pm-subnav-inner">
        {TABS.map((t) => (
          <Link key={t.key} href={t.href} className={`pm-tab${active === t.key ? ' active' : ''}`} aria-current={active === t.key ? 'page' : undefined}>
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
