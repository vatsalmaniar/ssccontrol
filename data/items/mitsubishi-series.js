// Details shared by every model in a range, from Mitsubishi Electric catalogues.
// Ranges with a page per rating take their choices from each part's `options`; compareBy 'model' compares models.
// `group` puts ranges into one comparison; `choose` names the choice between models; `compare` names the
// columns of the comparison table. Each model carries its own `compare` values in the same order.
const contactor = {
  type: 'Magnetic Contactor',
  group: 'contactors',
  choose: 'Rating',
  chooseNote: 'AC-3, 380 to 440 V',
  compareTitle: 'Compare contactor sizes',
  compare: ['AC-3 current', 'Motor, 380 to 440 V', 'Size (W x H x D)'],
  codeNote: 'S- models have an AC coil and SD- models have a DC coil.',
};
const energy = { type: 'Energy Measuring Unit', choose: 'Model', compare: ['Accuracy, A, V and W', '3 phase 4 wire', 'Size (W x H x D), mm'] };

export const MITSUBISHI_SERIES = {
  ST: { ...contactor, name: 'S-T', taxonomy: ['Low Voltage Switchgear', 'Magnetic Contactors', 'S-T'] },
  SN: { ...contactor, name: 'S-N', taxonomy: ['Low Voltage Switchgear', 'Magnetic Contactors', 'S-N'] },
  SR: {
    name: 'SR-T', type: 'Contactor Relay', choose: 'Contacts', compareTitle: 'Compare SR-T relays',
    taxonomy: ['Low Voltage Switchgear', 'Contactor Relays', 'SR-T'],
    compare: ['Contacts', 'Arrangements', 'Extra contact blocks'],
    codeNote: 'SR- models have an AC coil and SRD- models have a DC coil.',
  },
  TH: {
    name: 'TH-T and TH-N', type: 'Thermal Overload Relay', titleType: 'Overload Relay', compareTitle: 'Compare setting ranges',
    taxonomy: ['Low Voltage Switchgear', 'Overload Relays', 'TH'],
    compare: ['Setting range', 'Line current, star delta', 'Size (W x H x D)'],
  },
  ET: {
    name: 'ET-N', type: 'Electronic Motor Protection Relay', titleType: 'Motor Protection Relay', compareTitle: 'Compare ET-N relays',
    taxonomy: ['Low Voltage Switchgear', 'Overload Relays', 'ET-N'],
    compare: ['Setting range', 'Motor size, 400 to 440 V', 'Size (W x H x D)'],
  },
  NF: {
    name: 'NF', type: 'Moulded Case Circuit Breaker', abbr: 'MCCB', compareBy: 'model', compareTitle: 'Compare with other NF models',
    taxonomy: ['Low Voltage Switchgear', 'Moulded Case Circuit Breakers', 'NF'],
    compare: ['Rated current', 'Breaking capacity at 415 V', 'Trip unit', 'Size (W x H x D)'],
  },
  AE: {
    name: 'AE-SW', type: 'Air Circuit Breaker', abbr: 'ACB', compareTitle: 'Compare AE-SW ratings',
    taxonomy: ['Low Voltage Switchgear', 'Air Circuit Breakers', 'AE-SW'],
    compare: ['Rated current', 'Breaking capacity to 500 V', 'Short time withstand', 'Width'],
  },
  BHW: {
    name: 'BHW-T10', type: 'Miniature Circuit Breaker', abbr: 'MCB', compareTitle: 'Compare BHW-T10 ratings',
    taxonomy: ['Low Voltage Switchgear', 'Miniature Circuit Breakers', 'BHW-T10'],
    compare: ['Rated current', 'Curve', 'Instant trip', 'Width'],
  },
  KBW: {
    name: 'KBW-T', type: 'Isolator', compareTitle: 'Compare KBW-T ratings',
    taxonomy: ['Low Voltage Switchgear', 'Isolators', 'KBW-T'],
    compare: ['Rated current', 'Withstand, 1 s', 'Wire size', 'Weight'],
  },
  BVW: {
    name: 'BVW-T', type: 'Residual Current Circuit Breaker', abbr: 'RCCB', compareTitle: 'Compare BVW-T ratings',
    taxonomy: ['Low Voltage Switchgear', 'Residual Current Circuit Breakers', 'BVW-T'],
    compare: ['Rated current', 'Sensitivity', 'Making and breaking capacity', 'Width'],
  },
  ME96: {
    name: 'ME96SS', type: 'Multifunction Meter', choose: 'Model', compareTitle: 'Compare ME96SS meters',
    taxonomy: ['Energy Management', 'Multifunction Meters', 'ME96SS'],
    compare: ['Accuracy, current and voltage', 'Accuracy, power', 'Harmonics'],
  },
  EL: { ...energy, name: 'EcoMonitorLight', compareTitle: 'Compare EcoMonitorLight models', taxonomy: ['Energy Management', 'Energy Measuring Units', 'EcoMonitorLight'] },
  EP: { ...energy, name: 'EcoMonitorPlus', compareTitle: 'Compare EcoMonitorPlus base units', taxonomy: ['Energy Management', 'Energy Measuring Units', 'EcoMonitorPlus'] },
};
