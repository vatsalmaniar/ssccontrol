'use client';

import '../tools.css';
import './panel-ac.css';
import { useState } from 'react';
import { ToolHero, Step, ResultPanel, ToolInfo, useUrlState } from '@/components/ToolKit';
import { downloadReport } from '@/lib/toolReport';
import { TOOL_INFO } from '@/data/tool-info';

const MATERIALS = [
  { value: '5.5', name: 'Painted steel', k: 5.5, desc: 'Standard industrial panel.' },
  { value: '3.7', name: 'Stainless steel', k: 3.7, desc: 'Outdoor and washdown areas.' },
  { value: '12.0', name: 'Aluminium', k: 12, desc: 'Lets in the most heat.' },
  { value: '3.5', name: 'Polycarbonate / GRP', k: 3.5, desc: 'Insulates best.' },
];
const AC_SIZES = [
  { w: 0,     label: 'No AC Required',    wLabel: '0 W',     note: 'Natural convection sufficient' },
  { w: 400,   label: '400 W AC Unit',     wLabel: '400 W',   note: 'Small enclosure / low heat load' },
  { w: 550,   label: '550 W AC Unit',     wLabel: '550 W',   note: 'Small panel cooling' },
  { w: 850,   label: '850 W AC Unit',     wLabel: '850 W',   note: 'Standard panel cooling' },
  { w: 1200,  label: '1.2 kW AC Unit',    wLabel: '1200 W',  note: 'Medium panel' },
  { w: 1800,  label: '1.8 kW AC Unit',    wLabel: '1800 W',  note: 'Medium-large panel' },
  { w: 2500,  label: '2.5 kW AC Unit',    wLabel: '2500 W',  note: 'Large panel' },
  { w: 3500,  label: '3.5 kW AC Unit',    wLabel: '3500 W',  note: 'Large industrial panel' },
  { w: 5000,  label: '5.0 kW AC Unit',    wLabel: '5000 W',  note: 'Extra-large enclosure' },
  { w: 7000,  label: '7.0 kW AC Unit',    wLabel: '7000 W',  note: 'Heavy-duty application' },
  { w: 10000, label: '10 kW AC Unit',     wLabel: '10000 W', note: 'Very high heat load' },
  { w: 99999, label: 'Multiple / Custom', wLabel: 'Custom',  note: 'Multiple units or consult engineer' },
];

const ALT_OPTIONS = [
  { value: '1.00', label: '0 – 1000 m · factor ×1.00' },
  { value: '1.07', label: '1000 – 2000 m · ×1.07' },
  { value: '1.14', label: '2000 – 3000 m · ×1.14' },
  { value: '1.22', label: '3000 – 4000 m · ×1.22' },
  { value: '1.30', label: '4000 – 5000 m · ×1.30' },
];

const SAFETY = [10, 20, 30, 40, 50];

function compute({ material, mount, w, h, d, tin, tout, q, alt, sf }) {
  const k = parseFloat(material);
  const W = parseFloat(w) / 1000, H = parseFloat(h) / 1000, D = parseFloat(d) / 1000;
  const tIn = parseFloat(tin), tOut = parseFloat(tout);
  const Qi = Math.max(0, parseFloat(q) || 0);
  const A = parseFloat(alt), S = parseFloat(sf);
  if (!(W > 0 && H > 0 && D > 0) || isNaN(tIn) || isNaN(tOut)) return null;
  const total = 2 * (W * H + D * H + W * D);
  // wall-mounted: the back face (width x height) sits against the wall
  const area = mount === 'wall' ? total - W * H : total;
  const dT = tOut - tIn;
  const Qs = k * area * Math.max(0, dT);
  const Qt = (Qs + Qi) * A * (1 + S / 100);
  const rec = AC_SIZES.find((s) => s.w >= Qt) || AC_SIZES[AC_SIZES.length - 1];
  return { k, W, H, D, tIn, tOut, dT, Qi, A, S, area, Qs, Qt, rec };
}

