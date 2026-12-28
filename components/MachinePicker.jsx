'use client';

import { useEffect, useRef, useState } from 'react';

// Chooses the machine in the 3D view: arrows step through them, the name opens all of them
// with a picture each (public/machines/<key>.webp, taken from the 3D models).
export default function MachinePicker({ items, selected, onSelect }) {
  const keys = Object.keys(items).filter((k) => !items[k].hidden);
  const at = keys.indexOf(selected);
  const [open, setOpen] = useState(false);
  const [warm, setWarm] = useState(false); // pictures load once someone reaches for the button
  const rootRef = useRef(null);
  const nameRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    gridRef.current?.querySelector('[aria-current]')?.focus({ preventScroll: true });
    const away = (e) => { if (!rootRef.current?.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); nameRef.current?.focus(); } };
    document.addEventListener('pointerdown', away);
    document.addEventListener('focusin', away);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('focusin', away); document.removeEventListener('keydown', key); };
  }, [open]);

  const step = (d) => { setOpen(false); onSelect(keys[(at + d + keys.length) % keys.length]); };
  const choose = (k) => { setOpen(false); nameRef.current?.focus({ preventScroll: true }); onSelect(k); };

  return (
    <div className="mp" ref={rootRef}>
      <div className="mp-bar">
        <button type="button" className="mp-step" aria-label="Previous machine" onClick={() => step(-1)}><span className="mp-chev is-prev" /></button>
        <button type="button" className="mp-name" ref={nameRef} title={`See all ${keys.length} machines`} aria-expanded={open} aria-controls="mp-all"
          onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)} onClick={() => { setWarm(true); setOpen(!open); }}>
          <span className="mp-label" aria-live="polite">{items[selected].label}</span>
          <span className="mp-count">See all {keys.length}</span>
          <span className="mp-chev is-down" />
        </button>
        <button type="button" className="mp-step" aria-label="Next machine" onClick={() => step(1)}><span className="mp-chev is-next" /></button>
      </div>

      <div className="mp-all" id="mp-all" hidden={!open}>
        <ul className="mp-grid" ref={gridRef}>
          {keys.map((k) => (
            <li key={k}>
              <button type="button" className="mp-tile" data-k={k} aria-current={k === selected ? 'true' : undefined} onClick={() => choose(k)}>
                <img src={`/machines/${k}.webp`} alt="" width="480" height="312" loading={warm ? 'eager' : 'lazy'} decoding="async" />
                <span>{items[k].label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
