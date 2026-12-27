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
  'hp-to-kw': {
    how: [
      'Type the motor power in HP or kW. The tool multiplies HP by 0.746 to get kW, or divides kW by 0.746 to get HP.',
      'It compares the result with standard motor sizes. HP names are rounded, so 15 HP (11.19 kW) is shown as the 11 kW size. If the power falls between two sizes, you see the nearest one and the next size up.',
      'It works out the approximate three-phase full load current from the voltage, efficiency and power factor. The starting values are 415 V, 90% and 0.85.',
    ],
    formula: [
      'kW = HP \u00d7 0.746',
      'HP = kW \u00f7 0.746',
      'I (A) = kW \u00d7 1000 \u00f7 (1.732 \u00d7 V \u00d7 efficiency \u00d7 power factor)',
      'Example: 7.5 \u00d7 1000 \u00f7 (1.732 \u00d7 415 \u00d7 0.90 \u00d7 0.85) = 13.6 A',
    ],
    faq: [
      {
        q: 'How do I convert HP to kW?',
        a: 'Multiply the HP by 0.746. For example, 5 HP \u00d7 0.746 = 3.73 kW, which is sold as a 3.7 kW motor. To go from kW to HP, divide by 0.746.',
      },
      {
        q: 'How many kW is a 10 HP motor?',
        a: '10 HP is 7.46 kW. The standard motor size is 7.5 kW.',
      },
      {
        q: 'What is the difference between HP and metric HP?',
        a: 'Mechanical HP, used in this tool, is 0.746 kW. Metric HP, written PS or CV on some European nameplates, is 0.7355 kW, about 1.4% less. If the nameplate also gives kW, use the kW value.',
      },
      {
        q: 'How many amps does a 10 HP, 415 V three-phase motor draw?',
        a: 'Roughly 14 to 16 A at full load. For 7.5 kW the formula gives 13.6 A at 90% efficiency and 0.85 power factor, and ABB\u2019s 400/415 V starter table lists 15.5 A. The real value depends on the motor, so use the nameplate current.',
      },
      {
        q: 'Why does the nameplate show more current than the formula?',
        a: 'The formula uses one efficiency and one power factor. Small motors and motors with more poles usually have lower values, so they draw more current. Enter the efficiency and power factor from the nameplate for a closer result, and use the nameplate current to select the parts.',
      },
      {
        q: 'My power falls between two motor sizes. Which one should I choose?',
        a: 'Choose the next size up if the load really needs that power. A motor smaller than the load runs overloaded and hot. If the load changes a lot or starts heavy, send us the details and our engineers will help you select it.',
      },
    ],
    guides: [{ label: 'VFD sizing: why motor kW alone isn\u2019t enough', href: '/insights/vfd-sizing-guide' }],
    products: [
      { label: 'ABB Manual Motor Starters', href: '/partners/abb/manual-motor-starters' },
      { label: 'ABB Contactors', href: '/partners/abb/contactors' },
      { label: 'Mitsubishi Electric Inverters (VFDs)', href: '/partners/mitsubishi/inverter' },
    ],
  },
  'cable-size': {
    how: [
      'Design current: the tool works out the load current from the kW or HP, voltage, efficiency and power factor. If you enter a breaker rating, the cable is sized for that.',
      'Derating: it multiplies the temperature factor by the grouping factor, then divides the current by the result to get the rating the cable needs.',
      'Current: it picks the smallest size with at least that rating for the way the cable is laid.',
      'Voltage drop: it checks the drop over the full length and goes up in size until it is within your limit.',
      'Short circuit: if you give the fault current and clearing time, it checks that the conductor can withstand them and goes up in size if needed.',
    ],
    formula: [
      'Three-phase: I = kW \u00d7 1000 \u00f7 (1.732 \u00d7 V \u00d7 efficiency \u00d7 power factor)',
      'Single-phase: I = kW \u00d7 1000 \u00f7 (V \u00d7 efficiency \u00d7 power factor)',
      'Rating needed = I \u00f7 (temperature factor \u00d7 grouping factor)',
      'Voltage drop = b \u00d7 I \u00d7 L \u00d7 (R cos\u03c6 + X sin\u03c6), b = 1.732 for three-phase, 2 for single-phase',
      'Short circuit withstand = K \u00d7 size \u00f7 \u221atime',
    ],
    faq: [
      {
        q: 'How do I calculate the cable size for a load?',
        a: 'Work out the load current, divide it by the temperature and grouping factors, and choose the smallest cable with that rating. Then check the voltage drop over the length and the short-circuit withstand. If a check fails, go up one size and check again.',
      },
      {
        q: 'Why does a long cable need a larger size?',
        a: 'Voltage drop increases with length. A cable can carry the current safely and still drop too much voltage by the time it reaches the load. On long runs the voltage drop often decides the size, not the current.',
      },
      {
        q: 'What is derating?',
        a: 'Catalogue ratings are for one cable at a set temperature, 40\u00b0C in air or 30\u00b0C in the ground in this tool. In hotter places, or with other loaded cables close by, a cable cannot lose heat as well, so it must carry less current. The derating factor is that reduction.',
      },
      {
        q: 'Copper or aluminium cable: what changes?',
        a: 'Aluminium has a higher resistance, so it needs a larger size for the same current and voltage drop. It is lighter and usually costs less. It also needs aluminium lugs, or bimetal lugs where it connects to copper terminals.',
      },
      {
        q: 'What is the difference between XLPE and PVC cable?',
        a: 'XLPE insulation can run at 90\u00b0C and PVC at 70\u00b0C. For the same size, XLPE carries more current and withstands a higher short-circuit current. Check that the switchgear terminals are suitable before you use the full 90\u00b0C rating.',
      },
      {
        q: 'Can I use the result directly?',
        a: 'Use it for guidance. The tool uses one maker\u2019s catalogue data and cannot see your site. A qualified engineer must check the final selection, the protection and the data sheet of the cable you use.',
      },
    ],
    products: [
      { label: 'Klauke Copper Cable Lugs', href: '/partners/klauke' },
      { label: 'Hummel Cable Glands', href: '/partners/hummel' },
      { label: 'ABB MCCBs', href: '/partners/abb/mccb' },
    ],
  },
};
