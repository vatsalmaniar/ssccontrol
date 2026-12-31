// Details shared by every model in a range, from ABB's own product tables.
// Parts with a page per rating take their choices from each part's `options`.
// `compare` names the columns of the comparison table. Each model carries its own `compare` values in the same order.
const lv = 'Low Voltage Switchgear';
const mccb = { type: 'Moulded Case Circuit Breaker', abbr: 'MCCB', compare: ['Rated current', 'Overload setting', 'Short circuit setting', 'Breaking capacity at 415 V'] };
const mcb = { type: 'Miniature Circuit Breaker', abbr: 'MCB', compare: ['Rated current', 'Poles', 'Curve', 'Order code'] };
const contactor = {
  type: 'Contactor', choose: 'Rating', chooseNote: 'AC-3, 415 V',
  compare: ['AC-3 at 415 V', 'Motor at 415 V', 'AC-1 current', 'Auxiliary contacts'],
  codesIntro: 'All type codes share the ratings on this page. The last two digits give the coil.',
};
const fourPole = { ...contactor, type: '4 Pole Contactor', titleType: 'Contactor', chooseNote: 'AC-1, 415 V', compare: ['AC-1 at 415 V', 'Main contacts', 'Type codes'] };
const pilot = {
  choose: 'Model',
  ctaTitle: 'Planning an operator panel?',
  ctaText: 'Tell us the functions, colours and contacts you need. Our engineers will match the complete set.',
};
const transfer = {
  ctaTitle: 'Planning a changeover panel?',
  ctaText: 'Tell us the load, the two sources and how the changeover must work. Our engineers will match the switch, controller and protection.',
};
const soft = {
  type: 'Soft Starter', compare: ['Rated current', 'Motor at 415 V', 'Main voltage', 'Order code'],
  ctaTitle: 'Not sure of the size?',
  ctaText: 'Tell us the motor current, the load and the number of starts per hour. Our engineers will check the size.',
};
const isolator = {
  type: 'Switch Disconnector', compare: ['Rated current', 'Poles', 'Handle', 'Order code'],
  ctaTitle: 'Choosing a main switch?',
  ctaText: 'Tell us the load, the fault level and how the switch must be operated. Our engineers will match the switch, handle and protection.',
};
const acb = {
  type: 'Air Circuit Breaker', titleType: 'ACB',
  ctaTitle: 'Planning a main switchboard?',
  ctaText: 'Tell us the transformer rating, fault level and load. Our engineers will select the breaker and trip unit, and confirm the ABB order code.',
};
const board = {
  type: 'Distribution Board', titleType: 'DB', compare: ['Size', 'Incomer', 'Outgoing or modules', 'Door'],
  codesIntro: 'Both order codes are the same board. They differ only in sheet thickness.',
  ctaTitle: 'Planning a distribution board?',
  ctaText: 'Send us the load list or single line diagram. Our engineers will match the board, incomer, MCBs and earth leakage protection.',
};
const rcd = {
  ctaTitle: 'Not sure which protection you need?',
  ctaText: 'Tell us the circuits, the loads and the earthing system. Our engineers will match the RCCB, RCBO or MCB.',
};
const umc = {
  ctaTitle: 'Planning a motor control centre?',
  ctaText: 'Tell us the motors, the starters and the network of your PLC. Our engineers will match the controllers, modules and interfaces.',
};
const starter = {
  ctaTitle: 'Building a motor starter?',
  ctaText: 'Tell us the motor kW, the nameplate current and the starting method. Our engineers will match the starter, contactor and overload relay.',
  compare: ['Setting range', 'Breaking capacity', 'Motor at 415 V', 'Order code'],
};
const relay = { ...starter, titleType: 'Overload Relay', compareTitle: 'Compare setting ranges of this relay', compare: ['Setting range', 'Motors at 400/415 V', 'Contactors', 'Order code'] };
const PD = 'Pilot Devices';

