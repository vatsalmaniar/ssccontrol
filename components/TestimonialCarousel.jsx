'use client';

import { useEffect, useRef, useState } from 'react';

// Two quotes side by side, one on a phone. Native scrolling does the swipe; the
// arrows and dots only scroll the track. It never moves on its own.
export default function TestimonialCarousel({ items }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [stops, setStops] = useState(items.length); // places the track can rest

  const offsetFor = (i) => {
    const el = track.current;
    return Math.min(el.children[i].offsetLeft - el.children[0].offsetLeft, el.scrollWidth - el.clientWidth);
  };

  const go = (i) => {
    const next = Math.max(0, Math.min(stops - 1, i));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current.scrollTo({ left: offsetFor(next), behavior: still ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const el = track.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const perView = Math.max(1, Math.floor((el.clientWidth + 24) / el.children[0].offsetWidth));
      const count = Math.max(1, items.length - perView + 1);
      let best = 0;
      for (let i = 1; i < count; i += 1) {
        if (Math.abs(offsetFor(i) - el.scrollLeft) < Math.abs(offsetFor(best) - el.scrollLeft)) best = i;
      }
      setStops(count);
      setActive(best);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items.length]);

  return (
    <div className="tc" role="region" aria-roledescription="carousel" aria-label="What people say about SSC Control">
      <div className="tc-track" ref={track} tabIndex={0} aria-label="Testimonials, scroll sideways">
        {items.map((t) => (
          <figure className="testi-card tc-card" key={t.author}>
            <blockquote className="testi-quote">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption>
              <div className="testi-author">{t.author}</div>
              <div className="testi-role">{t.role}, {t.company}</div>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="tc-nav">
        <button type="button" className="tc-arrow" aria-label="Previous testimonial" disabled={active === 0} onClick={() => go(active - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <div className="tc-dots">
          {items.slice(0, stops).map((t, i) => (
            <button type="button" key={t.author} className="tc-dot" aria-label={`Go to testimonial ${i + 1}, ${t.author}`} aria-current={i === active ? 'true' : undefined} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" className="tc-arrow" aria-label="Next testimonial" disabled={active === stops - 1} onClick={() => go(active + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
