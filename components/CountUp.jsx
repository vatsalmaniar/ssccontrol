'use client';

import { useEffect, useRef, useState } from 'react';

// Counts from 0 up to `to` once, when the number scrolls into view.
// Server render shows the final value (SEO / no-JS); reduced motion shows it too.
export default function CountUp({ to, duration = 1600 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    setValue(0);
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4); // ease-out: fast start, gentle landing
          setValue(Math.round(eased * to));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  // An invisible copy of the final number holds the width, so the trailing "+"
  // never slides while the digits grow.
  return (
    <span ref={ref} style={{ display: 'inline-grid' }}>
      <span style={{ gridArea: '1 / 1', visibility: 'hidden' }} aria-hidden="true">{to}</span>
      <span style={{ gridArea: '1 / 1' }}>{value}</span>
    </span>
  );
}
