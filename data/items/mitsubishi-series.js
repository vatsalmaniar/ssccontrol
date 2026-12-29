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

const drive = { type: 'Inverter (VFD)', titleType: 'VFD', compare: ['Motor, normal duty', 'Output current', 'Size (W x H x D)', 'Weight'] };
const hmi = { type: 'HMI', group: 'hmi', choose: 'Model', compareTitle: 'Compare GOT models', compare: ['Screen', 'Resolution', 'Supply', 'Panel cut-out (W x H)', 'Weight'] };

const plc = { type: 'PLC', compare: ['Inputs and outputs', 'Supply', 'Outputs', 'Size (W x H x D)', 'Weight'] };
const plcIo = { type: 'I/O Module', choose: 'Model', compare: ['Inputs', 'Outputs', 'Load per output', 'Wiring', 'Size (W x H x D)'] };
const plcModule = { type: 'PLC Module', choose: 'Model' };
const goc = { type: 'HMI and PLC', compare: ['Screen', 'Inputs and outputs', 'Output type', 'Ethernet', 'Size (W x H x D)'] };

const servoMotor = { type: 'Servo Motor', kind: 'motor', compare: ['Rated output', 'Rated torque', 'Maximum torque', 'Speed (rated / maximum)', 'Size (flange x length)', 'Weight'] };
const servoAmp = { type: 'Servo Amplifier', kind: 'amplifier', compare: ['Motor capacity', 'Output current', 'Supply', 'Input current', 'Size (W x H x D)', 'Weight'] };
const converter = { type: 'Servo Converter', kind: 'amplifier', compare: ['Continuous power', 'Peak power', 'Output current', 'Input current', 'Size (W x H x D)', 'Weight'] };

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
  FRA800: { ...drive, name: 'FR-A800', compareTitle: 'Compare FR-A800 ratings', taxonomy: ['Drives', 'Inverters', 'FR-A800'] },
  FRF800: { ...drive, name: 'FR-F800', compareTitle: 'Compare FR-F800 ratings', compare: ['Motor, light duty', ...drive.compare.slice(1)], taxonomy: ['Drives', 'Inverters', 'FR-F800'] },
  FRE800: { ...drive, name: 'FR-E800', compareTitle: 'Compare FR-E800 ratings', taxonomy: ['Drives', 'Inverters', 'FR-E800'] },
  FRD800: { ...drive, name: 'FR-D800', compareTitle: 'Compare FR-D800 ratings', taxonomy: ['Drives', 'Inverters', 'FR-D800'] },
  GT37: { ...hmi, group: 'GT37', name: 'GOT3000 GT37', taxonomy: ['HMI', 'GOT3000', 'GT37'] },
  GT27: { ...hmi, group: 'GT27', name: 'GOT2000 GT27', taxonomy: ['HMI', 'GOT2000', 'GT27'] },
  GT25: { ...hmi, group: 'GT25', name: 'GOT2000 GT25', taxonomy: ['HMI', 'GOT2000', 'GT25'] },
  GT21: { ...hmi, group: 'GT21', name: 'GOT2000 GT21', taxonomy: ['HMI', 'GOT2000', 'GT21'] },
  GS21: { ...hmi, group: 'GS21', name: 'GOT SIMPLE GS21', taxonomy: ['HMI', 'GOT SIMPLE', 'GS21'] },
  FX5U: { ...plc, name: 'FX5U', compareTitle: 'Compare FX5U sizes', taxonomy: ['PLC', 'MELSEC iQ-F', 'FX5U'] },
  FX5UC: { ...plc, name: 'FX5UC', compareTitle: 'Compare FX5UC sizes', taxonomy: ['PLC', 'MELSEC iQ-F', 'FX5UC'] },
  FX5UJ: { ...plc, name: 'FX5UJ', compareTitle: 'Compare FX5UJ sizes', taxonomy: ['PLC', 'MELSEC iQ-F', 'FX5UJ'] },
  FX5S: { ...plc, name: 'FX5S', compareTitle: 'Compare FX5S sizes', taxonomy: ['PLC', 'MELSEC iQ-F', 'FX5S'] },
  FX5IOE: { ...plcIo, name: 'FX5 I/O modules', compareTitle: 'Compare FX5 I/O modules', taxonomy: ['PLC', 'MELSEC iQ-F', 'I/O Modules'] },
  FX5IOP: { ...plcIo, name: 'FX5 powered I/O modules', compareTitle: 'Compare powered I/O modules', taxonomy: ['PLC', 'MELSEC iQ-F', 'I/O Modules'] },
  FX5IOC: { ...plcIo, name: 'FX5 slim I/O modules', compareTitle: 'Compare slim I/O modules', taxonomy: ['PLC', 'MELSEC iQ-F', 'I/O Modules'] },
  FX5ANA: { ...plcModule, name: 'FX5 analog modules', compareTitle: 'Compare analog and temperature modules', compare: ['Channels', 'Signals', 'Accuracy at 25 °C', 'Conversion', 'Size (W x H x D)'], taxonomy: ['PLC', 'MELSEC iQ-F', 'Analog Modules'] },
  FX5MOT: { ...plcModule, name: 'FX5 motion modules', compareTitle: 'Compare positioning and motion modules', compare: ['Axes', 'Drive connection', 'Speed or cycle', 'Type', 'Size (W x H x D)'], taxonomy: ['PLC', 'MELSEC iQ-F', 'Motion Modules'] },
  FX5NET: { ...plcModule, name: 'FX5 network modules', compareTitle: 'Compare network modules', compare: ['Network', 'Function', 'Connection', 'Speed', 'Size (W x H x D)'], taxonomy: ['PLC', 'MELSEC iQ-F', 'Communication Modules'] },
  FX5SER: { ...plcModule, name: 'FX5 serial modules', compareTitle: 'Compare serial boards and adapters', compare: ['Port', 'Longest cable', 'Isolated', 'Connector', 'Size (W x H x D)'], taxonomy: ['PLC', 'MELSEC iQ-F', 'Communication Modules'] },
  FX5SAF: { ...plcModule, name: 'FX5 safety modules', compareTitle: 'Compare safety modules', compare: ['Safety inputs', 'Safety outputs', 'Safety level', 'Most per PLC', 'Size (W x H x D)'], taxonomy: ['PLC', 'MELSEC iQ-F', 'Safety Modules'] },
  FX5PWR: { ...plcModule, name: 'FX5 power and connection', compareTitle: 'Compare power and connection modules', compare: ['Function', 'For', 'Size (W x H x D)'], taxonomy: ['PLC', 'MELSEC iQ-F', 'Power and Connection'] },
  MXFC: { ...plc, type: 'Motion Controller', name: 'MXF100', compareTitle: 'Compare MXF100 controllers', compare: ['Servo axes', 'Inputs and outputs', 'Stations', 'Fastest cycle', 'Size (W x H x D)'], taxonomy: ['PLC', 'MELSEC MX-F', 'MXF100'] },
  MXFIO: { ...plcIo, name: 'MXF100 I/O modules', compareTitle: 'Compare MXF100 I/O modules', taxonomy: ['PLC', 'MELSEC MX-F', 'I/O Modules'] },
  GOC35: { ...goc, name: 'GOC35', compareTitle: 'Compare GOC35 sizes', taxonomy: ['HMI and PLC', 'GOC', 'GOC35'] },
  GOC43: { ...goc, name: 'GOC43', compareTitle: 'Compare GOC43 sizes', taxonomy: ['HMI and PLC', 'GOC', 'GOC43'] },
  GOCX: { type: 'GOC Card', choose: 'Model', name: 'GOC cards', compareTitle: 'Compare GOC cards', compare: ['Signals', 'On GOC35', 'On GOC43', 'Isolation'], taxonomy: ['HMI and PLC', 'GOC', 'Cards'] },
  MRJ5: { ...servoAmp, name: 'MR-J5', compareTitle: 'Compare MR-J5 sizes', taxonomy: ['Servo', 'Servo Amplifiers', 'MR-J5'] },
  MRJ5W: { ...servoAmp, name: 'MR-J5W', compareTitle: 'Compare MR-J5W sizes', taxonomy: ['Servo', 'Servo Amplifiers', 'MR-J5W'] },
  MRJ5D: { ...servoAmp, type: 'Servo Drive Unit', name: 'MR-J5D', compareTitle: 'Compare MR-J5D sizes', taxonomy: ['Servo', 'Servo Amplifiers', 'MR-J5D'] },
  MRJ4: { ...servoAmp, name: 'MR-J4', compareTitle: 'Compare MR-J4 sizes', taxonomy: ['Servo', 'Servo Amplifiers', 'MR-J4'] },
  MRJ4W: { ...servoAmp, name: 'MR-J4W', compareTitle: 'Compare MR-J4W sizes', taxonomy: ['Servo', 'Servo Amplifiers', 'MR-J4W'] },
  MRJET: { ...servoAmp, name: 'MR-JET', compareTitle: 'Compare MR-JET sizes', taxonomy: ['Servo', 'Servo Amplifiers', 'MR-JET'] },
  MRJE: { ...servoAmp, name: 'MR-JE', compareTitle: 'Compare MR-JE sizes', taxonomy: ['Servo', 'Servo Amplifiers', 'MR-JE'] },
  MRCV: { ...converter, name: 'MR-CV', compareTitle: 'Compare MR-CV sizes', taxonomy: ['Servo', 'Servo Converters', 'MR-CV'] },
  MRCM: { ...converter, choose: 'Model', name: 'MR-CM', compareTitle: 'Compare MR-CM converters', taxonomy: ['Servo', 'Servo Converters', 'MR-CM'] },
  HKKT: { ...servoMotor, name: 'HK-KT', compareTitle: 'Compare HK-KT sizes', taxonomy: ['Servo', 'Servo Motors', 'HK-KT'] },
  HKST: { ...servoMotor, name: 'HK-ST', compareTitle: 'Compare HK-ST sizes', taxonomy: ['Servo', 'Servo Motors', 'HK-ST'] },
  HKRT: { ...servoMotor, name: 'HK-RT', compareTitle: 'Compare HK-RT sizes', taxonomy: ['Servo', 'Servo Motors', 'HK-RT'] },
  HKJT: { ...servoMotor, name: 'HK-JT', compareTitle: 'Compare HK-JT sizes', taxonomy: ['Servo', 'Servo Motors', 'HK-JT'] },
  HKKN: { ...servoMotor, name: 'HK-KN', compareTitle: 'Compare HK-KN sizes', taxonomy: ['Servo', 'Servo Motors', 'HK-KN'] },
  HKFN: { ...servoMotor, name: 'HK-FN', compareTitle: 'Compare HK-FN sizes', taxonomy: ['Servo', 'Servo Motors', 'HK-FN'] },
  HGKR: { ...servoMotor, name: 'HG-KR', compareTitle: 'Compare HG-KR sizes', taxonomy: ['Servo', 'Servo Motors', 'HG-KR'] },
  HGSR: { ...servoMotor, name: 'HG-SR', compareTitle: 'Compare HG-SR sizes', taxonomy: ['Servo', 'Servo Motors', 'HG-SR'] },
  HGJR: { ...servoMotor, name: 'HG-JR', compareTitle: 'Compare HG-JR sizes', taxonomy: ['Servo', 'Servo Motors', 'HG-JR'] },
  HGKN: { ...servoMotor, name: 'HG-KN', compareTitle: 'Compare HG-KN sizes', taxonomy: ['Servo', 'Servo Motors', 'HG-KN'] },
  HGSN: { ...servoMotor, name: 'HG-SN', compareTitle: 'Compare HG-SN sizes', taxonomy: ['Servo', 'Servo Motors', 'HG-SN'] },
  HGKNS: { ...servoMotor, name: 'HG-KNS', compareTitle: 'Compare HG-KNS sizes', taxonomy: ['Servo', 'Servo Motors', 'HG-KNS'] },
  HGSNS: { ...servoMotor, name: 'HG-SNS', compareTitle: 'Compare HG-SNS sizes', taxonomy: ['Servo', 'Servo Motors', 'HG-SNS'] },
  HJKS: { ...servoMotor, name: 'HJ-KS', compareTitle: 'Compare HJ-KS sizes', taxonomy: ['Servo', 'Servo Motors', 'HJ-KS'] },
  HJFS: { ...servoMotor, name: 'HJ-FS', compareTitle: 'Compare HJ-FS sizes', taxonomy: ['Servo', 'Servo Motors', 'HJ-FS'] },
};
