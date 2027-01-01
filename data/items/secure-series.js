// Details shared by Secure Meters products, from the Secure price list effective May 2026 (ratings only, never prices).
// `compare` names the columns of the comparison table. Each product carries its own `compare` values in the same order.
const meter = {
  choose: 'Model',
  ctaTitle: 'Not sure which meter you need?',
  ctaText: 'Tell us what you want to measure, the supply and the largest load current. Our engineers will match the meter and the CTs.',
};
const dpm = (name) => ({ ...meter, name, type: 'Digital Panel Meter', choose: 'Measures', taxonomy: ['Energy Meters', 'Digital Panel Meters'], compareTitle: `Compare ${name}`, compare: ['Measures', 'Accuracy', 'Display', 'Communication'] });
const mfm = (name) => ({ ...meter, name, type: 'Multifunction Meter', taxonomy: ['Energy Meters', 'Multifunction Meters'], compareTitle: `Compare ${name}`, compare: ['Accuracy', 'Energy', 'Communication or output', 'Display'] });
const e440 = { ...mfm('Elite 440 meters'), group: 'E440', compare: ['Accuracy', 'Energy', 'Communication', 'Minimum and maximum'] };
const transducer = (name) => ({ ...meter, name, type: 'Transducer', choose: 'Input', taxonomy: ['Energy Meters', 'Transducers'], compareTitle: `Compare ${name}`, compare: ['Input', 'Accuracy class', 'Outputs', 'Signal'], ctaTitle: 'Not sure which transducer you need?', ctaText: 'Tell us what you want to measure and what your PLC input accepts. Our engineers will work out the ordering code.' });

export const SECURE_SERIES = {
  DL196: dpm('single phase LED meters, 96 x 96 mm'),
  DL148: dpm('single phase LED meters, 96 x 48 mm'),
  DL396: dpm('three phase LED meters, 96 x 96 mm'),
  DL348: dpm('three phase LED meters, 96 x 48 mm'),
  DC196: dpm('single phase LCD meters, 96 x 96 mm'),
  DC172: dpm('single phase LCD meters, 72 x 72 mm'),
  DC148: dpm('single phase LCD meters, 96 x 48 mm'),
  DC396: dpm('three phase LCD meters, 96 x 96 mm'),
  E100: mfm('Elite 100 meters'),
  E300: mfm('Elite 300 meters'),
  E440: e440,
  MAX: { ...e440, name: 'Maxchek demand controllers', type: 'Demand Controller' },
  E500: { ...meter, name: 'Elite 500 meters', type: 'Power Quality Meter', choose: 'Version', taxonomy: ['Energy Meters', 'Power Quality Meters'], compareTitle: 'Compare Elite 500 versions', compare: ['CT or coil', 'Accuracy class', 'Individual harmonics', 'Power quality parameters'] },
  PI: { ...meter, name: 'Position indicators', type: 'Position Indicator', choose: 'Size', taxonomy: ['Panel Instruments', 'Position Indicators'], compareTitle: 'Compare position indicators', compare: ['Front size', 'Disc', 'Versions'], ctaTitle: 'Not sure which indicator you need?', ctaText: 'Tell us the control voltage, the panel cut-out and your mimic colours. Our engineers will confirm the version.' },
  PT1: transducer('single phase transducers'),
  PT3: transducer('three phase transducers'),
  CT: { ...meter, name: 'MCT current transformers', type: 'Current Transformer', taxonomy: ['Energy Meters', 'Current Transformers'], compareTitle: 'Compare CT sizes', compare: ['Opening', 'Primary current', 'Accuracy class', 'Front length', 'Depth'], codeNote: 'Choose the ratio, then the class and burden.', codesIntro: 'Each code is one ratio, class and burden. Ratios are for a 5 A secondary.', ctaTitle: 'Not sure which CT you need?', ctaText: 'Tell us the load current, the cable or busbar size and the meter. Our engineers will match the ratio, class and burden.' },
};
