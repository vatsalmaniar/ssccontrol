// nVent Hoffman accessories. Values from nVent HOFFMAN datasheets (linked on each page).
const W = 'https://nvent.widen.net/content/';
const page = 'panel-accessories';
const fanGuide = { label: 'Fan or panel AC guide', href: '/insights/panel-fan-or-panel-ac' };

export const NVENT_ACCESSORY_SERIES = {
  AIR: { name: 'Ventilation', short: 'filter fan and exhaust filters', type: 'Ventilation', taxonomy: ['Enclosure Accessories', 'Accessories'], finish: 'RAL 7035' },
  FIX: { name: 'Mounting and fittings', short: 'brackets, lifting eyes and drawing pocket', type: 'Enclosure Accessory', taxonomy: ['Enclosure Accessories', 'Accessories'] },
};

export const NVENT_ACCESSORIES = [
  {
    slug: 'ef220r5', photo: '/products/nvent/parts/ef220r5.webp', mpn: 'EF220R5', series: 'AIR', page, type: 'Filter Fan',
    summary: 'Filter fan, 230 V AC, 98 m³/h free air',
    datasheet: `${W}dlutkzoubg/original/ef220r5-english.pdf`,
    intro: 'EF220R5 is a 230 V AC filter fan for ventilating a control panel. It moves 98 m³/h in free air at 50 Hz, or 73 m³/h with an exhaust filter fitted, and is rated IP54.',
    facts: [['Supply', '230 V AC'], ['Airflow, free air', '98 m³/h at 50 Hz'], ['Protection', 'IP54'], ['Cut-out', '177 x 177 mm']],
    specs: [
      ['Supply', '230 V AC, 50/60 Hz'], ['Airflow, free air', '98 m³/h at 50 Hz, 108 m³/h at 60 Hz'], ['Airflow with exhaust filter', '73 m³/h at 50 Hz, 80 m³/h at 60 Hz'],
      ['Power', '19 W at 50 Hz, 18 W at 60 Hz'], ['Protection', 'IP54, Type 12'], ['Cut-out', '177 x 177 mm'], ['Front size', '202 x 202 mm'],
      ['Filter', 'G4 (EN 779)'], ['Noise', '40 dB(A)'], ['Operating temperature', '-40 to +55 °C'], ['Weight', '1.05 kg'], ['Supplied with', 'One fan with filter'],
    ],
    notes: [
      { title: 'Removes about 235 W', text: 'With an exhaust filter fitted and the panel allowed to run 10 °C above the room, 73 m³/h carries away roughly 235 W. A 5 °C rise halves that.', link: fanGuide },
      { title: 'Pair it with EFA220R5', text: 'nVent advises at least one exhaust filter with this fan. EFA220R5 uses the same 177 x 177 mm cut-out. EFA200R5 is smaller and does not match.' },
      { title: 'Check the protection rating', text: 'The fan is rated IP54, so an IP66 enclosure drops to IP54 once it is fitted. In dusty or wet areas, consider a panel AC.' },
    ],
    accessories: [{ mpn: 'EFA220R5', name: 'Exhaust filter, 177 x 177 mm cut-out' }],
  },
  {
    slug: 'efa220r5', photo: '/products/nvent/parts/efa220r5.webp', mpn: 'EFA220R5', series: 'AIR', page, type: 'Exhaust Filter',
    summary: 'Exhaust filter for EF220R5, 177 x 177 mm cut-out',
    datasheet: `${W}xdlep72cxr/original/efa220r5-english.pdf`,
    intro: 'EFA220R5 is the exhaust filter that goes with the EF220R5 filter fan. It lets warm air out of the panel, keeps dust out, and is rated IP54.',
    specs: [['Protection', 'IP54, Type 12'], ['Cut-out', '177 x 177 mm'], ['Front size', '202 x 202 mm'], ['Filter', 'G4'], ['Weight', '0.35 kg'], ['Power supply', 'None needed']],
    notes: [
      { title: 'Same cut-out as the fan', text: 'EF220R5 and EFA220R5 both need a 177 x 177 mm opening, so one template does both.' },
      { title: 'Where to fit it', text: 'Warm air rises, so the usual layout is the fan low on one side and the exhaust filter high on the opposite side.', link: fanGuide },
      { title: 'Keep the filter clean', text: 'A clogged filter cuts the airflow and the panel runs hotter. Check it more often in dusty areas.' },
    ],
    accessories: [{ mpn: 'EF220R5', name: 'Filter fan, 230 V AC' }],
  },
  {
    slug: 'efa200r5', photo: '/products/nvent/parts/efa200r5.webp', mpn: 'EFA200R5', series: 'AIR', page, type: 'Exhaust Filter',
    summary: 'Exhaust filter for EF200R5, 125 x 125 mm cut-out',
    datasheet: `${W}ki9htcfb23/original/efaenglish.pdf`,
    intro: 'EFA200R5 is a compact exhaust filter with a 125 x 125 mm cut-out, made to go with the EF200R5 filter fan. It is rated IP54.',
    specs: [['Protection', 'IP54, Type 12'], ['Cut-out', '125 x 125 mm'], ['Front size', '145 x 145 mm'], ['Filter', 'G4'], ['Weight', '0.2 kg'], ['Power supply', 'None needed']],
    notes: [
      { title: 'Match it to EF200R5', text: 'This filter shares its size with the EF200R5 fan. For the larger EF220R5 fan, use EFA220R5 instead.' },
      { title: 'Where to fit it', text: 'Warm air rises, so the usual layout is the fan low on one side and the exhaust filter high on the opposite side.', link: fanGuide },
    ],
    accessories: [{ mpn: 'EF200R5', name: 'Filter fan, 61 m³/h' }],
  },
  {
    slug: 'aw41', photo: '/products/nvent/parts/aw41.webp', mpn: 'AW41', series: 'FIX', page, type: 'Wall Mounting Brackets',
    summary: 'Wall mounting brackets, zinc plated steel, set of 4',
    datasheet: `${W}apaeemv2uw/original/awenglish.pdf`,
    intro: 'AW41 is a set of four zinc plated steel brackets for fixing an nVent Hoffman wall mounted enclosure or terminal box to a wall from the outside.',
    specs: [['Material', '3 mm zinc plated steel'], ['Bracket size', '36 x 76 x 21 mm'], ['Weight', '0.5 kg'], ['Supplied with', 'Four brackets, mounting accessories and sealing washers']],
    notes: [
      { title: 'Fix from outside', text: 'The fixing points sit outside the enclosure, so the wall screws can be reached without removing the mounting plate.' },
      { title: 'For mild steel enclosures', text: 'Use AW41 with painted steel ranges such as MAS, MAD and STB. For stainless enclosures, compare AWS41-304.' },
    ],
    accessories: [{ mpn: 'AWS41-304', name: 'Wall mounting brackets, stainless steel 304' }],
  },
  {
    slug: 'aws41-304', photo: '/products/nvent/parts/aws41-304.webp', mpn: 'AWS41-304', series: 'FIX', page, type: 'Stainless Wall Mounting Brackets',
    summary: 'Wall mounting brackets, stainless steel 304, set of 4',
    datasheet: `${W}zxcsdnrbrt/original/awsenglish.pdf`,
    intro: 'AWS41-304 is a set of four stainless steel 304 brackets for fixing a stainless enclosure, such as the ASR range, to a wall from the outside.',
    specs: [['Material', '3 mm stainless steel, 304'], ['Supplied with', 'Four brackets, mounting accessories and sealing washers']],
    notes: [
      { title: 'Drilling is needed', text: 'Stainless enclosures have to be drilled for these brackets. The back corners of ASR enclosures are laser marked to show where.' },
      { title: 'Keep the metals matched', text: 'Stainless brackets on a stainless enclosure avoid the rust marks that plated steel can leave in washdown areas.' },
    ],
    accessories: [{ mpn: 'AW41', name: 'Wall mounting brackets, zinc plated steel' }],
  },
  {
    slug: 'dra04', photo: '/products/nvent/parts/dra04.webp', mpn: 'DRA04', series: 'FIX', page, type: 'Drawing Pocket',
    summary: 'Self-adhesive A4 drawing pocket',
    datasheet: `${W}zffptrhjv7/original/dra04-english.pdf`,
    intro: 'DRA04 is a self-adhesive A4 pocket that keeps wiring diagrams and test sheets inside the panel door.',
    specs: [['Outside size (H x W x D)', '234 x 257 x 31 mm'], ['Usable depth', '30 mm'], ['Material', 'Thermoplastic'], ['Finish', 'RAL 7035'], ['Fixing', 'Double-sided tape'], ['Supplied with', 'One drawing pocket']],
    notes: [
      { title: 'Check the door first', text: 'The pocket is 257 mm wide and 234 mm high, so allow clear space on the door around locks and door profiles.' },
      { title: 'Leave depth for it', text: 'It stands 31 mm off the door. Make sure door-mounted devices and the parts opposite still clear when the door closes.' },
      { title: 'No drilling', text: 'The tape fixing leaves the door sealed, so the enclosure rating is not affected by extra holes. Clean the surface before sticking it on.' },
    ],
  },
  {
    slug: 'le9304', photo: '/products/nvent/parts/le9304.webp', mpn: 'LE9304', series: 'FIX', page, type: 'Lifting Eyes',
    summary: 'M12 lifting eyes for floor standing enclosures, set of 4',
    datasheet: `${W}kles1b81ku/original/le-iec_naenglish.pdf`,
    intro: 'LE9304 is a set of four M12 eye bolts for lifting nVent Hoffman floor standing enclosures with a crane or hoist.',
    specs: [['Thread', 'M12'], ['Standard', 'DIN 580'], ['Material', 'Zinc plated steel'], ['Supplied with', 'Four eye bolts']],
    notes: [
      { title: 'For floor standing frames', text: 'These fit floor standing enclosures. They are not made for MAS, MAD or STB wall mounted boxes.' },
      { title: 'Plan the lift', text: 'The safe load depends on the sling angle. Follow the nVent datasheet, and send us the finished panel weight if you want it checked.' },
    ],
  },
];
