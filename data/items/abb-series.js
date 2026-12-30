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
const PD = 'Pilot Devices';

export const ABB_SERIES = {
  XT: { ...mccb, name: 'Tmax XT', taxonomy: [lv, 'Moulded Case Circuit Breakers', 'Tmax XT'], compareTitle: 'Compare ratings of this type' },
  XTD: { name: 'Tmax XT-D', type: 'Switch-Disconnector', taxonomy: [lv, 'Switch-Disconnectors', 'Tmax XT-D'], compareTitle: 'Compare Tmax XT switch-disconnectors', compare: ['Rated current', 'Withstand, 1 s', 'Poles', 'Frame'] },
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
