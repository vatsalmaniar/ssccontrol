'use client';

import Link from '@/components/SiteLink';
import { usePathname } from 'next/navigation';

const TABS = [
  { label: 'Company', href: '/about' },
  { label: 'Leadership', href: '/about/leadership' },
  { label: 'Awards & Recognitions', href: '/about/awards' },
  { label: 'Heritage', href: '/about/heritage' },
];

export default function AboutNav() {
  const raw = usePathname() || '/about';
  const pathname = raw.length > 1 ? raw.replace(/\/+$/, '') : raw;
  return (
    <div className="about-subnav">
      <div className="about-subnav-inner">
        {TABS.map((t) => {
          const active = t.href === '/about' ? pathname === '/about' : pathname.startsWith(t.href);
          return (
            <Link key={t.href} href={t.href} className={`about-tab${active ? ' active' : ''}`}>
              {t.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
