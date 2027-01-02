// Cable size calculation. No page code here, so it can be tested on its own.
import { RATINGS, R_AC, X_AC, K_SC, TEMP, GROUP } from './data';

export const KW_PER_HP = 0.746;
export const MAX_RUNS = 4;

// The cable families offered for each supply. 3, 3.5 and 4 core cables share one rating.
export const CORES = {
  3: [['3', '3 core'], ['3.5', '3.5 core'], ['4', '4 core'], ['1', 'Single core x 3']],
  1: [['2', '2 core']],
};
const family = (cores) => (cores === '1' ? 'single' : cores === '2' ? 'two' : 'multi');
const layout = (cores) => (cores === '1' ? 'single' : 'multi');
// 3.5 core cables start at 25 sq mm in both insulations.
const minSize = (cores) => (cores === '3.5' ? 25 : 0);

export const spacings = (cores, lay) =>
  lay === 'air' ? Object.keys(GROUP[layout(cores)].air) : Object.keys(GROUP[layout(cores)][lay]).sort((a, b) => a - b);

const tempTable = (ins, lay) => TEMP[ins][lay === 'air' ? 'air' : 'ground'];

// The factor for the next temperature in the table at or above the one entered.
export function tempFactor(ins, lay, t) {
  const row = tempTable(ins, lay).find(([deg]) => deg >= t);
  return row ? row[1] : null;
}

// The factor for the next table column at or above `count` cables (or trefoils). null = beyond the table.
export function groupFactor(cores, lay, spacing, count, tiers) {
  const g = GROUP[layout(cores)][lay][spacing];
  if (!g) return null;
  if (lay !== 'air') return g[count - 1] ?? null;
  const i = g.cols.findIndex((c) => c >= count);
  return i < 0 ? null : g.rows[tiers]?.[i] ?? null;
}

const num = (v) => (String(v ?? '').trim() === '' ? NaN : Number(v));
const within = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;

// Checks the inputs. Returns { key: message } for each problem.
export function check(q) {
  const e = {};
  const load = num(q.load);
  if (Number.isNaN(load)) e.load = 'Enter the load.';
  else if (!(load > 0)) e.load = 'Enter a load above zero.';
  else if (load > 5000) e.load = 'This load is too large for this tool. Check the number, or send us the details.';
  if (!within(num(q.volts), 100, 1100)) e.volts = 'Enter a voltage from 100 to 1100 V.';
  if (!within(num(q.pf), 0.1, 1)) e.pf = 'Enter a power factor from 0.1 to 1.';
  if (q.unit !== 'a' && !within(num(q.eff), 10, 100)) e.eff = 'Enter an efficiency from 10 to 100%.';
  if (!within(num(q.len), 1, 5000)) e.len = 'Enter a length from 1 to 5000 m.';
  if (!within(num(q.drop), 0.5, 10)) e.drop = 'Enter a voltage drop limit from 0.5 to 10%.';
  const maxT = tempTable(q.ins, q.lay).at(-1)[0];
  if (!within(num(q.temp), 0, maxT)) e.temp = `Enter a temperature from 0 to ${maxT}\u00b0C. We have no rating factor above ${maxT}\u00b0C for this cable.`;
  const n = num(q.group);
  if (!Number.isInteger(n) || n < 1) e.group = 'Enter a whole number, 1 or more.';
  else if (groupFactor(q.cores, q.lay, q.space, n, q.tiers) === null) e.group = 'This is more than our grouping tables cover for this way of laying. Send us the details and our engineers will size it.';
  if (String(q.prot ?? '').trim() !== '' && !within(num(q.prot), 0.1, 10000)) e.prot = 'Enter the breaker rating in amps, or leave it empty.';
  const hasF = String(q.fault ?? '').trim() !== '';
  const hasT = String(q.time ?? '').trim() !== '';
  if (hasF && !within(num(q.fault), 0.1, 200)) e.fault = 'Enter a fault current from 0.1 to 200 kA, or leave it empty.';
  if (hasF && !within(num(q.time), 0.1, 5)) e.time = 'Enter a clearing time from 0.1 to 5 seconds. For faster devices the check needs the let-through energy (I\u00b2t) from the maker, so send us the details.';
  if (!hasF && hasT) e.fault = 'Enter the fault current as well, or clear the time.';
  if (!Object.keys(e).length) {
    const ib = designCurrent(q);
    if (num(q.prot) < ib) e.prot = `The breaker rating is below the load current of ${ib.toFixed(1)} A. Check both values.`;
  }
  return e;
}

