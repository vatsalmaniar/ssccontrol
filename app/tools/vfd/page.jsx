'use client';
import '../tools.css';
import './vfd.css';
import { useState } from 'react';
import { ToolHero, Step, ResultPanel, FullTable, ToolInfo, useUrlState } from '@/components/ToolKit';
import { downloadReport } from '@/lib/toolReport';
import { TOOL_INFO } from '@/data/tool-info';

// ── VFD DATA (Mitsubishi FR-A840 / FR-A842, 400V 3-phase)
// [model, SLD_kW, SLD_A, LD_kW, LD_A, ND_kW, ND_A]
const VFD = [
  ["FR-A840-00023-2-60",  0.75, 2.3,   0.75, 2.1,  0.4,  1.5],
  ["FR-A840-00038-2-60",  1.5,  3.8,   1.5,  3.5,  0.75, 2.5],
  ["FR-A840-00052-2-60",  2.2,  5.2,   2.2,  4.8,  1.5,  4],
  ["FR-A840-00083-2-60",  3.7,  8.3,   3.7,  7.6,  2.2,  6],
  ["FR-A840-00126-2-60",  5.5,  12.6,  5.5,  11.5, 3.7,  9],
  ["FR-A840-00170-2-60",  7.5,  17,    7.5,  16,   5.5,  12],
  ["FR-A840-00250-2-60",  11,   25,    11,   23,   7.5,  17],
  ["FR-A840-00310-2-60",  15,   31,    15,   29,   11,   23],
  ["FR-A840-00380-2-60",  18.5, 38,    18.5, 35,   15,   31],
  ["FR-A840-00470-2-60",  22,   47,    22,   43,   18.5, 38],
  ["FR-A840-00620-2-60",  30,   62,    30,   57,   22,   44],
  ["FR-A840-00770-2-60",  37,   77,    37,   70,   30,   57],
  ["FR-A840-00930-2-60",  45,   93,    45,   85,   37,   71],
  ["FR-A840-01160-2-60",  55,   116,   55,   106,  45,   86],
  ["FR-A840-01800-2-60",  90,   180,   75,   144,  55,   110],
  ["FR-A840-02160-2-60",  110,  216,   90,   180,  75,   144],
  ["FR-A840-02600-2-60",  132,  260,   110,  216,  90,   180],
  ["FR-A840-03250-2-60",  160,  325,   132,  260,  110,  216],
  ["FR-A840-03610-2-60",  185,  361,   160,  325,  132,  260],
  ["FR-A840-04320-2-60",  220,  432,   185,  361,  160,  325],
  ["FR-A840-04810-2-60",  250,  481,   220,  432,  185,  361],
  ["FR-A840-05470-2-60",  280,  547,   250,  481,  220,  432],
  ["FR-A840-06100-2-60",  315,  610,   280,  547,  250,  481],
  ["FR-A840-06830-2-60",  355,  683,   315,  610,  280,  547],
  ["FR-A842-07700-2-60",  400,  770,   355,  683,  315,  610],
  ["FR-A842-08660-2-60",  450,  866,   400,  770,  355,  683],
  ["FR-A842-09620-2-60",  500,  962,   450,  866,  400,  770],
  ["FR-A842-10940-2-60",  560,  1094,  500,  962,  450,  866],
  ["FR-A842-12120-2-60",  630,  1212,  560,  1094, 500,  962],
];

