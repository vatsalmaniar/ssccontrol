// Details shared by Unison heatsinks, from the Unison heatsink list (1 April 2026).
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

export const UNISON_SERIES = {
  A: { ...heatsink, name: 'A type heatsinks', compareTitle: 'Compare A type heatsinks' },
  B: { ...heatsink, name: 'B type heatsinks', compareTitle: 'Compare B type heatsinks' },
  D: { ...compact, name: 'D type heatsinks' },
  E: { ...compact, name: 'E type heatsinks' },
  G: { ...compact, name: 'G type heatsinks' },
  T: { ...heatsink, name: 'T type heatsinks', compareTitle: 'Compare T type heatsinks' },
  V: { ...compact, name: 'V type heatsinks' },
};