export function designCurrent(q) {
  const load = num(q.load);
  if (q.unit === 'a') return load;
  const kw = q.unit === 'hp' ? load * KW_PER_HP : load;
  const base = num(q.volts) * (num(q.eff) / 100) * num(q.pf);
  return (kw * 1000) / (q.phase === '3' ? Math.sqrt(3) * base : base);
}

// Voltage drop in V for `amps` in each run.
export function voltDrop(q, size, amps) {
  const pf = num(q.pf);
  const r = R_AC[q.ins][q.mat][size];
  const x = X_AC[q.ins][layout(q.cores)][size];
  const b = q.phase === '3' ? Math.sqrt(3) : 2;
  return b * amps * (num(q.len) / 1000) * (r * pf + x * Math.sqrt(1 - pf * pf));
}

// Works through every size for a number of parallel runs.
function tryRuns(q, runs) {
  const ib = designCurrent(q);
  const need = Math.max(ib, num(q.prot) || 0);
  const kt = tempFactor(q.ins, q.lay, num(q.temp));
  const circuits = num(q.group) - 1 + runs;
  const kg = groupFactor(q.cores, q.lay, q.space, circuits, q.tiers);
  if (kg === null) return null;
  const k = kt * kg;
  const fault = num(q.fault) || 0;
  const rows = RATINGS[q.ins][q.mat][family(q.cores)].filter((c) => c.s >= minSize(q.cores)).map((c) => {
    const rated = c[q.lay];
    const derated = rated * k;
    const dv = voltDrop(q, c.s, ib / runs);
    const dropPct = (dv / num(q.volts)) * 100;
    // Each run has to survive the full fault current by itself.
    const withstand = fault ? (K_SC[q.ins][q.mat] * c.s) / Math.sqrt(num(q.time)) / 1000 : null;
    return {
      size: c.s, rated, derated, dv, dropPct, withstand,
      okI: derated * runs >= need, okV: dropPct <= num(q.drop), okF: !fault || withstand >= fault,
    };
  });
  const iI = rows.findIndex((r) => r.okI);
  const iV = rows.findIndex((r, i) => iI >= 0 && i >= iI && r.okI && r.okV);
  const iF = rows.findIndex((r, i) => iV >= 0 && i >= iV && r.okI && r.okV && r.okF);
  return { runs, circuits, ib, need, kt, kg, k, requiredRating: need / runs / k, rows, iI, iV, iF };
}

// Full selection. Returns { errors } or { none, first } or { pick, decidedBy, ... }.
export function selectCable(q) {
  const errors = check(q);
  if (Object.keys(errors).length) return { errors };
  const first = tryRuns(q, 1);
  for (let n = 1; n <= MAX_RUNS; n += 1) {
    const t = n === 1 ? first : tryRuns(q, n);
    if (t && t.iF >= 0) {
      const decidedBy = t.iF > t.iV ? 'fault' : t.iV > t.iI ? 'drop' : 'current';
      return { ...t, pick: t.rows[t.iF], decidedBy };
    }
  }
  return { none: true, ...first };
}

// Data of one cable size for the report, from the same tables as the selection.
export function cableSpecs(q, size) {
  const c = RATINGS[q.ins][q.mat][family(q.cores)].find((r) => r.s === size);
  const hot = q.ins === 'xlpe' ? 90 : 70;
  return [
    ['Conductor', `${q.mat === 'cu' ? 'Copper' : 'Aluminium'}, ${size} sq mm`],
    ['Insulation', `${q.ins.toUpperCase()}, conductor up to ${hot} \u00b0C`],
    ['Voltage grade', '1.1 kV'],
    ['Standard', q.ins === 'xlpe' ? 'IS 7098 (Part 1)' : 'IS 1554 (Part 1)'],
    ['Rating in air, 40 \u00b0C', `${c.air} A`],
    ['Rating in ground, 30 \u00b0C', `${c.ground} A`],
    ['Rating in duct, 30 \u00b0C', `${c.duct} A`],
    [`AC resistance at ${hot} \u00b0C`, `${R_AC[q.ins][q.mat][size]} ohm/km`],
    ['Reactance, 50 Hz', `${X_AC[q.ins][layout(q.cores)][size]} ohm/km`],
    ['Short circuit, 1 s', `${(Math.floor(K_SC[q.ins][q.mat] * size / 100) / 10).toFixed(1)} kA`],
  ];
}
