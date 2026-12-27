// Panels built by our sister concern SSC Automation Pvt Ltd.
// One entry = one page at /solutions/panel-manufacturing/<slug>.
// Facts (ratings, standards, panel types) come from SSC Automation; component brands follow
// the owner's brand rules (Mitsubishi for PLC / VFD / servo / HMI, ABB for MCB / contactors / OLR,
// Schmersal for safety, Connectwell for terminals / relays / SMPS, nVent Hoffman enclosures,
// Hicool fans, Secure Meters for meters / APFC relay, reactors and capacitors to specification).

export const PM_BASE = '/solutions/panel-manufacturing';

// Ratings of SSC Automation's LT panels (shared by the power panels)
export const LT_SPECS = [
  ['Rated voltage', '3 phase, 415 / 690 V AC, 50 Hz'],
  ['Rated current', 'Up to 5000 A'],
  ['Short-time withstand', '65 kA for 1 second'],
  ['Insulation voltage', '1000 V'],
  ['Form of segregation', 'Form 3b / Form 4b'],
  ['Degree of protection', 'Up to IP54'],
  ['Busbars', 'Copper or aluminium, on SMC / DMC / FRP supports'],
  ['Sheet steel', '2 mm / 1.6 mm, epoxy powder coated above 60 micron, RAL 7035'],
  ['Construction', 'Modular, single or double front, multi-tier compartments'],
  ['Standards', 'IEC 61439, IS 8623, IS 13947'],
];

// Automation panels
export const AUTO_SPECS = [
  ['Degree of protection', 'IP54, IP55 or IP65'],
  ['Enclosures', 'nVent Hoffman, mild steel or stainless steel'],
  ['Wiring', 'Colour-coded, ferruled and labelled to drawing'],
  ['Control architecture', 'PLC, HMI, I/O and network to your requirement'],
  ['Documentation', 'Electrical drawings and bill of material with every panel'],
  ['Standards', 'Designed to IS and CE standards and safety norms'],
];

const P = (brand, path = '') => `/partners/${brand}${path ? `/${path}` : ''}`;

