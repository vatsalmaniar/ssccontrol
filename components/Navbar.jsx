'use client';

import { useState, useEffect, useRef } from 'react';
import Link from '@/components/SiteLink';
import ProductSearch from '@/components/ProductSearch';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, ROUTES, SOLUTION_LINKS, BRAND_LINKS, ABOUT_LINKS, TOOL_LINKS, AUDIENCE_LINKS } from '@/lib/routes';
import { COMPANY } from '@/data/site';

const MENU_BRANDS = BRAND_LINKS.filter((b) => b.menu !== false);

function isActive(pathname, href) {
  if (!href || href === '#') return false;
  if (href === '/') return pathname === '/';
  if (href.startsWith('/#')) return false;
  return pathname === href || pathname.startsWith(href + '/');
}

const Caret = () => (
  <svg className="nav-caret" width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function MegaPanel({ which, onNavigate }) {
  if (which === 'solutions') {
    return (
      <div className="mega-inner">
        <div className="mega-cols">
          <div className="mega-head">What We Do</div>
          <div className="mega-grid mega-grid-2">
            {SOLUTION_LINKS.map((s) =>
              s.external ? (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="mega-item" onClick={onNavigate}>
                  <span className="mega-item-label">{s.label}</span>
                  <span className="mega-item-desc">{s.desc}</span>
                </a>
              ) : (
                <Link key={s.label} href={s.href} className="mega-item" onClick={onNavigate}>
                  <span className="mega-item-label">{s.label}</span>
                  <span className="mega-item-desc">{s.desc}</span>
                </Link>
              )
            )}
          </div>
          <div className="mega-head mega-head-2">Who We Serve</div>
          <div className="mega-grid mega-grid-2">
            {AUDIENCE_LINKS.map((a) => (
              <Link key={a.label} href={a.href} className="mega-item" onClick={onNavigate}>
                <span className="mega-item-label">{a.label}</span>
                <span className="mega-item-desc">{a.desc}</span>
              </Link>
            ))}
          </div>
        </div>
        <Link href={ROUTES.contact} className="mega-feature" onClick={onNavigate}>
          <div className="mega-feature-label">60 Years of Engineering</div>
          <h4>From automation to safety, one trusted partner.</h4>
          <p>Conventional and advanced solutions, tailored to your operations.</p>
          <span className="mega-feature-cta">Talk to our team &rarr;</span>
        </Link>
      </div>
    );
  }
  if (which === 'tools') {
    return (
      <div className="mega-inner">
        <div className="mega-cols">
          <div className="mega-head">Engineering Tools</div>
          <div className="mega-grid mega-grid-2">
            {TOOL_LINKS.map((t) => (
              <Link key={t.label} href={t.href} className="mega-item" onClick={onNavigate}>
                <span className="mega-item-label">{t.label}</span>
                <span className="mega-item-desc">{t.desc}</span>
              </Link>
            ))}
          </div>
        </div>
        <Link href={ROUTES.contact} className="mega-feature" onClick={onNavigate}>
          <div className="mega-feature-label">Free Selection Tools</div>
          <h4>Spec the right product, faster.</h4>
          <p>Quick selectors for starters, panel cooling and drives.</p>
          <span className="mega-feature-cta">Need help? Talk to us &rarr;</span>
        </Link>
      </div>
    );
  }
  if (which === 'about') {
    return (
      <div className="mega-inner">
        <div className="mega-cols">
          <div className="mega-head">About SSC</div>
          <div className="mega-grid mega-grid-2">
            {ABOUT_LINKS.map((a) => (
              <Link key={a.label} href={a.href} className="mega-item" onClick={onNavigate}>
                <span className="mega-item-label">{a.label}</span>
                <span className="mega-item-desc">{a.desc}</span>
              </Link>
            ))}
          </div>
        </div>
        <Link href="/about/heritage" className="mega-feature" onClick={onNavigate}>
          <div className="mega-feature-label">Since 1966</div>
          <h4>60 years of trust.</h4>
          <p>From a 1966 founding to a future-ready engineering company.</p>
          <span className="mega-feature-cta">Explore our heritage &rarr;</span>
        </Link>
      </div>
    );
  }
  return (
    <div className="mega-inner">
      <div className="mega-cols">
        <div className="mega-head">Our Brands</div>
        <div className="mega-grid mega-grid-3">
          {MENU_BRANDS.map((b) => (
            <Link key={b.label} href={b.href} className="mega-item" onClick={onNavigate}>
              <span className="mega-item-label">{b.label}</span>
            </Link>
          ))}
        </div>
      </div>
      <Link href={ROUTES.partners} className="mega-feature" onClick={onNavigate}>
        <div className="mega-feature-label">Authorised Channel Partner</div>
        <h4>Genuine products, full warranty.</h4>
        <p>12+ of the world&rsquo;s leading automation &amp; electrical brands.</p>
        <span className="mega-feature-cta">View all partners &rarr;</span>
      </Link>
    </div>
  );
}

// Mobile menu sub-items (same lists as the desktop mega menus).
const MOBILE_SUBS = {
  solutions: [{ heading: 'What We Do' }, ...SOLUTION_LINKS, { heading: 'Who We Serve' }, ...AUDIENCE_LINKS],
  partners: [{ label: 'All partners', href: ROUTES.partners }, ...MENU_BRANDS],
  tools: TOOL_LINKS,
  about: ABOUT_LINKS,
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMegaNow] = useState(null);
  // Hover intent: a short wait before a panel OPENS (sweeping across the bar
  // doesn't flash panels); switching between open menus and closing are immediate.
  const intent = useRef(null);
  // The panel is always in the page (closed) so even the first open animates;
  // it keeps showing the last menu's content while it closes.
  const lastMega = useRef('solutions');
  const setMega = (key) => {
    clearTimeout(intent.current);
    if (key && !mega) intent.current = setTimeout(() => setMegaNow(key), 80);
    else setMegaNow(key);
  };
  if (mega) lastMega.current = mega;
  useEffect(() => () => clearTimeout(intent.current), []);
  const [sub, setSub] = useState(null); // which mobile sub-menu is expanded
  const pathname = usePathname() || '/';

  // Lock page scroll and hide floating buttons while the mobile menu is open;
  // close the menu whenever the route changes.
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const here = Object.keys(MOBILE_SUBS).find((k) => MOBILE_SUBS[k].some((x) => isActive(pathname, x.href)));
    setSub(here || null);
  }, [open, pathname]);
  // Widening the window past the mobile breakpoint closes the menu (its close
  // button only exists on small screens), which also unlocks page scroll.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 861px)');
    const onChange = (e) => { if (e.matches) setOpen(false); };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <div className={`nav-shell${mega ? ' mega-open' : ''}`} onMouseLeave={() => setMega(null)}>
        <nav>
          <Link href={ROUTES.home} onMouseEnter={() => setMega(null)}>
            <img src="/ssc-logo-nav.png" width={640} height={360} className="logo-img" alt={`${COMPANY.name} logo`} />
          </Link>

          <div className="nav-links">
            {NAV_LINKS.map((l) =>
              l.mega ? (
                <Link
                  key={l.label}
                  href={l.href}
                  className={`nav-mega-link${mega === l.mega ? ' mega-active' : ''}${isActive(pathname, l.href) ? ' active' : ''}`}
                  onMouseEnter={() => setMega(l.mega)}
                  onClick={() => setMega(null)}
                >
                  {l.label}
                  <Caret />
                </Link>
              ) : (
                <Link
                  key={l.label}
                  href={l.href}
                  className={isActive(pathname, l.href) ? 'active' : undefined}
                  onMouseEnter={() => setMega(null)}
                >
                  {l.label}
                </Link>
              )
            )}
          </div>

          <div className="nav-side" onMouseEnter={() => setMega(null)}>
            <ProductSearch onOpen={() => { setMega(null); setOpen(false); }} />
            <Link href={ROUTES.enquiry} className="nav-cta">
              Get in Touch
            </Link>
            <button
              className={`hamburger${open ? ' open' : ''}`}
              aria-label="Toggle navigation"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>

        <div className={`mega-panel${mega ? ' open' : ''}`} aria-hidden={!mega}>
          <MegaPanel which={lastMega.current} onNavigate={() => setMega(null)} />
        </div>
      </div>

      <div className={`mega-scrim${mega ? ' open' : ''}`} aria-hidden="true" />

      <div className={`mobile-nav${open ? ' open' : ''}`}>
        {NAV_LINKS.map((l) =>
          l.mega && MOBILE_SUBS[l.mega] ? (
            <div className="mnav-group" key={l.label}>
              <button
                type="button"
                className={`mnav-toggle${sub === l.mega ? ' open' : ''}${isActive(pathname, l.href) || MOBILE_SUBS[l.mega].some((x) => x.href && isActive(pathname, x.href)) ? ' active' : ''}`}
                aria-expanded={sub === l.mega}
                onClick={() => setSub((v) => (v === l.mega ? null : l.mega))}
              >
                {l.label}
                <Caret />
              </button>
              {sub === l.mega && (
                <div className="mnav-sub">
                  {MOBILE_SUBS[l.mega].map((x) =>
                    x.heading ? (
                      <div key={x.heading} className="mnav-head">{x.heading}</div>
                    ) : x.external ? (
                      <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                        {x.label}
                      </a>
                    ) : (
                      <Link
                        key={x.label}
                        href={x.href}
                        className={isActive(pathname, x.href) ? 'active' : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {x.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={l.label}
              href={l.href}
              className={isActive(pathname, l.href) ? 'active' : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          )
        )}
        <Link href={ROUTES.enquiry} className="nav-cta" onClick={() => setOpen(false)}>
          Get in Touch
        </Link>
      </div>
    </>
  );
}