// ── FR-D800 (Mitsubishi FR-D800 Instruction Manual (Connection), IB(NA)-0601029ENG-A, 4.1 Inverter rating)
// [model, SLD_kW, SLD_A, ND_kW, ND_A]; FR-D820S is ND only.
const D840 = [
  ['FR-D840-0.4K-012', 0.75, 2.2, 0.4, 1.2],
  ['FR-D840-0.75K-022', 1.5, 3.7, 0.75, 2.2],
  ['FR-D840-1.5K-037', 2.2, 5, 1.5, 3.7],
  ['FR-D840-2.2K-050', 3.7, 8.1, 2.2, 5],
  ['FR-D840-3.7K-081', 5.5, 12, 3.7, 8.1],
  ['FR-D840-5.5K-120', 7.5, 16.3, 5.5, 12],
  ['FR-D840-7.5K-163', 11, 23, 7.5, 16.3],
];
const D820 = [
  ['FR-D820-0.1K-008', 0.2, 1.4, 0.1, 0.8],
  ['FR-D820-0.2K-014', 0.4, 2.5, 0.2, 1.4],
  ['FR-D820-0.4K-025', 0.75, 4.2, 0.4, 2.5],
  ['FR-D820-0.75K-042', 1.1, 6, 0.75, 4.2],
  ['FR-D820-1.5K-070', 2.2, 10, 1.5, 7],
  ['FR-D820-2.2K-100', 3.7, 16.5, 2.2, 10],
  ['FR-D820-3.7K-165', 5.5, 23.8, 3.7, 16.5],
  ['FR-D820-5.5K-238', 7.5, 31.8, 5.5, 23.8],
  ['FR-D820-7.5K-318', 11, 45, 7.5, 31.8],
];
const D820S = [
  ['FR-D820S-0.1K-008', 0.1, 0.8],
  ['FR-D820S-0.2K-014', 0.2, 1.4],
  ['FR-D820S-0.4K-025', 0.4, 2.5],
  ['FR-D820S-0.75K-042', 0.75, 4.2],
  ['FR-D820S-1.5K-070', 1.5, 7],
  ['FR-D820S-2.2K-100', 2.2, 10],
];

const OL = {
  A: { SLD: ['110% for 1 min, 120% for 3 s', '40\u00b0C'], LD: ['120% for 1 min, 150% for 3 s', '50\u00b0C'], ND: ['150% for 1 min, 200% for 3 s', '50\u00b0C'] },
  D: { SLD: ['110% for 60 s, 120% for 3 s', '40\u00b0C'], ND: ['150% for 60 s, 200% for 0.5 s', '50\u00b0C'] },
};
// Each series: rows per duty as [model, kW, A].
const pick = (t, ki, ai) => t.map((r) => [r[0], r[ki], r[ai]]);
const SERIES = {
  A840: { name: 'FR-A800', family: 'A', supply: '400', label: 'FR-A840 / FR-A842', out: '380 to 480 V three-phase',
    duty: { SLD: pick(VFD, 1, 2), LD: pick(VFD, 3, 4), ND: pick(VFD, 5, 6) } },
  D840: { name: 'FR-D800', family: 'D', supply: '400', label: 'FR-D840', out: '380 to 480 V three-phase',
    duty: { SLD: pick(D840, 1, 2), ND: pick(D840, 3, 4) } },
  D820: { name: 'FR-D800', family: 'D', supply: '200', label: 'FR-D820', out: '200 to 240 V three-phase',
    duty: { SLD: pick(D820, 1, 2), ND: pick(D820, 3, 4) } },
  D820S: { name: 'FR-D800', family: 'D', supply: '1ph', label: 'FR-D820S', out: '200 to 240 V three-phase (from a single-phase supply)',
    duty: { ND: pick(D820S, 1, 2) } },
};
const SUPPLIES = [
  { key: '400', name: '400 V three-phase', desc: '380 to 480 V. Most Indian plants.' },
  { key: '200', name: '230 V three-phase', desc: '200 to 240 V three-phase.' },
  { key: '1ph', name: '230 V single-phase', desc: 'Up to 2.2 kW. Motor must be 230 V three-phase.' },
];
const FAMILIES = [
  { key: 'auto', name: 'Best fit', desc: 'FR-D800 where it covers the motor, otherwise FR-A800.' },
  { key: 'D', name: 'FR-D800 compact', desc: 'Simple machines, fans, pumps, conveyors. Up to 7.5 kW ND.' },
  { key: 'A', name: 'FR-A800 advanced', desc: 'High performance, vector control. Up to 630 kW.' },
];
const DUTIES = [
  { key: 'SLD', name: 'Super Light Duty', tag: 'Fans and pumps' },
  { key: 'LD', name: 'Light Duty', tag: 'General machines' },
  { key: 'ND', name: 'Normal Duty', tag: 'Heavy starting' },
];
const PRESETS = [0.37, 0.75, 1.5, 2.2, 3.7, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55, 75, 90, 110, 132, 160, 200];
const HP_PER_KW = 1.34102;
const fmt = (n, d = 2) => String(Math.round(n * 10 ** d) / 10 ** d);

