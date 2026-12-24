// Help content shown under each free tool, and used for the tools' FAQPage schema.
// Keep every answer consistent with the tool's own data (see app/tools/*/page.jsx)
// and with the linked guide.

export const TOOL_INFO = {
  'motor-starter': {
    how: [
      'Pick the starting method: direct-on-line (DOL) or star-delta (SD).',
      'Pick the short-circuit protection: a manual motor starter (MMS) with the overload built in, or an MCCB with a separate thermal overload relay.',
      'Choose the motor power. The tool reads the matching row of ABB\u2019s IEC Type 2 coordination table for 400/415 V and 50 kA.',
    ],
    faq: [
      {
        q: 'What is Type 2 coordination?',
        a: 'Under IEC 60947-4-1, Type 2 means that after a short circuit the starter is still fit for use. Light contact welding is allowed if the contacts separate easily, but no other damage is. With Type 1 the starter may need repair or replacement.',
      },
      {
        q: 'Should I use an MMS or an MCCB?',
        a: 'A manual motor starter (MS132 or MS165) gives short-circuit and overload protection in one device, and in this tool covers motors up to 30 kW. Above that, or where you prefer a breaker, use the MCCB route, which adds a separate thermal overload relay and goes up to 400 kW DOL.',
      },
      {
        q: 'Which fault level and voltage do the combinations cover?',
        a: '400/415 V three-phase with a prospective short-circuit current up to 50 kA. For other voltages or higher fault levels, send us the details.',
      },
      {
        q: 'What if my motor\u2019s nameplate current is higher than the table?',
        a: 'The tool selects by kW using the rated currents in the ABB table. If your nameplate current is higher, choose the next row up so the overload setting range covers the real current.',
      },
    ],
    guides: [{ label: 'Type-2 coordination: choosing the MCCB, contactor and overload relay', href: '/insights/type-2-coordination-motor-starter-selection' }],
    products: [
      { label: 'ABB Manual Motor Starters', href: '/partners/abb/manual-motor-starters' },
      { label: 'ABB Contactors', href: '/partners/abb/contactors' },
      { label: 'ABB Overload Relays', href: '/partners/abb/overload-relays' },
      { label: 'ABB MCCBs', href: '/partners/abb/mccb' },
    ],
  },
  'panel-ac': {
    how: [
      'Describe the enclosure: material, floor-standing or wall-mounted, and size in mm.',
      'Set the temperature you want inside and the hottest temperature outside.',
      'Add the heat given off by the equipment inside, the site altitude and a safety margin. The tool adds wall gain to internal heat and picks the next standard panel AC size above the total.',
    ],
    formula: [
      'Q_surface = k \u00d7 surface area (m\u00b2) \u00d7 \u0394T (outside \u2212 inside, \u00b0C)',
      'Q_total = (Q_surface + Q_internal) \u00d7 altitude factor \u00d7 (1 + safety factor / 100)',
      'Recommended AC = next standard size above Q_total',
    ],
    faq: [
      {
        q: 'How is the panel heat load calculated?',
        a: 'Heat through the walls is k \u00d7 surface area \u00d7 (outside minus inside temperature). Add the internal heat load from the equipment, multiply by the altitude factor and add a safety margin, typically 20%. The panel AC must be at least that total.',
      },
      {
        q: 'How much heat does a VFD give off inside a panel?',
        a: 'Roughly 3% of its rated power, so a 30 kW drive dissipates about 900 W. Use the watt-loss figure in the drive manual where you have it.',
      },
      {
        q: 'Why are only five faces counted for a wall-mounted panel?',
        a: 'The back of a wall-mounted enclosure sits against the wall and does not exchange heat with the room, so its area is left out.',
      },
      {
        q: 'What if it is cooler outside than inside?',
        a: 'Then the walls lose heat instead of gaining it. The tool counts wall gain as zero so the result stays on the safe side, and a filter fan may be enough. Ask us to check.',
      },
    ],
    guides: [{ label: 'Panel AC sizing: heat load calculation with a worked example', href: '/insights/panel-ac-heat-load-calculation' }],
    products: [
      { label: 'nVent Hoffman Panel Accessories', href: '/partners/nvent/panel-accessories' },
      { label: 'Hicool Filter Fans', href: '/partners/hicool/compact-fans' },
      { label: 'nVent Floor-standing Enclosures', href: '/partners/nvent/ms-floor-standing' },
    ],
  },
  vfd: {
    how: [
      'Choose the supply: 400 V three-phase, 230 V three-phase or 230 V single-phase.',
      'Enter the motor power in kW or HP, or pick a standard size.',
      'Choose the duty: SLD for fans and pumps, LD for general machines, ND for heavy starting and high overloads.',
      'The tool returns the smallest Mitsubishi drive whose rating for that duty covers the motor: the compact FR-D800 where it fits, otherwise the FR-A800, with its rated current.',
    ],
    faq: [
      {
        q: 'What is the difference between SLD, LD and ND?',
        a: 'They are overload ratings for the same drive. SLD (super light duty) allows 110% for 60 seconds at 40\u00b0C, for fans and pumps. LD (FR-A800 only) allows 120% for 60 seconds at 50\u00b0C, for general machines. ND allows 150% for 60 seconds at 50\u00b0C, for conveyors, mixers and other heavy starts.',
      },
      {
        q: 'FR-D800 or FR-A800: which one do I need?',
        a: 'The FR-D800 is a compact drive for simple machines, fans, pumps and conveyors, up to 7.5 kW at ND (11 kW at SLD). The FR-A800 is the high-performance range, up to 630 kW, with an LD rating and advanced vector control. Best fit picks the FR-D800 where it covers the motor.',
      },
      {
        q: 'Can I run a motor from a 230 V single-phase supply?',
        a: 'Yes, up to 2.2 kW with the FR-D820S. It takes a single-phase 200 to 240 V supply and gives a three-phase 200 to 240 V output, so the motor must be a 230 V three-phase motor (usually connected in delta). It is rated ND only.',
      },
      {
        q: 'Should I size a VFD by kW or by current?',
        a: 'By current. Check that the drive\u2019s rated current for your duty is at least the motor nameplate current. The kW figure is a quick first pick, and the current confirms it.',
      },
    ],
    guides: [{ label: 'VFD sizing: why motor kW alone isn\u2019t enough', href: '/insights/vfd-sizing-guide' }],
    products: [{ label: 'Mitsubishi Electric Inverters (VFDs)', href: '/partners/mitsubishi/inverter' }],
  },
};
