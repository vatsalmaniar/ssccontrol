'use client';
import '../tools.css';
import './cable-size.css';
import { useState } from 'react';
import Link from '@/components/SiteLink';
import { ToolHero, Step, NumField, ResultPanel, FullTable, ToolInfo, useUrlState } from '@/components/ToolKit';
import { downloadReport } from '@/lib/toolReport';
import { TOOL_INFO } from '@/data/tool-info';
import { enquiryPath } from '@/lib/routes';
import { CORES, KW_PER_HP, spacings, selectCable, cableSpecs } from './calc';

const START = {
  load: '15', unit: 'kw', phase: '3', volts: '415', pf: '0.85', eff: '90', prot: '',
  mat: 'cu', ins: 'xlpe', cores: '3',
  len: '50', lay: 'air', space: 'touching', tiers: '1', temp: '40', group: '1',
  drop: '3', fault: '', time: '',
};
const OPTS = {
  unit: [['kw', 'kW'], ['hp', 'HP'], ['a', 'Amps']],
  phase: [['3', 'Three-phase'], ['1', 'Single-phase']],
  mat: [['cu', 'Copper'], ['al', 'Aluminium']],
  ins: [['xlpe', 'XLPE'], ['pvc', 'PVC']],
  lay: [['air', 'In air', 'On a tray or rack'], ['ground', 'In ground', 'Buried directly'], ['duct', 'In duct', 'One cable in each buried pipe']],
  tiers: [['1', '1 tray'], ['2', '2 trays'], ['3', '3 trays'], ['6', '4 to 6 trays']],
};
const SPACE = { touching: 'Touching', spaced: 'With gaps', trench: 'In a covered trench, with gaps' };
const LAY_IN = { air: 'in air', ground: 'in ground', duct: 'in duct' };
const DECIDED = { current: 'Current rating', drop: 'Voltage drop', fault: 'Short circuit' };
const UNIT = { kw: 'kW', hp: 'HP', a: 'A' };

const r1 = (n) => (n >= 100 ? String(Math.round(n)) : n.toFixed(1));
const r2 = (n) => n.toFixed(2);
// Shown rounded away from the limit, so a value never looks better than it is.
const floor1 = (n) => (Math.floor(n * 10 + 1e-9) / 10).toFixed(1);
const ceil2 = (n) => (Math.ceil(n * 100 - 1e-9) / 100).toFixed(2);

// After any change, keep every choice valid for the others.
function settle(q) {
  const n = { ...q };
  if (!CORES[n.phase].some(([k]) => k === n.cores)) n.cores = CORES[n.phase][0][0];
  const list = spacings(n.cores, n.lay);
  if (!list.includes(n.space)) n.space = list[0];
  return n;
}

function Pills({ label, options, value, onChange }) {
  return (
    <div className="cb-group" role="group" aria-label={label}>
      <p className="cb-label" aria-hidden="true">{label}</p>
      <div className="tl-presets">
        {options.map(([k, name]) => (
          <button key={k} type="button" className="tl-preset" aria-pressed={value === k} onClick={() => onChange(k)}>{name}</button>
        ))}
      </div>
    </div>
  );
}

