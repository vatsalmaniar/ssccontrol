// Search descriptions and questions for the Panel Manufacturing pages.
// Panel facts must match data/panels.js. Do not add prices, lead times or certificates here
// unless SSC Automation has confirmed them.

// "a PCC Panel" but "an MCC Panel"
export const withArticle = (short) => `${/^(MCC|APFC|ATS)\b/.test(short) ? 'an' : 'a'} ${short}`;

export const OVERVIEW_FAQ = [
  {
    q: 'Who manufactures the panels?',
    a: 'SSC Automation Pvt Ltd, the sister concern of SSC Control, designs and builds them at its own factory in Moraiya, Ahmedabad. SSC Control supplies the switchgear and automation inside, so one group answers for the parts and the panel.',
  },
  {
    q: 'Which types of panel do you make?',
    a: 'Power panels: PCC, MCC, APFC, ATS and DDC. Automation panels: PLC, VFD, servo, starter and safety PLC. Remote I/O panels and operator desks can also be built to your drawing.',
  },
  {
    q: 'What do you need from us to design a panel?',
    a: 'A single-line diagram or a load list is enough to start. For an automation panel, share the I/O list, the motor list and how the machine should run. It also helps to know the site conditions, the space available and any makes you have to use.',
  },
  {
    q: 'Can you use the component makes in our specification?',
    a: 'Yes. We normally build with the brands SSC Control represents, such as Mitsubishi Electric, ABB, Schmersal, Connectwell and nVent Hoffman. Other makes can be used when your specification calls for them.',
  },
  {
    q: 'Do you program and commission the panel as well?',
    a: 'Yes. The team can write the PLC program, design the HMI screens, install the panel and start it up at site. Preventive maintenance and service are available after handover.',
  },
];

export const FACTORY_FAQ = [
  {
    q: 'Where is the panel factory?',
    a: 'At Survey No. 421/P, Mahagujarat Industrial Estate, Moraiya, Ahmedabad, Gujarat 382213. Please call before you visit, so an engineer is free to show you around.',
  },
  {
    q: 'Can we inspect our panel before dispatch?',
    a: 'Yes. Your team is welcome at the factory for the final inspection and to witness the testing.',
  },
  {
    q: 'What is checked before a panel leaves the factory?',
    a: 'The drawings and bill of material are checked before work starts, and components are checked as they arrive. Wiring and terminations are then checked against the drawing, the control circuits are tested, and the finished panel gets a final inspection.',
  },
  {
    q: 'Which documents come with the panel?',
    a: 'The electrical drawings and the bill of material are handed over with the panel. Every panel also carries a QR code: scan it to open that panel’s drawings and warranty details. If your project needs other documents or test records, tell us at the design stage.',
  },
];