export const ABB_SERIES = {
  XT: { ...mccb, name: 'Tmax XT', taxonomy: [lv, 'Moulded Case Circuit Breakers', 'Tmax XT'], compareTitle: 'Compare ratings of this type' },
  XTD: { name: 'Tmax XT-D', type: 'Switch-Disconnector', taxonomy: [lv, 'Switch-Disconnectors', 'Tmax XT-D'], compareTitle: 'Compare Tmax XT switch-disconnectors', compare: ['Rated current', 'Withstand, 1 s', 'Poles', 'Frame'] },
  DSA: { ...mccb, name: 'Formula DSA', taxonomy: [lv, 'Moulded Case Circuit Breakers', 'Formula DSA'], compareTitle: 'Compare ratings of this type' },
  DSP: { ...mccb, name: 'Formula DSP', taxonomy: [lv, 'Moulded Case Circuit Breakers', 'Formula DSP'], compareTitle: 'Compare ratings of this type' },
  SB: { ...mcb, name: 'SB200M', taxonomy: [lv, 'Miniature Circuit Breakers', 'SB200M'], compareTitle: 'Compare SB200M ratings' },
  SBI: { ...mcb, name: 'SB200M Industrial', taxonomy: [lv, 'Miniature Circuit Breakers', 'SB200M Industrial'], compareTitle: 'Compare SB200M Industrial ratings' },
  SBDC: { ...mcb, name: 'SB200 DC', type: 'DC Miniature Circuit Breaker', titleType: 'DC MCB', taxonomy: [lv, 'Miniature Circuit Breakers', 'SB200 DC'], compareTitle: 'Compare SB200 DC ratings' },
  AX: { ...contactor, name: 'AX', taxonomy: [lv, 'Contactors', 'AX'], compareTitle: 'Compare AX contactors' },
  A: { ...contactor, name: 'A', taxonomy: [lv, 'Contactors', 'A'], compareTitle: 'Compare A contactors' },
  AF: { ...contactor, name: 'AF', taxonomy: [lv, 'Contactors', 'AF'], compareTitle: 'Compare AF contactors' },
  AFH: { ...contactor, name: 'AF for AC-1 loads', chooseNote: 'AC-1, 415 V', compare: ['AC-1 at 415 V', 'Motor rating', 'AC-1 current', 'Auxiliary contacts'], taxonomy: [lv, 'Contactors', 'AF'], compareTitle: 'Compare AF contactors for AC-1 loads' },
  A4: { ...fourPole, name: 'A 4 pole', taxonomy: [lv, 'Contactors', 'A'], compareTitle: 'Compare A 4 pole contactors' },
  AF4: { ...fourPole, name: 'AF 4 pole', taxonomy: [lv, 'Contactors', 'AF'], compareTitle: 'Compare AF 4 pole contactors' },
  OTM: { ...transfer, name: 'OTM Motorised Changeover', type: 'Motorised Changeover Switch', titleType: 'Changeover Switch', taxonomy: [lv, 'Changeover and Transfer Switches', 'OTM Motorised'], compareTitle: 'Compare OTM motorised changeover switches', compare: ['Rated current', 'Poles', 'Motor voltage', 'Order code'] },
  ATS: { ...transfer, name: 'OTM Automatic Transfer Switches', type: 'Automatic Transfer Switch', titleType: 'ATS', taxonomy: [lv, 'Changeover and Transfer Switches', 'OTM ATS'], compareTitle: 'Compare OTM automatic transfer switches', compare: ['Rated current', 'Controller', 'Works between', 'Order code'] },
  TRU: { ...transfer, name: 'TruONE', type: 'Automatic Transfer Switch', titleType: 'ATS', taxonomy: [lv, 'Changeover and Transfer Switches', 'TruONE'], compareTitle: 'Compare TruONE transfer switches', compare: ['Rated current', 'Controls', 'Operator panel', 'Order code'] },
  PSR: { ...soft, name: 'PSR', taxonomy: [lv, 'Soft Starters', 'PSR'], choose: 'Rating', chooseNote: 'Normal start, 415 V', codesIntro: 'Both order codes share the ratings on this page. They differ only in control supply voltage.', compareTitle: 'Compare PSR soft starters', compare: ['Rated current', 'Motor at 415 V', 'Main voltage', 'Control supply'] },
  PSRC: { ...soft, name: 'PSRC', taxonomy: [lv, 'Soft Starters', 'PSRC'], compareTitle: 'Compare PSRC soft starters' },
  PSE: { ...soft, name: 'PSE', taxonomy: [lv, 'Soft Starters', 'PSE'], compareTitle: 'Compare PSE soft starters' },
  PSTX: { ...soft, name: 'PSTX', taxonomy: [lv, 'Soft Starters', 'PSTX'], compareTitle: 'Compare PSTX soft starters' },
  SFU: { ...isolator, name: 'OESA and OS Switch Fuses', type: 'Switch Fuse Unit', titleType: 'SFU', taxonomy: [lv, 'Switch Disconnectors', 'OESA and OS Switch Fuses'], compareTitle: 'Compare switch fuse units', compare: ['Rated current', 'Poles', 'Fuse size', 'Order code'] },
  OTS: { ...isolator, name: 'OT 16 to 125 A', taxonomy: [lv, 'Switch Disconnectors', 'OT'], codesIntro: 'Both order codes are the same switch. They differ only in the handle supplied.', compareTitle: 'Compare OT switch disconnectors', compare: ['Rated current', 'Poles', 'Handle', 'Order code, knob type'] },
  OT: { ...isolator, name: 'OT 160 to 4000 A', taxonomy: [lv, 'Switch Disconnectors', 'OT'], compareTitle: 'Compare OT switch disconnectors', compare: ['Rated current', 'Poles', 'Operation', 'Order code'] },
  OTD: { ...isolator, name: 'OT Door Mounted', taxonomy: [lv, 'Switch Disconnectors', 'OT Door Mounted'], compareTitle: 'Compare door mounted switch disconnectors', compare: ['Rated current', 'Poles', 'Mounting', 'Order code'] },
  OTP: { ...isolator, name: 'OT Plus', taxonomy: [lv, 'Switch Disconnectors', 'OT Plus'], compareTitle: 'Compare OT Plus switch disconnectors', compare: ['Rated current', 'Poles', 'Mounting', 'Order code'] },
  FAIR: { ...acb, name: 'Formula Air', taxonomy: [lv, 'Air Circuit Breakers', 'Formula Air'], compareTitle: 'Compare Formula Air ratings', compare: ['Rated current', 'Frame', 'Icu at 415 V', 'Poles'] },
  EMAX: { ...acb, name: 'Emax 2', taxonomy: [lv, 'Air Circuit Breakers', 'Emax 2'], compareTitle: 'Compare Emax 2 special versions', compare: ['Service voltage', 'Fault performance', 'Version', 'Standard'] },
  EMDC: { ...acb, name: 'Emax 2 MS/DC-E', type: 'Air Switch Disconnector', titleType: 'Air Switch', taxonomy: [lv, 'Air Circuit Breakers', 'Emax 2'], compareTitle: 'Compare Emax 2 special versions', compare: ['Service voltage', 'Fault performance', 'Version', 'Standard'] },
  RCCB: { ...rcd, name: 'RCCB', type: 'Residual Current Circuit Breaker', titleType: 'RCCB', taxonomy: [lv, 'Residual Current Devices', 'RCCB'], compareTitle: 'Compare RCCBs', compare: ['Rated current', 'Sensitivity', 'Poles', 'Order code'] },
  RCBO: { ...rcd, name: 'RCBO', type: 'RCBO', taxonomy: [lv, 'Residual Current Devices', 'RCBO'], codesIntro: 'Both order codes are the same RCBO rating. ABB lists the new code for supplies from April 2026.', compareTitle: 'Compare RCBOs', compare: ['Rated current', 'Sensitivity', 'Poles and type', 'Order code'] },
  ITUS: { ...board, name: 'ITUS', taxonomy: [lv, 'Distribution Boards', 'ITUS'], compareTitle: 'Compare ITUS boards' },
  CLDB: { ...board, name: 'Classic Series', taxonomy: [lv, 'Distribution Boards', 'Classic Series'], compareTitle: 'Compare Classic series boards' },
  UMC: { ...umc, name: 'UMC100.3', type: 'Motor Controller', taxonomy: [lv, 'Motor Management', 'UMC100.3'], codesIntro: 'All order codes share the ratings on this page. They differ in approval and coating.', compareTitle: 'Compare UMC100.3 versions', compare: ['Supply voltage', 'Motor current', 'Built in I/O', 'Order code, standard'] },
  UMCP: { ...umc, name: 'Operator Panel', type: 'Operator Panel', taxonomy: [lv, 'Motor Management', 'Accessories'], compareTitle: 'Compare operator panels', compare: ['What it is', 'Mounting', 'Port', 'Order code'] },
  UMCX: { ...umc, name: 'Expansion Modules', type: 'Expansion Module', taxonomy: [lv, 'Motor Management', 'Expansion Modules'], compareTitle: 'Compare UMC100.3 expansion modules', compare: ['Function', 'Signals', 'Supply', 'Order code'] },
  UMCB: { ...umc, name: 'Communication Interfaces', type: 'Communication Interface', titleType: 'Interface', taxonomy: [lv, 'Motor Management', 'Communication Interfaces'], compareTitle: 'Compare UMC100.3 interfaces', compare: ['Network', 'Controllers', 'Mounting', 'Order code'] },
  UMCE: { ...umc, name: 'Earth Fault Monitors', type: 'Earth Fault Monitor', taxonomy: [lv, 'Motor Management', 'Earth Fault Monitors'], compareTitle: 'Compare CEM11 earth fault monitors', compare: ['Through hole', 'Threshold', 'Mounting', 'Order code'] },
  UMCT: { ...umc, name: 'Current Transformers', type: 'Current Transformer', taxonomy: [lv, 'Motor Management', 'Current Transformers'], compareTitle: 'Compare current transformers', compare: ['Current range', 'Phases', 'Type', 'Order code'] },
  MMS: { ...starter, name: 'MS Manual Motor Starters', type: 'Manual Motor Starter', titleType: 'Motor Starter', taxonomy: [lv, 'Manual Motor Starters', 'MS'], compareTitle: 'Compare setting ranges of this type' },
  MMO: { ...starter, name: 'MO Magnetic Only Starters', type: 'Manual Motor Starter', titleType: 'Motor Starter', taxonomy: [lv, 'Manual Motor Starters', 'MO Magnetic Only'], compareTitle: 'Compare ratings of this type', compare: ['Rated current', 'Breaking capacity', 'Motor at 415 V', 'Order code'] },
  MMT: { ...starter, name: 'MS132-T for Transformers', type: 'Transformer Protection Breaker', titleType: 'Transformer Breaker', taxonomy: [lv, 'Manual Motor Starters', 'MS132-T'], compareTitle: 'Compare setting ranges of this type', compare: ['Setting range', 'Breaking capacity', 'Use', 'Order code'], ctaTitle: 'Protecting a control transformer?', ctaText: 'Tell us the transformer VA and its primary voltage. Our engineers will match the breaker and the secondary protection.' },
  OLT: { ...relay, name: 'Thermal Overload Relays', type: 'Thermal Overload Relay', taxonomy: [lv, 'Overload Relays', 'Thermal'] },
  OLE: { ...relay, name: 'Electronic Overload Relays', type: 'Electronic Overload Relay', taxonomy: [lv, 'Overload Relays', 'Electronic'] },
  CP: { ...pilot, name: 'Compact Pushbuttons', type: 'Compact Pushbutton', titleType: 'Pushbutton', taxonomy: [PD, 'Compact Range', 'Pushbuttons'], compareTitle: 'Compare compact pushbuttons', compare: ['Button', 'Action', 'Contacts', 'Colours'] },
  PL: { ...pilot, name: 'Signalling', type: 'Signalling Device', taxonomy: [PD, 'Signalling'], compareTitle: 'Compare lamps and buzzers', compare: ['What it is', 'Voltage', 'Colours'] },
  CE: { ...pilot, name: 'Compact Stops', type: 'Stop Button', taxonomy: [PD, 'Compact Range', 'Emergency and Machine Stops'], compareTitle: 'Compare compact stop buttons', compare: ['Head', 'Release', 'Contacts', 'Colour'] },
  CSS: { ...pilot, name: 'Compact Selectors', type: 'Selector Switch', taxonomy: [PD, 'Compact Range', 'Selector Switches'], compareTitle: 'Compare compact selector switches', compare: ['Positions', 'Action', 'Contacts'] },
  CEB: { ...pilot, name: 'Stop Stations', type: 'Stop Station', taxonomy: [PD, 'Enclosures', 'Stop Stations'], compareTitle: 'Compare stop stations', compare: ['Button', 'Contacts', 'Enclosure'] },
  MP: { ...pilot, name: 'Modular Pushbuttons', type: 'Modular Pushbutton', titleType: 'Pushbutton', taxonomy: [PD, 'Modular Range', 'Pushbuttons'], compareTitle: 'Compare modular pushbuttons', compare: ['Button', 'Action', 'Illuminated', 'Colours'] },
  MPE: { ...pilot, name: 'Modular Stops', type: 'Stop Button', taxonomy: [PD, 'Modular Range', 'Emergency and Machine Stops'], compareTitle: 'Compare modular stop buttons', compare: ['Head', 'Release', 'Colour', 'Illuminated'] },
  MSS: { ...pilot, name: 'Modular Selectors', type: 'Selector Switch', taxonomy: [PD, 'Modular Range', 'Selector Switches'], compareTitle: 'Compare modular selector switches', compare: ['Positions', 'Action', 'Operated by'] },
  MJS: { ...pilot, name: 'Joysticks', type: 'Joystick', taxonomy: [PD, 'Modular Range', 'Joysticks'], compareTitle: 'Compare joysticks', compare: ['Positions', 'Action', 'Holder'] },
  MTS: { ...pilot, name: 'Toggle Switches', type: 'Toggle Switch', taxonomy: [PD, 'Modular Range', 'Toggle Switches'], compareTitle: 'Compare toggle switches', compare: ['Positions', 'Action'] },
  SPO: { ...pilot, name: 'Special Operators', type: 'Operator', taxonomy: [PD, 'Modular Range', 'Special Operators'], compareTitle: 'Compare special operators', compare: ['Type', 'Version', 'Choice'] },
  BLK: { ...pilot, name: 'Contact Blocks', type: 'Contact Block', taxonomy: [PD, 'Modular Range', 'Contact Blocks'], compareTitle: 'Compare contact blocks', compare: ['Type', 'Thermal current (Ith)', 'Insulation voltage'] },
};