export default function CableSizePage() {
  const [q, setQ] = useState(START);
  const set = (patch) => setQ((old) => settle({ ...old, ...patch }));
  const field = (key) => (e) => set({ [key]: e.target.value });

  useUrlState(q, (p) => {
    const patch = {};
    Object.keys(START).forEach((k) => {
      if (!p.has(k)) return;
      const v = p.get(k).slice(0, 12);
      const choices = k === 'cores' ? ['1', '2', '3', '3.5', '4'] : OPTS[k]?.map((o) => o[0]);
      if (!choices || choices.includes(v)) patch[k] = v;
    });
    set(patch);
  });

  const res = selectCable(q);
  const err = res.errors || {};
  const pick = res.pick;
  const errId = (k) => `${k}-err`;
  const F = (key, label, unit, extra) => (
    <NumField id={key} label={label} unit={unit} value={q[key]} error={err[key]} errorId={errId(key)} onChange={field(key)} {...extra} />
  );
  const Err = ({ keys }) => keys.filter((k) => err[k]).map((k) => <p key={k} className="tl-err" id={errId(k)}>{err[k]}</p>);

  const three = q.phase === '3';
  const single = q.cores === '1';
  const mat = q.mat === 'cu' ? 'copper' : 'aluminium';
  const ins = q.ins.toUpperCase();
  const coreName = CORES[q.phase].find(([k]) => k === q.cores)[1];
  const spaceName = (s) => SPACE[s] || (s === '0' ? 'Touching' : `${s} cm apart`);
  const things = single ? 'circuits (sets of 3 single cores)' : 'cables';
  const cableText = (size, runs) => {
    const body = single ? `3 x 1 core x ${size} sq mm` : `${q.cores} core x ${size} sq mm`;
    return runs > 1 ? `${runs} runs of ${body}` : body;
  };

  const headline = pick && cableText(pick.size, res.runs);
  const sub = pick && `${mat === 'copper' ? 'Copper' : 'Aluminium'}, ${ins}, 1.1 kV grade, laid ${LAY_IN[q.lay]}`;
  const product = pick
    ? `Cable ${headline} ${mat} ${ins}, ${r1(res.ib)} A, ${q.len} m`
    : `Cable for ${q.load} ${UNIT[q.unit]}, ${q.len} m, ${mat} ${ins}`;

  const steps = res.errors ? [] : (() => {
    const { ib, need, kt, kg, k, runs, rows, iI, iV, iF, circuits, requiredRating } = res;
    const each = runs > 1 ? ' in each run' : '';
    const kw = q.unit === 'hp' ? `${q.load} HP x ${KW_PER_HP} = ${r2(q.load * KW_PER_HP)} kW. ` : '';
    const loadKw = q.unit === 'hp' ? r2(q.load * KW_PER_HP) : q.load;
    const at = (i) => `${rows[i].size} sq mm`;
    const last = rows.at(-1);
    return [
      ['Design current', [
        q.unit === 'a' ? <>You entered <strong>{r1(ib)} A</strong>.</>
          : <>{kw}{loadKw} x 1000 / ({three ? '1.732 x ' : ''}{q.volts} x {r2(q.eff / 100)} x {q.pf}) = <strong>{r1(ib)} A</strong></>,
        need > ib && <>The breaker is rated {q.prot} A, so the cable has to carry <strong>{q.prot} A</strong>.</>,
        runs > 1 && <>One run is not enough, so the current is shared by {runs} runs: <strong>{r1(need / runs)} A</strong> each.</>,
      ]],
      ['Derating', [
        <>Temperature factor {r2(kt)} x grouping factor {r2(kg)} ({circuits > 1 ? `${circuits} ${single ? 'circuits' : 'cables'} together` : `one ${single ? 'circuit' : 'cable'}`}) = <strong>{k.toFixed(3)}</strong></>,
        <>Rating needed in the table: {r1(need / runs)} / {k.toFixed(3)} = <strong>{r1(requiredRating)} A</strong></>,
      ]],
      ['Smallest size for the current', [
        iI >= 0 ? <><strong>{at(iI)}</strong> is rated {rows[iI].rated} A {LAY_IN[q.lay]}. After derating it carries {floor1(rows[iI].derated)} A{each}.</>
          : <>No size in the table is enough. The largest, {last.size} sq mm, carries {floor1(last.derated)} A after derating.</>,
      ]],
      iI >= 0 && ['Voltage drop', [
        rows[iI].okV ? <>{at(iI)} drops {ceil2(rows[iI].dropPct)}%, within your {q.drop}% limit. <strong>Pass.</strong></>
          : iV >= 0 ? <>{at(iI)} drops {ceil2(rows[iI].dropPct)}%, over your {q.drop}% limit. Going up, <strong>{at(iV)}</strong> drops {ceil2(rows[iV].dropPct)}%.</>
            : <>{at(iI)} drops {ceil2(rows[iI].dropPct)}%, over your {q.drop}% limit, and no larger size in the table passes.</>,
      ]],
      iV >= 0 && ['Short circuit', [
        !q.fault ? <>Not checked, because no fault current was entered.</>
          : rows[iV].okF ? <>{at(iV)} withstands {floor1(rows[iV].withstand)} kA for {q.time} s, against {q.fault} kA. <strong>Pass.</strong></>
            : iF >= 0 ? <>{at(iV)} withstands {floor1(rows[iV].withstand)} kA for {q.time} s, less than {q.fault} kA. Going up, <strong>{at(iF)}</strong> withstands {floor1(rows[iF].withstand)} kA.</>
              : <>The largest size withstands {floor1(last.withstand)} kA for {q.time} s, less than {q.fault} kA.</>,
      ]],
    ].filter(Boolean);
  })();

  const lug = pick && (q.mat === 'cu' ? `Copper, ${pick.size} sq mm` : `Aluminium, ${pick.size} sq mm`);

  const report = () => pick && downloadReport('Cable_Size', {
    title: 'Cable Size Report',
    tool: 'Cable Size Calculator',
    label: 'Recommended cable',
    headline,
    sub,
    inputs: [
      ['Load', `${q.load} ${UNIT[q.unit]}, ${three ? 'three-phase' : 'single-phase'}, ${q.volts} V, power factor ${q.pf}${q.unit === 'a' ? '' : `, efficiency ${q.eff}%`}`],
      ['Cable', `${mat === 'copper' ? 'Copper' : 'Aluminium'}, ${ins}, ${coreName}, ${q.len} m one way`],
      ['Laying', `${LAY_IN[q.lay][0].toUpperCase()}${LAY_IN[q.lay].slice(1)}, ${Number(q.group) > 1 ? `${q.group} ${things} together, ${spaceName(q.space).toLowerCase()}` : single ? 'one circuit' : 'one cable'}, ${q.temp} °C${q.lay === 'air' && q.tiers !== '1' ? `, trays one above another: ${OPTS.tiers.find((t) => t[0] === q.tiers)[1]}` : ''}`],
      ['Voltage drop limit', `${q.drop}%`],
      ['Breaker rating', q.prot ? `${q.prot} A` : 'Not entered'],
      ['Fault current', q.fault ? `${q.fault} kA for ${q.time} s` : 'Not entered'],
    ],
    specs: [['Cable', cableSpecs(q, pick.size)], ['Checks', [
      ['Size decided by', DECIDED[res.decidedBy]],
      ['Design current', `${r1(res.ib)} A${res.need > res.ib ? `, sized for the ${q.prot} A breaker` : ''}`],
      ['Rating after derating', `${pick.rated} A x ${res.k.toFixed(3)} = ${floor1(pick.derated)} A${res.runs > 1 ? ' in each run' : ''}`],
      ['Voltage drop', `${r2(pick.dv)} V, ${ceil2(pick.dropPct)}% (limit ${q.drop}%)`],
      ['Short circuit', pick.withstand ? `${floor1(pick.withstand)} kA for ${q.time} s, against ${q.fault} kA${res.runs > 1 ? ', each run' : ''}` : 'Not checked, no fault current entered'],
      ['Lug size', `${lug}${q.mat === 'al' ? ', bimetal type on copper terminals' : ''}`],
    ]]],
    key: [
      ['Rating after derating', `${floor1(pick.derated)} A${res.runs > 1 ? ' each run' : ''}`],
      ['Voltage drop', `${ceil2(pick.dropPct)}%`],
      ['Short circuit', pick.withstand ? `${floor1(pick.withstand)} kA for ${q.time} s` : 'Not checked'],
      ['Lug size', lug],
    ],
    warning: res.runs > 1 ? 'One cable is not enough. Parallel runs must be the same size, type and length, and need a protection check by an engineer.' : '',
    note: 'For guidance. Final selection must be checked by a qualified engineer.',
  });

  const none = res.none && (
    <>
      <p style={{ margin: 0 }}><strong>No cable in our tables passes every check</strong>, even with up to 4 parallel runs. Try a shorter length, wider spacing, copper or XLPE, or ask our engineers to size it.</p>
      <div className="tl-actions"><a rel="nofollow" className="tl-btn tl-btn-primary" href={enquiryPath('', product.slice(0, 80))}>Ask our engineers</a></div>
    </>
  );
  const firstErr = Object.values(err)[0];

  return (
    <main className="page-cable">
      <ToolHero
        variant="distribution"
        tag="Power cable selection"
        title="Cable Size Calculator"
        sub="The right cable is the smallest size that passes three checks: it carries the load current after derating, keeps the voltage drop within the limit, and survives a short circuit. Enter your load and laying conditions to get the size in sq mm."
        chips={['Free, no sign-up', 'Copper and aluminium', 'XLPE and PVC', 'Shows every step']}
      />

      <div className="tl-work">
        <div className="tl-steps">
          <Step n="1" title="Load and supply">
            <Pills label="Supply" options={OPTS.phase} value={q.phase} onChange={(v) => v !== q.phase && set({ phase: v, volts: v === '3' ? '415' : '230' })} />
            <Pills label="Load entered in" options={OPTS.unit} value={q.unit} onChange={(v) => set({ unit: v })} />
            <div className="tl-2col">
              {F('load', q.unit === 'a' ? 'Load current' : 'Load', UNIT[q.unit])}
              {F('volts', three ? 'Voltage between phases' : 'Voltage', 'V')}
              {F('pf', 'Power factor', '')}
              {q.unit !== 'a' && F('eff', 'Efficiency', '%')}
            </div>
            <Err keys={['load', 'volts', 'pf', 'eff']} />
            {q.unit !== 'a' && <p className="tl-help">For a motor, enter the rated output power. For heaters, lighting or a panel load in kW, set the efficiency to 100%. If you have the nameplate current, choose Amps.</p>}
            {F('prot', 'Breaker or overload rating (optional)', 'A')}
            <Err keys={['prot']} />
            <p className="tl-help">The cable must carry at least the rating of the breaker or overload relay that protects it. Enter the rating if you know it.</p>
          </Step>

          <Step n="2" title="Cable">
            <Pills label="Conductor" options={OPTS.mat} value={q.mat} onChange={(v) => set({ mat: v })} />
            <Pills label="Insulation" options={OPTS.ins} value={q.ins} onChange={(v) => set({ ins: v })} />
            <Pills label="Cores" options={CORES[q.phase]} value={q.cores} onChange={(v) => set({ cores: v })} />
          </Step>

          <Step n="3" title="Length and laying">
            <div className="tl-options" role="group" aria-label="Laying">
              {OPTS.lay.map(([k, name, desc]) => (
                <button key={k} type="button" className="tl-opt" aria-pressed={q.lay === k} onClick={() => k !== q.lay && set({ lay: k, temp: k === 'air' ? '40' : q.lay === 'air' ? '30' : q.temp })}>
                  <span className="tl-opt-t">{name}</span>
                  <span className="tl-opt-s">{desc}</span>
                </button>
              ))}
            </div>
            <div className="tl-2col">
              {F('len', 'Cable length, one way', 'm')}
              {F('temp', q.lay === 'air' ? 'Hottest air temperature' : 'Ground temperature', '\u00b0C')}
            </div>
            <Err keys={['len', 'temp']} />
            {F('group', `${single ? 'Circuits' : 'Cables'} laid together${q.lay === 'air' ? ' on one tray' : ''}, including this one`, '')}
            <Err keys={['group']} />
            <Pills label={single ? 'Gap between circuits' : 'Gap between cables'} options={spacings(q.cores, q.lay).map((s) => [s, spaceName(s)])} value={q.space} onChange={(v) => set({ space: v })} />
            {q.lay === 'air' && <p className="tl-help">{single ? 'With gaps means at least two cable diameters between sets of three, laid in trefoil.' : 'With gaps means at least one cable diameter between cables.'}</p>}
            {q.lay === 'air' && <Pills label="Trays one above another" options={OPTS.tiers} value={q.tiers} onChange={(v) => set({ tiers: v })} />}
          </Step>

          <Step n="4" title="Limits" hint="Fault current and clearing time are optional. Without them the short circuit is not checked.">
            {F('drop', 'Allowed voltage drop', '%')}
            <Err keys={['drop']} />
            <div className="tl-2col">
              {F('fault', 'Fault current', 'kA')}
              {F('time', 'Clearing time', 's')}
            </div>
            <Err keys={['fault', 'time']} />
          </Step>
        </div>

        <ResultPanel
          empty={firstErr || none}
          eyebrow="Suggested cable size"
          headline={headline}
          headlineSub={sub}
          rows={pick ? [
            ['Decided by', DECIDED[res.decidedBy]],
            ['Design current', `${r1(res.ib)} A`, res.need > res.ib ? `sized for the ${q.prot} A breaker` : null],
            ['Rating after derating', `${floor1(pick.derated)} A`, `${pick.rated} A x ${res.k.toFixed(3)}${res.runs > 1 ? ', each run' : ''}`],
            ['Voltage drop', `${ceil2(pick.dropPct)}%`, `${r2(pick.dv)} V, limit ${q.drop}%`],
            ['Short circuit', pick.withstand ? `${floor1(pick.withstand)} kA` : 'Not checked', pick.withstand ? `for ${q.time} s, against ${q.fault} kA` : 'enter the fault current in step 4'],
            ['Lug size', lug, q.mat === 'al' ? 'bimetal type on copper terminals' : null],
          ] : []}
          note="For guidance. Final selection must be checked by a qualified engineer."
          enquiry={pick && { product }}
          onDownload={report}
        >
          {res.runs > 1 && <p className="tl-note tl-note-check">One cable is not enough. Parallel runs must be the same size, type and length, and need a protection check by an engineer.</p>}
        </ResultPanel>
      </div>

      <div className="tl-below">
        {steps.length > 0 && (
          <section className="cb-work">
            <h2>How this size was worked out</h2>
            <ol>
              {steps.map(([title, lines], i) => (
                <li key={title}>
                  <h3>{i + 1}. {title}</h3>
                  {lines.filter(Boolean).map((l, j) => <p key={j}>{l}</p>)}
                </li>
              ))}
            </ol>
          </section>
        )}
        {res.rows && (
          <FullTable title="See every size checked">
            <table>
              <thead><tr><th scope="col">Size (sq mm)</th><th scope="col">Rated (A)</th><th scope="col">After derating (A)</th><th scope="col">Volt drop</th>{q.fault && <th scope="col">Fault (kA)</th>}<th scope="col">Result</th></tr></thead>
              <tbody>
                {res.rows.map((r) => {
                  const ok = r.okI && r.okV && r.okF;
                  return (
                    <tr key={r.size} className={pick?.size === r.size ? 'on' : ''}>
                      <td>{r.size}</td><td>{r.rated}</td><td>{floor1(r.derated)}</td><td>{ceil2(r.dropPct)}%</td>{q.fault && <td>{floor1(r.withstand)}</td>}
                      <td className={ok ? 'cb-yes' : 'cb-no'}>{ok ? 'Pass' : `Fails ${[!r.okI && 'current', !r.okV && 'drop', !r.okF && 'fault'].filter(Boolean).join(', ')}`}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {res.runs > 1 && <p className="tl-table-foot">Values are for each of {res.runs} parallel runs.</p>}
          </FullTable>
        )}
        <section className="cb-basis">
          <h2>Source and assumptions</h2>
          <ul>
            <li>Ratings, resistance, reactance and rating factors come from an Indian cable maker&apos;s published catalogues: XLPE (November 2025, cables to IS 7098 Part 1, ratings as per IS 3961 Part 6: 2016) and PVC (April 2013, cables to IS 1554 Part 1). Other makes can differ, so check the data sheet of the cable you use.</li>
            <li>The ratings are for 40&deg;C air, 30&deg;C ground, 750 mm depth and soil of 1.5 K.m/W. Dry or sandy soil and deeper laying need a larger cable.</li>
            <li>Conductor temperature is 90&deg;C for XLPE and 70&deg;C for PVC. Check that the terminals of your switchgear are suitable for the cable temperature.</li>
            <li>Between two table values, the tool uses the safer one.</li>
            <li>The grouping factors are printed in the PVC catalogue and are used for XLPE as well.</li>
            <li>Not included: motor starting voltage drop, harmonics, direct sun, cables bunched in more than one layer, and earth conductor size.</li>
          </ul>
          <p className="cb-guide">For guidance. Final selection must be checked by a qualified engineer.</p>
          <div className="cb-links">
            <Link href="/tools/hp-to-kw/">Convert HP to kW and find motor amps →</Link>
            <Link href="/tools/motor-starter/">Select the motor starter →</Link>
          </div>
        </section>
      </div>

      <ToolInfo info={TOOL_INFO['cable-size']} />
    </main>
  );
}