export const PANEL_SEO = {
  'pcc-panel': {
    desc: 'PCC panels up to 5000 A with ACB and MCCB feeders, Form 3b or 4b, designed and built to your drawing by SSC Automation, Ahmedabad. Send your SLD.',
    faq: [
      { q: 'What is the difference between a PCC and an MCC panel?', a: 'A PCC takes the main supply from the transformer or DG and distributes it to the sections of a plant. An MCC is usually fed from the PCC and holds the starters for individual motors.' },
      { q: 'What current rating can a PCC panel be built for?', a: 'SSC Automation builds PCC panels up to 5000 A at 415 or 690 V AC. The rating for your panel depends on the connected load, the transformer size and the fault level at site.' },
      { q: 'What is the difference between Form 3b and Form 4b?', a: 'Both separate the busbars from the feeders, and the feeders from each other. In Form 4b, the outgoing cable terminals of each feeder are also separated from those of every other feeder, in their own compartment. This makes it safer to work on one feeder, but the panel is larger and costs more.' },
      { q: 'Should the busbars be copper or aluminium?', a: 'Both are available. Copper carries the same current in a smaller section, so the panel can be more compact. Aluminium is lighter and usually costs less, but needs a larger section.' },
      { q: 'What should we send for a PCC panel design?', a: 'Send the single-line diagram, transformer or DG rating, fault level, feeder list, metering needs and cable entry (top or bottom). If there is no diagram yet, a load list is enough to start.' },
    ],
  },
  'mcc-panel': {
    desc: 'MCC panels with DOL, star-delta, soft starter and VFD feeders, fixed or draw-out, designed and built to your motor list by SSC Automation, Ahmedabad.',
    faq: [
      { q: 'What is an MCC panel used for?', a: 'It brings the starters for many motors into one lineup. Each motor has its own feeder with protection, control and indication, so one motor can be isolated and maintained without searching across the plant.' },
      { q: 'What is the difference between fixed and draw-out feeders?', a: 'A fixed feeder is bolted into its compartment, so it must be isolated before it is worked on. A draw-out feeder sits on a withdrawable module that can be replaced quickly. Draw-out suits plants where a stopped motor stops production.' },
      { q: 'Which starter should each motor have?', a: 'DOL suits small motors. Star-delta or a soft starter reduces the starting current of larger motors. Use a VFD where the speed has to change. The final choice depends on the load, the supply and how often the motor starts.' },
      { q: 'Can an MCC panel be connected to a PLC or SCADA?', a: 'Yes. Run, trip and local/remote status can be sent to a PLC or SCADA for every feeder, along with start and stop commands. Current and energy can be added where metering is fitted.' },
      { q: 'What should we send for an MCC panel design?', a: 'Send the motor list with kW, voltage and starter type, the incoming supply and fault level, and tell us if you need draw-out feeders or spare compartments. Please also share any PLC or SCADA requirement.' },
    ],
  },
  'apfc-panel': {
    desc: 'APFC panels with contactor or thyristor switching and detuned reactors, sized to your load by SSC Automation, Ahmedabad. Share your load details.',
    faq: [
      { q: 'What does an APFC panel do?', a: 'It measures the power factor and switches capacitor steps in and out as the load changes. A better power factor lowers the current drawn from the supply and helps avoid power factor penalties on the electricity bill.' },
      { q: 'How is the kVAr rating of an APFC panel worked out?', a: 'Required kVAr = load in kW × (tan φ1 − tan φ2), where φ1 is the present phase angle and φ2 is the target. For example, taking a 100 kW load from 0.80 to 0.99 power factor needs about 61 kVAr.' },
      { q: 'When are detuned reactors needed?', a: 'When the plant has many VFDs, UPS systems or other loads that create harmonics. The reactors protect the capacitors from harmonic overload and prevent resonance with the supply.' },
      { q: 'Should capacitor switching be by contactor or thyristor?', a: 'Contactors suit loads that change slowly and cost less. Thyristor switching suits loads that change quickly, such as welding or presses, because it is fast and has no contacts to wear.' },
      { q: 'What should we send for an APFC panel design?', a: 'Send recent electricity bills, the transformer rating, present and target power factor, and a list of large motors and VFDs. A harmonic measurement helps if you have one.' },
    ],
  },
  'ats-panel': {
    desc: 'ATS panels for automatic changeover between mains and DG, breaker-based or switch-based, built to your drawing by SSC Automation, Ahmedabad.',
    faq: [
      { q: 'What is the difference between an ATS and an AMF panel?', a: 'An ATS transfers the load between two supplies. An AMF (automatic mains failure) panel also detects the mains failure and starts and stops the generator. Many installations need both functions, so tell us how your DG is started today.' },
      { q: 'Does the load lose power during the changeover?', a: 'In a normal open transfer, yes, for a short time, because one supply is disconnected before the other is connected. When mains fails, the DG also has to start. Equipment that cannot accept any break, such as servers, needs a UPS as well.' },
      { q: 'How are mains and DG kept from being connected together?', a: 'The panel is built with interlocks, so both supplies cannot be closed onto the load at the same time.' },
      { q: 'Should the transfer be breaker-based or switch-based?', a: 'A transfer switch is compact and made for changeover. A breaker-based system uses motorised ACBs or MCCBs, which also give overload and short-circuit protection, and suits higher currents.' },
      { q: 'What should we send for an ATS panel design?', a: 'Send the load current, mains and DG ratings, fault level, number of poles, and the loads that must come back first. Please also tell us if there is more than one DG.' },
    ],
  },
  'ddc-panel': {
    desc: 'DDC panels for AHUs, chillers, pumps and ventilation, ready for BMS connection and built to your I/O list by SSC Automation, Ahmedabad.',
    faq: [
      { q: 'What does a DDC panel control?', a: 'It controls HVAC and building services such as AHUs, chillers, pumps and ventilation. It reads temperature, pressure and flow, then operates the dampers, valves and motors.' },
      { q: 'What is the difference between a DDC and a PLC?', a: 'A DDC controller is made for building services and connects easily to a building management system. A PLC is made for machines and processes, where faster logic and more flexible programming are needed.' },
      { q: 'Can the DDC panel connect to our BMS?', a: 'Yes. Tell us which BMS you have and which protocol it uses, and the controller will be selected to match.' },
      { q: 'Can a DDC panel control VFDs on fans and pumps?', a: 'Yes. The controller can start and stop the drive, set its speed and read its status. The speed can then follow temperature or pressure, which saves energy when full flow is not needed.' },
      { q: 'What should we send for a DDC panel design?', a: 'Send the I/O list, the sequence of operation, the BMS make and protocol, and the mounting location. If there is a specified DDC make, please include that too.' },
    ],
  },
  'plc-panel': {
    desc: 'PLC control panels with HMI, I/O and networking, designed, built and programmed by SSC Automation, Ahmedabad. Share your I/O list or machine details.',
    faq: [
      { q: 'What does a PLC control panel include?', a: 'Usually the PLC, I/O modules, HMI, power supply, interface relays, terminals, circuit protection and the enclosure. Drives, servo amplifiers and safety devices can be in the same panel or in a separate one.' },
      { q: 'Do you write the PLC program and HMI screens too?', a: 'Yes. The panel, the PLC program and the HMI screens can come from one team, which also starts up the panel at site.' },
      { q: 'Which PLC do you use?', a: 'Normally Mitsubishi Electric, because SSC Control is an authorised partner. Other makes can be used when your specification calls for them.' },
      { q: 'Can the panel send data to SCADA or the cloud?', a: 'Yes. Running data, alarms and energy readings can be sent to SCADA or an IoT platform. Tell us what you want to see and who needs to see it.' },
      { q: 'What should we send for a PLC panel design?', a: 'Send the I/O list, motor list, a short description of how the machine should run and any existing drawings. If there is no I/O list, our engineers can prepare one with you.' },
    ],
  },
  'vfd-panel': {
    desc: 'VFD panels for pumps, fans, conveyors and extruders, with the right protection, reactors and cooling. Designed and built by SSC Automation, Ahmedabad.',
    faq: [
      { q: 'Why does a VFD panel need cooling?', a: 'A drive turns part of its power into heat, and a closed panel holds that heat in. If the panel gets too hot, the drive trips or its life is reduced. Fans suit cleaner, cooler sites. A panel AC suits hot or dusty ones.' },
      { q: 'Can one panel hold several drives?', a: 'Yes. Single-drive and multi-drive panels are both available. In a multi-drive panel, each drive needs its own protection, the clearance its manual asks for, and enough cooling for the total heat.' },
      { q: 'When does a VFD panel need a line reactor or harmonic filter?', a: 'A line reactor protects the drive from supply disturbances and reduces harmonics. A harmonic filter is considered when drives are a large share of the plant load, or when your electricity supplier or specification sets a limit.' },
      { q: 'What is a bypass starter in a VFD panel?', a: 'It lets the motor run directly from the supply if the drive is out of service. The motor then runs at full speed only, so it suits pumps and fans that can work without speed control for a while.' },
      { q: 'What should we send for a VFD panel design?', a: 'Send the motor kW, voltage, full-load current and speed range, the type of load, the cable length to the motor and the site temperature. Please also tell us how the speed will be controlled.' },
    ],
  },
  'servo-panel': {
    desc: 'Servo control panels with amplifiers, motion control and machine safety, designed, built and tuned by SSC Automation, Ahmedabad. Share your axis list.',
    faq: [
      { q: 'What does a servo control panel include?', a: 'Servo amplifiers, a motion controller or PLC, protection, power supply, safety relays and terminals. An HMI is added when the operator needs to change settings.' },
      { q: 'Why are power and signal cables kept apart in a servo panel?', a: 'Servo power cables create electrical noise. If encoder and signal cables run beside them, the noise can cause position errors and alarms. Separate routes, shielded cables and proper earthing prevent this.' },
      { q: 'What is safe torque off (STO)?', a: 'It is a safety function that stops the amplifier from producing torque in the motor. It prevents an unexpected start, but it does not isolate the electrical supply and does not hold a vertical load.' },
      { q: 'Do you also program and tune the servo axes?', a: 'Yes. Motion programming and tuning can be included, so the panel and the motion come from one team.' },
      { q: 'What should we send for a servo panel design?', a: 'Send the number of axes, the load, stroke and cycle time of each one, and how the axes work together. If the motors are already selected, share their model numbers.' },
    ],
  },
  'starter-panel': {
    desc: 'DOL and star-delta motor starter panels, sized to each motor with breakers, contactors and overload relays. Built by SSC Automation, Ahmedabad.',
    faq: [
      { q: 'What is the difference between a DOL and a star-delta starter?', a: 'A DOL starter connects the motor directly to the full supply. A star-delta starter begins in star, which cuts the starting current and torque to about one third, then changes to delta for running.' },
      { q: 'When is star-delta not suitable?', a: 'When the load is heavy at start, because the motor has only about one third of its starting torque. The motor also needs six terminals and must be wound to run in delta at your supply voltage. A soft starter or VFD may suit better.' },
      { q: 'What is inside a motor starter panel?', a: 'A breaker for short-circuit protection, contactors to switch the motor, an overload relay, push buttons, indication and terminals. A star-delta starter has three contactors and a timer.' },
      { q: 'Can one panel start several motors?', a: 'Yes. Single-motor and multi-motor panels are both available. For a large number of motors, an MCC panel with a separate compartment for each feeder is usually easier to maintain.' },
      { q: 'What should we send for a starter panel design?', a: 'Send the kW, voltage and full-load current of each motor, the type of load, how often it starts, and whether you need local, remote or automatic control.' },
    ],
  },
  'safety-plc-panel': {
    desc: 'Safety PLC panels for guards, light curtains and e-stops with Schmersal controllers, designed and built by SSC Automation, Ahmedabad.',
    faq: [
      { q: 'What does a safety PLC panel do?', a: 'It monitors devices such as guard switches, light curtains, safety mats and emergency stops. When one is triggered or a fault is found, it brings the machine to a safe state.' },
      { q: 'Does a machine need a safety PLC or a safety relay?', a: 'A safety relay suits a machine with one or two simple safety functions. A safety PLC suits a machine with several devices, different zones or logic between them, because changes are made in the program instead of the wiring.' },
      { q: 'Can the normal machine PLC handle the safety functions?', a: 'A standard PLC is not designed for this. Safety functions need safety-rated controllers that check themselves for faults. The safety controller can still send its status to the machine PLC and HMI.' },
      { q: 'Can safety be added to an existing machine?', a: 'Often, yes. It starts with a risk assessment of the machine. That decides which safety functions are needed and what level they must reach.' },
      { q: 'What should we send for a safety PLC panel design?', a: 'Send the risk assessment if you have one, a machine layout, a list of guards and safety devices, and what must stop in each case. Photos of an existing machine also help.' },
    ],
  },
};
