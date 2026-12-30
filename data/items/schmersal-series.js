// Details shared by every model in a range, from the product data on products.schmersal.com.
// `compare` names the columns of the comparison table. Each model carries its own `compare` values in the same order.
const part = {
  choose: 'Model',
  ctaText: 'Tell us about the machine, the guard and the safety level you need. Our engineers will check the contacts, actuator and wiring with you.',
};
const safety = 'Machine Safety';

export const SCHMERSAL_SERIES = {
  AZ: { ...part, name: 'AZ Safety Switches', type: 'Safety Switch', taxonomy: [safety, 'Safety Switches', 'With Separate Actuator'], compareTitle: 'Compare AZ safety switches', compare: ['Contacts', 'Cable entry', 'Terminals', 'Positive break travel', 'Size (W x H x D)'] },
  LOCK: { ...part, name: 'Solenoid Interlocks', type: 'Solenoid Interlock', titleType: 'Interlock', taxonomy: [safety, 'Solenoid Interlocks'], compareTitle: 'Compare solenoid interlocks', compare: ['Locking', 'Contacts', 'Holding force', 'Solenoid voltage', 'Size (W x H x D)', 'Protection'] },
  BNS: { ...part, name: 'BNS Safety Sensors', type: 'Magnetic Safety Sensor', titleType: 'Safety Sensor', taxonomy: [safety, 'Safety Sensors', 'Coded Magnetic'], compareTitle: 'Compare BNS 250 sensors', compare: ['Contacts', 'Switches on at', 'Switches off at', 'Highest current', 'Cable', 'Use'] },
  POS: { ...part, name: 'Position Switches', type: 'Position Switch', taxonomy: [safety, 'Position Switches'], compareTitle: 'Compare position switches', compare: ['Actuator', 'Contacts', 'Contact action', 'Housing', 'Size (W x H x D)'] },
  ZQ: { ...part, name: 'ZQ Pull-Wire Switches', type: 'Pull-Wire Emergency Stop Switch', titleType: 'Pull-Wire Switch', taxonomy: [safety, 'Emergency Stop', 'Pull-Wire Switches'], compareTitle: 'Compare pull-wire switches', compare: ['Longest rope', 'Contacts', 'Stop button', 'Housing', 'Protection', 'DC-13 rating'] },
  SRB: { ...part, name: 'SRB Safety Relays', type: 'Safety Relay', taxonomy: [safety, 'Safety Relays'], compareTitle: 'Compare safety relays', compare: ['Safety contacts', 'AC-15 rating', 'Terminals', 'Drop-out delay', 'Size (W x H x D)'] },
  // Shared pages: small parts that belong to the switches above, listed together.
  ACT: { ...part, name: 'Actuators', type: 'Actuators and Magnets', taxonomy: [safety, 'Safety Switches', 'Actuators'], codesIntro: '8 actuators and magnets. Choose the one that belongs to your switch.', notesTitle: 'Choosing an actuator', ctaTitle: 'Which actuator fits your switch?' },
  FIT: { ...part, name: 'Pull-Wire Fittings', type: 'Rope Fittings', taxonomy: [safety, 'Emergency Stop', 'Rope Fittings'], codesIntro: '5 fittings for a 5 mm rope.', notesTitle: 'Planning a rope run', ctaTitle: 'Planning a pull-wire run?', ctaText: 'Tell us the length of the conveyor and where people stand. Our engineers will list the switches, rope and fittings with you.' },
};