export default function PanelACPage() {
  const [material, setMaterial] = useState('5.5');
  const [mount, setMount] = useState('floor');
  const [w, setW] = useState('600');
  const [h, setH] = useState('1200');
  const [d, setD] = useState('400');
  const [tin, setTin] = useState('35');
  const [tout, setTout] = useState('45');
  const [q, setQ] = useState('500');
  const [alt, setAlt] = useState('1.00');
  const [sf, setSf] = useState('20');

  useUrlState({ mat: material, mount, w, h, d, tin, tout, q, alt, sf }, (p) => {
    const num = (k) => { const v = parseFloat(p.get(k)); return isNaN(v) ? null : String(v); };
    if (MATERIALS.some((m) => m.value === p.get('mat'))) setMaterial(p.get('mat'));
    if (p.get('mount') === 'wall' || p.get('mount') === 'floor') setMount(p.get('mount'));
    [['w', setW], ['h', setH], ['d', setD], ['tin', setTin], ['tout', setTout], ['q', setQ], ['sf', setSf]].forEach(([k, f]) => { const v = num(k); if (v !== null) f(v); });
    if (ALT_OPTIONS.some((o) => o.value === p.get('alt'))) setAlt(p.get('alt'));
  });

  const r = compute({ material, mount, w, h, d, tin, tout, q, alt, sf });
  const mat = MATERIALS.find((m) => m.value === material);
  const custom = r && r.rec.w === 99999;
  const none = r && r.rec.w === 0;
  const margin = r ? r.Qt - r.Qs - r.Qi : 0;
  const maxBar = r ? Math.max(r.Qs, r.Qi, margin, 1) : 1;

  const report = () => r && downloadReport('Panel_AC_Selection', {
    title: 'Panel AC Selection Report',
    tool: 'Panel AC Selection Tool',
    label: none ? 'Result' : 'Recommended panel AC',
    headline: none ? 'No panel AC needed' : custom ? 'Multiple units' : r.rec.label,
    sub: none ? 'Natural convection is enough.' : custom ? 'Above 10 kW: split the load across units.' : 'nVent Hoffman panel air conditioner',
    inputs: [
      ['Enclosure', `${mat.name}, ${mount === 'wall' ? 'wall-mounted' : 'floor-standing'}`],
      ['Outside size', `${w} x ${h} x ${d} mm (W x H x D)`],
      ['Temperature', `${r.tIn} °C inside, ${r.tOut} °C outside`],
      ['Heat from equipment', `${r.Qi.toFixed(0)} W`],
      ['Altitude and margin', `Altitude factor ${r.A}, safety margin ${r.S}%`],
    ],
    key: [
      ...(!none && !custom ? [['Cooling capacity', r.rec.wLabel], ['Headroom', `${(r.rec.w - r.Qt).toFixed(0)} W`]] : []),
      ['Total heat load', `${r.Qt.toFixed(0)} W`],
    ],
    specs: [['Heat load', [
      ['Through the walls', `${r.Qs.toFixed(0)} W`],
      ['Equipment inside', `${r.Qi.toFixed(0)} W`],
      ['Altitude and margin', `${margin.toFixed(0)} W`],
    ]], ['Basis', [
      ['Wall material', `${mat.name}, k = ${r.k} W/m²·°C`],
      ['Exposed area', `${r.area.toFixed(2)} m²`],
      ['Temperature difference', `${r.dT.toFixed(1)} °C`],
    ]]],
    specsTitle: 'Heat load calculation',
    note: none ? 'Check the result again if the equipment or the site temperature changes.' : 'Panel AC sizes are typical steps. We will confirm the exact nVent Hoffman model, voltage and mounting.',
  });

  return (
    <main className="page-panel-ac">
      <ToolHero
        variant="panelAc"
        tag="Panel cooling"
        title="Panel AC Selection Tool"
        sub="Work out the heat load in your enclosure and get the right nVent Hoffman panel air conditioner size."
        chips={['Free, no sign-up', 'Heat load in watts', 'nVent Hoffman panel AC', 'Shows the working']}
      />

      <div className="tl-work">
        <div className="tl-steps">
          <Step n="1" title="Enclosure" hint="Material, how it is mounted, and its outside size.">
            <div className="tl-options">
              {MATERIALS.map((o) => (
                <button key={o.value} type="button" className="tl-opt" aria-pressed={material === o.value} onClick={() => setMaterial(o.value)}>
                  <span className="tl-opt-t">{o.name}</span>
                  <span className="tl-opt-s">k = {o.k} W/m²·°C. {o.desc}</span>
                </button>
              ))}
            </div>
            <div className="tl-options">
              {[['floor', 'Floor-standing', 'All 6 faces exchange heat.'], ['wall', 'Wall-mounted', 'Back face is against the wall, 5 faces count.']].map(([k, t, s]) => (
                <button key={k} type="button" className="tl-opt" aria-pressed={mount === k} onClick={() => setMount(k)}>
                  <span className="tl-opt-t">{t}</span>
                  <span className="tl-opt-s">{s}</span>
                </button>
              ))}
            </div>
            <div className="tl-3col">
              {[['w', 'Width', w, setW], ['h', 'Height', h, setH], ['d', 'Depth', d, setD]].map(([id, l, v, f]) => (
                <div className="tl-field" key={id}>
                  <label htmlFor={id}>{l}</label>
                  <div className="tl-num"><input id={id} type="number" inputMode="numeric" min="100" max="3000" value={v} onChange={(e) => f(e.target.value)} /><span>mm</span></div>
                </div>
              ))}
            </div>
            {r && <p className="tl-help">Exposed surface: <strong>{r.area.toFixed(2)} m²</strong> ({mount === 'wall' ? '5 faces' : '6 faces'}).</p>}
          </Step>

          <Step n="2" title="Temperatures" hint="The temperature you want inside, and the hottest it gets outside the panel.">
            <div className="tl-2col">
              <div className="tl-field">
                <label htmlFor="tin">Inside, wanted</label>
                <div className="tl-num"><input id="tin" type="number" inputMode="numeric" min="20" max="60" value={tin} onChange={(e) => setTin(e.target.value)} /><span>°C</span></div>
              </div>
              <div className="tl-field">
                <label htmlFor="tout">Outside, hottest</label>
                <div className="tl-num"><input id="tout" type="number" inputMode="numeric" min="10" max="70" value={tout} onChange={(e) => setTout(e.target.value)} /><span>°C</span></div>
              </div>
            </div>
            {r && <p className="tl-help">{r.dT > 0
              ? <>Outside is <strong>{r.dT.toFixed(1)}°C hotter</strong>, so heat flows in through the walls.</>
              : <>Outside is not hotter than inside, so the walls add no heat. A filter fan may be enough.</>}</p>}
          </Step>

          <Step n="3" title="Heat from the equipment inside" hint="Add up the watt losses of drives, power supplies, PLCs and switchgear. A VFD gives off roughly 3% of its rating.">
            <div className="tl-field">
              <label htmlFor="q">Internal heat load</label>
              <div className="tl-num"><input id="q" type="number" inputMode="numeric" min="0" max="20000" step="50" value={q} onChange={(e) => setQ(e.target.value)} /><span>W</span></div>
            </div>
            <input type="range" min="0" max="8000" step="50" value={Math.min(8000, parseFloat(q) || 0)} style={{ '--pct': (Math.min(8000, parseFloat(q) || 0) / 80) + '%' }} onChange={(e) => setQ(e.target.value)} aria-label="Internal heat load slider" />
          </Step>

          <Step n="4" title="Site and margin">
            <div className="tl-2col">
              <div className="tl-field">
                <label htmlFor="alt">Altitude</label>
                <div className="custom-select-wrap">
                  <select id="alt" className="custom-select compact" value={alt} onChange={(e) => setAlt(e.target.value)}>
                    {ALT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <span className="select-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg></span>
                </div>
              </div>
              <div className="tl-field">
                <label>Safety margin</label>
                <div className="tl-presets" role="group" aria-label="Safety margin">
                  {SAFETY.map((s) => <button key={s} type="button" className="tl-preset" aria-pressed={String(s) === String(sf)} onClick={() => setSf(String(s))}>{s}%</button>)}
                </div>
              </div>
            </div>
          </Step>
        </div>

        <ResultPanel
          empty={!r && 'Enter the enclosure size and temperatures to see the heat load.'}
          eyebrow={none ? 'Result' : 'Recommended panel AC'}
          headline={r && (custom ? 'Multiple units' : r.rec.label)}
          headlineSub={r && (none ? 'Natural convection is enough' : custom ? 'Above 10 kW: split the load across units' : 'nVent Hoffman panel air conditioner')}
          rows={r ? [
            ['Total heat load', `${r.Qt.toFixed(0)} W`, `${(r.Qt / 1000).toFixed(2)} kW`],
            ...(!none && !custom ? [['Unit capacity', r.rec.wLabel], ['Headroom', `${(r.rec.w - r.Qt).toFixed(0)} W`]] : []),
          ] : []}
          note={r && !none && 'Panel AC sizes are typical steps. We will confirm the exact nVent Hoffman model, voltage and mounting.'}
          enquiry={r && !none && { brand: 'nvent', product: `nVent Hoffman panel AC ${custom ? 'multiple units' : r.rec.wLabel}, ${r.Qt.toFixed(0)} W load, ${w}x${h}x${d} mm` }}
          onDownload={report}
        >
          {r && (
            <div className="tl-break" aria-label="Heat load breakdown">
              {[['Through walls', r.Qs, ''], ['Equipment', r.Qi, 'alt'], ['Altitude + margin', margin, 'mul']].map(([l, v, c]) => (
                <div className="tl-break-row" key={l}>
                  <span>{l}</span>
                  <i className={c} style={{ width: `${(v / maxBar) * 100}%` }} />
                  <b>{v.toFixed(0)} W</b>
                </div>
              ))}
            </div>
          )}
        </ResultPanel>
      </div>

      <ToolInfo info={TOOL_INFO['panel-ac']} />
    </main>
  );
}