export const PANELS = [
  {
    slug: 'pcc-panel',
    drawing: 'pcc',
    group: 'power',
    photo: '/panel-manufacturing/pcc-lt-panel.webp',
    name: 'Power Control Centre (PCC)',
    short: 'PCC Panel',
    card: 'Main incoming and outgoing distribution for a plant or building, with ACB / MCCB feeders and copper or aluminium busbars.',
    intro:
      'A Power Control Centre takes the supply from the transformer or DG and distributes it to every section of a plant or building. SSC Automation builds PCC panels with ACB or MCCB incomers, bus couplers and outgoing feeders, metering and protection, on copper or aluminium busbars up to 5000 A.',
    inside: [
      { part: 'Air circuit breakers (ACB)', brand: 'ABB / Mitsubishi Electric', href: P('abb', 'acb') },
      { part: 'Moulded case circuit breakers (MCCB)', brand: 'ABB / Mitsubishi Electric', href: P('abb', 'mccb') },
      { part: 'Miniature circuit breakers (MCB)', brand: 'ABB', href: P('abb', 'mcb') },
      { part: 'Energy and multifunction meters', brand: 'Secure Meters' },
      { part: 'Terminals and control wiring', brand: 'Connectwell', href: P('connectwell', 'terminal-blocks') },
      { part: 'Cable glands', brand: 'Hummel', href: P('hummel') },
    ],
    options: ['Single or double front', 'Form 3b or Form 4b segregation', 'Bus coupler and DG incomer', 'Fixed or draw-out feeders', 'EMS / BMS connectivity', 'Copper or aluminium busbars'],
    uses: ['Plant main distribution', 'Commercial and residential complexes', 'Hospitals and hotels', 'Power generation', 'Steel and aluminium plants'],
    specs: 'lt',
    related: ['mcc-panel', 'apfc-panel', 'ats-panel'],
  },
  {
    slug: 'mcc-panel',
    drawing: 'mcc',
    group: 'power',
    photo: '/panel-manufacturing/mcc.webp',
    name: 'Motor Control Centre (MCC)',
    short: 'MCC Panel',
    card: 'Starter feeders for every motor in one lineup: DOL, star-delta, soft starter and drive feeders, compartmentalised.',
    intro:
      'A Motor Control Centre brings the starters for every motor in a plant into one lineup, so they are protected, controlled and maintained from one place. Each feeder sits in its own compartment: DOL, star-delta, soft starter or VFD, with its breaker, contactors, overload relay and indication.',
    inside: [
      { part: 'Contactors', brand: 'ABB', href: P('abb', 'contactors') },
      { part: 'Overload relays', brand: 'ABB', href: P('abb', 'overload-relays') },
      { part: 'Motor protection circuit breakers', brand: 'ABB', href: P('abb', 'manual-motor-starters') },
      { part: 'MCCB incomers and feeders', brand: 'ABB / Mitsubishi Electric', href: P('abb', 'mccb') },
      { part: 'VFD feeders', brand: 'Mitsubishi Electric', href: P('mitsubishi', 'inverter') },
      { part: 'Soft starters', brand: 'ABB', href: P('abb', 'soft-starters') },
      { part: 'Terminals and interface relays', brand: 'Connectwell', href: P('connectwell', 'terminal-blocks') },
    ],
    options: ['DOL, star-delta, soft starter and VFD feeders', 'Fixed or draw-out modules', 'Form 3b or Form 4b segregation', 'PLC or SCADA monitoring of every feeder', 'Single or double front'],
    uses: ['Process plants', 'Water and wastewater', 'Chemical and pharma plants', 'Cement and steel', 'HVAC plant rooms'],
    specs: 'lt',
    related: ['pcc-panel', 'starter-panel', 'vfd-panel'],
  },
  {
    slug: 'apfc-panel',
    drawing: 'apfc',
    group: 'power',
    photo: '/panel-manufacturing/apfc.webp',
    name: 'APFC Panel',
    short: 'APFC Panel',
    card: 'Automatic power factor correction with capacitor banks and a controller that switches steps to hold the power factor.',
    intro:
      'An Automatic Power Factor Correction panel keeps the power factor of a plant close to unity by switching capacitor steps in and out as the load changes. That lowers the current drawn, reduces losses and helps avoid power factor penalties on the electricity bill.',
    inside: [
      { part: 'APFC relay', brand: 'Secure Meters' },
      { part: 'Capacitors and detuned reactors', brand: 'Supplied to your specification' },
      { part: 'Capacitor duty contactors', brand: 'ABB', href: P('abb', 'contactors') },
      { part: 'MCCB incomer and step protection', brand: 'ABB', href: P('abb', 'mccb') },
      { part: 'Panel cooling fans', brand: 'Hicool', href: P('hicool') },
    ],
    options: ['Contactor or thyristor switching', 'Detuned reactors for harmonic loads', 'Step sizes to your load profile', 'Forced cooling', 'Remote monitoring of power factor'],
    uses: ['Manufacturing plants', 'Commercial buildings', 'Hospitals', 'Pumping stations', 'Plants with large motor loads'],
    specs: 'lt',
    related: ['pcc-panel', 'mcc-panel', 'ats-panel'],
  },
  {
    slug: 'ats-panel',
    drawing: 'ats',
    group: 'power',
    photo: '/panel-manufacturing/ats.webp',
    name: 'ATS Panel',
    short: 'ATS Panel',
    card: 'Automatic transfer between mains and DG, so critical loads change over without manual switching.',
    intro:
      'An Automatic Transfer Switch panel watches the mains supply and, when it fails, transfers the load to the DG, then back again when mains returns. Critical loads keep running without anyone having to switch over by hand.',
    inside: [
      { part: 'Automatic transfer switches', brand: 'ABB', href: P('abb', 'ats-switches') },
      { part: 'ACB / MCCB with motorised operation', brand: 'ABB / Mitsubishi Electric', href: P('abb', 'acb') },
      { part: 'Energy meters', brand: 'Secure Meters' },
      { part: 'Control terminals and relays', brand: 'Connectwell', href: P('connectwell', 'interfacing-solutions') },
    ],
    options: ['Mains to DG and DG to DG transfer', 'Breaker-based or switch-based transfer', 'Adjustable transfer and return delays', 'Interlocks against parallel connection', 'Indication and alarms'],
    uses: ['Hospitals', 'Data and control rooms', 'Hotels and commercial complexes', 'Process plants with critical loads'],
    specs: 'lt',
    related: ['pcc-panel', 'apfc-panel', 'mcc-panel'],
  },
  {
    slug: 'ddc-panel',
    drawing: 'ddc',
    group: 'power',
    photo: '/panel-manufacturing/ddc.webp',
    name: 'DDC Panel',
    short: 'DDC Panel',
    card: 'Direct digital control panels for HVAC and building services, ready to connect to a BMS.',
    intro:
      'A Direct Digital Control panel runs HVAC and building services: AHUs, chillers, pumps and ventilation. It reads temperature, pressure and flow, drives the dampers, valves and motors, and connects to the building management system.',
    inside: [
      { part: 'DDC controller', brand: 'To your specification' },
      { part: 'MCBs', brand: 'ABB', href: P('abb', 'mcb') },
      { part: 'Contactors and relays', brand: 'ABB / Connectwell', href: P('connectwell', 'interfacing-solutions') },
      { part: 'SMPS', brand: 'Connectwell', href: P('connectwell', 'power-control') },
      { part: 'Terminals', brand: 'Connectwell', href: P('connectwell', 'terminal-blocks') },
    ],
    options: ['BMS integration', 'AHU, chiller and pump control', 'VFD control of fans and pumps', 'Wall-mount or floor-standing'],
    uses: ['Commercial buildings', 'Hospitals', 'Hotels', 'Airports and metro', 'Pharma clean rooms'],
    specs: 'auto',
    related: ['plc-panel', 'vfd-panel', 'pcc-panel'],
  },
  {
    slug: 'plc-panel',
    drawing: 'automation',
    group: 'automation',
    photo: '/panel-manufacturing/plc.webp',
    name: 'PLC Control Panel',
    short: 'PLC Panel',
    card: 'PLC, HMI, I/O and networking built to your control architecture, wired and labelled to drawing.',
    intro:
      'A PLC control panel is the brain of a machine or process line. SSC Automation designs the control architecture, builds the panel around the PLC, HMI and I/O, and can program and commission it, so the panel, the logic and the screens come from one team.',
    inside: [
      { part: 'PLC', brand: 'Mitsubishi Electric', href: P('mitsubishi', 'plc') },
      { part: 'HMI (GOT)', brand: 'Mitsubishi Electric', href: P('mitsubishi', 'hmi') },
      { part: 'Remote and modular I/O', brand: 'Mitsubishi Electric', href: P('mitsubishi', 'modular-io') },
      { part: 'Interface relays and SMPS', brand: 'Connectwell', href: P('connectwell', 'interfacing-solutions') },
      { part: 'Terminals', brand: 'Connectwell', href: P('connectwell', 'terminal-blocks') },
      { part: 'Enclosure', brand: 'nVent Hoffman', href: P('nvent') },
    ],
    options: ['PLC programming and HMI screens', 'Remote I/O panels', 'Desk-type operator panels', 'IoT and SCADA connectivity', 'Panel AC or fan cooling'],
    uses: ['Plastic processing machines', 'Packaging machines', 'Pharma machines', 'Special purpose machines', 'Process lines'],
    specs: 'auto',
    related: ['vfd-panel', 'servo-panel', 'safety-plc-panel'],
  },
  {
    slug: 'vfd-panel',
    drawing: 'vfd',
    group: 'automation',
    photo: '/panel-manufacturing/vfd.webp',
    name: 'VFD Panel',
    short: 'VFD Panel',
    card: 'Drive panels with the right cooling, line reactors and filters for pumps, fans, conveyors and process motors.',
    intro:
      'A VFD panel houses one or more variable frequency drives with everything they need to run reliably: incoming protection, line reactors and EMI filters, and enough cooling to keep the drives within temperature. Speed control saves energy on pumps and fans and gives smooth starts on conveyors and process motors.',
    inside: [
      { part: 'Variable frequency drives', brand: 'Mitsubishi Electric', href: P('mitsubishi', 'inverter') },
      { part: 'MCCB / MPCB protection', brand: 'ABB', href: P('abb', 'mccb') },
      { part: 'Line reactors and EMI filters', brand: 'Supplied to your specification' },
      { part: 'Panel fans and blowers', brand: 'Hicool', href: P('hicool') },
      { part: 'Panel AC and enclosure', brand: 'nVent Hoffman', href: P('nvent') },
      { part: 'Terminals', brand: 'Connectwell', href: P('connectwell', 'terminal-blocks') },
    ],
    options: ['Single or multi-drive panels', 'Bypass starter', 'Panel AC or forced-air cooling', 'PLC or SCADA control', 'Harmonic filters'],
    uses: ['Pumps and fans', 'Conveyors', 'Extruders and process motors', 'Cooling towers', 'Cranes and hoists'],
    specs: 'auto',
    related: ['plc-panel', 'mcc-panel', 'starter-panel'],
  },
  {
    slug: 'servo-panel',
    drawing: 'servo',
    group: 'automation',
    photo: '/panel-manufacturing/servo.webp',
    name: 'Servo Control Panel',
    short: 'Servo Panel',
    card: 'Servo amplifiers, motion controller and safety, laid out for clean signal and power separation.',
    intro:
      'A servo control panel drives the axes of a machine with precise position and speed. The layout matters: power and signal wiring are kept apart, cooling is planned for the amplifiers, and safety functions are built in from the start.',
    inside: [
      { part: 'Servo amplifiers', brand: 'Mitsubishi Electric', href: P('mitsubishi', 'servo') },
      { part: 'Motion controller', brand: 'Mitsubishi Electric', href: P('mitsubishi', 'motion') },
      { part: 'PLC and HMI', brand: 'Mitsubishi Electric', href: P('mitsubishi', 'plc') },
      { part: 'Safety relays', brand: 'Schmersal', href: P('schmersal', 'safety-relays') },
      { part: 'Terminals and SMPS', brand: 'Connectwell', href: P('connectwell', 'terminal-blocks') },
    ],
    options: ['Multi-axis motion', 'Safe torque off', 'Panel AC cooling', 'Motion programming and tuning'],
    uses: ['Packaging machines', 'Printing and converting', 'Pick and place', 'Cut-to-length lines', 'Special purpose machines'],
    specs: 'auto',
    related: ['plc-panel', 'safety-plc-panel', 'vfd-panel'],
  },
  {
    slug: 'starter-panel',
    drawing: 'starter',
    group: 'automation',
    photo: '/panel-manufacturing/starter.webp',
    name: 'Starter Panel',
    short: 'Starter Panel',
    card: 'DOL and star-delta starter panels with contactors, overload relays and protection sized to the motor.',
    intro:
      'A starter panel starts, stops and protects motors. SSC Automation builds DOL and star-delta starters with the breaker, contactors and overload relay sized to each motor, with indication and local or remote control.',
    inside: [
      { part: 'Contactors', brand: 'ABB', href: P('abb', 'contactors') },
      { part: 'Overload relays', brand: 'ABB', href: P('abb', 'overload-relays') },
      { part: 'Motor protection circuit breakers', brand: 'ABB', href: P('abb', 'manual-motor-starters') },
      { part: 'Push buttons and indicators', brand: 'ABB', href: P('abb', 'push-buttons') },
      { part: 'Terminals', brand: 'Connectwell', href: P('connectwell', 'terminal-blocks') },
    ],
    options: ['DOL and star-delta', 'Single or multi-motor', 'Local / remote control', 'Ammeter and indication'],
    uses: ['Pumps', 'Compressors', 'Blowers', 'Conveyors', 'Machine auxiliaries'],
    specs: 'auto',
    related: ['mcc-panel', 'vfd-panel', 'plc-panel'],
  },
  {
    slug: 'safety-plc-panel',
    drawing: 'safety',
    group: 'automation',
    photo: '/panel-manufacturing/safety.webp',
    name: 'Safety PLC Panel',
    short: 'Safety PLC Panel',
    card: 'Safety PLCs and safety relays for guards, light curtains and e-stops, built for machine safety.',
    intro:
      'A safety PLC panel monitors the safety devices on a machine (guard switches, light curtains, safety mats and emergency stops) and brings the machine to a safe state when one is triggered. SSC Automation builds these panels with Schmersal safety controllers and can support safety integration on the machine.',
    inside: [
      { part: 'Safety PLCs', brand: 'Schmersal', href: P('schmersal', 'safety-plcs') },
      { part: 'Safety relays', brand: 'Schmersal', href: P('schmersal', 'safety-relays') },
      { part: 'Emergency stop buttons', brand: 'Schmersal', href: P('schmersal', 'emergency-stop-buttons') },
      { part: 'Machine PLC', brand: 'Mitsubishi Electric', href: P('mitsubishi', 'plc') },
      { part: 'Terminals and relays', brand: 'Connectwell', href: P('connectwell', 'terminal-blocks') },
    ],
    options: ['Guard, light curtain and e-stop circuits', 'Safety mats and edges', 'Integration with the machine PLC', 'Safety integration support'],
    uses: ['Presses', 'Robot cells', 'Packaging machines', 'Pharma machines', 'Special purpose machines'],
    specs: 'auto',
    related: ['plc-panel', 'servo-panel', 'starter-panel'],
  },
];

export const panelBySlug = (slug) => PANELS.find((p) => p.slug === slug);
export const panelHref = (slug) => `${PM_BASE}/${slug}`;
