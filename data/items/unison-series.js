// Details shared by Unison products, from the Unison heatsink and SSR lists (1 April 2026). Ratings only, never prices.
// `compare` names the columns of the comparison table. Each heatsink carries its own `compare` values in the same order.
const heatsink = {
  type: 'Heatsink',
  choose: 'Model',
  taxonomy: ['Solid State Relays', 'Heatsinks'],
  compare: ['Current, up to', 'Relays it takes', 'Width', 'Length x height', 'Cooling'],
  ctaTitle: 'Not sure which heatsink you need?',
  ctaText: 'Tell us the relay model, the load current and the temperature inside the panel. Our engineers will match the heatsink.',
};
// Types with one to three models share one comparison table.
const compact = { ...heatsink, group: 'compact', compareTitle: 'Compare compact heatsinks' };

const relay = {
  type: 'Solid State Relay',
  choose: 'Part number',
  compare: ['Current at 20 °C', 'Output', 'Input', 'Switching', 'Base plate'],
  ctaTitle: 'Not sure which relay you need?',
  ctaText: 'Tell us the load, its voltage and current, and the control signal. Our engineers will match the relay and the heatsink.',
};
const ssr = (name, category, more) => ({ ...relay, name, compareTitle: `Compare ${name}`, taxonomy: ['Solid State Relays', category], ...more });
const SINGLE = 'Single Phase Solid State Relays';
const dc = { compare: ['Current', 'Output', 'Input', 'Current at 55 °C'] };
const controller = (name) => ssr(name, 'Thyristor Power Controllers', { compare: ['Current at 20 °C', 'Output', 'Signal', 'Control', 'Base plate'], ctaTitle: 'Not sure which controller you need?', ctaText: 'Tell us the heater load, its voltage and the signal from your temperature controller. Our engineers will match the controller and the heatsink.' });
const monitor = { ...relay, taxonomy: ['Solid State Relays', 'Current Monitoring'], ctaTitle: 'Planning heater monitoring?', ctaText: 'Tell us the number of circuits and where the readings should go. Our engineers will suggest the set.' };

export const UNISON_SERIES = {
  901: ssr('Model 901 relays', SINGLE),
  803: ssr('Model 803 relays', SINGLE, { compare: ['Current at 20 °C', 'Output', 'Input', 'Switching', 'Version'] }),
  101: ssr('Model 101 relays', SINGLE),
  108: ssr('Model 108 relays', SINGLE),
  PCB: ssr('PCB relays', SINGLE, { compare: ['Current at 20 °C', 'Output', 'Input', 'Switching', 'Current at 55 °C'] }),
  FAULT: ssr('fault detection relays', SINGLE),
  102: ssr('Model 102 dual relays', 'Dual Solid State Relays'),
  THREE: ssr('three phase relays', 'Three Phase Solid State Relays', { compare: ['Current at 20 °C', 'Output', 'Input', 'Switching'] }),
  DCPANEL: ssr('DC output relays', 'DC Output Solid State Relays', dc),
  DCPCB: ssr('PCB relays with DC output', 'DC Output Solid State Relays', dc),
  PHASE: controller('phase angle controllers'),
  POT: controller('controllers with a potentiometer'),
  BURST: controller('burst fire controllers'),
  SCR: controller('SCR power controllers'),
  MOTOR: ssr('motor controllers', 'Motor Controllers', { compare: ['Motor current', 'Relay rating at 20 °C', 'Line voltage', 'Direction'], ctaTitle: 'Not sure which motor controller you need?', ctaText: 'Tell us the motor current, the line voltage and whether it must reverse. Our engineers will match the controller.' }),
  909: ssr('Model 909 cards', 'DIN Rail Modules', { compare: ['Channels', 'Width', 'Output', 'Input'], ctaTitle: 'Not sure which card you need?', ctaText: 'Tell us the loads and the number of outputs. Our engineers will match the card.' }),
  M110: { ...monitor, name: 'Model 110 modules', compareTitle: 'Compare Model 110 modules', compare: ['Channels', 'Range', 'Communication', 'Supply'] },
  SCAN: { ...monitor, name: 'scanner cards', compareTitle: 'Compare scanner cards', compare: ['Analog inputs', 'Output', 'Supply'] },
  CT: { ...monitor, name: 'Model 710 current transformers', compareTitle: 'Compare Model 710 ranges', compare: ['Range', 'Output', 'Scale'] },
  A: { ...heatsink, name: 'A type heatsinks', compareTitle: 'Compare A type heatsinks' },
  B: { ...heatsink, name: 'B type heatsinks', compareTitle: 'Compare B type heatsinks' },
  D: { ...compact, name: 'D type heatsinks' },
  E: { ...compact, name: 'E type heatsinks' },
  G: { ...compact, name: 'G type heatsinks' },
  T: { ...heatsink, name: 'T type heatsinks', compareTitle: 'Compare T type heatsinks' },
  V: { ...compact, name: 'V type heatsinks' },
};