// series available for a supply + family choice, in preference order
function candidates(supply, family) {
  if (supply === '1ph') return ['D820S'];
  if (supply === '200') return ['D820'];
  if (family === 'D') return ['D840'];
  if (family === 'A') return ['A840'];
  return ['D840', 'A840'];
}
function select(kw, supply, family, duty) {
  if (!(kw > 0)) return null;
  for (const s of candidates(supply, family)) {
    const rows = SERIES[s].duty[duty];
    if (!rows) continue;
    const i = rows.findIndex((r) => r[1] >= kw);
    if (i >= 0) return { s, i, row: rows[i] };
  }
  return null;
}
const dutiesFor = (supply, family) => {
  const set = new Set();
  candidates(supply, family).forEach((s) => Object.keys(SERIES[s].duty).forEach((d) => set.add(d)));
  return set;
};
const maxFor = (supply, family, duty) => Math.max(0, ...candidates(supply, family).map((s) => SERIES[s].duty[duty]?.at(-1)[1] || 0));

export default function VfdPage() {
  const [kw, setKw] = useState('7.5');
  const [hp, setHp] = useState(fmt(7.5 * HP_PER_KW));
  const [supply, setSupply] = useState('400');
  const [family, setFamily] = useState('auto');
  const [dutyPick, setDuty] = useState('ND');

  const setFromKw = (v) => { setKw(v); const n = parseFloat(v); setHp(n > 0 ? fmt(n * HP_PER_KW) : ''); };
  const setFromHp = (v) => { setHp(v); const n = parseFloat(v); setKw(n > 0 ? fmt(n / HP_PER_KW) : ''); };

  useUrlState({ kw, supply, series: family, duty: dutyPick }, (q) => {
    const k = parseFloat(q.get('kw'));
    if (k > 0) setFromKw(String(k));
    if (SUPPLIES.some((s) => s.key === q.get('supply'))) setSupply(q.get('supply'));
    const f = (q.get('series') || '').toUpperCase();
    if (f === 'A' || f === 'D') setFamily(f); else if (f === 'AUTO') setFamily('auto');
    const d = (q.get('duty') || '').toUpperCase();
    if (DUTIES.some((o) => o.key === d)) setDuty(d);
  });

  const kwN = parseFloat(kw);
  const familyEff = supply === '400' ? family : 'D';
  const avail = dutiesFor(supply, familyEff);
  const duty = avail.has(dutyPick) ? dutyPick : 'ND';
  const dutyMoved = duty !== dutyPick;
  const pickd = select(kwN, supply, familyEff, duty);
  const ser = pickd && SERIES[pickd.s];
  const row = pickd?.row;
  const [ol, amb] = ser ? OL[ser.family][duty] : ['', ''];
  const dName = DUTIES.find((o) => o.key === duty).name;
  // the other family as an alternative, on 400 V only
  const alt = row && supply === '400' && family === 'auto' && ser.family === 'D' ? select(kwN, '400', 'A', duty === 'SLD' || duty === 'ND' ? duty : 'ND') : null;

  const tableSeries = candidates(supply, familyEff);
  const report = () => row && downloadReport('VFD_Selection', {
    title: 'VFD Selection',
    tool: 'VFD Selection Tool',
    basis: `${duty} rating, ${amb} ambient`,
    headline: `Mitsubishi Electric ${row[0]}`,
    sub: `${ser.name} series, ${duty} rating. SSC Control is an authorised Mitsubishi Electric partner.`,
    inputs: [
      ['Supply', SUPPLIES.find((s) => s.key === supply).name],
      ['Motor power', `${fmt(kwN)} kW (${fmt(kwN * HP_PER_KW, 1)} HP)`],
      ['Duty', `${duty}, ${dName}`],
    ],
    results: [
      ['Rated output', `${row[1]} kW`, `${fmt(row[1] * HP_PER_KW, 1)} HP`],
      ['Rated current', `${row[2]} A`, `at ${amb} ambient`],
      ['Overload', ol],
      ['Output', ser.out],
      ...(alt ? [['FR-A800 option', alt.row[0], `${alt.row[2]} A`]] : []),
    ],
    total: ['Recommended VFD', row[0]],
    note: supply === '1ph'
      ? `Single-phase in, three-phase 230 V out: the motor must be a 230 V three-phase motor (delta). Check that its nameplate current is no more than ${row[2]} A.`
      : `Check that your motor nameplate current is no more than ${row[2]} A.`,
  });

  const emptyMsg = !(kwN > 0)
    ? 'Enter the motor power to see the matching drive.'
    : `${kwN} kW is above the range for this supply and duty (up to ${maxFor(supply, familyEff, duty)} kW${supply !== '400' ? ' on FR-D800' : ''}). ${supply === '400' && family === 'D' ? 'Choose FR-A800 or Best fit, or s' : 'S'}end us the details and we will suggest a drive.`;

  return (
    <main className="page-vfd">
      <ToolHero
        variant="vfd"
        tag="Variable frequency drive selection"
        title="VFD Selection Tool"
        sub="Enter your supply, motor power and duty, and get the matching Mitsubishi Electric FR-D800 or FR-A800 drive with its rated current."
        chips={['Free, no sign-up', 'Mitsubishi FR-D800 and FR-A800', '230 V and 400 V', '0.1 to 630 kW']}
      />

      <div className="tl-work">
        <div className="tl-steps">
          <Step n="1" title="Supply">
            <div className="tl-options">
              {SUPPLIES.map((o) => (
                <button key={o.key} type="button" className="tl-opt" aria-pressed={supply === o.key} onClick={() => setSupply(o.key)}>
                  <span className="tl-opt-t">{o.name}</span>
                  <span className="tl-opt-s">{o.desc}</span>
                </button>
              ))}
            </div>
          </Step>

          <Step n="2" title="Motor rated power" hint="Type kW or HP, or pick a standard motor size.">
            <div className="tl-2col">
              <div className="tl-field">
                <label htmlFor="kw">Kilowatts</label>
                <div className="tl-num"><input id="kw" type="number" inputMode="decimal" min="0.1" step="0.01" value={kw} onChange={(e) => setFromKw(e.target.value)} /><span>kW</span></div>
              </div>
              <div className="tl-field">
                <label htmlFor="hp">Horsepower</label>
                <div className="tl-num"><input id="hp" type="number" inputMode="decimal" min="0.1" step="0.01" value={hp} onChange={(e) => setFromHp(e.target.value)} /><span>HP</span></div>
              </div>
            </div>
            <div className="tl-presets" role="group" aria-label="Standard motor sizes in kW">
              {PRESETS.filter((p) => p <= maxFor(supply, familyEff, 'SLD') || p <= maxFor(supply, familyEff, 'ND')).map((p) => (
                <button key={p} type="button" className="tl-preset" aria-pressed={kwN === p} onClick={() => setFromKw(String(p))}>{p}</button>
              ))}
            </div>
          </Step>

          <Step n="3" title="Application duty" hint="How hard the drive works. Pick by the load, not the motor.">
            <div className="tl-options">
              {DUTIES.map((o) => {
                const ok = avail.has(o.key);
                const fam = ser ? ser.family : (supply === '400' && familyEff === 'A' ? 'A' : 'D');
                const spec = OL[fam][o.key] || OL.A[o.key];
                return (
                  <button key={o.key} type="button" className="tl-opt" aria-pressed={duty === o.key} disabled={!ok} onClick={() => setDuty(o.key)}>
                    <span className="tl-opt-t">{o.key}, {o.name}</span>
                    <span className="tl-opt-s">{spec[0]}<br />{spec[1]} ambient</span>
                    <span className="tl-opt-tag">{ok ? o.tag : (o.key === 'LD' && supply === '400' ? 'FR-A800 only' : 'Not on this model')}</span>
                  </button>
                );
              })}
            </div>
            {dutyMoved && <p className="tl-help">{dutyPick} is not available here{supply === '1ph' ? ' (single-phase FR-D820S is rated ND only)' : ''}, so ND is shown.</p>}
          </Step>

          {supply === '400' && (
            <Step n="4" title="Drive series" hint="Leave on Best fit unless you need a particular series.">
              <div className="tl-options">
                {FAMILIES.map((o) => (
                  <button key={o.key} type="button" className="tl-opt" aria-pressed={family === o.key} onClick={() => setFamily(o.key)}>
                    <span className="tl-opt-t">{o.name}</span>
                    <span className="tl-opt-s">{o.desc}</span>
                  </button>
                ))}
              </div>
            </Step>
          )}
        </div>

        <ResultPanel
          empty={!row && emptyMsg}
          eyebrow="Recommended drive"
          headline={row?.[0]}
          headlineSub={ser && `Mitsubishi Electric ${ser.name}, ${duty} rating`}
          rows={row ? [
            ['Rated output', `${row[1]} kW`, `${fmt(row[1] * HP_PER_KW, 1)} HP`],
            ['Rated current', `${row[2]} A`, `at ${amb} ambient`],
            ['Overload', ol],
            ['Output', ser.out.replace(' (from a single-phase supply)', '')],
            ['Your motor', `${fmt(kwN)} kW`, `${fmt(kwN * HP_PER_KW, 1)} HP`],
            ...(alt ? [['FR-A800 option', alt.row[0], `${alt.row[2]} A`]] : []),
          ] : []}
          note={row && (supply === '1ph'
            ? `Single-phase in, three-phase 230 V out: the motor must be a 230 V three-phase motor (delta). Check its nameplate current is no more than ${row[2]} A.`
            : `Check that your motor nameplate current is no more than ${row[2]} A.`)}
          enquiry={row && { brand: 'mitsubishi', product: `Mitsubishi ${row[0]} VFD, ${fmt(kwN)} kW ${duty}` }}
          onDownload={report}
        />
      </div>

      <div className="tl-below">
        {tableSeries.map((s) => {
          const S = SERIES[s];
          const ds = Object.keys(S.duty);
          return (
            <FullTable key={s} title={`Full ${S.label} rating table`}>
              <table>
                <thead><tr><th>Model</th>{ds.map((d) => <th key={d + 'k'} colSpan={2}>{d} kW / A</th>)}</tr></thead>
                <tbody>
                  {S.duty[ds[0]].map((r, i) => (
                    <tr key={r[0]} className={pickd?.s === s && pickd.row[0] === r[0] ? 'on' : ''} onClick={() => setFromKw(String((S.duty[duty] || S.duty[ds[0]])[i][1]))} title="Select this drive">
                      <td>{r[0]}</td>
                      {ds.map((d) => [<td key={d + 'kw'}>{S.duty[d][i][1]}</td>, <td key={d + 'a'}>{S.duty[d][i][2]}</td>])}
                    </tr>
                  ))}
                </tbody>
              </table>
            </FullTable>
          );
        })}
      </div>

      <ToolInfo info={TOOL_INFO.vfd} />
    </main>
  );
}
