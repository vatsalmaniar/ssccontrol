// Calculations for the HP to kW converter. Kept apart from the page so they can be tested.

export const KW_PER_HP = 0.746;
export const MAX_KW = 100000;

// Standard motor sizes: [kW, usual HP name, rated current A at 400/415 V].
// Currents are the ones in ABB's IEC Type 2 coordination table, as used in our motor
// starter tool (app/tools/motor-starter/page.jsx). null = size not in that table.
export const MOTORS = [
  [0.18, 0.25, 0.6], [0.25, 0.33, 0.85], [0.37, 0.5, 1.1], [0.55, 0.75, 1.5], [0.75, 1, 1.9],
  [1.1, 1.5, 2.7], [1.5, 2, 3.6], [2.2, 3, 4.9], [3, 4, 6.5], [3.7, 5, null], [4, 5.5, 8.5],
  [5.5, 7.5, 11.5], [7.5, 10, 15.5], [9.3, 12.5, null], [11, 15, 22], [15, 20, 29],
  [18.5, 25, 35], [22, 30, 41], [30, 40, 55], [37, 50, 66], [45, 60, 80], [55, 75, 97],
  [75, 100, 132], [90, 120, 160], [110, 150, 195], [132, 180, 230], [160, 215, 280],
  [200, 270, 350], [250, 335, 430], [315, 425, 540], [355, 475, 610],
];

// 2 decimals from 10 up, 3 below that, 3 significant figures below 1. Never exponent form.
export const fmt = (n) => (n >= 10 ? String(Math.round(n * 100) / 100) : n >= 1 ? String(Math.round(n * 1000) / 1000) : String(Number(n.toPrecision(3))));
export const amps = (n) => (n >= 100 ? String(Math.round(n)) : n >= 10 ? n.toFixed(1) : n.toFixed(2));

// Error text for a typed power, or '' if it can be used. `unit` is 'hp' or 'kw'.
export function powerError(text, unit) {
  const name = unit === 'hp' ? 'HP' : 'kW';
  const a = unit === 'hp' ? 'an' : 'a';
  if (String(text).trim() === '') return `Enter the motor power in HP or kW.`;
  const n = Number(text);
  if (!Number.isFinite(n)) return `Enter the ${name} value as a number.`;
  if (n <= 0) return `Enter ${a} ${name} value above zero.`;
  if (n < 0.001) return `This ${name} value is too small. Enter 0.001 or more.`;
  if ((unit === 'hp' ? n * KW_PER_HP : n) > MAX_KW) return `This ${name} value is too large for a motor. Check the number.`;
  return '';
}

export const LIMITS = {
  volts: [100, 1000, 'Enter a voltage from 100 to 1000 V.'],
  eff: [10, 100, 'Enter an efficiency from 10 to 100%.'],
  pf: [0.1, 1, 'Enter a power factor from 0.1 to 1.'],
};
export function rangeError(text, key) {
  const [lo, hi, msg] = LIMITS[key];
  const n = Number(text);
  return String(text).trim() !== '' && n >= lo && n <= hi ? '' : msg;
}

// Three-phase full load current. eff in %.
export const fullLoad = (kw, volts, eff, pf) => (kw * 1000) / (1.732 * volts * (eff / 100) * pf);

// Standard size for a power. HP names are rounded (15 HP is 11.19 kW, sold as 11 kW), so an
// HP entry matches a size by its usual name or within 2%. A kW entry has to match within 0.5%.
export function standardSize(kw, unit) {
  const named = unit === 'hp' && MOTORS.find((m) => Math.abs(m[1] - kw / KW_PER_HP) < 1e-6);
  if (named) return { match: named, near: named, up: named };
  const tol = unit === 'hp' ? 0.02 : 0.005;
  let near = MOTORS[0];
  MOTORS.forEach((m) => { if (Math.abs(m[0] - kw) < Math.abs(near[0] - kw)) near = m; });
  if (Math.abs(near[0] - kw) / near[0] <= tol) return { match: near, near, up: near };
  return { match: null, near, up: MOTORS.find((m) => m[0] >= kw) || null };
}

// Links into the other tools, with the kW filled in only where that tool covers the motor.
export function toolLinks(kw, volts) {
  const k = fmt(kw);
  const v400 = volts >= 380 && volts <= 480;
  const v200 = volts >= 200 && volts <= 240;
  let vfd = '/tools/vfd/';
  if (v400 && kw >= 0.1 && kw <= 500) vfd += `?kw=${k}&supply=400`;
  else if (v200 && kw >= 0.1 && kw <= 7.5) vfd += `?kw=${k}&supply=200`;
  let starter = '/tools/motor-starter/';
  if (volts >= 400 && volts <= 415 && kw >= 0.06 && kw <= 400) starter += `?start=DOL&device=${kw <= 30 ? 'MMS' : 'MCCB'}&kw=${k}`;
  return { vfd, starter };
}
