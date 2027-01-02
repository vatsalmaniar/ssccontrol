// Product-type map for the product pages: engineering questions and matching guides.
// The question sets are held back until an engineer has reviewed them. Add them to F as
// type: [[question, answer], ...] and the section and its FAQ structured data appear.
const F = {};

const MAP = {
  mitsubishi: { plc: 'plc', hmi: 'hmi', servo: 'servo', inverter: 'vfd', robots: 'robots', motion: 'motion', 'modular-io': 'io', goc: 'goc', acb: 'acb', mccb: 'mccb', mcb: 'mcb', rccb: 'rccb', contactors: 'contactor', 'overload-relay': 'olr', 'energy-meters': 'meter' },
  hicool: { 'compact-fans': 'fan', 'all-metal-fans': 'fan', 'dc-compact-fans': 'fan', 'axial-fans': 'fan', 'centrifugal-blowers': 'blower', 'backward-curved-fans': 'blower', 'ec-axial-fans': 'ecfan', 'ec-compact-fans': 'ecfan', 'q-motors': 'qmotor', 'ec-q-motors': 'qmotor' },
  nvent: { 'ms-wall-mount': 'enclosure', 'ms-floor-standing': 'enclosure', 'ss-wall-mount': 'ss', 'ss-floor-standing': 'ss', 'junction-boxes': 'jbox', 'desk-panels': 'desk', 'hazardous-area': 'hazard', 'industrial-pc': 'enclosure', 'panel-accessories': 'accessories' },
  unison: { 'single-phase-ssr': 'ssr', 'three-phase-ssr': 'ssr', 'dual-phase-ssr': 'ssr', 'dc-output-ssr': 'ssr', 'thyristor-controllers': 'thyristor', 'din-rail-ssr': 'ssr', heatsinks: 'heatsink', 'interface-cards': 'interface' },
  connectwell: { 'terminal-blocks': 'terminal', 'interfacing-solutions': 'interface', 'installation-products': 'installation', 'power-control': 'power' },
  abb: { contactors: 'contactor', 'manual-motor-starters': 'mms', mccb: 'mccb', acb: 'acb', mcb: 'mcb', 'ats-switches': 'ats', 'energy-meters': 'meter', 'soft-starters': 'softstart', 'push-buttons': 'pushbutton', 'overload-relays': 'olr' },
  schmersal: { 'separate-actuator-switches': 'coded', 'solenoid-interlocks': 'interlock', 'position-switches': 'limit', 'pull-wire-estop': 'pullwire', 'safety-sensors': 'sensor', 'light-curtains': 'curtain', 'emergency-stop-buttons': 'estop', 'push-buttons': 'pushbutton', 'enabling-devices': 'enabling', 'safety-mats-edges': 'mat', 'safety-relays': 'relay', 'key-transfer': 'key', 'two-hand-control': 'twohand', 'foot-switches': 'foot', 'safety-plcs': 'splc', 'safety-field-boxes': 'field', 'safety-scanners': 'scanner', 'ex-zone-devices': 'ex', 'elevator-safety': 'lift', 'door-contacts': 'lift', toci: 'lift', 'inductive-switches': 'prox', 'reed-switches': 'reed', 'elevator-control': 'lift', 'tof-camera': 'camera' },
  klauke: { 'crimping-tools': 'crimp', 'crimping-dies': 'dies', 'cable-cutters': 'cutter', 'wire-strippers': 'strip' },
};

export function productFaqs(brandSlug, slug) {
  const set = F[MAP[brandSlug]?.[slug]];
  return (set || []).map(([q, a]) => ({ q, a }));
}

// Guides and selection tools that match a product page.
const G = {
  vfd: [{ label: 'Guide: how to size a VFD', href: '/insights/vfd-sizing-guide' }, { label: 'VFD selection tool', href: '/tools/vfd' }],
  starter: [{ label: 'Guide: Type 2 coordination', href: '/insights/type-2-coordination-motor-starter-selection' }, { label: 'Motor starter selection tool', href: '/tools/motor-starter' }],
  cooling: [{ label: 'Guide: panel AC heat load', href: '/insights/panel-ac-heat-load-calculation' }, { label: 'Panel AC selection tool', href: '/tools/panel-ac' }],
  fan: [{ label: 'Guide: panel fan or panel AC', href: '/insights/panel-fan-or-panel-ac' }, { label: 'Panel cooling selection tool', href: '/tools/panel-ac' }],
  terminal: [{ label: 'Guide: which crimping die to use', href: '/insights/which-crimping-die-to-use' }, { label: 'Guide: how to use a ratchet crimping tool', href: '/insights/how-to-use-ratchet-crimping-tool' }],
  goc: [{ label: 'Guide: convert an LT panel to a smart IoT panel', href: '/insights/convert-lt-panel-to-smart-iot-panel-goc' }],
};
const GUIDES = { vfd: G.vfd, softstart: G.vfd, contactor: G.starter, mms: G.starter, olr: G.starter, mccb: G.starter, enclosure: G.cooling, ss: G.cooling, accessories: G.cooling, desk: G.cooling, terminal: G.terminal, fan: G.fan, ecfan: G.fan, blower: G.fan, goc: G.goc, hmi: G.goc, meter: G.goc };
export const productGuides = (brandSlug, slug) => GUIDES[MAP[brandSlug]?.[slug]] || [];
