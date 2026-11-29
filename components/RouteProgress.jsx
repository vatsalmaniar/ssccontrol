'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

// Thin progress bar at the top of the screen while the next page loads.
// Starts when an internal link to another page is clicked; completes when the
// route (pathname) changes. Ignores new-tab clicks, downloads, external links,
// same-page/hash links. Gives up after 12s so it can never get stuck.
export default function RouteProgress() {
  const pathname = usePathname();
  const [state, setState] = useState('idle'); // idle | loading | done
  const timers = useRef([]);
  const startedAt = useRef(0);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      let url;
      try {
        url = new URL(a.getAttribute('href'), window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (/\.(pdf|xlsx?|docx?|zip|png|jpe?g|webp)$/i.test(url.pathname)) return;
      const norm = (p) => p.replace(/\/+$/, '') || '/';
      if (norm(url.pathname) === norm(window.location.pathname)) return; // same page / hash link
      clear();
      startedAt.current = performance.now();
      setState('loading');
      timers.current.push(setTimeout(() => setState('idle'), 12000));
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // New route rendered: finish the bar, then hide it.
  useEffect(() => {
    setState((s) => {
      if (s !== 'loading') return s;
      clear();
      // Finished before the bar became visible (120ms delay): just hide it.
      if (performance.now() - startedAt.current < 140) return 'idle';
      timers.current.push(setTimeout(() => setState('idle'), 450));
      return 'done';
    });
  }, [pathname]);

  useEffect(() => clear, []);

  return <div className={`route-progress ${state}`} aria-hidden="true" />;
}
