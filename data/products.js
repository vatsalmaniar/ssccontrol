// Detailed product pages, keyed by `${brandSlug}/${productSlug}`.
// Rendered at /partners/<brand>/<product> by components/ProductDetail.jsx.

export const PRODUCT_PAGES = {
  'mitsubishi/plc': {
    metaTitle: 'Mitsubishi Electric PLCs: iQ-R, FX5, MX, Q and FX3',
    metaDescription: 'Mitsubishi Electric PLCs: iQ-R, MX-R, MX-F, FX5U, FX5UJ, FX5S, Q series and FX3. Part numbers, ratings and selection help from SSC Control.',
    brandSlug: 'mitsubishi',
    slug: 'plc',
    category: 'Programmable Logic Controllers',
    label: 'PLCs, MELSEC Series',
    title: 'MELSEC Programmable',
    titleEm: 'Logic Controllers',
    tagline: 'The MELSEC Series takes control to the next level.',
    intro:
      "Mitsubishi Electric's MELSEC Series offers one of the industry's widest lineups of programmable logic controllers and network systems, engineered for every scale of automation, from compact standalone machines to large, plant-wide control systems. As an authorised channel partner, SSC Control supplies the complete MELSEC PLC range with genuine products, full manufacturer warranty, competitive pricing and expert pre-sales and after-sales technical support.",
    heroImage: '/products/mitsubishi/plc-melsec-iq-r-series.webp',
    seriesLabel: 'MELSEC Lineup',
    seriesTitle: 'A PLC for Every Scale of Automation',
    series: [
      {
        name: 'MELSEC iQ-R Series',
        tag: 'Flagship / Large-Scale',
        desc: 'The next-generation flagship platform, bringing sequence, motion, safety, process and information control together on a single high-performance base for large and complex systems.',
        features: ['High-speed multi-CPU base', 'Built-in security & CC-Link IE TSN', 'Motion, safety & process integrated'],
        image: '/products/mitsubishi/plc-melsec-iq-r-series.webp',
      },
      {
        name: 'MX-R (MELSEC MX)',
        tag: 'Newest Range',
        desc: 'The newest large controller. PLC program and up to 256 servo axes run in one unit with CC-Link IE TSN built in.',
        features: ['16 to 256 servo axes', '100 or 150 MB program memory', 'CC-Link IE TSN built in'],
        image: '/products/mitsubishi/models/mxr300-16.webp',
      },
      {
        name: 'FX5U (MELSEC iQ-F)',
        tag: 'Compact / Expandable',
        desc: 'The main compact PLC of the iQ-F range. Ethernet, RS-485, analog and four pulse axes are built in, and it grows to 384 points.',
        features: ['32, 64 or 80 points', 'AC or 24 V DC supply', 'Up to 16 extension modules'],
        image: '/products/mitsubishi/plc-melsec-iq-f-series.webp',
      },
      {
        name: 'FX5UC (MELSEC iQ-F)',
        tag: 'Slim',
        desc: 'The same program size and speed as FX5U in a housing from 42 mm wide, with connectors or spring clamp terminals.',
        features: ['32, 64 or 96 points', '24 V DC supply', 'Slim modules, 32 points in 20 mm'],
        image: '/products/mitsubishi/models/fx5uc-64mt-d.webp',
      },
      {
        name: 'FX5UJ (MELSEC iQ-F)',
        tag: 'Entry Level / Expandable',
        desc: 'An economical compact PLC that still takes extension modules, for machines that may grow later.',
        features: ['24, 40 or 60 points', 'Ethernet, USB and SD slot', 'Up to 256 points'],
        image: '/products/mitsubishi/models/fx5uj-24mr-es.webp',
      },
      {
        name: 'FX5S (MELSEC iQ-F)',
        tag: 'Stand-Alone Machines',
        desc: 'A compact PLC for machines with a fixed number of signals. Ethernet and four pulse axes are built in.',
        features: ['30, 40, 60 or 80 points', 'AC or 24 V DC supply', 'Boards and adapters for analog and serial'],
        image: '/products/mitsubishi/models/fx5s-30mt-es.webp',
      },
      {
        name: 'FX5 Modules',
        tag: 'Extension Modules',
        desc: 'Digital, analog, temperature, positioning, network and safety modules for the FX5 range.',
        features: ['I/O, analog and temperature', 'Servo and network modules', 'Safety, power and cables'],
        image: '/products/mitsubishi/models/fx5-8ad.webp',
      },
      {
        name: 'MXF100 (MELSEC MX-F)',
        tag: 'PLC and Motion in One',
        desc: 'A controller that runs logic and up to 16 servo axes over CC-Link IE TSN in one compact unit.',
        features: ['8 or 16 servo axes', '250 µs motion cycle', 'Takes FX5 modules'],
        image: '/products/mitsubishi/models/mxf100-16-n32.webp',
      },
      {
        name: 'MELSEC-Q Series',
        tag: 'High-Speed Modular',
        desc: 'A high-speed, high-accuracy modular PLC with all-round data processing, proven across demanding mid-to-large applications with an extensive module lineup.',
        features: ['High-speed processing', 'Multi-CPU configuration', 'Rich module ecosystem'],
        image: '/products/mitsubishi/plc-melsec-q-series.webp',
      },
      {
        name: 'MELSEC-L Series',
        tag: 'Standard / Rackless',
        desc: 'A useful, handy rackless standard model that realises diverse control in a flexible, space-saving build, with a built-in display and CC-Link.',
        features: ['Rackless, space-saving', 'Built-in display & CC-Link', 'Flexible I/O expansion'],
        image: '/products/mitsubishi/plc-melsec-l-series.webp',
      },
      {
        name: 'FX3U (MELSEC-F)',
        tag: 'For Existing Machines',
        desc: 'The well known compact PLC of many running machines, with 16 to 128 points on the base unit. For a new machine look at the FX5 range.',
        features: ['16 to 128 points', 'AC or 24 V DC supply', 'Relay or transistor outputs'],
        image: '/products/mitsubishi/models/fx3u-64mr-es.webp',
      },
      {
        name: 'FX3S (MELSEC-F)',
        tag: 'Small Machines',
        desc: 'A small PLC with 10 to 30 points for machines with a fixed number of signals.',
        features: ['10, 14, 20 or 30 points', 'AC or 24 V DC supply', '4K steps of program'],
        image: '/products/mitsubishi/models/fx3s-30mt-ess.webp',
      },
      {
        name: 'FX3 Modules',
        tag: 'Extension Modules',
        desc: 'Input, output, analog, temperature, positioning and network modules for FX3 PLCs, for spares and extensions.',
        features: ['FX2N and FX2NC inputs and outputs', 'Analog and temperature', 'Serial and CC-Link'],
        image: '/products/mitsubishi/models/fx3u-4ad.webp',
      },
      {
        name: 'MELSEC-QS / WS Series',
        tag: 'Safety PLC',
        desc: 'Dedicated safety controllers that ensure shop-floor safety with certified functional safety up to SIL3 / PLe and CC-Link IE Safety connectivity.',
        features: ['Certified functional safety', 'SIL3 / PLe', 'CC-Link IE Safety'],
        image: '/products/mitsubishi/plc-melsec-qs-ws-series.webp',
      },
    ],
    highlights: [
      { title: 'Genuine & Warranted', text: 'Authentic Mitsubishi Electric PLCs with full manufacturer warranty.' },
      { title: 'Engineering Support', text: 'Selection, programming guidance and commissioning support from our FA team.' },
      { title: 'Stock & Fast Delivery', text: 'Ready availability from our Ahmedabad and Baroda warehouses across Gujarat.' },
      { title: 'Full Ecosystem', text: 'PLCs, HMIs, servos, inverters and networking, sourced from a single partner.' },
    ],
    ctaTitle: 'Need help selecting the right MELSEC PLC?',
    ctaText: 'Our engineers can help you choose the right series, modules and configuration for your application.',
  },
  'mitsubishi/hmi': {
    metaTitle: 'Mitsubishi Electric HMI: GOT2000, GOT3000 and GS Series',
    metaDescription: 'Mitsubishi Electric HMI touch screens: GOT2000, GOT3000 and GOT SIMPLE. Part numbers, screen sizes and selection help from SSC Control, across India.',
    brandSlug: 'mitsubishi',
    slug: 'hmi',
    category: 'Human Machine Interfaces',
    label: 'HMIs, GOT Series',
    title: 'GOT Human Machine',
    titleEm: 'Interfaces (HMI)',
    tagline: 'The art of design and manufacturing, brought to your operators.',
    intro:
      "Mitsubishi Electric's GOT (Graphic Operation Terminal) series delivers a comprehensive HMI lineup for every production-floor requirement, from simple, cost-effective panels to high-performance multi-touch terminals with seamless connectivity to PLCs, drives, motion and IT systems. SSC Control supplies the full GOT range with genuine products, full manufacturer warranty, competitive pricing and expert technical support.",
    heroImage: '/products/mitsubishi/hmi-got2000-series.webp',
    seriesLabel: 'GOT Lineup',
    seriesTitle: 'A GOT for Every Application',
    series: [
      {
        name: 'GOT2000 Series',
        tag: 'Proven Range',
        desc: 'Touch screens from 3.8 to 15 inch for most machines and plants. GT27 has two finger gestures, GT25 covers standard and wide screens, and GT21 is the compact model.',
        features: ['GT27, GT25 and GT21 models', 'AC or 24 V DC supply', 'Handheld, open frame and rugged versions'],
        image: '/products/mitsubishi/hmi-got2000-series.webp',
      },
      {
        name: 'GOT3000 Series',
        tag: 'Newest Range',
        desc: 'The newest GOT generation. GT37 screens have two gigabit Ethernet ports, HDMI output, USB Type-C and a tag reader for operator login.',
        features: ['GT37 models', 'Two gigabit Ethernet ports', 'HDMI output and USB Type-C'],
        image: '/products/mitsubishi/hmi-got3000-series.webp',
      },
      {
        name: 'GOT SIMPLE (GS) Series',
        tag: 'Entry / Simple',
        desc: 'Simple, dependable HMIs that are easy to use yet powerful, ideal for compact machines and cost-sensitive applications without compromising on reliability.',
        features: ['Simple operation, easy setup', 'Powerful performance', 'High reliability, compact body'],
        image: '/products/mitsubishi/hmi-got-simple-gs-series.webp',
      },
      {
        name: 'GOT Options',
        tag: 'Units and Accessories',
        desc: 'Network, serial, video and I/O units for GOT2000 screens, with cables, sheets and licences.',
        features: ['CC-Link, Ethernet and Q bus', 'Camera and monitor connection', 'Cables and protection sheets'],
        image: '/products/mitsubishi/models/gt15-j61bt13.webp',
      },
    ],
    highlights: [
      { title: 'Genuine & Warranted', text: 'Authentic Mitsubishi Electric GOT HMIs with full manufacturer warranty.' },
      { title: 'Engineering Support', text: 'Screen design (GT Works3), integration and commissioning support from our FA team.' },
      { title: 'Stock & Fast Delivery', text: 'Ready availability from our Ahmedabad and Baroda warehouses across Gujarat.' },
      { title: 'Full Ecosystem', text: 'HMIs, PLCs, servos, inverters and networking, sourced from a single partner.' },
    ],
    ctaTitle: 'Need help selecting the right GOT HMI?',
    ctaText: 'Our engineers can help you choose the right GOT model, size and configuration for your application.',
  },
  "mitsubishi/servo": {
    "metaTitle": "Mitsubishi Electric Servo Motors and Amplifiers, MR-J5",
    "metaDescription": "Mitsubishi Electric servo motors and amplifiers: MR-J5, MR-J4, MR-JET and MR-JE with HK and HG motors. Ratings and selection help from SSC Control.",
    "brandSlug": "mitsubishi",
    "slug": "servo",
    "category": "Servo Systems",
    "label": "Servo, MELSERVO Series",
    "title": "MELSERVO",
    "titleEm": "Servo Systems",
    "tagline": "Precision motion, from a single axis to fully synchronised systems.",
    "intro": "Mitsubishi Electric's MELSERVO range delivers high-speed, high-precision servo amplifiers and motors for positioning and synchronised motion across every machine type. SSC Control supplies the full MR lineup with genuine products, full warranty and expert commissioning support.",
    "heroImage": "/products/mitsubishi/cards/servo.webp",
    "seriesLabel": "MELSERVO Lineup",
    "seriesTitle": "Servo Amplifiers & Motors",
    "series": [
      {
        "name": "MR-J5 Series",
        "tag": "Latest / Flagship",
        "desc": "The latest MELSERVO generation, with the industry-leading response, vibration suppression and one-touch tuning for the most demanding motion.",
        "features": [
          "Highest-response loop",
          "Advanced vibration control",
          "CC-Link IE TSN ready"
        ],
        "image": "/products/mitsubishi/cards/servo.webp"
      },
      {
        "name": "MR-J4 Series",
        "tag": "Established",
        "desc": "The proven, widely deployed servo platform with high performance and a broad amplifier and motor lineup.",
        "features": [
          "Proven, reliable platform",
          "Broad motor range",
          "SSCNET III/H"
        ],
        "image": "/products/mitsubishi/servo-mr-j4-series.webp"
      },
      {
        "name": "MR-JET Series",
        "tag": "Compact / Economy",
        "desc": "A compact, cost-effective servo for space-saving machines, with quick setup and essential performance.",
        "features": [
          "Compact footprint",
          "Quick setup",
          "Cost-effective"
        ],
        "image": "/products/mitsubishi/servo-mr-jet-series.webp"
      },
      {
        "name": "MR-JE Series",
        "tag": "General-Purpose",
        "desc": "A general-purpose servo offering dependable performance and easy use for standard positioning applications.",
        "features": [
          "Easy to use",
          "Dependable performance",
          "General-purpose"
        ],
        "image": "/products/mitsubishi/servo-mr-je-series.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need help selecting the right MELSERVO?",
    "ctaText": "Our engineers can size the amplifier, motor and configuration for your motion application."
  },
  "mitsubishi/inverter": {
    "metaTitle": "Mitsubishi Electric VFD Inverters: FR-A800, E800, D800",
    "metaDescription": "Mitsubishi Electric VFDs and inverters: FR-A800, FR-F800, FR-E800, FR-D800 and drive options. Ratings by part number and selection help from SSC Control.",
    "brandSlug": "mitsubishi",
    "slug": "inverter",
    "category": "Inverters",
    "label": "Inverters, FR Series",
    "title": "FREQROL",
    "titleEm": "Inverters (VFD)",
    "tagline": "Energy-saving motor control for fans, pumps and demanding drives.",
    "intro": "Mitsubishi Electric's FREQROL FR series inverters (variable frequency drives) deliver precise motor speed control, energy savings and process control from fractional to high horsepower. SSC Control supplies the complete FR range with genuine products, full warranty and application support.",
    "heroImage": "/products/mitsubishi/cards/inverters.webp",
    "seriesLabel": "FREQROL Lineup",
    "seriesTitle": "An Inverter for Every Application",
    "series": [
      {
        "name": "FR-A800 Series",
        "tag": "High-Performance",
        "desc": "The flagship high-performance vector inverter for the most demanding drive, positioning and torque-control applications.",
        "features": [
          "200 V and 400 V class",
          "Crane, roll to roll, logistics and elevator versions",
          "IP55 and separate converter types"
        ],
        "image": "/products/mitsubishi/cards/inverters.webp"
      },
      {
        "name": "FR-F800 Series",
        "tag": "Fan & Pump",
        "desc": "Optimised for fans, pumps and HVAC, with advanced energy-saving control and PID functions.",
        "features": [
          "0.75 to 315 kW, 400 V class",
          "Built-in PID",
          "Light and super light duty ratings"
        ],
        "image": "/products/mitsubishi/inverter-fr-f800-series.webp"
      },
      {
        "name": "FR-E800 Series",
        "tag": "Compact High-Function",
        "desc": "A compact inverter packed with functions, including built-in safety, networking and predictive maintenance.",
        "features": [
          "Single and three phase supply",
          "EtherNet/IP or PROFINET built in",
          "SIL3 safety versions"
        ],
        "image": "/products/mitsubishi/inverter-fr-e800-series.webp"
      },
      {
        "name": "FR-D800 Series",
        "tag": "Compact Standard",
        "desc": "A compact, easy-to-use standard inverter for general machine and conveyor control.",
        "features": [
          "Up to 7.5 kW",
          "Single phase 200 V or three phase 400 V",
          "RS-485 or Ethernet"
        ],
        "image": "/products/mitsubishi/inverter-fr-d800-series.webp"
      },
      {
        "name": "FR-CS80 Series",
        "tag": "Micro / Cost-Effective",
        "desc": "A micro inverter delivering essential speed control at the lowest cost for simple applications.",
        "features": [
          "Micro footprint",
          "Essential control",
          "Most cost-effective"
        ],
        "image": "/products/mitsubishi/inverter-fr-cs80-series.webp"
      },
      {
        "name": "FR-XC Converters",
        "tag": "Energy Back to the Supply",
        "desc": "Converters that send braking energy back to the supply. One converter can feed several inverters.",
        "features": [
          "200 V and 400 V class",
          "Power regeneration",
          "Fewer harmonics with the right reactor"
        ],
        "image": "/products/mitsubishi/models/fr-xc-37k.webp"
      },
      {
        "name": "Reactors",
        "tag": "Less Harmonic Current",
        "desc": "AC and DC reactors that improve the power factor and reduce harmonic current.",
        "features": [
          "FR-HAL and FR-HEL",
          "0.4 to 355 kW",
          "For FR-XC: FR-XCL, FR-XCG, FR-XCB"
        ],
        "image": "/products/mitsubishi/models/fr-hel-h90k.webp"
      },
      {
        "name": "Braking Units and Resistors",
        "tag": "Fast Stops",
        "desc": "Brake resistors, brake units and resistor units for loads that must stop fast or move down.",
        "features": [
          "FR-ABR resistors",
          "FR-BU2 brake units",
          "FR-BR resistor units"
        ],
        "image": "/products/mitsubishi/models/fr-bu2-h15k.webp"
      },
      {
        "name": "Drive Options",
        "tag": "Cards and Panels",
        "desc": "Network cards, encoder cards, operation panels and mounting parts for FR-A800 and FR-F800.",
        "features": [
          "Network and encoder cards",
          "Panels and parameter units",
          "Heat sink outside the panel"
        ],
        "image": "/products/mitsubishi/models/fr-a8ap.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need help selecting the right FR inverter?",
    "ctaText": "Our engineers can size the drive, options and braking for your motor and load."
  },
  "mitsubishi/robots": {
    "brandSlug": "mitsubishi",
    "slug": "robots",
    "category": "Industrial Robots",
    "label": "Robots, MELFA Series",
    "title": "MELFA",
    "titleEm": "Industrial Robots",
    "tagline": "Fast, precise robots for assembly, handling and welding.",
    "intro": "Mitsubishi Electric's MELFA industrial robots bring high speed and high precision to assembly, handling, palletising and welding, with tight integration into MELSEC PLCs and the iQ Platform. SSC Control supplies the full MELFA range with genuine products and application support.",
    "heroImage": "/products/mitsubishi/cards/robots.webp",
    "seriesLabel": "MELFA Lineup",
    "seriesTitle": "Robots for Every Cell",
    "series": [
      {
        "name": "RV Series",
        "tag": "Vertical Articulated",
        "desc": "High-speed 6-axis vertical articulated robots for assembly, handling and machine tending across a wide reach and payload range.",
        "features": [
          "6-axis flexibility",
          "High speed & precision",
          "Wide payload range"
        ],
        "image": "/products/mitsubishi/cards/robots.webp"
      },
      {
        "name": "RH Series",
        "tag": "SCARA",
        "desc": "Fast horizontal articulated (SCARA) robots for high-throughput pick-and-place and assembly.",
        "features": [
          "High-throughput SCARA",
          "Fast cycle times",
          "Compact footprint"
        ],
        "image": "/products/mitsubishi/robots-rh-series.webp"
      },
      {
        "name": "MELFA ASSISTA",
        "tag": "Collaborative",
        "desc": "A collaborative robot (cobot) that works safely alongside people, with easy, code-free setup.",
        "features": [
          "Safe human collaboration",
          "Code-free setup",
          "Flexible redeployment"
        ],
        "image": "/products/mitsubishi/robots-melfa-assista.webp"
      },
      {
        "name": "CR800 Controller",
        "tag": "Robot Controller",
        "desc": "The high-performance CR800 robot controller, with MELFA Smart Plus intelligence and direct iQ Platform integration.",
        "features": [
          "MELFA Smart Plus",
          "iQ Platform integration",
          "Advanced safety"
        ],
        "image": "/products/mitsubishi/robots-cr800-controller.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Looking for the right MELFA robot?",
    "ctaText": "Our engineers can help select the robot, reach, payload and controller for your cell."
  },
  "mitsubishi/motion": {
    "metaTitle": "Mitsubishi Electric Motion Controllers: iQ-R and Q Series",
    "metaDescription": "Mitsubishi Electric motion controllers, simple motion and positioning modules for iQ-R and Q series PLCs. Part numbers and selection help from SSC Control.",
    "brandSlug": "mitsubishi",
    "slug": "motion",
    "category": "Motion Controllers",
    "label": "Motion, MELSEC Series",
    "title": "Motion",
    "titleEm": "Controllers",
    "tagline": "Synchronised multi-axis motion, integrated with your PLC.",
    "intro": "Mitsubishi Electric's motion controllers deliver synchronised multi-axis control, cam profiles and advanced motion, tightly integrated with MELSEC PLCs and MR servos. SSC Control supplies the full motion lineup with genuine products and engineering support.",
    "heroImage": "/products/mitsubishi/cards/motion-controllers.webp?h=372&w=660&la=en&hash=967FA61DE51CE5032D3426510DC080B8",
    "seriesLabel": "Motion Lineup",
    "seriesTitle": "Motion for Every Architecture",
    "series": [
      {
        "name": "MELSEC iQ-R Motion",
        "tag": "Modular Motion",
        "desc": "High-performance motion modules on the iQ-R base, for advanced synchronised and cam control alongside sequence control.",
        "features": [
          "On the iQ-R base",
          "Advanced synchronised motion",
          "High axis count"
        ],
        "image": "/products/mitsubishi/motion-melsec-iq-r-motion.webp"
      },
      {
        "name": "Simple Motion",
        "tag": "Positioning",
        "desc": "Simple Motion modules that bring positioning, synchronous and cam control to MELSEC PLCs without a separate controller.",
        "features": [
          "Easy positioning",
          "Synchronous & cam control",
          "PLC-integrated"
        ],
        "image": "/products/mitsubishi/motion-simple-motion.webp"
      },
      {
        "name": "Standalone Motion",
        "tag": "Standalone CPU",
        "desc": "A standalone motion CPU for dedicated, high-performance multi-axis motion control.",
        "features": [
          "Dedicated motion CPU",
          "High-performance",
          "Multi-axis synchronised"
        ],
        "image": "/products/mitsubishi/cards/motion-controllers.webp?h=372&w=660&la=en&hash=967FA61DE51CE5032D3426510DC080B8"
      },
      {
        "name": "MELSEC-Q Positioning",
        "tag": "Pulse Output",
        "desc": "Positioning modules for Q PLCs that move servo and stepper motors with pulse signals.",
        "features": [
          "1 to 8 axes",
          "Open collector or differential output",
          "Up to 4 million pulses per second"
        ],
        "image": "/products/mitsubishi/models/qd75p2n.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need help with motion control?",
    "ctaText": "Our engineers can architect the right motion controller and servo combination for your machine."
  },
  "mitsubishi/modular-io": {
    "metaTitle": "Mitsubishi Electric PLC I/O Modules: iQ-R, Q and CC-Link",
    "metaDescription": "Mitsubishi Electric PLC I/O modules: iQ-R, Q and M series, CC-Link and CC-Link IE remote I/O. Part numbers, ratings and selection help from SSC Control.",
    "brandSlug": "mitsubishi",
    "slug": "modular-io",
    "category": "Modular I/O Modules",
    "label": "Modular I/O, MELSEC Series",
    "title": "MELSEC",
    "titleEm": "Modular I/O",
    "tagline": "Flexible, high-density I/O for any control architecture.",
    "intro": "Mitsubishi Electric's MELSEC modular I/O extends iQ-R and iQ-F PLCs with a comprehensive range of digital, analog, temperature, counter and network modules. SSC Control supplies the full I/O lineup with genuine products and support.",
    "heroImage": "/products/mitsubishi/modular-io-digital-i-o.webp",
    "seriesLabel": "MELSEC I/O Lineup",
    "seriesTitle": "Modules for Every Signal",
    "series": [
      {
        "name": "Digital I/O",
        "tag": "Input / Output",
        "desc": "Digital input and output modules (sink/source, relay and transistor) in a wide range of points and densities.",
        "features": [
          "Sink / source / relay",
          "High-density options",
          "iQ-R & iQ-F"
        ],
        "image": "/products/mitsubishi/modular-io-digital-i-o.webp"
      },
      {
        "name": "Analog I/O",
        "tag": "A/D & D/A",
        "desc": "Analog input and output modules for voltage and current signals, with high resolution and fast conversion.",
        "features": [
          "Voltage & current",
          "High resolution",
          "Fast conversion"
        ],
        "image": "/products/mitsubishi/modular-io-analog-i-o.webp"
      },
      {
        "name": "Temperature Control",
        "tag": "RTD / Thermocouple",
        "desc": "Temperature input and control modules for RTD and thermocouple sensors, with built-in PID control.",
        "features": [
          "RTD & thermocouple",
          "Built-in PID",
          "Multi-channel"
        ],
        "image": "/products/mitsubishi/modular-io-temperature-control.webp"
      },
      {
        "name": "Network Modules",
        "tag": "CC-Link IE / Ethernet",
        "desc": "Network and communication modules for CC-Link IE TSN, Ethernet and serial connectivity across the plant.",
        "features": [
          "CC-Link IE TSN",
          "Ethernet & serial",
          "Open connectivity"
        ],
        "image": "/products/mitsubishi/modular-io-network-modules.webp"
      },
      {
        "name": "M Series Modular I/O",
        "tag": "Slim Remote I/O",
        "desc": "Slim remote I/O modules, 13.2 mm wide, for CC-Link IE Field, CC-Link IE Field Basic, MODBUS TCP and EtherNet/IP.",
        "features": [
          "Up to 63 modules on one header",
          "8 and 16 points, analog, serial",
          "Removable push type terminals"
        ],
        "image": "/products/mitsubishi/models/m-ccb-h.webp"
      },
      {
        "name": "iQ-R I/O Modules",
        "tag": "On the iQ-R Base",
        "desc": "Input and output modules for the iQ-R PLC with screw terminals, spring clamps or 40 pin connectors.",
        "features": [
          "8 to 64 points",
          "Relay and transistor outputs",
          "24 V DC and 100 to 240 V AC inputs"
        ],
        "image": "/products/mitsubishi/models/rx10.webp"
      },
      {
        "name": "MELSEC-Q I/O Modules",
        "tag": "On the Q Base",
        "desc": "Input and output modules for running Q PLC systems.",
        "features": [
          "8 to 64 points",
          "Relay, transistor and triac outputs",
          "Screw, spring or connector"
        ],
        "image": "/products/mitsubishi/models/qx40.webp"
      },
      {
        "name": "CC-Link Remote I/O",
        "tag": "Near the Machine",
        "desc": "Remote input, output, analog and temperature modules on one CC-Link cable.",
        "features": [
          "8 to 32 points",
          "DIN rail or screw mounting",
          "Waterproof types available"
        ],
        "image": "/products/mitsubishi/models/aj65sbtb1-32d.webp"
      },
      {
        "name": "CC-Link IE Remote I/O",
        "tag": "On Ethernet Cable",
        "desc": "Remote modules for CC-Link IE Field, CC-Link IE Field Basic and CC-Link IE TSN.",
        "features": [
          "1 Gbps networks",
          "Digital and analog",
          "Extension modules"
        ],
        "image": "/products/mitsubishi/models/nz2gn2b1-32d.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need the right MELSEC I/O?",
    "ctaText": "Our engineers can specify the I/O modules and configuration for your control system."
  },
  "mitsubishi/goc": {
    "metaTitle": "Mitsubishi Electric GOC35 and GOC43: HMI with Built-in PLC",
    "metaDescription": "Mitsubishi Electric GOC35 and GOC43 controllers: HMI screen, PLC and I/O in one unit. Part numbers, specifications and selection help from SSC Control.",
    "brandSlug": "mitsubishi",
    "slug": "goc",
    "category": "GOC Controller",
    "label": "HMI-PLC Combo, GOC Series",
    "title": "GOC Controller",
    "titleEm": "HMI + PLC",
    "tagline": "Display and logic in one compact, all-in-one unit.",
    "intro": "Mitsubishi Electric's GOC series combines an HMI display and PLC logic in a single compact controller, ideal for cost-sensitive machines that need both visualisation and control. SSC Control supplies the GOC range with genuine products and support.",
    "heroImage": "/products/mitsubishi/cards/goc.webp",
    "seriesLabel": "GOC Lineup",
    "seriesTitle": "All-in-One Controllers",
    "series": [
      {
        "name": "GOC35",
        "tag": "Monochrome / Compact",
        "desc": "An all-in-one controller with a monochrome graphic display, function keys and built-in I/O, for compact machine control.",
        "features": [
          "Display + logic + I/O",
          "Function keypad",
          "Compact & economical"
        ],
        "image": "/products/mitsubishi/cards/goc.webp"
      },
      {
        "name": "GOC43",
        "tag": "Colour Touch",
        "desc": "An all-in-one controller with a 4.3\" colour touchscreen and hardware keys, for richer operator interfaces in a single unit.",
        "features": [
          "4.3\" colour touch",
          "Hardware function keys",
          "HMI + PLC in one"
        ],
        "image": "/products/mitsubishi/models/gc43.webp"
      },
      {
        "name": "GOC Cards",
        "tag": "I/O and 4G",
        "desc": "Cards that add digital, analog, temperature and counter signals to a GOC, and a 4G modem for cloud data.",
        "features": [
          "Digital and relay cards",
          "Analog, Pt100 and thermocouple",
          "4G modem with MQTT"
        ],
        "image": "/products/mitsubishi/models/gc-cards.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need an all-in-one GOC controller?",
    "ctaText": "Our engineers can help choose the right GOC model for your machine."
  },
  "mitsubishi/acb": {
    "brandSlug": "mitsubishi",
    "slug": "acb",
    "category": "Air Circuit Breakers (ACB)",
    "label": "ACB, AE-SW Series",
    "title": "Air Circuit",
    "titleEm": "Breakers (ACB)",
    "tagline": "Main incomer and distribution protection up to 6300 A.",
    "intro": "AE-SW air circuit breakers protect the main incomer and the largest feeders, from 630 to 6300 A. Every breaker has an electronic trip unit with LSIG protection. SSC Control supplies the range with accessories, and helps you set the protection.",
    "heroImage": "/products/mitsubishi/cards/acb.webp",
    "seriesLabel": "AE-SW Lineup",
    "seriesTitle": "Air Circuit Breakers",
    "series": [
      {
        "name": "AE-SW",
        "tag": "630 to 6300 A",
        "desc": "Draw-out air circuit breakers for main and distribution panels, with manual or electrical operation.",
        "features": [
          "Rated current: 630 to 6300 A",
          "Poles: 3 and 4",
          "Icu at 500 V: 65, 85 or 130 kA",
          "Trip unit: Electronic, LSIG"
        ],
        "image": "/products/mitsubishi/models/ae-sw.webp"
      },
      {
        "name": "ACB accessories",
        "tag": "For AE-SW",
        "desc": "Shunt trips, closing coils, undervoltage controllers, interlocks and communication units for AE-SW breakers.",
        "features": [
          "Electrical: Trips, coils and motor charging",
          "Mechanical: Interlocks, locks, counter",
          "Data: MODBUS RTU, display unit"
        ]
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need an ACB for your panel?",
    "ctaText": "Our engineers can specify the right AE-SW frame, rating and trip for your switchboard."
  },
  "mitsubishi/mccb": {
    "brandSlug": "mitsubishi",
    "slug": "mccb",
    "category": "Moulded Case Circuit Breakers (MCCB)",
    "label": "MCCB, NF Series",
    "title": "Moulded Case",
    "titleEm": "Breakers (MCCB)",
    "tagline": "Feeder and motor protection with high breaking capacity.",
    "intro": "NF series moulded case circuit breakers protect feeders and equipment from 3 to 1600 A. Choose by the fault level first, then by the trip unit: fixed, adjustable or electronic. SSC Control supplies the range and helps you match it to the cable and the load.",
    "heroImage": "/products/mitsubishi/cards/mccb.webp",
    "seriesLabel": "NF Lineup",
    "seriesTitle": "Fixed & Adjustable MCCBs",
    "series": [
      {
        "name": "NF-C Series",
        "tag": "Economy",
        "desc": "Compact breakers for panels with a lower fault level. NF125-CV covers 50 to 125 A.",
        "features": [
          "Models: NF125-CV",
          "Current: 50 to 125 A",
          "Icu at 415 V: 10 kA",
          "Trip unit: Fixed"
        ],
        "image": "/products/mitsubishi/models/nf125-sv-3p.webp"
      },
      {
        "name": "NF-S Series",
        "tag": "Standard",
        "desc": "The main range, from small feeders to 1600 A incomers. Includes NF-SV, NF-SGV, NF-SEV and NF-SEW models.",
        "features": [
          "Models: NF125 to NF1600",
          "Current: 16 to 1600 A",
          "Icu at 415 V: 30 to 85 kA",
          "Trip unit: Fixed, adjustable, electronic"
        ],
        "image": "/products/mitsubishi/models/nf400-3p.webp"
      },
      {
        "name": "NF-H Series",
        "tag": "High performance",
        "desc": "Higher breaking capacity in the same frame size as the standard range. Includes NF-HV, NF-HGV, NF-HEV and NF-HEW models.",
        "features": [
          "Models: NF63 to NF630",
          "Current: 3 to 630 A",
          "Icu at 415 V: 10 to 70 kA",
          "Trip unit: Fixed, adjustable, electronic"
        ],
        "image": "/products/mitsubishi/models/nf125-hgv-3p.webp"
      },
      {
        "name": "MCCB accessories",
        "tag": "For NF breakers",
        "desc": "Shunt trips, auxiliary and alarm switches, rotary handles, spreaders and interlocks for NF breakers.",
        "features": [
          "Internal: Shunt trip, AX, AL, UVT",
          "External: Handles, spreaders, interlocks"
        ]
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need the right NF MCCB?",
    "ctaText": "Our engineers can select the fixed or adjustable NF breaker, rating and breaking capacity for your panel."
  },
  "mitsubishi/mcb": {
    "brandSlug": "mitsubishi",
    "slug": "mcb",
    "category": "Miniature Circuit Breakers (MCB)",
    "label": "MCB, BHW-T10 and BH-D",
    "title": "Miniature Circuit",
    "titleEm": "Breakers (MCB)",
    "tagline": "Final-circuit protection in compact DIN-rail devices.",
    "intro": "BHW-T10 miniature circuit breakers protect final distribution and control circuits from 0.5 to 63 A, with 10 kA breaking capacity. KBW-T isolators and ready distribution boards complete the panel. SSC Control supplies the range and helps you choose the curve.",
    "heroImage": "/products/mitsubishi/cards/mcb.webp",
    "seriesLabel": "DIN Rail Lineup",
    "seriesTitle": "MCBs, Isolators and Distribution Boards",
    "series": [
      {
        "name": "B Type",
        "tag": "B Curve",
        "desc": "B curve breakers trip instantly between 3 and 5 times rated current. For heaters, sockets and long cable runs.",
        "features": [
          "Model: BHW-T10",
          "Current: 6 to 63 A",
          "Poles: 1 to 4",
          "Breaking: 10 kA"
        ],
        "image": "/products/mitsubishi/models/bhw-t10-1p.webp"
      },
      {
        "name": "C Type",
        "tag": "C Curve",
        "desc": "C curve breakers trip instantly between 5 and 10 times rated current. The usual choice where a load draws a surge at switch on.",
        "features": [
          "Model: BHW-T10",
          "Current: 0.5 to 63 A",
          "Poles: 1 to 4",
          "Breaking: 10 kA"
        ],
        "image": "/products/mitsubishi/models/bhw-t10-3p.webp"
      },
      {
        "name": "D Type",
        "tag": "D Curve",
        "desc": "D curve breakers from the BH-D range, for loads with a high surge such as transformers. Ask us for the model.",
        "features": [
          "Curve: 10 to 20 times rated current"
        ]
      },
      {
        "name": "KBW-T Isolators",
        "tag": "Isolator",
        "desc": "Isolators for the incoming side of a distribution board, without overload protection.",
        "features": [
          "Current: 25 to 125 A",
          "Poles: 2 to 4",
          "Category: AC-22A"
        ],
        "image": "/products/mitsubishi/models/kbw-t.webp"
      },
      {
        "name": "Distribution Boards",
        "tag": "MEIDB",
        "desc": "SPN, TPN, vertical TPN, per phase isolation, phase selector and flexi boards for DIN rail devices.",
        "features": [
          "Types: SPN, TPN, VTPN, PPI, flexi",
          "Doors: Double door, or IP43 flexi"
        ]
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need the right MCB?",
    "ctaText": "Our engineers can select the B, C or D curve and rating for your final circuits."
  },
  "mitsubishi/rccb": {
    "brandSlug": "mitsubishi",
    "slug": "rccb",
    "category": "Residual Current Circuit Breakers",
    "label": "RCCB, BVW-T and NV Series",
    "title": "Residual Current",
    "titleEm": "Breakers (RCCB)",
    "tagline": "Earth-leakage protection for people and equipment.",
    "intro": "Earth leakage protection for people and equipment: BVW-T residual current circuit breakers for final circuits, NV breakers with overcurrent protection, and relays with a separate CBCT for larger feeders. SSC Control helps you choose the sensitivity.",
    "heroImage": "/products/mitsubishi/cards/rccb.webp",
    "seriesLabel": "Earth Leakage Lineup",
    "seriesTitle": "RCCBs and Earth Leakage Relays",
    "series": [
      {
        "name": "BVW-T",
        "tag": "RCCB",
        "desc": "DIN rail residual current circuit breakers for final circuits. Use with an MCB for overload and short circuit.",
        "features": [
          "Current: 16 to 100 A",
          "Poles: 2 and 4",
          "Sensitivity: 30, 100, 300 mA",
          "Type: AC"
        ],
        "image": "/products/mitsubishi/models/bvw-t-2p.webp"
      },
      {
        "name": "NV-C / NV-S Series",
        "tag": "Earth Leakage Breaker",
        "desc": "NV series breakers combine overcurrent and earth leakage protection in one moulded case body.",
        "features": [
          "Overcurrent + earth leakage",
          "Test button"
        ],
        "image": "/products/mitsubishi/cards/rccb.webp"
      },
      {
        "name": "Earth fault relays",
        "tag": "EF0580, EF1080",
        "desc": "Earth fault relays with a core balance CT, for feeders protected by an MCCB or ACB.",
        "features": [
          "Setting: 5 to 80% or 10 to 80%",
          "CBCT: 40 to 300 mm, or rectangular"
        ]
      },
      {
        "name": "Earth leakage relays",
        "tag": "EL3030, EL3003",
        "desc": "Earth leakage relays with a core balance CT, with or without a display.",
        "features": [
          "Setting: 30 mA to 30 A, or 30 mA to 3 A",
          "CBCT: 40 to 300 mm"
        ]
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need earth-leakage protection?",
    "ctaText": "Our engineers can specify the right NV breaker, rating and sensitivity for your installation."
  },
  "mitsubishi/contactors": {
    "brandSlug": "mitsubishi",
    "slug": "contactors",
    "category": "Magnetic Contactors & Starters",
    "label": "Contactors, S Series",
    "title": "Magnetic Contactors",
    "titleEm": "& Starters",
    "tagline": "Reliable motor switching and starting.",
    "intro": "S-T and S-N contactors switch motors from 4 to 220 kW at 415 V, with AC or DC coils. SR-T relays handle interlocks and signals. SSC Control supplies the range with matching overload relays, and helps you select a complete starter.",
    "heroImage": "/products/mitsubishi/cards/contactors.webp",
    "seriesLabel": "Contactor Lineup",
    "seriesTitle": "Contactors & Starters",
    "series": [
      {
        "name": "S-T Series",
        "tag": "9 to 105 A",
        "desc": "Compact contactors for most motor circuits, up to 55 kW. SD-T models have a DC coil.",
        "features": [
          "AC-3: 9 to 105 A at 380 to 440 V",
          "Motor: 4 to 55 kW",
          "Coil: 24 to 550 V AC, 12 to 220 V DC"
        ],
        "image": "/products/mitsubishi/models/s-t10.webp"
      },
      {
        "name": "S-N Series",
        "tag": "120 to 400 A",
        "desc": "Larger contactors for motors from 60 to 220 kW. SD-N models have a DC coil.",
        "features": [
          "AC-3: 120 to 400 A at 380 to 440 V",
          "Motor: 60 to 220 kW",
          "Coil: 24 to 550 V AC, 12 to 220 V DC"
        ],
        "image": "/products/mitsubishi/models/s-n400.webp"
      },
      {
        "name": "SR-T Series",
        "tag": "Contactor relay",
        "desc": "Control relays with 5 or 9 contacts for interlocks and signals. SRD-T models have a DC coil.",
        "features": [
          "Contacts: 5 or 9",
          "AC-15: 3 A at 240 V",
          "Coil: 24 to 550 V AC, 12 to 220 V DC"
        ],
        "image": "/products/mitsubishi/models/sr-t5.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need the right contactor or starter?",
    "ctaText": "Our engineers can select the S-T or S-N contactor and overload for your motor."
  },
  "mitsubishi/overload-relay": {
    "brandSlug": "mitsubishi",
    "slug": "overload-relay",
    "category": "Overload Relays",
    "label": "Overload Relays, TH and ET-N",
    "title": "Thermal Overload",
    "titleEm": "Relays",
    "tagline": "Dependable motor overload protection.",
    "intro": "An overload relay protects the motor, while the contactor only switches it. TH relays cover 0.1 to 400 A and fit directly on S-T and S-N contactors. ET-N adds reverse phase protection and a selectable trip time.",
    "heroImage": "/products/mitsubishi/cards/overload-relays.webp",
    "seriesLabel": "Overload Relay Lineup",
    "seriesTitle": "Thermal Overload Relays",
    "series": [
      {
        "name": "TH-T Series",
        "tag": "0.1 to 100 A",
        "desc": "Thermal overload relays for S-T contactors, with overload and open phase protection.",
        "features": [
          "Setting: 0.1 to 100 A",
          "Fits: S-T10 to S-T100",
          "Contacts: 1 NO + 1 NC"
        ],
        "image": "/products/mitsubishi/models/th-t25.webp"
      },
      {
        "name": "TH-N Series",
        "tag": "43 to 400 A",
        "desc": "Thermal overload relays for the larger S-N contactors.",
        "features": [
          "Setting: 43 to 400 A",
          "Fits: S-N125 to S-N400",
          "Contacts: 1 NO + 1 NC"
        ],
        "image": "/products/mitsubishi/models/th-n120.webp"
      },
      {
        "name": "ET-N Series",
        "tag": "0.25 to 360 A",
        "desc": "Electronic relays for overload, open phase and reverse phase, with a trip time of 3 to 30 seconds.",
        "features": [
          "Setting: 0.25 to 360 A",
          "Supply: 200 to 240 V AC",
          "Contacts: 1 NO + 1 NC"
        ],
        "image": "/products/mitsubishi/models/et-n.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need motor overload protection?",
    "ctaText": "Our engineers can match the right TH-T relay to your contactor and motor."
  },
  "mitsubishi/energy-meters": {
    "brandSlug": "mitsubishi",
    "slug": "energy-meters",
    "category": "Energy Meters & Measuring Units",
    "label": "Energy Meters, EcoMonitor and ME96",
    "title": "Energy Meters",
    "titleEm": "& Measuring Units",
    "tagline": "Power, energy and demand visibility for smarter operations.",
    "intro": "Measure power, energy and power quality at the machine, the feeder or the incomer. EcoMonitor units clip around running cables, and ME96SS meters fit the panel door. All send their values over MODBUS RTU. SSC Control helps you choose the model and the CTs.",
    "heroImage": "/products/mitsubishi/cards/energy-meters.webp",
    "seriesLabel": "Energy Meter Lineup",
    "seriesTitle": "Energy Measuring Units",
    "series": [
      {
        "name": "EcoMonitorPlus",
        "tag": "DIN rail, expandable",
        "desc": "Base units that grow with extension units, for several circuits in one panel. EMU4-LG1-MB monitors insulation.",
        "features": [
          "Size: 37.5 x 90 x 92.9 mm",
          "Accuracy: ±1.0%",
          "Data: MODBUS RTU"
        ],
        "image": "/products/mitsubishi/models/emu4-plus.webp"
      },
      {
        "name": "EcoMonitorLight",
        "tag": "DIN rail, with display",
        "desc": "One unit for one machine or feeder, with the values on a built-in screen.",
        "features": [
          "Size: 75 x 90 x 75 mm",
          "Accuracy: ±1.0% or ±0.5%",
          "Data: MODBUS RTU"
        ],
        "image": "/products/mitsubishi/models/emu4-light.webp"
      },
      {
        "name": "ME96SS",
        "tag": "Panel meter",
        "desc": "96 x 96 mm multifunction meters for the panel door, with harmonics and built-in logging.",
        "features": [
          "Size: 96 x 96 x 90 mm",
          "Accuracy: ±0.1% or ±0.2%",
          "Data: MODBUS RTU"
        ],
        "image": "/products/mitsubishi/models/me96ss.webp"
      },
      {
        "name": "Panel meters",
        "tag": "MFM and EMM",
        "desc": "Multifunction panel meters with an LED or LCD display and MODBUS RTU.",
        "features": [
          "Models: MFM-LED96-MB, MFM-LCD96-MB, EMMS796EA-MB"
        ]
      }
    ],
    "highlights": [
      {
        "title": "Genuine & Warranted",
        "text": "Authentic Mitsubishi Electric products with full manufacturer warranty."
      },
      {
        "title": "Engineering Support",
        "text": "Selection, configuration and commissioning support from our FA team."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Full Ecosystem",
        "text": "PLCs, HMIs, servos, inverters, switchgear and more from a single partner."
      }
    ],
    "ctaTitle": "Need energy monitoring?",
    "ctaText": "Our engineers can specify the right EcoMonitor units and metering for your facility."
  },
  "hicool/compact-fans": {
    "metaTitle": "Hicool Compact Panel Cooling Fans, 80 to 220 mm",
    "metaDescription": "Hicool compact AC cooling fans for control panels: 8A, 9A, 12A, 17A and 22A. Airflow, noise and size by part number, with selection help from SSC Control.",
    "brandSlug": "hicool",
    "slug": "compact-fans",
    "category": "Compact Axial Fans",
    "label": "Compact AC Axial Fans",
    "title": "Compact AC",
    "titleEm": "Axial Fans",
    "tagline": "Tight-space cooling for panels, electronics and instrumentation.",
    "intro": "Hicool's compact AC axial fans deliver reliable airflow in the smallest enclosures across the 8A, 9A, 12A, 17A and 22A frames, with plastic or metal blades and ball or sleeve bearings, certified to UL, CE, RoHS, CSA and IEC. As Hicool's No.1 channel partner since 2005, SSC Control supplies the full range with genuine products, ready stock and airflow sizing support.",
    "heroImage": "/products/hicool/compact-fans-17a-series.webp",
    "seriesLabel": "Compact Lineup",
    "seriesTitle": "Compact Fans by Series",
    "series": [
      {
        "name": "8A Series",
        "tag": "80 x 80 x 25 mm",
        "desc": "80mm AC axial fan for the tightest instrumentation and electronics enclosures.",
        "features": [
          "Voltage: 115 / 230V AC",
          "Frequency: 50 / 60 Hz",
          "Airflow: 21-25 CFM",
          "Speed: 2300-2800 RPM",
          "Power: 12-14 W",
          "Noise: 29-34 dBA",
          "Ball / Sleeve bearing"
        ],
        "image": "/products/hicool/models/compact-12a.webp"
      },
      {
        "name": "9A Series",
        "tag": "92 x 92 x 25 mm",
        "desc": "92mm AC axial fan balancing airflow and footprint for control cabinets.",
        "features": [
          "Voltage: 115 / 230V AC",
          "Frequency: 50 / 60 Hz",
          "Airflow: 36-42 CFM",
          "Speed: 2300-2800 RPM",
          "Power: 12-14 W",
          "Noise: 36-38 dBA",
          "Ball / Sleeve bearing"
        ],
        "image": "/products/hicool/models/compact-12a.webp"
      },
      {
        "name": "12A Series",
        "tag": "120 x 120 x 38 mm",
        "desc": "120mm AC axial fan for control panels and electronics enclosures.",
        "features": [
          "Voltage: 24 / 115 / 230 / 415V AC",
          "Frequency: 50 / 60 Hz",
          "Airflow: 95-102 CFM (up to 243)",
          "Speed: 2600-2800 RPM",
          "Power: 17-20 W",
          "Noise: 43-46 dBA",
          "Ball / Sleeve bearing"
        ],
        "image": "/products/hicool/models/compact-12a.webp"
      },
      {
        "name": "17A Series",
        "tag": "172 x 151 x 51 mm",
        "desc": "172mm AC axial fan delivering high airflow for densely packed cabinets.",
        "features": [
          "Voltage: 115 / 230 / 415V AC",
          "Frequency: 50 / 60 Hz",
          "Airflow: 190-235 CFM",
          "Speed: 2600-2750 RPM",
          "Power: 37-41 W",
          "Noise: 52-55 dBA",
          "Ball / Sleeve bearing"
        ],
        "image": "/products/hicool/models/compact-17a-round.webp"
      },
      {
        "name": "22A Series",
        "tag": "220 x 220 x 60 mm",
        "desc": "220mm AC axial fan, maximum airflow in the compact range for larger enclosures.",
        "features": [
          "Voltage: 115 / 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 360 CFM (430 high speed)",
          "Speed: 2300 RPM (2600 high speed)",
          "Power: 50 W",
          "Noise: 56 dBA",
          "Ball / Sleeve bearing"
        ],
        "image": "/products/hicool/models/compact-22a-square.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool fans with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need the right compact fan?",
    "ctaText": "Our team can help you size the fan frame, airflow and voltage for your enclosure."
  },
  "hicool/all-metal-fans": {
    "metaTitle": "Hicool All Metal Cooling Fans, 17A, 225A and 280A",
    "metaDescription": "Hicool all metal cooling fans: 17A, 225A and 280A with metal body and blades. Airflow, power and noise by part number, with selection help from SSC Control.",
    "brandSlug": "hicool",
    "slug": "all-metal-fans",
    "category": "All Metal Compact Fans",
    "label": "All Metal Fans",
    "title": "All Metal",
    "titleEm": "Compact Fans",
    "tagline": "Rugged all-metal fans for heat and harsh environments.",
    "intro": "Hicool's all-metal compact AC axial fans use a full metal body and metal blades for high-temperature, corrosion-resistant cooling across the 17A, 225A and 280A frames, with ball bearings and 115 / 230 / 415V AC options. SSC Control, Hicool's No.1 channel partner since 2005, supplies the full all-metal range with genuine products and support.",
    "heroImage": "/products/hicool/all-metal-fans-17a-series.webp",
    "seriesLabel": "All Metal Lineup",
    "seriesTitle": "All Metal Fans by Series",
    "series": [
      {
        "name": "17A Series",
        "tag": "172 x 150 x 55 mm",
        "desc": "172mm all-metal axial fan for high-temperature and demanding environments.",
        "features": [
          "Voltage: 115 / 230 / 415V AC",
          "Frequency: 50 / 60 Hz",
          "Airflow: 195-230 CFM",
          "Speed: 2800-3250 RPM",
          "Power: 42 W",
          "Noise: 49-53 dBA",
          "Ball bearing, metal blade"
        ],
        "image": "/products/hicool/models/metal-17a.webp"
      },
      {
        "name": "225A Series",
        "tag": "225 x 225 x 80 mm",
        "desc": "225mm all-metal axial fan for larger enclosures in demanding conditions.",
        "features": [
          "Voltage: 115 / 230 / 415V AC",
          "Frequency: 50 / 60 Hz",
          "Airflow: 530-600 CFM",
          "Speed: 2500-2800 RPM",
          "Power: 65-70 W",
          "Noise: 59-61 dBA",
          "Ball bearing, metal blade"
        ],
        "image": "/products/hicool/models/metal-225a.webp"
      },
      {
        "name": "280A Series",
        "tag": "280 x 280 x 80 mm",
        "desc": "280mm all-metal axial fan, the largest frame for maximum rugged airflow.",
        "features": [
          "Voltage: 115 / 230 / 415V AC",
          "Frequency: 50 / 60 Hz",
          "Airflow: 1090-1130 CFM",
          "Speed: 2500-2700 RPM",
          "Power: 119-130 W",
          "Noise: 68-70 dBA",
          "Ball bearing, metal blade"
        ],
        "image": "/products/hicool/models/metal-225a.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool fans with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a rugged all-metal fan?",
    "ctaText": "Our team can help you select the right all-metal fan for your temperature and environment."
  },
  "hicool/dc-compact-fans": {
    "metaTitle": "Hicool DC Cooling Fans, 12 V, 24 V and 48 V",
    "metaDescription": "Hicool DC brushless cooling fans, 12, 24 and 48 V, 60 to 172 mm. Airflow, current and noise by part number, with selection help from SSC Control.",
    "brandSlug": "hicool",
    "slug": "dc-compact-fans",
    "category": "DC Compact Fans",
    "label": "DC Brushless Compact Fans",
    "title": "DC Brushless",
    "titleEm": "Compact Fans",
    "tagline": "Quiet, efficient brushless cooling on 12V, 24V and 48V DC.",
    "intro": "Hicool's DC brushless compact axial fans deliver efficient, long-life cooling on 12V, 24V and 48V DC across 60mm to 172mm frames, ideal for battery, telecom, electronics and instrumentation cooling. SSC Control, Hicool's No.1 channel partner since 2005, supplies the full DC fan range with genuine products and support.",
    "heroImage": "/products/hicool/dc-compact-fans-6p-series.webp",
    "seriesLabel": "DC Lineup",
    "seriesTitle": "DC Brushless Fans by Size",
    "series": [
      {
        "name": "6P Series",
        "tag": "60 x 60 x 20 mm",
        "desc": "Compact 60mm DC brushless fan for the smallest electronics and instrumentation.",
        "features": [
          "Voltage: 12 / 24V DC",
          "Airflow: 18 CFM",
          "Speed: 4300 RPM",
          "Static pressure: 3.8 mm H2O",
          "Noise: 30 dBA",
          "Sleeve bearing"
        ],
        "image": "/products/hicool/models/dc-8p.webp"
      },
      {
        "name": "8P Series",
        "tag": "80 x 80 x 25 mm",
        "desc": "80mm DC brushless fan with ball bearing for reliable, quiet cooling.",
        "features": [
          "Voltage: 12 / 24 / 48V DC",
          "Airflow: 38-52 CFM",
          "Speed: 3000-4000 RPM",
          "Static pressure: 3.8-5 mm H2O",
          "Noise: 32-41 dBA",
          "Ball bearing"
        ],
        "image": "/products/hicool/models/dc-8p.webp"
      },
      {
        "name": "9P Series",
        "tag": "92 x 92 x 25 mm",
        "desc": "92mm DC brushless fan balancing airflow and footprint.",
        "features": [
          "Voltage: 12 / 24 / 48V DC",
          "Airflow: 55 CFM",
          "Speed: 2500-3000 RPM",
          "Static pressure: 5 mm H2O",
          "Noise: 40 dBA",
          "Ball bearing"
        ],
        "image": "/products/hicool/models/dc-8p.webp"
      },
      {
        "name": "12P Series",
        "tag": "120 x 120 x 38 mm",
        "desc": "120mm DC brushless fan with high-performance variants for demanding cooling.",
        "features": [
          "Voltage: 12 / 24 / 48V DC",
          "Airflow: 105-285 CFM",
          "Speed: 2700-5500 RPM",
          "Static pressure: 8-47 mm H2O",
          "Noise: 45-70 dBA",
          "Ball bearing"
        ],
        "image": "/products/hicool/models/dc-12p.webp"
      },
      {
        "name": "17A Series",
        "tag": "172 x 150 x 51 mm",
        "desc": "172mm DC brushless fan for high-airflow cooling of larger enclosures.",
        "features": [
          "Voltage: 12 / 24 / 48V DC",
          "Airflow: 210 CFM",
          "Speed: 3000 RPM",
          "Static pressure: 13 mm H2O",
          "Noise: 58 dBA",
          "Ball bearing"
        ],
        "image": "/products/hicool/dc-compact-fans-6p-series.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool fans with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a DC brushless fan?",
    "ctaText": "Our team can help you select the right DC fan, voltage and airflow for your application."
  },
  "hicool/axial-fans": {
    "metaTitle": "Hicool Axial Fans, 200 to 800 mm, 230 V and 415 V",
    "metaDescription": "Hicool axial fans, 200 to 800 mm, single and three phase, suction or blowing. Airflow, power and noise by part number, with selection help from SSC Control.",
    "brandSlug": "hicool",
    "slug": "axial-fans",
    "category": "AC Axial Fans",
    "label": "AC Axial Fan Series",
    "title": "AC Axial",
    "titleEm": "Fans (Metal Blade)",
    "tagline": "High-volume industrial air movement, 200mm to 800mm.",
    "intro": "Hicool's metal-blade AC axial fans move large volumes of air across 200mm to 800mm frames for industrial ventilation, panel and equipment cooling, on 230V single-phase and 415V three-phase supplies. SSC Control, Hicool's No.1 channel partner since 2005, supplies the full axial range with genuine products and support.",
    "heroImage": "/products/hicool/axial-fans-200-mm.webp",
    "seriesLabel": "Axial Lineup",
    "seriesTitle": "AC Axial Fans by Frame Size",
    "series": [
      {
        "name": "200 mm",
        "tag": "200 x 220 x 60 mm",
        "desc": "Metal-blade AC axial fan for cabinet and equipment cooling.",
        "features": [
          "Voltage: 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 265-500 CFM",
          "Speed: 1450-2400 RPM",
          "Power: 35-80 W",
          "Noise: 46-55 dBA"
        ],
        "image": "/products/hicool/models/axial-small.webp"
      },
      {
        "name": "250 mm",
        "tag": "250 x 275 x 60 mm",
        "desc": "Metal-blade AC axial fan for medium enclosures.",
        "features": [
          "Voltage: 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 559-1018 CFM",
          "Speed: 1400-2400 RPM",
          "Power: 60-115 W",
          "Noise: 53-65 dBA"
        ],
        "image": "/products/hicool/models/axial-small.webp"
      },
      {
        "name": "300 mm",
        "tag": "300 x 320 x 60 mm",
        "desc": "Metal-blade AC axial fan for industrial ventilation and panel cooling.",
        "features": [
          "Voltage: 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 1089-1354 CFM",
          "Speed: 1380-2300 RPM",
          "Power: 80-145 W",
          "Noise: 54-65 dBA"
        ],
        "image": "/products/hicool/models/axial-medium.webp"
      },
      {
        "name": "350 mm",
        "tag": "350 x 370 x 60 mm",
        "desc": "Metal-blade AC axial fan for high-volume air movement.",
        "features": [
          "Voltage: 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 1530 CFM",
          "Speed: 1380 RPM",
          "Power: 140 W",
          "Noise: 58 dBA"
        ],
        "image": "/products/hicool/models/axial-medium.webp"
      },
      {
        "name": "400 mm",
        "tag": "400 x 420 x 60 mm",
        "desc": "Metal-blade AC axial fan for industrial cooling.",
        "features": [
          "Voltage: 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 1942-2354 CFM",
          "Speed: 920-1380 RPM",
          "Power: 108-180 W",
          "Noise: 59-65 dBA"
        ],
        "image": "/products/hicool/models/axial-medium.webp"
      },
      {
        "name": "450 mm",
        "tag": "450 x 470 x 60 mm",
        "desc": "Metal-blade AC axial fan for heavy-duty ventilation.",
        "features": [
          "Voltage: 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 2223-3237 CFM",
          "Speed: 920-1380 RPM",
          "Power: 120-250 W",
          "Noise: 61-66 dBA"
        ],
        "image": "/products/hicool/models/axial-large.webp"
      },
      {
        "name": "500 mm",
        "tag": "500 x 520 x 60 mm",
        "desc": "Metal-blade AC axial fan for large-scale air handling.",
        "features": [
          "Voltage: 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 3366-4355 CFM",
          "Speed: 950-1410 RPM",
          "Power: 180-450 W",
          "Noise: 66-71 dBA"
        ],
        "image": "/products/hicool/models/axial-large.webp"
      },
      {
        "name": "550 mm",
        "tag": "550 x 570 x 60 mm",
        "desc": "Metal-blade AC axial fan for high-capacity ventilation.",
        "features": [
          "Voltage: 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 5002-5238 CFM",
          "Speed: 1300-1400 RPM",
          "Power: 500-600 W",
          "Noise: 72 dBA"
        ],
        "image": "/products/hicool/models/axial-large.webp"
      },
      {
        "name": "600 mm",
        "tag": "600 x 620 x 60 mm",
        "desc": "Metal-blade AC axial fan, 4-pole and 6-pole variants.",
        "features": [
          "Voltage: 230 / 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 5909-6478 CFM",
          "Speed: 950-1370 RPM",
          "Power: 520-765 W",
          "Noise: 70-74 dBA"
        ],
        "image": "/products/hicool/models/axial-large.webp"
      },
      {
        "name": "630 mm",
        "tag": "630 x 650 x 60 mm",
        "desc": "Metal-blade AC axial fan for large industrial air movement.",
        "features": [
          "Voltage: 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 6936-7310 CFM",
          "Speed: 900-1320 RPM",
          "Power: 550-815 W",
          "Noise: 71-75 dBA"
        ],
        "image": "/products/hicool/models/axial-large.webp"
      },
      {
        "name": "710 mm",
        "tag": "703 x 770 x 60 mm",
        "desc": "Large metal-blade AC axial fan, Delta/Wye options.",
        "features": [
          "Voltage: 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 7681-8899 CFM",
          "Speed: 730-900 RPM",
          "Power: 650-900 W",
          "Noise: 72-73 dBA"
        ],
        "image": "/products/hicool/models/axial-large.webp"
      },
      {
        "name": "800 mm",
        "tag": "784 x 857 x 60 mm",
        "desc": "Largest metal-blade AC axial fan, Delta/Wye options.",
        "features": [
          "Voltage: 415V AC",
          "Frequency: 50 Hz",
          "Airflow: 10380-12181 CFM",
          "Speed: 770-920 RPM",
          "Power: 930-1200 W",
          "Noise: 74-75 dBA"
        ],
        "image": "/products/hicool/models/axial-large.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool products with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a large axial fan?",
    "ctaText": "Our team can size the frame, airflow and voltage for your ventilation duty."
  },
  "hicool/centrifugal-blowers": {
    "metaTitle": "Hicool Centrifugal Blowers, Single and Double Inlet",
    "metaDescription": "Hicool centrifugal blowers with single or double inlet for panels, UPS and ducted cooling. Models, ratings and selection help from SSC Control, India.",
    "brandSlug": "hicool",
    "slug": "centrifugal-blowers",
    "category": "Centrifugal Blowers",
    "label": "Radial Centrifugal Blowers",
    "title": "Centrifugal",
    "titleEm": "Blowers",
    "tagline": "High static pressure for ducted and pressurised cooling.",
    "intro": "Hicool's single- and dual-inlet centrifugal blowers with external rotor motors deliver high static pressure for UPS, control panel, railway and ducted cooling. SSC Control, Hicool's No.1 channel partner since 2005, supplies the full blower range with genuine products and support.",
    "heroImage": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp",
    "seriesLabel": "Blower Lineup",
    "seriesTitle": "Centrifugal Blowers by Model",
    "series": [
      {
        "name": "CFB2E-120S",
        "tag": "Ф135 x 66",
        "desc": "Single inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 280 m3/hr",
          "Speed: 2180 RPM",
          "Power: 81 W",
          "Noise: 70 dBA"
        ],
        "image": "/products/hicool/models/cfb-single.webp"
      },
      {
        "name": "CFB2E-140S",
        "tag": "Ф140 x 65",
        "desc": "Single inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 480 m3/hr",
          "Speed: 2350 RPM",
          "Power: 220 W",
          "Noise: 73 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB2E-150S",
        "tag": "Ф150 x 65",
        "desc": "Single inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 475 m3/hr",
          "Speed: 2300 RPM",
          "Power: 220 W",
          "Noise: 60 dBA"
        ],
        "image": "/products/hicool/models/cfb-single.webp"
      },
      {
        "name": "CFB2E-160S",
        "tag": "Ф161 x 61.8",
        "desc": "Single inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 600 m3/hr",
          "Speed: 2100 RPM",
          "Power: 230 W",
          "Noise: 73 dBA"
        ],
        "image": "/products/hicool/models/cfb-single.webp"
      },
      {
        "name": "CFB2E-180S",
        "tag": "Ф180 x 55",
        "desc": "Single inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 750 m3/hr",
          "Speed: 2000 RPM",
          "Power: 420 W",
          "Noise: 74 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB4E-180S",
        "tag": "Ф180 x 95",
        "desc": "Single inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 1130 m3/hr",
          "Speed: 1350 RPM",
          "Power: 230 W",
          "Noise: 66 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB4E-200S",
        "tag": "Ф200 x 105",
        "desc": "Single inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 1365 m3/hr",
          "Speed: 1330 RPM",
          "Power: 360 W",
          "Noise: 70 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB4E-225S",
        "tag": "Ф225 x 105",
        "desc": "Single inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 1800 m3/hr",
          "Speed: 1330 RPM",
          "Power: 520 W",
          "Noise: 74 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB4D-225S",
        "tag": "Ф225 x 105",
        "desc": "Single inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 415V AC, 50 Hz",
          "Airflow: 1800 m3/hr",
          "Speed: 1310 RPM",
          "Power: 460 W",
          "Noise: 74 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB2E-133D",
        "tag": "Ф133 x 180",
        "desc": "Dual inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 680 m3/hr",
          "Speed: 1500 RPM",
          "Power: 190 W",
          "Noise: 60 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB2E-146D",
        "tag": "Ф146 x 220",
        "desc": "Dual inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 950 m3/hr",
          "Speed: 2000 RPM",
          "Power: 300 W",
          "Noise: 64 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB4E-160D",
        "tag": "Ф160 x 210",
        "desc": "Dual inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 230V AC, 50 Hz",
          "Airflow: 1240 m3/hr",
          "Speed: 1380 RPM",
          "Power: 200 W",
          "Noise: 64 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB4D-180D",
        "tag": "Ф180 x 195",
        "desc": "Dual inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 415V AC, 50 Hz",
          "Airflow: 1900 m3/hr",
          "Speed: 1350 RPM",
          "Power: 350 W",
          "Noise: 63 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB4D-200D",
        "tag": "Ф200 x 210",
        "desc": "Dual inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 415V AC, 50 Hz",
          "Airflow: 2500 m3/hr",
          "Speed: 1100 RPM",
          "Power: 480 W",
          "Noise: 64 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      },
      {
        "name": "CFB4D-225D",
        "tag": "Ф225 x 210",
        "desc": "Dual inlet centrifugal blower with external rotor motor for UPS, panel and railway cooling.",
        "features": [
          "Voltage: 415V AC, 50 Hz",
          "Airflow: 2950 m3/hr",
          "Speed: 1050 RPM",
          "Power: 690 W",
          "Noise: 65 dBA"
        ],
        "image": "/products/hicool/centrifugal-blowers-cfb2e-120s.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool products with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a centrifugal blower?",
    "ctaText": "Our team can select the right single or dual inlet blower for your pressure and airflow."
  },
  "hicool/backward-curved-fans": {
    "metaTitle": "Hicool Backward Curved Fans, BCF-133 to BCF-400",
    "metaDescription": "Hicool backward curved fans, BCF-133 to BCF-400, for enclosures, filtration and ducted cooling. Models, ratings and selection help from SSC Control, India.",
    "brandSlug": "hicool",
    "slug": "backward-curved-fans",
    "category": "Backward Curved Fans",
    "label": "Backward Curved Impeller",
    "title": "Backward",
    "titleEm": "Curved Fans",
    "tagline": "High efficiency, non-overloading radial airflow.",
    "intro": "Hicool's backward-curved centrifugal radial fans deliver high hydraulic efficiency and non-overloading characteristics for enclosures, filtration and high-pressure cooling. SSC Control, Hicool's No.1 channel partner since 2005, supplies the full range with genuine products and support.",
    "heroImage": "/products/hicool/backward-curved-fans-bcf-133.webp",
    "seriesLabel": "Backward Curved Lineup",
    "seriesTitle": "Backward Curved Fans by Model",
    "series": [
      {
        "name": "BCF-133",
        "tag": "Ф133 x 53.6",
        "desc": "Backward-curved centrifugal radial fan with high efficiency and non-overloading characteristics.",
        "features": [
          "Voltage: 230V AC, 50/60 Hz",
          "Airflow: 220 m3/h",
          "Speed: 2550 RPM",
          "Power: 23 W",
          "Noise: 60 dBA"
        ],
        "image": "/products/hicool/models/bcf-220.webp"
      },
      {
        "name": "BCF-180",
        "tag": "Ф180 x 49",
        "desc": "Backward-curved centrifugal radial fan with high efficiency and non-overloading characteristics.",
        "features": [
          "Voltage: 230V AC, 50/60 Hz",
          "Airflow: 440/470 m3/h",
          "Speed: 2500/2700 RPM",
          "Power: 61/66 W",
          "Noise: 59/62 dBA"
        ],
        "image": "/products/hicool/backward-curved-fans-bcf-133.webp"
      },
      {
        "name": "BCF-190",
        "tag": "Ф190 x 63",
        "desc": "Backward-curved centrifugal radial fan with high efficiency and non-overloading characteristics.",
        "features": [
          "Voltage: 230V AC, 50/60 Hz",
          "Airflow: 570/630 m3/h",
          "Speed: 2400/2800 RPM",
          "Power: 65/80 W",
          "Noise: 62/65 dBA"
        ],
        "image": "/products/hicool/models/bcf-220.webp"
      },
      {
        "name": "BCF-220",
        "tag": "Ф220 x 63",
        "desc": "Backward-curved centrifugal radial fan with high efficiency and non-overloading characteristics.",
        "features": [
          "Voltage: 230V AC, 50/60 Hz",
          "Airflow: 800/865 m3/h",
          "Speed: 2500/2600 RPM",
          "Power: 110/120 W",
          "Noise: 65/68 dBA"
        ],
        "image": "/products/hicool/models/bcf-220.webp"
      },
      {
        "name": "BCF-225BB",
        "tag": "Ф225 x 90",
        "desc": "Backward-curved centrifugal radial fan with high efficiency and non-overloading characteristics.",
        "features": [
          "Voltage: 230V AC, 50/60 Hz",
          "Airflow: 1220/1350 m3/h",
          "Speed: 2500/2650 RPM",
          "Power: 147/195 W",
          "Noise: 68/72 dBA"
        ],
        "image": "/products/hicool/backward-curved-fans-bcf-133.webp"
      },
      {
        "name": "BCF-250",
        "tag": "Ф252 x 84",
        "desc": "Backward-curved centrifugal radial fan with high efficiency and non-overloading characteristics.",
        "features": [
          "Voltage: 230V AC, 50/60 Hz",
          "Airflow: 1540/1660 m3/h",
          "Speed: 2550/2750 RPM",
          "Power: 190/250 W",
          "Noise: 74/76 dBA"
        ],
        "image": "/products/hicool/models/bcf-220.webp"
      },
      {
        "name": "BCF-355",
        "tag": "Ф355 x 174",
        "desc": "Backward-curved centrifugal radial fan with high efficiency and non-overloading characteristics.",
        "features": [
          "Voltage: 230V AC, 50/60 Hz",
          "Airflow: 2800 m3/h",
          "Speed: 1400 RPM",
          "Power: 245 W",
          "Noise: 74 dBA"
        ],
        "image": "/products/hicool/backward-curved-fans-bcf-133.webp"
      },
      {
        "name": "BCF-400",
        "tag": "Ф400 x 185",
        "desc": "Backward-curved centrifugal radial fan with high efficiency and non-overloading characteristics.",
        "features": [
          "Voltage: 230V AC, 50/60 Hz",
          "Airflow: 3653 m3/h",
          "Speed: 1370 RPM",
          "Power: 370 W",
          "Noise: 77 dBA"
        ],
        "image": "/products/hicool/backward-curved-fans-bcf-133.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool products with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a backward-curved fan?",
    "ctaText": "Our team can help select the right impeller size and airflow for your duty."
  },
  "hicool/ec-axial-fans": {
    "metaTitle": "Hicool EC Axial Fans, 250 to 910 mm, Speed Control",
    "metaDescription": "Hicool AxiEC energy saving EC axial fans, 250 to 910 mm frames, with speed control. Models, ratings and selection help from SSC Control, India.",
    "brandSlug": "hicool",
    "slug": "ec-axial-fans",
    "category": "EC Axial Fans",
    "label": "EC Axial Energy Efficient",
    "title": "AxiEC",
    "titleEm": "EC Axial Fans",
    "tagline": "Up to 50% energy saving with EC technology and speed control.",
    "intro": "Hicool's AxiEC EC axial fans combine electronically commutated motors with 0-10V and Modbus speed control for up to 50% energy saving across 250mm to 910mm frames. SSC Control, Hicool's No.1 channel partner since 2005, supplies the full EC axial range with genuine products and support.",
    "heroImage": "/products/hicool/ec-axial-fans-250-mm-frame.webp",
    "seriesLabel": "AxiEC Lineup",
    "seriesTitle": "EC Axial Fans by Frame Size",
    "series": [
      {
        "name": "250 mm frame",
        "tag": "250 mm",
        "desc": "250 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 230V AC (1ph)",
          "Airflow: 1118-1148 CFM",
          "Speed: 2720-3050 RPM",
          "Power: 160-190 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 70-79 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "300 mm frame",
        "tag": "300 mm",
        "desc": "300 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 230V AC (1ph)",
          "Airflow: 1383-1824 CFM",
          "Speed: 1750-2100 RPM",
          "Power: 115-180 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 64-70 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "330 mm frame",
        "tag": "330 mm",
        "desc": "330 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 230V AC (1ph)",
          "Airflow: 1383 CFM",
          "Speed: 1660 RPM",
          "Power: 140 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 68 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "350 mm frame",
        "tag": "350 mm",
        "desc": "350 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 230V AC (1ph)",
          "Airflow: 1530-2001 CFM",
          "Speed: 1200-1550 RPM",
          "Power: 100-170 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 63-67 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "400 mm frame",
        "tag": "400 mm",
        "desc": "400 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 230V AC (1ph)",
          "Airflow: 2237-3414 CFM",
          "Speed: 1100-1700 RPM",
          "Power: 145-500 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 68-73 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "450 mm frame",
        "tag": "450 mm",
        "desc": "450 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 230V AC (1ph)",
          "Airflow: 3178-3826 CFM",
          "Speed: 980-1550 RPM",
          "Power: 170-410 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 65-71 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "500 mm frame",
        "tag": "500 mm",
        "desc": "500 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 230V / 400V AC",
          "Airflow: 3532-5651 CFM",
          "Speed: 1010-1600 RPM",
          "Power: 290-940 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 70-74 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "550 mm frame",
        "tag": "550 mm",
        "desc": "550 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 230V / 400V AC",
          "Airflow: 4709-5945 CFM",
          "Speed: 1000-1350 RPM",
          "Power: 400-900 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 67-75 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "630 mm frame",
        "tag": "630 mm",
        "desc": "630 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 230V / 400V AC",
          "Airflow: 4709-12655 CFM",
          "Speed: 800-1520 RPM",
          "Power: 250-3500 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 62-85 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "710 mm frame",
        "tag": "710 mm",
        "desc": "710 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 400V AC (3ph)",
          "Airflow: 10065-12655 CFM",
          "Speed: 1010-1250 RPM",
          "Power: 1200-2450 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 73-85 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "800 mm frame",
        "tag": "800 mm",
        "desc": "800 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 400V AC (3ph)",
          "Airflow: 14421-15009 CFM",
          "Speed: 1020-1100 RPM",
          "Power: 1850-2630 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 82 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      },
      {
        "name": "910 mm frame",
        "tag": "910 mm",
        "desc": "910 mm EC axial fan with speed control and high energy efficiency.",
        "features": [
          "Voltage: 400V AC (3ph)",
          "Airflow: 17658-19424 CFM",
          "Speed: 880-1020 RPM",
          "Power: 1990-2220 W",
          "Control: 0-10V / RS485 (Modbus)",
          "Noise: 79-84 dBA"
        ],
        "image": "/products/hicool/ec-axial-fans-250-mm-frame.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool products with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need an EC axial fan?",
    "ctaText": "Our team can size the EC fan, airflow and control for your energy-efficient ventilation."
  },
  "hicool/ec-compact-fans": {
    "metaTitle": "Hicool EC Compact Fans and Blowers, BLDC",
    "metaDescription": "Hicool EC compact fans and blowers with BLDC motors and 0-10 V speed control. Models G3HD300, G3HD385 and E3HD097, with selection help from SSC Control.",
    "brandSlug": "hicool",
    "slug": "ec-compact-fans",
    "category": "EC Compact Fans",
    "label": "EC Compact Energy Efficient",
    "title": "BLDC",
    "titleEm": "Compact Fans & Blowers",
    "tagline": "Energy-efficient BLDC compact fans and blowers with speed control.",
    "intro": "Hicool's BLDC compact fans and blowers deliver energy-efficient cooling with 0-10VDC linear speed control for electronics, telecom and equipment cooling. SSC Control, Hicool's No.1 channel partner since 2005, supplies the full BLDC range with genuine products and support.",
    "heroImage": "/products/hicool/ec-compact-fans-g3hd300.webp",
    "seriesLabel": "BLDC Lineup",
    "seriesTitle": "BLDC Fans & Blowers",
    "series": [
      {
        "name": "G3HD300",
        "tag": "DC Axial Fan",
        "desc": "High-output BLDC axial fan with 0-10VDC speed control for industrial cooling.",
        "features": [
          "Voltage: 26V DC",
          "Airflow: 2700 m3/hr (~1588 CFM)",
          "Speed: 2800 RPM",
          "Power: 170 W (6.5A)",
          "Control: 0-10VDC speed",
          "Noise: 72 dBA"
        ],
        "image": "/products/hicool/ec-compact-fans-g3hd300.webp"
      },
      {
        "name": "G3HD385",
        "tag": "DC Axial Fan",
        "desc": "Higher-airflow BLDC axial fan with 0-10VDC speed control.",
        "features": [
          "Voltage: 26V DC",
          "Airflow: 3300 m3/hr (~1939 CFM)",
          "Speed: 2550 RPM",
          "Power: 185 W (7.1A)",
          "Control: 0-10VDC speed",
          "Noise: 78 dBA"
        ],
        "image": "/products/hicool/ec-compact-fans-g3hd300.webp"
      },
      {
        "name": "E3HD097",
        "tag": "DC Centrifugal Fan",
        "desc": "BLDC centrifugal fan with high static pressure and 0-10VDC speed control.",
        "features": [
          "Voltage: 24V DC",
          "Airflow: 1050 m3/hr (~617 CFM)",
          "Speed: 3200 RPM",
          "Power: 265 W (11A)",
          "Control: 0-10VDC speed",
          "Noise: 65 dBA"
        ],
        "image": "/products/hicool/ec-compact-fans-g3hd300.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool products with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need an EC compact fan?",
    "ctaText": "Our team can select the right BLDC fan or blower and control for your application."
  },
  "hicool/q-motors": {
    "metaTitle": "Hicool Q Motors, 5 to 34 W Fan Motors, 230 V",
    "metaDescription": "Hicool Q motors for fans and cooling units, 5 to 34 W output at 230 V AC. Current, blade size and length by part number, with help from SSC Control.",
    "brandSlug": "hicool",
    "slug": "q-motors",
    "category": "Q Motors",
    "label": "Q Motor Series",
    "title": "Q Type",
    "titleEm": "Motors",
    "tagline": "Shaded-pole external rotor motors for fans and impellers.",
    "intro": "Hicool's Q-type shaded-pole external rotor motors drive axial fans and impellers from 5W to 34W output on 230V AC, in a compact 83A frame. SSC Control, Hicool's No.1 channel partner since 2005, supplies the full Q motor range with genuine products and support.",
    "heroImage": "/products/hicool/q-motors-5-watt.webp",
    "seriesLabel": "Q Motor Lineup",
    "seriesTitle": "Q Motors by Output",
    "series": [
      {
        "name": "5 Watt",
        "tag": "83A frame",
        "desc": "4-pole shaded-pole external rotor Q motor for impellers up to 200mm.",
        "features": [
          "Voltage: 230V AC",
          "Frequency: 50 Hz",
          "Power: 5W output / 30W input",
          "Speed: 1300 RPM",
          "4-pole shaded-pole"
        ],
        "image": "/products/hicool/models/q-motor.webp"
      },
      {
        "name": "7 Watt",
        "tag": "83A frame",
        "desc": "4-pole shaded-pole external rotor Q motor for impellers up to 230mm.",
        "features": [
          "Voltage: 230V AC",
          "Frequency: 50 Hz",
          "Power: 7W output / 32W input",
          "Speed: 1300 RPM",
          "4-pole shaded-pole"
        ],
        "image": "/products/hicool/models/q-motor.webp"
      },
      {
        "name": "10 Watt",
        "tag": "83A frame",
        "desc": "4-pole shaded-pole external rotor Q motor for impellers up to 230mm.",
        "features": [
          "Voltage: 230V AC",
          "Frequency: 50 Hz",
          "Power: 10W output / 38W input",
          "Speed: 1300 RPM",
          "4-pole shaded-pole"
        ],
        "image": "/products/hicool/models/q-motor.webp"
      },
      {
        "name": "16 Watt",
        "tag": "83A frame",
        "desc": "4-pole shaded-pole external rotor Q motor for impellers up to 254mm.",
        "features": [
          "Voltage: 230V AC",
          "Frequency: 50 Hz",
          "Power: 16W output / 65W input",
          "Speed: 1300 RPM",
          "4-pole shaded-pole"
        ],
        "image": "/products/hicool/models/q-motor.webp"
      },
      {
        "name": "18 Watt",
        "tag": "83A frame",
        "desc": "4-pole shaded-pole external rotor Q motor for impellers up to 254mm.",
        "features": [
          "Voltage: 230V AC",
          "Frequency: 50 Hz",
          "Power: 18W output / 70W input",
          "Speed: 1300 RPM",
          "4-pole shaded-pole"
        ],
        "image": "/products/hicool/models/q-motor.webp"
      },
      {
        "name": "25 Watt",
        "tag": "83A frame",
        "desc": "4-pole shaded-pole external rotor Q motor for impellers up to 300mm.",
        "features": [
          "Voltage: 230V AC",
          "Frequency: 50 Hz",
          "Power: 25W output / 90W input",
          "Speed: 1300 RPM",
          "4-pole shaded-pole"
        ],
        "image": "/products/hicool/models/q-motor.webp"
      },
      {
        "name": "34 Watt",
        "tag": "83A frame",
        "desc": "4-pole shaded-pole external rotor Q motor for impellers up to 300mm.",
        "features": [
          "Voltage: 230V AC",
          "Frequency: 50 Hz",
          "Power: 34W output / 110W input",
          "Speed: 1300 RPM",
          "4-pole shaded-pole"
        ],
        "image": "/products/hicool/models/q-motor.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool products with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a Q motor?",
    "ctaText": "Our team can match the right Q motor wattage to your fan or impeller."
  },
  "hicool/ec-q-motors": {
    "metaTitle": "Hicool EC Q Motors: K92, K102, J92 Fan Motors",
    "metaDescription": "Hicool EC Q motors, K92, K102 and J92 / D92, for energy saving fans and cooling units. Models, ratings and selection help from SSC Control, India.",
    "brandSlug": "hicool",
    "slug": "ec-q-motors",
    "category": "EC Q Motors",
    "label": "EC Q Motor Series",
    "title": "EC External",
    "titleEm": "Rotor Motors",
    "tagline": "Variable-speed external rotor motors for maximum efficiency.",
    "intro": "Hicool's external rotor EC Q motors (K92, K102 and J92/D92 series) drive fans and blowers with variable speed and high efficiency across a wide power range. SSC Control, Hicool's No.1 channel partner since 2005, supplies the full EC motor range with genuine products and support.",
    "heroImage": "/products/hicool/ec-q-motors-ec-q-motors.webp",
    "seriesLabel": "EC Motor Lineup",
    "seriesTitle": "EC External Rotor Motors",
    "series": [
      {
        "name": "K92-E-15",
        "tag": "Frame 15 / 66 mm",
        "desc": "Compact external rotor motor for small air-moving applications.",
        "features": [
          "Voltage: 220V / 120V (50/60Hz)",
          "Power: 40-75 W",
          "Speed: 1400-2500 RPM",
          "Weight: 1.0 kg"
        ],
        "image": "/products/hicool/ec-q-motors-k92-e-15.webp"
      },
      {
        "name": "K92-E-25",
        "tag": "Frame 25 / 75 mm",
        "desc": "External rotor motor with mid-range output for ventilation fans.",
        "features": [
          "Voltage: 220V / 120V (50/60Hz)",
          "Power: 50-120 W",
          "Speed: 1380-2850 RPM",
          "Weight: 1.5 kg"
        ],
        "image": "/products/hicool/ec-q-motors-k92-e-15.webp"
      },
      {
        "name": "K92-E-35",
        "tag": "Frame 35 / 85 mm",
        "desc": "External rotor motor for axial and centrifugal fans.",
        "features": [
          "Voltage: 220V / 120V (50/60Hz)",
          "Power: 85-210 W",
          "Speed: 1350-2500 RPM",
          "Weight: 2.0 kg"
        ],
        "image": "/products/hicool/ec-q-motors-k92-e-15.webp"
      },
      {
        "name": "K92-E-42",
        "tag": "Frame 42 / 92 mm",
        "desc": "Largest K92 external rotor motor for high-power fan duties.",
        "features": [
          "Voltage: 220V / 120V (50/60Hz)",
          "Power: 130-235 W",
          "Speed: 1350-2600 RPM",
          "Weight: 2.2 kg"
        ],
        "image": "/products/hicool/ec-q-motors-k92-e-15.webp"
      },
      {
        "name": "K102-E-34",
        "tag": "Frame 34 / 104 mm",
        "desc": "K102 external rotor motor for larger-diameter fans.",
        "features": [
          "Voltage: 220V / 120V (50/60Hz)",
          "Power: 80-180 W",
          "Speed: 920-1600 RPM",
          "Weight: 2.5 kg"
        ],
        "image": "/products/hicool/ec-q-motors-k102-e-34.webp"
      },
      {
        "name": "K102-E-47",
        "tag": "Frame 47 / 117 mm",
        "desc": "Mid-range K102 external rotor motor for HVAC fans.",
        "features": [
          "Voltage: 220V / 120V (50/60Hz)",
          "Power: 108-250 W",
          "Speed: 920-1600 RPM",
          "Weight: 3.5 kg"
        ],
        "image": "/products/hicool/ec-q-motors-k102-e-34.webp"
      },
      {
        "name": "K102-E-60",
        "tag": "Frame 60 / 129 mm",
        "desc": "Highest-power K102 external rotor motor for large fans.",
        "features": [
          "Voltage: 220V / 120V (50/60Hz)",
          "Power: 150-300 W",
          "Speed: 920-1600 RPM",
          "Weight: 4.5 kg"
        ],
        "image": "/products/hicool/ec-q-motors-k102-e-34.webp"
      },
      {
        "name": "J92 / D92",
        "tag": "Frame 15-95 mm",
        "desc": "J92/D92 external rotor motors in 2E and 4E configurations.",
        "features": [
          "Voltage: 220V / 120V (50/60Hz)",
          "Power: 40-160 W",
          "Speed: 1300-2600 RPM",
          "Noise: 48-58 dBA"
        ],
        "image": "/products/hicool/ec-q-motors-j92-d92.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Hicool",
        "text": "Authentic Hicool products with full manufacturer warranty."
      },
      {
        "title": "No.1 Hicool Partner",
        "text": "SSC Control has been Hicool's No.1 channel partner since 2005."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda warehouses across Gujarat."
      },
      {
        "title": "Airflow Sizing",
        "text": "Thermal and airflow sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need an EC external rotor motor?",
    "ctaText": "Our team can select the right EC motor frame and power for your fan."
  },
  "nvent/ms-wall-mount": {
    "brandSlug": "nvent",
    "slug": "ms-wall-mount",
    "category": "Mild Steel Wall Mount Enclosures",
    "label": "MS Wall Mount",
    "title": "Mild Steel",
    "titleEm": "Wall Mount Enclosures",
    "tagline": "Single and double door steel enclosures up to IP66.",
    "intro": "nVent Hoffman is a global leader in enclosures and protection for electrical infrastructure. SSC Control, nVent Hoffman's No.1 channel partner since 2006, supplies the full range with genuine products, warranty and complete project support across Gujarat and India.",
    "heroImage": "/products/nvent/parts/mas.webp",
    "seriesLabel": "Wall Mount Lineup",
    "seriesTitle": "Mild Steel Wall Mount Series",
    "series": [
      {
        "name": "MAS Single Door",
        "tag": "Mild steel, IP66",
        "desc": "Mild steel single door wall-mounted enclosure across a wide size range with high IP66 protection.",
        "features": [
          "Material: Mild steel, body 1.2 to 1.5 mm",
          "Finish: RAL 7035 structured powder coat",
          "Rating: IP66 / Type 4, 12 / IK10",
          "Door: single, concealed hinges, 130 degree opening",
          "Sizes: 200x200x155 up to 1400x800x400 mm"
        ],
        "image": "/products/nvent/parts/mas.webp"
      },
      {
        "name": "MAD Double Door",
        "tag": "Mild steel, IP55",
        "desc": "Mild steel double door wall-mounted enclosure for confined spaces, splitting the load over two narrower doors.",
        "features": [
          "Material: Mild steel, body 1.5 mm, door 2 mm",
          "Finish: RAL 7035 structured powder coat",
          "Rating: IP55 / Type 12 / IK10",
          "Door: double",
          "Sizes: 800 to 1400 mm high, 1000 to 1200 mm wide"
        ],
        "image": "/products/nvent/parts/mad.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine nVent Hoffman",
        "text": "Authentic nVent Hoffman products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control has been nVent Hoffman's No.1 channel partner since 2006."
      },
      {
        "title": "Stock & Project Support",
        "text": "Ready availability and project support from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Enclosure Sizing",
        "text": "Selection, sizing and accessory support from our engineering team."
      }
    ],
    "ctaTitle": "Looking for a nVent Hoffman enclosure?",
    "ctaText": "Our team can size the enclosure, material and protection rating for your panel build."
  },
  "nvent/ms-floor-standing": {
    "brandSlug": "nvent",
    "slug": "ms-floor-standing",
    "category": "Mild Steel Floor Standing Enclosures",
    "label": "MS Floor Standing",
    "title": "Mild Steel",
    "titleEm": "Floor Standing Enclosures",
    "tagline": "Modular combinable floor-standing steel enclosures.",
    "intro": "nVent Hoffman is a global leader in enclosures and protection for electrical infrastructure. SSC Control, nVent Hoffman's No.1 channel partner since 2006, supplies the full range with genuine products, warranty and complete project support across Gujarat and India.",
    "heroImage": "/products/nvent/ms-floor-standing-mcs-single-door.webp",
    "seriesLabel": "Floor Standing Lineup",
    "seriesTitle": "Mild Steel Floor Standing Series",
    "series": [
      {
        "name": "MCS Single Door",
        "tag": "Mild steel, IP55",
        "desc": "Modular single door combinable floor-standing steel enclosure for combined or stand-alone installation.",
        "features": [
          "Material: 1.5 mm steel frame and panels, 2 mm door",
          "Finish: RAL 7035",
          "Rating: IP55 / Type 12",
          "Type: single door, combinable and bayable",
          "Sizes: 1600 to 2200 mm H, 600 to 1000 mm W, 400 to 800 mm D"
        ],
        "image": "/products/nvent/parts/mcs.webp"
      },
      {
        "name": "MCD Double Door",
        "tag": "Mild steel, IP55",
        "desc": "Modular double door combinable floor-standing steel enclosure for full-width front access in tight spaces.",
        "features": [
          "Material: 1.5 mm steel frame and panels, 2 mm doors",
          "Finish: RAL 7035",
          "Rating: IP55 / Type 12",
          "Type: double door, combinable and bayable",
          "Sizes: 1600 to 2200 mm H, 1000 to 1200 mm W, 400 to 800 mm D"
        ],
        "image": "/products/nvent/parts/mcd.webp"
      },
      {
        "name": "NCS Single Door",
        "tag": "Mild steel, IP55",
        "desc": "Modular single door combinable floor-standing steel enclosure supplied ready for bayed installation.",
        "features": [
          "Material: steel frame 1.5 mm, door 1.5 mm, panels 1.2 mm, galvanised mounting plate 2.5 mm",
          "Finish: RAL 7035",
          "Rating: IP55, tested by CPRI",
          "Type: single door, modular and combinable",
          "Sizes: 1800 to 2200 mm H, 600 to 800 mm W, 400 to 800 mm D"
        ],
        "image": "/products/nvent/parts/ncs.webp"
      },
      {
        "name": "NCD Double Door",
        "tag": "Mild steel, IP55",
        "desc": "Modular double door combinable floor-standing steel enclosure for reduced front swing clearance.",
        "features": [
          "Material: steel frame 1.5 mm, doors 1.5 mm, panels 1.2 mm, galvanised mounting plate 2.5 mm",
          "Finish: RAL 7035",
          "Rating: IP55, tested by CPRI",
          "Type: double door, modular and combinable",
          "Sizes: 1800 to 2200 mm H, 1000 to 1200 mm W, 400 to 800 mm D"
        ],
        "image": "/products/nvent/parts/ncd.webp"
      },
      {
        "name": "NCS HT Single Door",
        "tag": "Mild steel, IP55",
        "desc": "Current generation NCS HT single door combinable floor-standing enclosure with four-hinge reversible door.",
        "features": [
          "Material: steel frame 1.5 mm, door 2 mm, galvanised mounting plate 2.5 mm",
          "Finish: RAL 7035",
          "Rating: IP55, tested by CPRI",
          "Type: single door, four hinges, modular and combinable",
          "Sizes: 1800 to 2200 mm H, 600 to 800 mm W, 400 to 800 mm D"
        ],
        "image": "/products/nvent/parts/ncsht.webp"
      },
      {
        "name": "NCD HT Double Door",
        "tag": "Mild steel, IP55",
        "desc": "Current generation NCD HT double door combinable floor-standing enclosure for confined spaces.",
        "features": [
          "Material: steel frame 1.5 mm, doors 2 mm, galvanised mounting plate 2.5 mm",
          "Finish: RAL 7035",
          "Rating: IP55, tested by CPRI",
          "Type: double door, three hinges, modular and combinable",
          "Sizes: 1800 to 2200 mm H, 1000 to 1200 mm W, 400 to 800 mm D"
        ],
        "image": "/products/nvent/parts/ncdht.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine nVent Hoffman",
        "text": "Authentic nVent Hoffman products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control has been nVent Hoffman's No.1 channel partner since 2006."
      },
      {
        "title": "Stock & Project Support",
        "text": "Ready availability and project support from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Enclosure Sizing",
        "text": "Selection, sizing and accessory support from our engineering team."
      }
    ],
    "ctaTitle": "Looking for a nVent Hoffman enclosure?",
    "ctaText": "Our team can size the enclosure, material and protection rating for your panel build."
  },
  "nvent/ss-wall-mount": {
    "brandSlug": "nvent",
    "slug": "ss-wall-mount",
    "category": "Stainless Steel Wall Mount",
    "label": "SS Wall Mount",
    "title": "Stainless Steel",
    "titleEm": "Wall Mount Enclosures",
    "tagline": "304 and 316L stainless wall enclosures for harsh environments.",
    "intro": "nVent Hoffman is a global leader in enclosures and protection for electrical infrastructure. SSC Control, nVent Hoffman's No.1 channel partner since 2006, supplies the full range with genuine products, warranty and complete project support across Gujarat and India.",
    "heroImage": "/products/nvent/ss-wall-mount-stainless-steel-wall-mount.webp",
    "seriesLabel": "Wall Mount Lineup",
    "seriesTitle": "Stainless Steel Wall Mount Series",
    "series": [
      {
        "name": "ASR Single Door",
        "tag": "304 / 316L SS, IP66",
        "desc": "Single door stainless steel wall-mounted enclosure with brushed finish for washdown and corrosive environments.",
        "features": [
          "Grade: AISI 304L or 316L stainless steel",
          "Rating: IP66 / Type 4X / IK10",
          "Door: single, 130 degree opening, concealed SS hinges",
          "Mount: wall",
          "Sizes: 180x240x150 up to 1400x800x400 mm"
        ],
        "image": "/products/nvent/parts/asr.webp"
      },
      {
        "name": "ADR Double Door",
        "tag": "304 / 316L SS, IP55",
        "desc": "Double door stainless steel wall-mounted enclosure for large installations with limited front access.",
        "features": [
          "Grade: AISI 304L or 316L stainless steel",
          "Rating: IP55 / Type 12 / IK10",
          "Door: double, three-point espagnolette locking, concealed SS hinges",
          "Mount: wall",
          "Sizes: 1000x800 up to 1200x1200 mm, depth 300 to 400 mm"
        ],
        "image": "/products/nvent/ss-wall-mount-adr-double-door.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine nVent Hoffman",
        "text": "Authentic nVent Hoffman products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control has been nVent Hoffman's No.1 channel partner since 2006."
      },
      {
        "title": "Stock & Project Support",
        "text": "Ready availability and project support from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Enclosure Sizing",
        "text": "Selection, sizing and accessory support from our engineering team."
      }
    ],
    "ctaTitle": "Looking for a nVent Hoffman enclosure?",
    "ctaText": "Our team can size the enclosure, material and protection rating for your panel build."
  },
  "nvent/ss-floor-standing": {
    "brandSlug": "nvent",
    "slug": "ss-floor-standing",
    "category": "Stainless Steel Floor Standing",
    "label": "SS Floor Standing",
    "title": "Stainless Steel",
    "titleEm": "Floor Standing Enclosures",
    "tagline": "Compact and modular stainless floor-standing enclosures.",
    "intro": "nVent Hoffman is a global leader in enclosures and protection for electrical infrastructure. SSC Control, nVent Hoffman's No.1 channel partner since 2006, supplies the full range with genuine products, warranty and complete project support across Gujarat and India.",
    "heroImage": "/products/nvent/ss-floor-standing-mcss-single-door.webp",
    "seriesLabel": "Floor Standing Lineup",
    "seriesTitle": "Stainless Steel Floor Standing Series",
    "series": [
      {
        "name": "EKSS Single Door",
        "tag": "304 / 316L SS, IP66",
        "desc": "Compact one-piece single door stainless steel floor-standing enclosure with internal mounting plate.",
        "features": [
          "Grade: AISI 304L or 316L stainless steel",
          "Rating: IP66 / Type 4X / IK10",
          "Door: single, concealed SS hinges, multi-point locking",
          "Mount: floor, compact one-piece",
          "Sizes: 1400x600 up to 2000x1000 mm, depth 300 to 500 mm"
        ],
        "image": "/products/nvent/ss-floor-standing-ekss-single-door.webp"
      },
      {
        "name": "EKDS Double Door",
        "tag": "304 / 316L SS, IP55",
        "desc": "Compact double door stainless steel floor-standing enclosure for confined spaces.",
        "features": [
          "Grade: AISI 304L or 316L stainless steel",
          "Rating: IP55 / Type 12 / IK10",
          "Door: double, three-point espagnolette locking",
          "Mount: floor, compact one-piece",
          "Sizes: 1200x1200 up to 2000x1600 mm, depth 400 to 500 mm"
        ],
        "image": "/products/nvent/ss-floor-standing-ekds-double-door.webp"
      },
      {
        "name": "MCSS Single Door",
        "tag": "304 / 316L SS, IP55",
        "desc": "Modular combinable single door stainless steel floor-standing enclosure, bayable for multi-bay lineups.",
        "features": [
          "Grade: AISI 304L or 316L stainless steel",
          "Rating: IP55 / Type 12 / IK10",
          "Door: single, modular and bayable frame",
          "Mount: floor, combinable",
          "Sizes: 1800x600 up to 2200x800 mm, depth 400 to 800 mm"
        ],
        "image": "/products/nvent/ss-floor-standing-mcss-single-door.webp"
      },
      {
        "name": "MCDS Double Door",
        "tag": "304 / 316L SS, IP55",
        "desc": "Modular combinable double door stainless steel floor-standing enclosure for multi-bay lineups.",
        "features": [
          "Grade: AISI 304L or 316L stainless steel",
          "Rating: IP55 / Type 12 / IK10",
          "Door: double, modular and bayable frame",
          "Mount: floor, combinable",
          "Sizes: 1800x1000 up to 2200x1200 mm, depth 400 to 800 mm"
        ],
        "image": "/products/nvent/ss-floor-standing-mcss-single-door.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine nVent Hoffman",
        "text": "Authentic nVent Hoffman products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control has been nVent Hoffman's No.1 channel partner since 2006."
      },
      {
        "title": "Stock & Project Support",
        "text": "Ready availability and project support from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Enclosure Sizing",
        "text": "Selection, sizing and accessory support from our engineering team."
      }
    ],
    "ctaTitle": "Looking for a nVent Hoffman enclosure?",
    "ctaText": "Our team can size the enclosure, material and protection rating for your panel build."
  },
  "nvent/junction-boxes": {
    "brandSlug": "nvent",
    "slug": "junction-boxes",
    "category": "Junction Boxes",
    "label": "Field Junction Boxes",
    "title": "Terminal &",
    "titleEm": "Junction Boxes",
    "tagline": "Steel and stainless terminal boxes up to IP66.",
    "intro": "nVent Hoffman is a global leader in enclosures and protection for electrical infrastructure. SSC Control, nVent Hoffman's No.1 channel partner since 2006, supplies the full range with genuine products, warranty and complete project support across Gujarat and India.",
    "heroImage": "/products/nvent/junction-boxes-junction-boxes.webp",
    "seriesLabel": "Junction Box Lineup",
    "seriesTitle": "Terminal Box Series",
    "series": [
      {
        "name": "STB Steel Terminal Box",
        "tag": "Mild steel, IP66",
        "desc": "Folded and seam-welded mild steel terminal and junction box rated IP66 with a one-piece polyurethane gasket.",
        "features": [
          "Material: 1.2 mm mild steel, light gray powder coat",
          "Rating: IP66 / Type 4, 12 / IK08, cUL Listed",
          "Mounting: wall, plain sides for glands and knockouts",
          "Sizes: 150x150x80 up to 400x800x120 mm"
        ],
        "image": "/products/nvent/parts/stb.webp"
      },
      {
        "name": "SSTB Stainless Terminal Box",
        "tag": "Stainless, IP66 / 4X",
        "desc": "Folded and seam-welded stainless steel terminal and junction box for corrosion-prone indoor and outdoor use.",
        "features": [
          "Material: AISI 304L (1 mm body, 1.5 mm cover), 316L on request",
          "Rating: IP66 / Type 4X, 12 / IK08",
          "Mounting: wall, brushed finish, M8 earth studs",
          "Sizes: 150x150x80 up to 400x800x120 mm"
        ],
        "image": "/products/nvent/junction-boxes-sstb-stainless-terminal-box.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine nVent Hoffman",
        "text": "Authentic nVent Hoffman products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control has been nVent Hoffman's No.1 channel partner since 2006."
      },
      {
        "title": "Stock & Project Support",
        "text": "Ready availability and project support from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Enclosure Sizing",
        "text": "Selection, sizing and accessory support from our engineering team."
      }
    ],
    "ctaTitle": "Looking for a nVent Hoffman enclosure?",
    "ctaText": "Our team can size the enclosure, material and protection rating for your panel build."
  },
  "nvent/desk-panels": {
    "brandSlug": "nvent",
    "slug": "desk-panels",
    "category": "Desk Panels & Control Consoles",
    "label": "Operator Desk Panels",
    "title": "Operator",
    "titleEm": "Desks & Consoles",
    "tagline": "One-piece and combinable operator consoles for HMI.",
    "intro": "nVent Hoffman is a global leader in enclosures and protection for electrical infrastructure. SSC Control, nVent Hoffman's No.1 channel partner since 2006, supplies the full range with genuine products, warranty and complete project support across Gujarat and India.",
    "heroImage": "/products/nvent/desk-panels-desk-panels-control-consoles.webp",
    "seriesLabel": "Console Lineup",
    "seriesTitle": "Desk & Console Series",
    "series": [
      {
        "name": "MPG",
        "tag": "One-piece desk console",
        "desc": "Off-the-shelf one-piece operator desk console in mild steel with a hinged desk panel for ergonomic HMI access.",
        "features": [
          "Type: one-piece desk console",
          "Material: 1.5 mm mild steel body, 2.5 mm galvanised mounting plate",
          "Finish: RAL 7035",
          "Rating: IP66 single door, IP55 double door",
          "Sizes: 985 mm high, 400 mm deep, widths 600 to 1600 mm"
        ],
        "image": "/products/nvent/desk-panels-mpg.webp"
      },
      {
        "name": "MPC",
        "tag": "Combinable console system",
        "desc": "Combinable modular console system with interchangeable top, desk and base sections that bay together.",
        "features": [
          "Type: combinable modular console, bayable",
          "Material: 1.5 mm mild steel body and door",
          "Finish: RAL 7035",
          "Rating: IP66 single door, IP55 double door, IK10",
          "Sections: top, desk and base with integrated plinth"
        ],
        "image": "/products/nvent/desk-panels-mpc.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine nVent Hoffman",
        "text": "Authentic nVent Hoffman products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control has been nVent Hoffman's No.1 channel partner since 2006."
      },
      {
        "title": "Stock & Project Support",
        "text": "Ready availability and project support from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Enclosure Sizing",
        "text": "Selection, sizing and accessory support from our engineering team."
      }
    ],
    "ctaTitle": "Need an operator console?",
    "ctaText": "Our team can configure the desk, console and HMI layout for your workstation."
  },
  "nvent/hazardous-area": {
    "brandSlug": "nvent",
    "slug": "hazardous-area",
    "category": "Hazardous Area Enclosures, ZoneX",
    "label": "Ex Zone Enclosures",
    "title": "ZonEx",
    "titleEm": "Hazardous Area Enclosures",
    "tagline": "ATEX and IECEx enclosures for Zone 1, 2, 21 and 22.",
    "intro": "nVent Hoffman is a global leader in enclosures and protection for electrical infrastructure. SSC Control, nVent Hoffman's No.1 channel partner since 2006, supplies the full range with genuine products, warranty and complete project support across Gujarat and India.",
    "heroImage": "/products/nvent/hazardous-area-zonex-atex-stainless.webp",
    "seriesLabel": "ZonEx Lineup",
    "seriesTitle": "Hazardous Area Series",
    "series": [
      {
        "name": "ZonEx EXE Stainless",
        "tag": "316 SS, ATEX Zone 1/2",
        "desc": "Type 316 stainless steel ZonEx wall-mount enclosure with single gland plate for hazardous-area terminations.",
        "features": [
          "Material: Type 316 stainless steel",
          "Certification: ATEX / IECEx",
          "Zones: 1 / 2",
          "Protection: Ex e increased safety",
          "Rating: IP66 / Type 4X"
        ],
        "image": "/products/nvent/hazardous-area-zonex-exe-stainless.webp"
      },
      {
        "name": "ZonEx ATEX Stainless",
        "tag": "316 SS, ATEX Zone 1/2",
        "desc": "Type 316 stainless steel ZonEx enclosure with one or three gland plates and lift-off hinged covers.",
        "features": [
          "Material: Type 316 stainless steel",
          "Certification: ATEX / IECEx",
          "Zones: 1 / 2",
          "Protection: Ex e increased safety",
          "Rating: IP66 / Type 4, 4X, 12"
        ],
        "image": "/products/nvent/hazardous-area-zonex-atex-stainless.webp"
      },
      {
        "name": "ZonEx GRP Non-Metallic",
        "tag": "GRP, ATEX Zone 1/2",
        "desc": "Compression-moulded fibreglass-reinforced polyester terminal enclosure resisting corrosive contaminants.",
        "features": [
          "Material: GRP, fibreglass-reinforced polyester",
          "Certification: ATEX / IECEx",
          "Zones: 1 / 2",
          "Protection: Ex e increased safety",
          "Rating: IP66"
        ],
        "image": "/products/nvent/hazardous-area-zonex-grp-non-metallic.webp"
      },
      {
        "name": "ZonEx SA Aluminium",
        "tag": "Aluminium, Zone 1/2/21/22",
        "desc": "Low-copper aluminium alloy ZonEx enclosure with epoxy coating, rated for both gas and dust zones.",
        "features": [
          "Material: low-copper aluminium alloy, epoxy coated",
          "Certification: ATEX / IECEx",
          "Zones: 1 / 2 / 21 / 22",
          "Protection: Ex e increased safety",
          "Rating: IP66"
        ],
        "image": "/products/nvent/hazardous-area-zonex-sa-aluminium.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine nVent Hoffman",
        "text": "Authentic nVent Hoffman products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control has been nVent Hoffman's No.1 channel partner since 2006."
      },
      {
        "title": "Stock & Project Support",
        "text": "Ready availability and project support from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Enclosure Sizing",
        "text": "Selection, sizing and accessory support from our engineering team."
      }
    ],
    "ctaTitle": "Need a hazardous-area enclosure?",
    "ctaText": "Our team can match material, certification and zone rating to your Ex application."
  },
  "nvent/industrial-pc": {
    "brandSlug": "nvent",
    "slug": "industrial-pc",
    "category": "Industrial Computer Enclosures",
    "label": "MS Industrial PC Enclosures",
    "title": "Industrial",
    "titleEm": "Computer Enclosures",
    "tagline": "Mild steel enclosures for industrial PCs and HMI.",
    "intro": "nVent Hoffman is a global leader in enclosures and protection for electrical infrastructure. SSC Control, nVent Hoffman's No.1 channel partner since 2006, supplies the full range with genuine products, warranty and complete project support across Gujarat and India.",
    "heroImage": "/products/nvent/industrial-pc-mcm-computer-workstation.webp",
    "seriesLabel": "Computer Enclosure Lineup",
    "seriesTitle": "Industrial PC Series",
    "series": [
      {
        "name": "MCM Computer Workstation",
        "tag": "Mild steel, IP44",
        "desc": "Mild steel floor-standing industrial computer enclosure with integrated accessories and a glazed monitor viewing door.",
        "features": [
          "Type: industrial computer / workstation enclosure",
          "Material: mild steel, RAL 7035 structured powder coat",
          "Rating: IP44, safety-glass viewing door",
          "Features: PC, keyboard and monitor provisions, glazed top door for 14 to 21 inch monitors",
          "Mount: floor-standing single bay"
        ],
        "image": "/products/nvent/industrial-pc-mcm-computer-workstation.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine nVent Hoffman",
        "text": "Authentic nVent Hoffman products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control has been nVent Hoffman's No.1 channel partner since 2006."
      },
      {
        "title": "Stock & Project Support",
        "text": "Ready availability and project support from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Enclosure Sizing",
        "text": "Selection, sizing and accessory support from our engineering team."
      }
    ],
    "ctaTitle": "Need an industrial PC enclosure?",
    "ctaText": "Our team can specify the computer enclosure, monitor window and cooling for your setup."
  },
  "nvent/panel-accessories": {
    "brandSlug": "nvent",
    "slug": "panel-accessories",
    "category": "Panel Accessories",
    "label": "Panel Accessories",
    "title": "Panel",
    "titleEm": "Accessories & Hardware",
    "tagline": "Climate, lighting, locks, hinges and panel hardware.",
    "intro": "nVent Hoffman is a global leader in enclosures and protection for electrical infrastructure. SSC Control, nVent Hoffman's No.1 channel partner since 2006, supplies the full range with genuine products, warranty and complete project support across Gujarat and India.",
    "heroImage": "/products/nvent/panel-accessories-enclosure-handles.webp",
    "seriesLabel": "Accessory Range",
    "seriesTitle": "Panel Accessories & Hardware",
    "series": [
      {"name": "Enclosure Handles", "tag": "Door handles", "desc": "Door handles and locking swing handles for enclosure doors, including padlockable and comfort grip designs.", "features": ["Swing and lever handles", "Locking and padlockable options", "Comfort grip designs"], "image": "/products/nvent/panel-accessories-enclosure-handles.webp"},
      {"name": "Enclosure Lighting", "tag": "LED lights", "desc": "LED enclosure lights that illuminate panels, with switch and motion sensor options and tool free mounting.", "features": ["LED interior lights", "Switch or motion sensor", "Tool free mounting"], "image": "/products/nvent/panel-accessories-enclosure-lighting.webp"},
      {"name": "Enclosure Climate Control Accessories", "tag": "Thermal management", "desc": "Climate control accessories including filter fans, heaters, thermostats and heat exchangers for enclosure cooling and heating.", "features": ["Filter fans and heaters", "Thermostats and hygrostats", "Heat exchangers and filters"], "image": "/products/nvent/panel-accessories-enclosure-climate-control-accessories.webp"},
      {"name": "Filter Fans", "tag": "Forced ventilation", "desc": "Filter fans and exhaust filters that push filtered air through the enclosure to remove internal heat.", "features": ["Forced air ventilation", "Exhaust filters and filter mats", "IP54 and IP55 options"], "image": "/products/nvent/panel-accessories-filter-fans.webp"},
      {"name": "Thermostats & Hygrostats", "tag": "Climate control", "desc": "Thermostats and hygrostats such as the ETF300 that switch heaters and fans to manage enclosure temperature and humidity.", "features": ["Electronic thermostat and hygrostat", "Switches fans, heaters or alarms", "DIN rail mounting"], "image": ""},
      {"name": "Enclosure Mounting", "tag": "Mounting kits", "desc": "Mounting accessories for wall, pole and floor installation of enclosures, including brackets, feet and stands.", "features": ["Wall and pole mounting", "Brackets and feet", "Floor stands"], "image": "/products/nvent/panel-accessories-enclosure-mounting.webp"},
      {"name": "Enclosure Plates", "tag": "Mounting plates", "desc": "Mounting and gland plates for component mounting and cable entry, in steel and stainless steel.", "features": ["Mounting and gland plates", "Pre punched options", "Steel and stainless"], "image": "/products/nvent/panel-accessories-enclosure-plates.webp"},
      {"name": "Cover Plates", "tag": "Sealing plates", "desc": "Blank and gland cover plates that seal unused openings and finish the enclosure.", "features": ["Blank and gland covers", "Seal unused openings", "Steel and stainless options"], "image": "/products/nvent/panel-accessories-cover-plates.webp"},
      {"name": "Enclosure Electrical Hardware", "tag": "Earthing & fixings", "desc": "Electrical hardware for earthing, bonding and internal wiring fixings inside the enclosure.", "features": ["Earthing and bonding parts", "Electrical fixings", "Internal wiring hardware"], "image": "/products/nvent/panel-accessories-enclosure-electrical-hardware.webp"},
      {"name": "Enclosure Fixing Hardware", "tag": "Fasteners", "desc": "Fixing hardware including screws, nuts, fasteners and assembly components for enclosures.", "features": ["Screws, nuts and fasteners", "Mounting hardware", "Assembly components"], "image": "/products/nvent/panel-accessories-enclosure-fixing-hardware.webp"},
      {"name": "Grid Straps", "tag": "Component fixing", "desc": "Grid straps for fixing cables and components and for flexible internal routing.", "features": ["Component grid straps", "Cable and part fixing", "Flexible routing"], "image": "/products/nvent/panel-accessories-grid-straps.webp"},
      {"name": "Inserts", "tag": "Inserts", "desc": "Threaded, snap and cable inserts with sealing options for enclosure walls and plates.", "features": ["Threaded and snap inserts", "Cable and gland inserts", "Sealing options"], "image": "/products/nvent/panel-accessories-inserts.webp"},
      {"name": "Enclosure Accessories", "tag": "General parts", "desc": "General enclosure accessories and internal fittings across a wide range of options.", "features": ["General enclosure parts", "Internal fittings", "Wide range of options"], "image": "/products/nvent/panel-accessories-enclosure-accessories.webp"},
      {"name": "Enclosure Drawers", "tag": "Storage", "desc": "Pull out drawers for documents and tools that mount inside the enclosure.", "features": ["Pull out storage drawers", "For documents and tools", "Mounts inside enclosures"], "image": "/products/nvent/panel-accessories-enclosure-drawers.webp"},
      {"name": "Enclosure Lifting Devices", "tag": "Lifting", "desc": "Eyebolts and lifting brackets for safe handling and installation of enclosures.", "features": ["Eyebolts and lifting brackets", "Safe enclosure handling", "High load rated"], "image": "/products/nvent/panel-accessories-enclosure-lifting-devices.webp"},
      {"name": "Caster Kits", "tag": "Mobility", "desc": "Caster kits that add swivel and fixed wheels for moving enclosures, with load rated wheels.", "features": ["Swivel and fixed casters", "Mobility for enclosures", "Load rated wheels"], "image": "/products/nvent/panel-accessories-caster-kits.webp"},
      {"name": "Plinth Bases", "tag": "Plinth bases", "desc": "Plinth bases that raise floor standing enclosures and provide cable entry access at the base.", "features": ["Enclosure plinth bases", "Raise floor standing units", "Cable entry access"], "image": "/products/nvent/panel-accessories-plinth-bases.webp"},
      {"name": "Enclosure Paint", "tag": "Touch up paint", "desc": "Touch up paint in RAL matched finishes for corrosion protection and repair of enclosures.", "features": ["Touch up paint", "RAL matched finishes", "Corrosion protection"], "image": "/products/nvent/panel-accessories-enclosure-paint.webp"}
    ],
    "highlights": [
      {
        "title": "Genuine nVent Hoffman",
        "text": "Authentic nVent Hoffman products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control has been nVent Hoffman's No.1 channel partner since 2006."
      },
      {
        "title": "Stock & Project Support",
        "text": "Ready availability and project support from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Enclosure Sizing",
        "text": "Selection, sizing and accessory support from our engineering team."
      }
    ],
    "ctaTitle": "Need panel accessories?",
    "ctaText": "Our team can specify climate control, lighting, locks, hinges and hardware to match your enclosure build."
  },
  "secure/digital-panel-meters": {
    "brandSlug": "secure",
    "slug": "digital-panel-meters",
    "category": "Digital Panel Meters",
    "label": "DPM Series",
    "title": "Digital",
    "titleEm": "Panel Meters",
    "tagline": "LED and LCD meters that show one value clearly on the panel door.",
    "intro": "DPM meters show voltage, current, frequency, power, power factor or energy. Choose by what you want to read, then by the front size and display. CT and PT ratios are set at site.",
    "heroImage": "/products/secure/models/dpm-led.webp",
    "seriesLabel": "Range",
    "seriesTitle": "DPM meters",
    "series": [
      {
        "name": "LED, single phase",
        "tag": "96 x 96 and 96 x 48 mm",
        "desc": "Bright LED meters for one AC or DC value.",
        "features": [
          "Measures: AC or DC voltage and current, frequency, power",
          "Front: 96 x 96 or 96 x 48 mm",
          "Accuracy: 0.5, 0.2 for DC, 0.1 for frequency"
        ],
        "image": "/products/secure/models/dpm-led.webp",
        "family": "LED single phase"
      },
      {
        "name": "LED, three phase",
        "tag": "96 x 96 and 96 x 48 mm",
        "desc": "Three phase LED meters, including one for energy with Modbus.",
        "features": [
          "Measures: voltage, current, power, power factor, VAr, energy",
          "Front: 96 x 96 or 96 x 48 mm",
          "Accuracy: 0.5, 1.0 for energy"
        ],
        "image": "/products/secure/models/dpm-led.webp",
        "family": "LED three phase"
      },
      {
        "name": "LCD, single phase",
        "tag": "96 x 96, 72 x 72 and 96 x 48 mm",
        "desc": "Backlit LCD meters with a bar graph.",
        "features": [
          "Measures: voltage, current, power, frequency",
          "Front: 96 x 96, 72 x 72 or 96 x 48 mm",
          "Accuracy: 0.5, 0.1 for frequency"
        ],
        "image": "/products/secure/models/dpm-lcd.webp",
        "family": "LCD single phase"
      },
      {
        "name": "LCD, three phase",
        "tag": "96 x 96 mm",
        "desc": "Three lines on one LCD, with a bar graph.",
        "features": [
          "Measures: voltage, current, power, power factor, VAr",
          "Front: 96 x 96 mm",
          "Accuracy: 0.5"
        ],
        "image": "/products/secure/models/dpm-lcd.webp",
        "family": "LCD three phase"
      }
    ],
    "highlights": [
      {
        "title": "Meter and CT together",
        "text": "We match the CT ratio, class and burden to the meter, so the readings are right."
      },
      {
        "title": "Data to your SCADA",
        "text": "Our engineers can bring the readings into your PLC or SCADA system."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us what you want to know about your energy, and we suggest where to measure."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need a panel meter?",
    "ctaText": "Tell us what you want to read and the space on the door. Our engineers will suggest the meter."
  },
  "secure/multifunction-meters": {
    "brandSlug": "secure",
    "slug": "multifunction-meters",
    "category": "Multifunction Meters",
    "label": "Elite 100, 300 and 440",
    "title": "Multifunction",
    "titleEm": "Meters",
    "tagline": "One 96 x 96 mm meter for voltage, current, power, demand and energy.",
    "intro": "A multifunction meter replaces a row of single meters and can send its readings to a PLC or SCADA system. Choose by accuracy class, by the energy values you need and by communication.",
    "heroImage": "/products/secure/models/elite-100.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Elite meters",
    "series": [
      {
        "name": "Elite 100",
        "tag": "LED, class 1.0",
        "desc": "Four line LED multifunction meters for everyday feeder metering.",
        "features": [
          "Display: LED, 4 lines",
          "Accuracy: class 1.0",
          "Communication: Modbus, pulse or alarm, by model",
          "Front: 96 x 96 mm"
        ],
        "image": "/products/secure/models/elite-100.webp",
        "family": "Elite 100"
      },
      {
        "name": "Elite 300",
        "tag": "LCD, class 1.0 or 0.5s",
        "desc": "LCD multifunction meters, with class 0.5s for closer energy figures.",
        "features": [
          "Display: LCD, 4 lines",
          "Accuracy: class 1.0 or 0.5s",
          "Communication: Modbus, pulse or alarm, by model",
          "Front: 96 x 96 mm"
        ],
        "image": "/products/secure/models/elite-300.webp",
        "family": "Elite 300"
      },
      {
        "name": "Elite 440",
        "tag": "LCD, class 0.5s or 0.2s",
        "desc": "Meters with Modbus as standard and plug in modules for Ethernet and I/O. Includes the Maxchek 400 demand controller.",
        "features": [
          "Display: backlit LCD, 4 lines",
          "Accuracy: class 0.5s or 0.2s",
          "Communication: RS-485 Modbus, Ethernet module",
          "Front: 96 x 96 mm"
        ],
        "image": "/products/secure/models/elite-440.webp",
        "family": "Elite 440"
      }
    ],
    "highlights": [
      {
        "title": "Meter and CT together",
        "text": "We match the CT ratio, class and burden to the meter, so the readings are right."
      },
      {
        "title": "Data to your SCADA",
        "text": "Our engineers can bring the readings into your PLC or SCADA system."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us what you want to know about your energy, and we suggest where to measure."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need a multifunction meter?",
    "ctaText": "Tell us the number of feeders and where the readings should go. Our engineers will suggest the meters and CTs."
  },
  "secure/power-quality-meters": {
    "brandSlug": "secure",
    "slug": "power-quality-meters",
    "category": "Power Quality Meters",
    "label": "Elite 500",
    "title": "Power Quality",
    "titleEm": "Meters",
    "tagline": "Elite 500 meters with harmonics, power quality values and network modules.",
    "intro": "Elite 500 shows individual harmonics and, in two versions, power quality events such as sag and swell. It works with conventional CTs or with Rogowski coils, which fit around a busbar without taking it apart.",
    "heroImage": "/products/secure/models/elite-500.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Elite 500 meters",
    "series": [
      {
        "name": "Elite 500 for CTs",
        "tag": "Class 0.5s or 0.2s",
        "desc": "For conventional CTs, in four software versions.",
        "features": [
          "Accuracy: class 0.5s or 0.2s",
          "Current: 10 mA to 6 A from the CT",
          "Harmonics: up to the 15th or 31st",
          "Communication: Modbus RTU, modules for other networks"
        ],
        "image": "/products/secure/models/elite-500.webp",
        "family": "For conventional CTs"
      },
      {
        "name": "Elite 500 with Rogowski coils",
        "tag": "1000 or 4000 A",
        "desc": "Supplied with three Rogowski coils, 70 to 200 mm in diameter.",
        "features": [
          "Accuracy: class 0.5s",
          "Current: 1000 or 4000 A coils",
          "Harmonics: up to the 15th or 31st",
          "Communication: Modbus RTU, modules for other networks"
        ],
        "image": "/products/secure/models/elite-500.webp",
        "family": "With Rogowski coils"
      }
    ],
    "highlights": [
      {
        "title": "Meter and CT together",
        "text": "We match the CT ratio, class and burden to the meter, so the readings are right."
      },
      {
        "title": "Data to your SCADA",
        "text": "Our engineers can bring the readings into your PLC or SCADA system."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us what you want to know about your energy, and we suggest where to measure."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need to find a power quality problem?",
    "ctaText": "Tell us what goes wrong and where. Our engineers will suggest what to measure and for how long."
  },
  "secure/transducers": {
    "brandSlug": "secure",
    "slug": "transducers",
    "category": "Transducers",
    "label": "PT1 and PT3",
    "title": "Electrical",
    "titleEm": "Transducers",
    "tagline": "Turn voltage, current and power into mA or V signals.",
    "intro": "A transducer gives a PLC, indicator or recorder a standard signal from an electrical value. PT1 is for single phase and DC, PT3 for three phase. The outputs are isolated from the input and do not depend on the load.",
    "heroImage": "/products/secure/models/transducers.webp",
    "seriesLabel": "Range",
    "seriesTitle": "PT transducers",
    "series": [
      {
        "name": "PT1",
        "tag": "Single phase and DC",
        "desc": "Two outputs, for AC and DC voltage and current, frequency, power or resistance.",
        "features": [
          "Outputs: 2",
          "Accuracy: class 0.5 or 0.2",
          "Supply: high, low or self powered",
          "Setup: Micro USB"
        ],
        "image": "/products/secure/models/transducers.webp",
        "family": "PT1 single phase"
      },
      {
        "name": "PT3",
        "tag": "Three phase",
        "desc": "Two or four outputs, for voltage, current, power, reactive power or power factor.",
        "features": [
          "Outputs: 2 or 4",
          "Accuracy: class 0.5 or 0.2",
          "Supply: high or low",
          "Setup: Micro USB"
        ],
        "image": "/products/secure/models/transducers.webp",
        "family": "PT3 three phase"
      }
    ],
    "highlights": [
      {
        "title": "Meter and CT together",
        "text": "We match the CT ratio, class and burden to the meter, so the readings are right."
      },
      {
        "title": "Data to your SCADA",
        "text": "Our engineers can bring the readings into your PLC or SCADA system."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us what you want to know about your energy, and we suggest where to measure."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need a transducer?",
    "ctaText": "Tell us the value and the PLC input. Our engineers will work out the ordering code.",
    "finderNote": "An X in a code stands for the supply or output you choose."
  },
  "secure/current-transformers": {
    "brandSlug": "secure",
    "slug": "current-transformers",
    "category": "Current Transformers",
    "label": "MCT Series",
    "title": "Low Voltage",
    "titleEm": "Current Transformers",
    "tagline": "CTs from 30 to 4000 A for panel meters and energy meters.",
    "intro": "A CT brings a large current down to 5 A for the meter. Choose the opening that fits the cable or busbar, then the ratio, accuracy class and burden. System voltage is up to 720 V.",
    "heroImage": "/products/secure/models/mct-current-transformers.webp",
    "seriesLabel": "Range",
    "seriesTitle": "CT sizes",
    "series": [
      {
        "name": "MCT45-14(40)",
        "tag": "14 mm opening",
        "desc": "For currents from 30 to 300 A.",
        "features": [
          "Primary: 30 to 300 A",
          "Class: 0.5 or 1.0",
          "Length: 45 mm",
          "Depth: 40 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct45-14-40",
        "family": "MCT45-14(40)"
      },
      {
        "name": "MCT45-21(40)",
        "tag": "21 mm opening",
        "desc": "For currents from 50 to 400 A.",
        "features": [
          "Primary: 50 to 400 A",
          "Class: 0.5 or 1.0",
          "Length: 45 mm",
          "Depth: 40 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct45-21-40",
        "family": "MCT45-21(40)"
      },
      {
        "name": "MCT50-21(30)",
        "tag": "21 mm opening",
        "desc": "For currents from 50 to 400 A.",
        "features": [
          "Primary: 50 to 400 A",
          "Class: 0.5 or 1.0",
          "Length: 50 mm",
          "Depth: 30 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct50-21-30",
        "family": "MCT50-21(30)"
      },
      {
        "name": "MCT50-30(30)",
        "tag": "30 mm opening",
        "desc": "For currents from 75 to 600 A.",
        "features": [
          "Primary: 75 to 600 A",
          "Class: 0.5 or 1.0",
          "Length: 50 mm",
          "Depth: 30 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct50-30-30",
        "family": "MCT50-30(30)"
      },
      {
        "name": "MCT62-30(40)",
        "tag": "30 mm opening",
        "desc": "For currents from 50 to 800 A.",
        "features": [
          "Primary: 50 to 800 A",
          "Class: 0.2s, 0.2, 0.5 or 1.0",
          "Length: 62 mm",
          "Depth: 40 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct62-30-40",
        "family": "MCT62-30(40)"
      },
      {
        "name": "MCT62-40(40)",
        "tag": "40 mm opening",
        "desc": "For currents from 100 to 800 A.",
        "features": [
          "Primary: 100 to 800 A",
          "Class: 0.2s, 0.2, 0.5 or 1.0",
          "Length: 62 mm",
          "Depth: 40 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct62-40-40",
        "family": "MCT62-40(40)"
      },
      {
        "name": "MCT74-30(45)",
        "tag": "30 mm opening",
        "desc": "For currents from 40 to 800 A.",
        "features": [
          "Primary: 40 to 800 A",
          "Class: 0.2s, 0.2, 0.5 or 1.0",
          "Length: 74 mm",
          "Depth: 45 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct74-30-45",
        "family": "MCT74-30(45)"
      },
      {
        "name": "MCT74-40(45)",
        "tag": "40 mm opening",
        "desc": "For currents from 40 to 1000 A.",
        "features": [
          "Primary: 40 to 1000 A",
          "Class: 0.2s, 0.2, 0.5 or 1.0",
          "Length: 74 mm",
          "Depth: 45 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct74-40-45",
        "family": "MCT74-40(45)"
      },
      {
        "name": "MCT86-60(45)",
        "tag": "60 mm opening",
        "desc": "For currents from 100 to 1600 A.",
        "features": [
          "Primary: 100 to 1600 A",
          "Class: 0.2s, 0.2, 0.5 or 1.0",
          "Length: 86 mm",
          "Depth: 45 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct86-60-45",
        "family": "MCT86-60(45)"
      },
      {
        "name": "MCT104-80(45)",
        "tag": "80 mm opening",
        "desc": "For currents from 200 to 2000 A.",
        "features": [
          "Primary: 200 to 2000 A",
          "Class: 0.2s, 0.2, 0.5 or 1.0",
          "Length: 104 mm",
          "Depth: 45 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct104-80-45",
        "family": "MCT104-80(45)"
      },
      {
        "name": "MCT140-100H(45)",
        "tag": "100 mm opening",
        "desc": "For currents from 200 to 4000 A.",
        "features": [
          "Primary: 200 to 4000 A",
          "Class: 0.2s, 0.2, 0.5 or 1.0",
          "Length: 140 mm",
          "Depth: 45 mm"
        ],
        "image": "/products/secure/models/mct-current-transformers.webp",
        "item": "mct140-100h-45",
        "family": "MCT140-100H(45)"
      },
      {
        "name": "Ring type CTs",
        "tag": "Round opening",
        "desc": "Round CTs in a plastic casing, in sizes from 75-30 to 175-130. Tell us the ratio, class and burden, and we will confirm the code.",
        "features": [
          "Casing: plastic",
          "Secondary: 5 A"
        ],
        "image": "/products/secure/models/ring-current-transformers.webp",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Meter and CT together",
        "text": "We match the CT ratio, class and burden to the meter, so the readings are right."
      },
      {
        "title": "Data to your SCADA",
        "text": "Our engineers can bring the readings into your PLC or SCADA system."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us what you want to know about your energy, and we suggest where to measure."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need a CT?",
    "ctaText": "Tell us the load current, the cable or busbar size and the meter. Our engineers will match the CT.",
    "finderNote": "Ratios are for a 5 A secondary. Ask us for 1 A."
  },
  "secure/analogue-meters": {
    "brandSlug": "secure",
    "slug": "analogue-meters",
    "category": "Analogue Panel Meters",
    "label": "Moving Iron and Moving Coil",
    "title": "Analogue",
    "titleEm": "Panel Meters",
    "tagline": "Pointer meters that show a trend at a glance.",
    "intro": "A pointer makes a change easy to see from across the room. These meters come with a 90° or 240° scale in 48, 72 and 96 mm fronts. Tell us the range and the scale you want.",
    "heroImage": "/products/secure/models/analogue-meters.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Analogue meters",
    "series": [
      {
        "name": "Moving iron AC, IQ",
        "tag": "Voltage and current",
        "desc": "AC voltmeters and ammeters, direct or from a CT or PT.",
        "features": [
          "Scale: 90°",
          "Front: 48, 72 or 96 mm",
          "Range: 6 to 800 V, 250 mA to 60 A, or CT operated",
          "Accuracy: class 1.5"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      },
      {
        "name": "Moving coil DC, CQ",
        "tag": "Voltage and current",
        "desc": "DC voltmeters and ammeters, including 4 to 20 mA.",
        "features": [
          "Scale: 90°",
          "Front: 48, 72 or 96 mm",
          "Range: 60 mV to 600 V, 15 µA to 600 mA",
          "Accuracy: class 1.5, 2.5 for µA"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      },
      {
        "name": "Moving coil with rectifier, CQR",
        "tag": "AC voltage and current",
        "desc": "For small AC signals, and AC voltage.",
        "features": [
          "Scale: 90°",
          "Front: 48, 72 or 96 mm",
          "Range: 6 to 600 V, 1 mA to 10 A",
          "Accuracy: class 1.5"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      },
      {
        "name": "Long scale DC, CL",
        "tag": "Voltage and current",
        "desc": "DC meters with a long circular scale that is easier to read.",
        "features": [
          "Scale: 240°",
          "Front: 48, 72 or 96 mm",
          "Range: 60 mV to 600 V, 500 µA to 25 A",
          "Accuracy: class 1.5"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      },
      {
        "name": "Long scale AC, CLR",
        "tag": "Voltage and current",
        "desc": "AC meters with a rectifier and a long circular scale.",
        "features": [
          "Scale: 240°",
          "Front: 48, 72 or 96 mm",
          "Range: 6 to 600 V, 1 mA to 6 A, or CT operated",
          "Accuracy: class 1.5"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      },
      {
        "name": "Frequency, FQ and FL",
        "tag": "Hz",
        "desc": "Frequency meters for mains and generator panels.",
        "features": [
          "Scale: 90° or 240°",
          "Front: 48, 72 or 96 mm, 240° in 96 mm only",
          "Range: 46 to 54 Hz or 56 to 64 Hz",
          "Accuracy: class 1.5"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      },
      {
        "name": "Power factor, PFQ and PFL",
        "tag": "Cos φ",
        "desc": "Power factor meters for balanced loads.",
        "features": [
          "Scale: 90° or 240°",
          "Front: 96 mm",
          "Range: 0.5 lead to 0.5 lag",
          "Accuracy: class 1.5"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      },
      {
        "name": "Active power, PQ and PL",
        "tag": "Watts",
        "desc": "For single phase and three phase loads, balanced or unbalanced.",
        "features": [
          "Scale: 90° or 240°",
          "Front: 96 mm",
          "Range: To suit the CT and PT",
          "Accuracy: class 1.5"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      },
      {
        "name": "Reactive power, QQ and QL",
        "tag": "VAr",
        "desc": "For three phase loads, balanced or unbalanced.",
        "features": [
          "Scale: 90° or 240°",
          "Front: 96 mm",
          "Range: To suit the CT and PT",
          "Accuracy: class 1.5"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      },
      {
        "name": "Maximum demand, QB and IQB",
        "tag": "Current",
        "desc": "Ammeters that hold the highest 15 minute demand. IQB also shows the present current.",
        "features": [
          "Scale: 90°",
          "Front: 48, 72 or 96 mm",
          "Range: 1 A or 5 A CT operated",
          "Accuracy: class 3 for demand, 1.5 for current"
        ],
        "image": "/products/secure/models/analogue-meters.webp"
      }
    ],
    "highlights": [
      {
        "title": "Meter and CT together",
        "text": "We match the CT ratio, class and burden to the meter, so the readings are right."
      },
      {
        "title": "Data to your SCADA",
        "text": "Our engineers can bring the readings into your PLC or SCADA system."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us what you want to know about your energy, and we suggest where to measure."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need an analogue meter?",
    "ctaText": "Tell us the range, the scale and the front size. Our engineers will confirm the model."
  },
  "secure/position-indicators": {
    "brandSlug": "secure",
    "slug": "position-indicators",
    "category": "Position Indicators",
    "label": "PI Series",
    "title": "Position",
    "titleEm": "Indicators",
    "tagline": "Show open and closed at a glance on a mimic panel.",
    "intro": "A semaphore indicator turns a disc to show whether a breaker or isolator is open or closed. Choose the front size, the disc and the control voltage.",
    "heroImage": "/products/secure/models/position-indicators.webp",
    "seriesLabel": "Range",
    "seriesTitle": "PI indicators",
    "series": [
      {
        "name": "PI24",
        "tag": "24 x 24 mm, square",
        "desc": "Semaphore indicator, 24 x 24 mm, square.",
        "features": [
          "Front: 24 x 24 mm, square",
          "Disc: bar",
          "Voltage: 24 to 230 V AC or DC",
          "Protection: IP54"
        ],
        "image": "/products/secure/models/position-indicators.webp",
        "item": "pi24",
        "family": false
      },
      {
        "name": "PI25",
        "tag": "25 x 25 mm, square",
        "desc": "Semaphore indicator, 25 x 25 mm, square.",
        "features": [
          "Front: 25 x 25 mm, square",
          "Disc: bar or disconnector",
          "Voltage: 24 to 230 V AC or DC",
          "Protection: IP54"
        ],
        "image": "/products/secure/models/position-indicators.webp",
        "item": "pi25",
        "family": false
      },
      {
        "name": "PI29",
        "tag": "29 mm, round",
        "desc": "Semaphore indicator, 29 mm, round.",
        "features": [
          "Front: 29 mm, round",
          "Voltage: 24 to 230 V AC or DC",
          "Protection: IP54"
        ],
        "image": "/products/secure/models/position-indicators.webp",
        "item": "pi29",
        "family": false
      },
      {
        "name": "PI36",
        "tag": "36 x 36 mm, square",
        "desc": "Semaphore indicator, 36 x 36 mm, square.",
        "features": [
          "Front: 36 x 36 mm, square",
          "Disc: bar or disconnector",
          "Voltage: 24 to 230 V AC or DC",
          "Protection: IP54"
        ],
        "image": "/products/secure/models/position-indicators.webp",
        "item": "pi36",
        "family": false
      },
      {
        "name": "PI39",
        "tag": "39 mm, round",
        "desc": "Semaphore indicator, 39 mm, round.",
        "features": [
          "Front: 39 mm, round",
          "Voltage: 24 to 230 V AC or DC",
          "Protection: IP54"
        ],
        "image": "/products/secure/models/position-indicators.webp",
        "item": "pi39",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Meter and CT together",
        "text": "We match the CT ratio, class and burden to the meter, so the readings are right."
      },
      {
        "title": "Data to your SCADA",
        "text": "Our engineers can bring the readings into your PLC or SCADA system."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us what you want to know about your energy, and we suggest where to measure."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need position indicators?",
    "ctaText": "Tell us the control voltage and the mimic colours. Our engineers will confirm the version."
  },
  "unison/single-phase-ssr": {
    "brandSlug": "unison",
    "slug": "single-phase-ssr",
    "category": "Single Phase Solid State Relays",
    "label": "Model 901, 803, 101 and 108",
    "title": "Single Phase",
    "titleEm": "Solid State Relays",
    "tagline": "Relays from 3 A to 200 A with no moving contacts, for heaters and other AC loads.",
    "intro": "A solid state relay switches a heater thousands of times a day without wearing out. Choose by load current and voltage, then by the control signal, then match the heatsink. SSC Control is an authorised Unison partner.",
    "heroImage": "/products/unison/models/ssr-901-dc.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Unison single phase relays",
    "series": [
      {
        "name": "Model 901",
        "tag": "25 to 200 A",
        "desc": "The standard panel relay, with DC or AC control and a random turn on version.",
        "features": [
          "Current: 25 to 200 A",
          "Output: 24 to 480 or 600 V AC",
          "Input: 4 to 32 V DC or 100 to 280 V AC",
          "Switching: zero cross or random"
        ],
        "image": "/products/unison/models/ssr-901-dc.webp",
        "family": "Model 901"
      },
      {
        "name": "Model 803",
        "tag": "25 to 200 A",
        "desc": "A slim relay for panels with many heater zones, also in a UL version.",
        "features": [
          "Current: 25 to 200 A",
          "Output: 24 to 480, 550 or 580 V AC",
          "Input: 4 to 32 V DC or 20 to 260 V AC",
          "Switching: zero cross"
        ],
        "image": "/products/unison/models/ssr-803-ul.webp",
        "family": "Model 803"
      },
      {
        "name": "Model 101",
        "tag": "25 to 50 A",
        "desc": "A compact relay for everyday heater loads, with a random turn on version.",
        "features": [
          "Current: 25 to 50 A",
          "Output: 24 to 480 or 600 V AC",
          "Input: 4 to 32 V DC",
          "Switching: zero cross or random"
        ],
        "image": "/products/unison/models/ssr-101.webp",
        "family": "Model 101"
      },
      {
        "name": "Model 108",
        "tag": "25 and 40 A",
        "desc": "A smaller body with a 3 mm aluminium base plate.",
        "features": [
          "Current: 25 or 40 A",
          "Output: 24 to 480 or 600 V AC",
          "Input: 4 to 32 V DC",
          "Switching: zero cross"
        ],
        "image": "/products/unison/models/ssr-108.webp",
        "family": "Model 108"
      },
      {
        "name": "PCB and slim relays",
        "tag": "3 to 8 A",
        "desc": "Small relays for circuit boards and sockets: Models 802, 806, 807, 703 and 704.",
        "features": [
          "Current: 3 to 8 A",
          "Output: 24 to 330 or 480 V AC",
          "Input: 3 or 4 to 32 V DC",
          "Switching: zero cross"
        ],
        "image": "/products/unison/models/ssr-806.webp",
        "family": "PCB relays"
      },
      {
        "name": "Fault detection relays",
        "tag": "40 to 90 A",
        "desc": "Model 901 and 803 relays with an isolated alarm output for the PLC.",
        "features": [
          "Current: 40 to 90 A",
          "Output: 24 to 600 or 80 to 580 V AC",
          "Input: 4 to 32 V DC",
          "Switching: zero cross"
        ],
        "image": "/products/unison/models/ssr-901-fault-detection.webp",
        "family": "Fault detection relays"
      }
    ],
    "highlights": [
      {
        "title": "Relay and heatsink together",
        "text": "We match the relay, the heatsink and the fuse to your load, so the panel runs cool."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us the load and the control signal. Our engineers will suggest the right type."
      },
      {
        "title": "Genuine Unison",
        "text": "As an authorised Unison partner, we supply genuine products with warranty."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need a single phase relay?",
    "ctaText": "Tell us the load, its voltage and current, and the control signal. Our engineers will match the relay and the heatsink.",
    "finderNote": "Currents are at 20 °C and need a matching heatsink."
  },
  "unison/dual-phase-ssr": {
    "brandSlug": "unison",
    "slug": "dual-phase-ssr",
    "category": "Dual Solid State Relays",
    "label": "Model 102",
    "title": "Dual",
    "titleEm": "Solid State Relays",
    "tagline": "Two relays in one body, for two loads or two phases.",
    "intro": "Model 102 holds two relays in one body, so it takes less space than two single relays. Choose one input per channel, or a single input that switches both together.",
    "heroImage": "/products/unison/models/ssr-102.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Model 102 versions",
    "series": [
      {
        "name": "Model 102",
        "tag": "25 to 50 A per channel",
        "desc": "Two channels, each with its own input.",
        "features": [
          "Current: 25, 40 or 50 A per channel",
          "Output: 24 to 480 V AC",
          "Input: 4 to 32 V DC, one per channel",
          "Switching: zero cross"
        ],
        "image": "/products/unison/models/ssr-102.webp",
        "family": "Model 102"
      },
      {
        "name": "Model 102 single input",
        "tag": "40 and 50 A per channel",
        "desc": "Two channels switched together by one input.",
        "features": [
          "Current: 40 or 50 A per channel",
          "Output: 24 to 480 V AC",
          "Input: 4 to 32 V DC, one for both",
          "Switching: zero cross"
        ],
        "image": "/products/unison/models/ssr-102.webp",
        "family": "Model 102 single input"
      }
    ],
    "highlights": [
      {
        "title": "Relay and heatsink together",
        "text": "We match the relay, the heatsink and the fuse to your load, so the panel runs cool."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us the load and the control signal. Our engineers will suggest the right type."
      },
      {
        "title": "Genuine Unison",
        "text": "As an authorised Unison partner, we supply genuine products with warranty."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need a dual relay?",
    "ctaText": "Tell us the load, its voltage and current, and the control signal. Our engineers will match the relay and the heatsink.",
    "finderNote": "Currents are at 20 °C and need a matching heatsink."
  },
  "unison/three-phase-ssr": {
    "brandSlug": "unison",
    "slug": "three-phase-ssr",
    "category": "Three Phase Solid State Relays",
    "label": "Model 905, 301 and 103",
    "title": "Three Phase",
    "titleEm": "Solid State Relays",
    "tagline": "One relay for all three phases, from 25 A to 90 A per phase.",
    "intro": "A three phase relay switches all three lines of a heater bank from one signal. Choose by the current in each phase and the control signal, then match the heatsink. For motors, see our motor controllers.",
    "heroImage": "/products/unison/models/ssr-905.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Unison three phase relays",
    "series": [
      {
        "name": "Model 905",
        "tag": "25 to 90 A per phase",
        "desc": "A wide, low body, with DC, AC or universal control.",
        "features": [
          "Current: 25 to 90 A per phase",
          "Output: 24 to 480 V AC",
          "Input: 4 to 32 V DC, 100 to 280 V AC or 12 to 270 V AC or DC",
          "Switching: zero cross"
        ],
        "image": "/products/unison/models/ssr-905.webp",
        "family": "Model 905"
      },
      {
        "name": "Model 301",
        "tag": "25 to 90 A per phase",
        "desc": "An upright, narrow body, with DC, AC or universal control.",
        "features": [
          "Current: 25 to 90 A per phase",
          "Output: 24 to 480 V AC",
          "Input: 4 to 32 V DC, 100 to 280 V AC or 12 to 270 V AC or DC",
          "Switching: zero cross"
        ],
        "image": "/products/unison/models/ssr-301.webp",
        "family": "Model 301"
      },
      {
        "name": "Model 103",
        "tag": "25 A per phase",
        "desc": "A compact three phase relay for a 24 V DC signal.",
        "features": [
          "Current: 25 A per phase",
          "Output: 24 to 480 V AC",
          "Input: 18 to 32 V DC",
          "Switching: zero cross"
        ],
        "image": "/products/unison/models/ssr-103.webp",
        "family": "Model 103",
        "item": "uni-103-3ph-zda-48-25-18"
      }
    ],
    "highlights": [
      {
        "title": "Relay and heatsink together",
        "text": "We match the relay, the heatsink and the fuse to your load, so the panel runs cool."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us the load and the control signal. Our engineers will suggest the right type."
      },
      {
        "title": "Genuine Unison",
        "text": "As an authorised Unison partner, we supply genuine products with warranty."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need a three phase relay?",
    "ctaText": "Tell us the load, its voltage and current, and the control signal. Our engineers will match the relay and the heatsink.",
    "finderNote": "Currents are at 20 °C and need a matching heatsink."
  },
  "unison/dc-output-ssr": {
    "brandSlug": "unison",
    "slug": "dc-output-ssr",
    "category": "DC Output Solid State Relays",
    "label": "Power MOSFET Relays",
    "title": "DC Output",
    "titleEm": "Solid State Relays",
    "tagline": "Switch solenoids, valves, DC heaters and lamps without contacts.",
    "intro": "These relays use a power MOSFET to switch DC loads up to 200 V DC and 90 A. Choose by load voltage and current, and use the 55 °C figure for a warm panel.",
    "heroImage": "/products/unison/models/ssr-901-dc-output.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Unison DC relays",
    "series": [
      {
        "name": "Model 901",
        "tag": "20 to 90 A",
        "desc": "The largest DC relays, for high currents.",
        "features": [
          "Current: 20 to 90 A at 40 °C",
          "Output: 5 to 85 or 200 V DC",
          "Input: 4 to 32 V DC"
        ],
        "image": "/products/unison/models/ssr-901-dc-output.webp",
        "family": "Model 901 DC output"
      },
      {
        "name": "Model 803",
        "tag": "15 and 25 A",
        "desc": "Slim DC relays.",
        "features": [
          "Current: 15 or 25 A at 20 °C",
          "Output: 5 to 150 or 200 V DC",
          "Input: 3 or 4 to 32 V DC"
        ],
        "image": "/products/unison/models/ssr-803-dc-output.webp",
        "family": "Model 803 DC output"
      },
      {
        "name": "Model 101",
        "tag": "15 A",
        "desc": "Compact DC relays with a 5 mm aluminium base plate.",
        "features": [
          "Current: 15 A at 20 °C",
          "Output: 5 to 200 V DC",
          "Input: 3 to 32 V DC"
        ],
        "image": "/products/unison/models/ssr-101-dc-output.webp",
        "family": "Model 101 DC output"
      },
      {
        "name": "Model 108",
        "tag": "12 A",
        "desc": "A smaller DC relay.",
        "features": [
          "Current: 12 A at 20 °C",
          "Output: 5 to 200 V DC",
          "Input: 3 to 32 V DC"
        ],
        "image": "/products/unison/models/ssr-108-dc-output.webp",
        "family": "Model 108 DC output",
        "item": "uni-108-pmdd-200-12-00"
      },
      {
        "name": "PCB and slim relays",
        "tag": "5 to 8 A",
        "desc": "Small DC relays for circuit boards and sockets: Models 802, 806, 807, 703 and 704.",
        "features": [
          "Current: 5 to 8 A at 20 °C",
          "Output: 5 to 100 or 200 V DC",
          "Input: 3 or 4 to 32 V DC"
        ],
        "image": "/products/unison/models/ssr-806-dc-output.webp",
        "family": "PCB relays, DC output"
      },
      {
        "name": "Model 102 forward reverse",
        "tag": "8 A",
        "desc": "An interlocked H bridge that runs a DC load both ways.",
        "features": [
          "Current: 8 A at 40 °C",
          "Output: 5 to 200 V DC",
          "Input: 4 to 32 V DC"
        ],
        "image": "/products/unison/models/ssr-102-forward-reverse.webp",
        "family": "Model 102 forward reverse",
        "item": "uni-102-hfr-pmdd-200-08-00"
      }
    ],
    "highlights": [
      {
        "title": "Relay and heatsink together",
        "text": "We match the relay, the heatsink and the fuse to your load, so the panel runs cool."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us the load and the control signal. Our engineers will suggest the right type."
      },
      {
        "title": "Genuine Unison",
        "text": "As an authorised Unison partner, we supply genuine products with warranty."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need a DC relay?",
    "ctaText": "Tell us the load, its voltage and current, and the control signal. Our engineers will match the relay and the heatsink."
  },
  "unison/thyristor-controllers": {
    "brandSlug": "unison",
    "slug": "thyristor-controllers",
    "category": "Thyristor Power Controllers",
    "label": "Phase Angle and Burst Fire",
    "title": "Thyristor",
    "titleEm": "Power Controllers",
    "tagline": "Set the power of a heater, not only on and off.",
    "intro": "A power controller follows a 4 to 20 mA or 0 to 10 V signal and gives the heater only the power it needs. Choose phase angle for fine control, or burst fire for less electrical noise. SSC Control is an authorised Unison partner.",
    "heroImage": "/products/unison/models/ssr-901-phase-angle.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Unison power controllers",
    "series": [
      {
        "name": "Model 901 phase angle",
        "tag": "25 to 200 A",
        "desc": "Follows a 4 to 20 mA signal, for 230 or 440 V AC.",
        "features": [
          "Current: 25 to 200 A",
          "Output: 230 or 440 V AC",
          "Signal: 4 to 20 mA",
          "Control: phase angle"
        ],
        "image": "/products/unison/models/ssr-901-phase-angle.webp",
        "family": "Model 901 phase angle"
      },
      {
        "name": "Model 803 phase angle",
        "tag": "25 to 90 A",
        "desc": "The same control in a slim body.",
        "features": [
          "Current: 25 to 90 A",
          "Output: 230 or 440 V AC",
          "Signal: 4 to 20 mA",
          "Control: phase angle"
        ],
        "image": "/products/unison/models/ssr-803-phase-angle.webp",
        "family": "Model 803 phase angle"
      },
      {
        "name": "Model 901 SCR power controller",
        "tag": "50 to 200 A",
        "desc": "Phase angle control over a wide voltage range, with a 24 V DC supply.",
        "features": [
          "Current: 50 to 200 A",
          "Output: 90 to 480 V AC",
          "Signal: 4 to 20 mA or 0 to 10 V DC",
          "Control: phase angle"
        ],
        "image": "/products/unison/models/ssr-901-power-controller.webp",
        "family": "Model 901 power controller"
      },
      {
        "name": "Model 901 burst fire",
        "tag": "50 to 200 A",
        "desc": "Passes whole AC cycles in bursts, with a 24 V DC supply.",
        "features": [
          "Current: 50 to 200 A",
          "Output: 24 to 600 V AC",
          "Signal: 4 to 20 mA or 0 to 10 V DC",
          "Control: variable burst"
        ],
        "image": "/products/unison/models/ssr-901-burst-fire.webp",
        "family": "Model 901 burst fire"
      },
      {
        "name": "Model 901 with potentiometer",
        "tag": "25 to 50 A",
        "desc": "The operator sets the power by hand.",
        "features": [
          "Current: 25 to 50 A",
          "Output: 110, 230 or 440 V AC",
          "Signal: potentiometer",
          "Control: phase angle"
        ],
        "image": "/products/unison/models/ssr-901-pot.webp",
        "family": "Model 901 with potentiometer"
      },
      {
        "name": "Model 901 Temperature Controller",
        "tag": "Modbus SSR Controller",
        "desc": "Zero cross SSR with inbuilt PID temperature controller and RS485 Modbus communication, networking directly to HMI or PLC.",
        "features": [
          "Current: 90 A",
          "Output: 24 to 600 V AC",
          "Signal: J or K thermocouple, RTD optional",
          "Control: PID, zero cross",
          "Network: RS-485 Modbus RTU"
        ],
        "image": "",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Relay and heatsink together",
        "text": "We match the relay, the heatsink and the fuse to your load, so the panel runs cool."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us the load and the control signal. Our engineers will suggest the right type."
      },
      {
        "title": "Genuine Unison",
        "text": "As an authorised Unison partner, we supply genuine products with warranty."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need to control a heater?",
    "ctaText": "Tell us the heater load, its voltage and the signal from your temperature controller. Our engineers will match the controller and the heatsink.",
    "finderNote": "Currents are at 20 °C and need a matching heatsink."
  },
  "unison/din-rail-ssr": {
    "brandSlug": "unison",
    "slug": "din-rail-ssr",
    "category": "DIN Rail SSR Modules",
    "label": "Model 909",
    "title": "DIN Rail",
    "titleEm": "SSR Modules",
    "tagline": "DC output cards that protect themselves against a short circuit.",
    "intro": "A shorted valve or cable often damages a PLC output. Model 909 sits between the PLC and the load, protects itself and reports the fault.",
    "heroImage": "/products/unison/models/card-909.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Model 909 cards",
    "series": [
      {
        "name": "Model 909 DC output card",
        "tag": "1, 2, 4 or 8 channels",
        "desc": "Short circuit protected DC outputs with a fault LED and a status output.",
        "features": [
          "Channels: 1, 2, 4 or 8",
          "Output: 10 to 55 V DC, 100 mA to 2 A",
          "Input: 3 to 32 V DC",
          "Width: 18, 27 or 50 mm"
        ],
        "image": "/products/unison/models/card-909.webp",
        "family": "Model 909"
      }
    ],
    "highlights": [
      {
        "title": "Relay and heatsink together",
        "text": "We match the relay, the heatsink and the fuse to your load, so the panel runs cool."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us the load and the control signal. Our engineers will suggest the right type."
      },
      {
        "title": "Genuine Unison",
        "text": "As an authorised Unison partner, we supply genuine products with warranty."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need protected DC outputs?",
    "ctaText": "Tell us the loads and the number of outputs. Our engineers will match the card."
  },
  "unison/interface-cards": {
    "brandSlug": "unison",
    "slug": "interface-cards",
    "category": "Motor Controllers and Interface Cards",
    "label": "Starters and Relay Cards",
    "title": "Motor Controllers",
    "titleEm": "and Interface Cards",
    "tagline": "Start and reverse motors, and drive loads from a PLC, without contacts.",
    "intro": "Solid state motor controllers suit motors that start and stop often, because there are no contacts to wear. Overload and single phasing protection is built in. Interface cards switch several small loads from PLC outputs.",
    "heroImage": "/products/unison/models/motor-301-forward-reverse.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Unison motor controllers and cards",
    "series": [
      {
        "name": "Model 301 forward reverse",
        "tag": "5, 10 and 15 A",
        "desc": "Runs a three phase motor both ways, with an interlock.",
        "features": [
          "Motor current: 5, 10 or 15 A",
          "Output: 350 to 600 V AC",
          "Input: 14 to 32 V DC",
          "Protection: overload and single phasing"
        ],
        "image": "/products/unison/models/motor-301-forward-reverse.webp",
        "family": "Model 301 forward reverse"
      },
      {
        "name": "Model 301 forward",
        "tag": "5, 10 and 15 A",
        "desc": "Runs a three phase motor one way.",
        "features": [
          "Motor current: 5, 10 or 15 A",
          "Output: 350 to 600 V AC",
          "Input: 14 to 32 V DC",
          "Protection: overload and single phasing"
        ],
        "image": "/products/unison/models/motor-301-forward.webp",
        "family": "Model 301 forward"
      },
      {
        "name": "Model 905 forward reverse",
        "tag": "5, 10 and 15 A",
        "desc": "Both directions in the wide, low body.",
        "features": [
          "Motor current: 5, 10 or 15 A",
          "Output: 380 to 480 V AC",
          "Input: 14 to 32 V DC",
          "Protection: overload and single phasing"
        ],
        "image": "/products/unison/models/motor-905-forward-reverse.webp",
        "family": "Model 905 forward reverse"
      },
      {
        "name": "Model 905 forward",
        "tag": "5, 10 and 15 A",
        "desc": "One direction in the wide, low body.",
        "features": [
          "Motor current: 5, 10 or 15 A",
          "Output: 380 to 480 V AC",
          "Input: 14 to 32 V DC",
          "Protection: overload and single phasing"
        ],
        "image": "/products/unison/models/motor-905-forward.webp",
        "family": "Model 905 forward"
      },
      {
        "name": "DC to AC Interface Card",
        "tag": "Relay card",
        "desc": "Plug in DC to AC SSR interface relay card that replaces mechanical relays with zero cross solid state switching across 2 to 8 channels.",
        "features": [
          "Function: DC to AC interface relay card, 2, 4, 6 or 8 channel, zero cross",
          "Load: 5 A per channel",
          "Input: 4 to 32 V DC, polarity free, green input LED",
          "Output: 24 to 480 V AC, 47 to 63 Hz",
          "Protection: 3 A replaceable fuse per channel with red fail LED",
          "Mount: plug in terminal card"
        ],
        "image": "/products/unison/models/relay-card-703.webp",
        "family": "Relay cards"
      },
      {
        "name": "DC to DC Interface Card",
        "tag": "MOSFET relay card",
        "desc": "Plug in DC to DC MOSFET interface relay card for fast solid state DC switching across 2 to 8 channels.",
        "features": [
          "Function: DC to DC interface relay card, MOSFET output, 2, 4, 6 or 8 channel, back EMF diode",
          "Load: 5 A per channel",
          "Input: 4 to 32 V DC, green input LED",
          "Output: 5 to 100 V DC, turn on 2.5 ms, turn off 40 us",
          "Protection: 3 A replaceable fuse per channel with red fail LED",
          "Mount: plug in terminal card"
        ],
        "image": "/products/unison/models/relay-card-806.webp",
        "family": "Relay cards"
      }
    ],
    "highlights": [
      {
        "title": "Relay and heatsink together",
        "text": "We match the relay, the heatsink and the fuse to your load, so the panel runs cool."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us the load and the control signal. Our engineers will suggest the right type."
      },
      {
        "title": "Genuine Unison",
        "text": "As an authorised Unison partner, we supply genuine products with warranty."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Need a motor controller?",
    "ctaText": "Tell us the motor current, the line voltage and whether it must reverse. Our engineers will match the controller."
  },
  "unison/current-monitoring": {
    "brandSlug": "unison",
    "slug": "current-monitoring",
    "category": "Current Monitoring",
    "label": "Model 110 and 710",
    "title": "Heater Current",
    "titleEm": "Monitoring",
    "tagline": "See which heater has failed, before the product is affected.",
    "intro": "A failed heater draws no current. These modules and current transformers measure each circuit and give the reading to your PLC, by Modbus or as a 0 to 10 V signal.",
    "heroImage": "/products/unison/models/monitor-110.webp",
    "seriesLabel": "Range",
    "seriesTitle": "Unison current monitoring",
    "series": [
      {
        "name": "Model 110",
        "tag": "3 to 18 channels",
        "desc": "Measures up to 18 circuits with built in CTs and sends the values over Modbus.",
        "features": [
          "Channels: 3, 6, 9, 12, 15 or 18",
          "Range: 1 to 60 A",
          "Output: RS-485 Modbus RTU, display",
          "Supply: 24 V DC"
        ],
        "image": "/products/unison/models/monitor-110.webp",
        "family": "Model 110"
      },
      {
        "name": "Model 710 current transformers",
        "tag": "10 to 100 A",
        "desc": "Turns a current into a 0 to 10 V DC signal.",
        "features": [
          "Channels: 1",
          "Range: 0 to 10, 30, 50 or 100 A",
          "Output: 0 to 10 V DC",
          "Supply: none, or 14 to 28 V DC with buffer"
        ],
        "image": "/products/unison/models/ct-710.webp",
        "family": "Model 710"
      },
      {
        "name": "Scanner cards",
        "tag": "8 and 16 inputs",
        "desc": "Passes 8 or 16 analog signals to one PLC input, one after another.",
        "features": [
          "Channels: 8 or 16",
          "Range: 0 to 10 V DC inputs",
          "Output: one, 0 to 10 V DC",
          "Supply: 18 to 28 V DC"
        ],
        "image": "/products/unison/models/scanner-card.webp",
        "family": "Scanner cards"
      }
    ],
    "highlights": [
      {
        "title": "Relay and heatsink together",
        "text": "We match the relay, the heatsink and the fuse to your load, so the panel runs cool."
      },
      {
        "title": "Advice before you choose",
        "text": "Tell us the load and the control signal. Our engineers will suggest the right type."
      },
      {
        "title": "Genuine Unison",
        "text": "As an authorised Unison partner, we supply genuine products with warranty."
      },
      {
        "title": "Supply across India",
        "text": "From our Ahmedabad and Vadodara offices."
      }
    ],
    "ctaTitle": "Planning heater monitoring?",
    "ctaText": "Tell us the number of circuits and where the readings should go. Our engineers will suggest the set."
  },
  "unison/heatsinks": {
    "brandSlug": "unison",
    "slug": "heatsinks",
    "category": "Heatsinks and Accessories",
    "label": "Thermal Accessories",
    "title": "Heatsinks",
    "titleEm": "and Accessories",
    "tagline": "Aluminium heatsinks for Unison solid state relays, from 8 A to 240 A.",
    "intro": "A solid state relay gives off heat whenever it carries current, and the heatsink sets how much it can carry. Choose by relay model and current, then check the size. SSC Control is an authorised Unison partner, and our engineers can check the choice for your panel.",
    "heroImage": "",
    "seriesLabel": "Heatsink Lineup",
    "seriesTitle": "Unison heatsink types",
    "series": [
      {
        "name": "A type",
        "tag": "Up to 240 A",
        "desc": "The largest Unison heatsinks, for several relays side by side or one large relay. Each size comes with or without a fan.",
        "features": [
          "Current: 80 to 240 A",
          "Relays: Model 301, 803, 901 or 905",
          "Length: 87 mm",
          "Height: 80 mm, plus the relay",
          "Fan: with or without"
        ],
        "image": "/products/unison/models/heatsink-a-285-fan.webp",
        "family": "A type"
      },
      {
        "name": "B type",
        "tag": "Up to 80 A",
        "desc": "Deep finned heatsinks for slim and 45 mm relays, mounted on a DIN rail.",
        "features": [
          "Current: 30 to 80 A",
          "Relays: Model 803 or 901",
          "Length: 87 mm",
          "Height: 80 mm, plus the relay",
          "Fan: option on B-72"
        ],
        "image": "/products/unison/models/heatsink-b-72.webp",
        "family": "B type"
      },
      {
        "name": "D type",
        "tag": "Up to 36 A",
        "desc": "A flat heatsink for one Model 301 relay, mounted on a DIN rail.",
        "features": [
          "Current: 36 A",
          "Relays: Model 301",
          "Length: 130 mm",
          "Height: 18 mm, plus the relay",
          "Fan: none"
        ],
        "image": "/products/unison/models/heatsink-d-67-5.webp",
        "item": "heatsink-d-67-5",
        "family": false
      },
      {
        "name": "E type",
        "tag": "Up to 21 A",
        "desc": "Low profile heatsinks for small currents where panel depth is short.",
        "features": [
          "Current: 14 to 21 A",
          "Relays: Model 808, 901 or 905",
          "Length: 68 to 75 mm",
          "Height: 10 to 15 mm, plus the relay",
          "Fan: none"
        ],
        "image": "/products/unison/models/heatsink-e-75.webp",
        "family": "E type"
      },
      {
        "name": "G type",
        "tag": "Up to 26 A",
        "desc": "Small DIN rail heatsinks for one relay at low current.",
        "features": [
          "Current: 8 to 26 A",
          "Relays: Model 807, 808 or 901",
          "Length: 44 to 68 mm",
          "Height: 32 mm, plus the relay",
          "Fan: none"
        ],
        "image": "/products/unison/models/heatsink-g-68.webp",
        "family": "G type"
      },
      {
        "name": "T type",
        "tag": "Up to 140 A",
        "desc": "Finned heatsinks from one slim relay up to four Model 901 relays. The two largest sizes also come with an AC fan.",
        "features": [
          "Current: 28 to 140 A",
          "Relays: Model 101, 301, 803, 901 or 905",
          "Length: 87 mm",
          "Height: 76 mm, plus the relay",
          "Fan: option on T-130 and T-190"
        ],
        "image": "/products/unison/models/heatsink-t-190.webp",
        "family": "T type"
      },
      {
        "name": "V type",
        "tag": "Up to 20 A",
        "desc": "A slim heatsink for one Model 803 relay, mounted on a DIN rail.",
        "features": [
          "Current: 20 A",
          "Relays: Model 803",
          "Length: 87 mm",
          "Height: 30 mm, plus the relay",
          "Fan: none"
        ],
        "image": "/products/unison/models/heatsink-v-87.webp",
        "item": "heatsink-v-87",
        "family": false
      },
      {
        "name": "DIN rail mounts",
        "tag": "10, 22.5 and 42 mm",
        "desc": "Plastic mounts that hold a heatsink or relay on a DIN rail.",
        "features": [],
        "image": "/products/unison/models/din-rail-mounts.webp",
        "family": "DIN rail mount"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Unison",
        "text": "Authentic Unison products with full manufacturer warranty."
      },
      {
        "title": "Authorised Unison Partner",
        "text": "SSC Control is an authorised channel partner for Unison."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Application Sizing",
        "text": "SSR and thyristor sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need an SSR heatsink?",
    "ctaText": "Our team can match the heatsink size and cooling to your SSR current.",
    "finderNote": "Currents are at a temperature difference (ΔT) of 60 °C."
  },
  "connectwell/terminal-blocks": {
    "metaTitle": "Connectwell Terminal Blocks: Screw, Spring and Push-in",
    "metaDescription": "Connectwell DIN rail terminal blocks: feed-through, ground, fuse, disconnect and high current. Ratings by part number, with selection help from SSC Control.",
    "brandSlug": "connectwell",
    "slug": "terminal-blocks",
    "category": "Terminal Blocks",
    "label": "Screw, Spring & Push-in",
    "title": "Terminal",
    "titleEm": "Blocks",
    "tagline": "Feed through, multi level, ground, fuse, disconnect and high current blocks.",
    "intro": "Connectwell terminal blocks join field wiring to the devices inside a control panel. The range covers feed-through, multi-level, ground, fuse, disconnect, distribution and high current types, with screw, spring or push-in connection. Find a part number below for its wire size, current, voltage and width. SSC Control is an authorised Connectwell partner, with selection help from our engineers and supply across India.",
    "heroImage": "/products/connectwell/terminal-blocks-feed-through.webp",
    "seriesLabel": "Terminal Block Range",
    "seriesTitle": "Terminal Block Types",
    "series": [
      {
        "name": "Feed-through",
        "tag": "CTS / CX / CP",
        "desc": "Feed through terminal blocks in screw clamp (CTS, CY), spring clamp (CX) and push in (CP) styles, up to 35 sq mm. Stud types take wires with a lug.",
        "features": [
          "Up to 35 sq mm",
          "Screw / Spring / Push-in",
          "DIN Rail"
        ],
        "image": "/products/connectwell/terminal-blocks-feed-through.webp"
      },
      {
        "name": "Multi-connection",
        "tag": "CTC / CMC / CP",
        "desc": "Three and four wire feed through blocks that distribute one potential to several conductors.",
        "features": [
          "3 / 4 Conductor",
          "One Potential",
          "Screw / Push-in"
        ],
        "image": "/products/connectwell/terminal-blocks-multi-connection.webp"
      },
      {
        "name": "Multi-level",
        "tag": "CDL / CYDL / CPDL",
        "desc": "Double and triple level blocks for high density wiring up to 1000V.",
        "features": [
          "2 / 3 Level",
          "High Density",
          "Up to 1000V"
        ],
        "image": "/products/connectwell/terminal-blocks-multi-level.webp"
      },
      {
        "name": "Ground",
        "tag": "CGT / CYG / CTSG",
        "desc": "Yellow green earth blocks with direct DIN rail grounding foot, 0.2 to 70 sq mm.",
        "features": [
          "Earth / Ground",
          "Rail Contact",
          "Yellow Green"
        ],
        "image": "/products/connectwell/terminal-blocks-ground.webp"
      },
      {
        "name": "Fuse",
        "tag": "CF / CYF / CAFL",
        "desc": "Fuse carrier blocks for cartridge and automotive fuses, with optional blown fuse LED.",
        "features": [
          "Fuse Carrier",
          "5x20 / 6.3x32 mm",
          "Blown Fuse LED"
        ],
        "image": "/products/connectwell/terminal-blocks-fuse.webp"
      },
      {
        "name": "Disconnect & Test",
        "tag": "CBDT / CYDLK",
        "desc": "Knife disconnect and test blocks for isolating and testing circuits without removing wires.",
        "features": [
          "Knife Disconnect",
          "Test Sockets",
          "Isolation"
        ],
        "image": "/products/connectwell/terminal-blocks-disconnect-test.webp"
      },
      {
        "name": "Distribution",
        "tag": "CDB / CMDB / CLP",
        "desc": "Power distribution blocks splitting one incoming feed into many outgoing ways.",
        "features": [
          "Power Distribution",
          "1 In, Many Out",
          "Modular / Push-in"
        ],
        "image": "/products/connectwell/terminal-blocks-distribution.webp"
      },
      {
        "name": "Sensor & Actuator",
        "tag": "CPST / CPPT",
        "desc": "Slim push in sensor and actuator blocks for two, three and four wire sensor cabling.",
        "features": [
          "Sensor Wiring",
          "2 / 3 / 4 Wire",
          "Push-in"
        ],
        "image": "/products/connectwell/terminal-blocks-sensor-actuator.webp"
      },
      {
        "name": "Marshalling",
        "tag": "CP4L / CP8L",
        "desc": "Multi level push in marshalling blocks connecting many wires per block for signal marshalling.",
        "features": [
          "Marshalling",
          "Multi Level",
          "High Density"
        ],
        "image": "/products/connectwell/terminal-blocks-marshalling.webp"
      },
      {
        "name": "High Current",
        "tag": "CBB / PTB / CTS",
        "desc": "Stud and bolt busbar blocks for ring and fork lug connection up to 300 sq mm.",
        "features": [
          "Stud / Bolt",
          "Up to 300 sq mm",
          "Lug Connection"
        ],
        "image": "/products/connectwell/terminal-blocks-high-current.webp"
      },
      {
        "name": "Miniature",
        "tag": "CMT / CGMT",
        "desc": "Micro terminal blocks for DIN 15 rail in junction boxes and tight spaces.",
        "features": [
          "Miniature",
          "DIN 15 Rail",
          "Junction Box"
        ],
        "image": "/products/connectwell/terminal-blocks-miniature.webp"
      },
      {
        "name": "Panel Mount",
        "tag": "CMB / CM4S",
        "desc": "Surface and panel mount blocks that screw directly to the panel, in screw or spring clamp.",
        "features": [
          "Panel Mount",
          "Screw / Spring",
          "Stackable"
        ],
        "image": "/products/connectwell/terminal-blocks-panel-mount.webp"
      },
      {
        "name": "Thermocouple",
        "tag": "CTT",
        "desc": "Thermocouple blocks with matched alloy elements per DIN 43713 for E, J, K and T types.",
        "features": [
          "Thermocouple",
          "Matched Alloy",
          "E / J / K / T Type"
        ],
        "image": "/products/connectwell/terminal-blocks-thermocouple.webp"
      },
      {
        "name": "Electronic / Component Carriers",
        "tag": "CDL ELD / CYDL ED",
        "desc": "Double level blocks with built in LED or diode components for supply on indication.",
        "features": [
          "Built-in LED / Diode",
          "Supply Indication",
          "Double Level"
        ],
        "image": "/products/connectwell/terminal-blocks-electronic-component-carriers.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Connectwell",
        "text": "Authentic Connectwell products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised Connectwell channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Panel Build Support",
        "text": "Terminal and panel selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need a terminal block?",
    "ctaText": "Our team can size the terminal type, wire range and accessories for your panel."
  },
  "connectwell/interfacing-solutions": {
    "metaTitle": "Connectwell Relays and PLC Interface Modules",
    "metaDescription": "Connectwell plug-in relays, 6 mm slim relays, relay boards and D-sub or RJ45 interface modules. Ratings by part number, with help from SSC Control, India.",
    "brandSlug": "connectwell",
    "slug": "interfacing-solutions",
    "category": "Interfacing Solutions",
    "label": "Relays & Interface",
    "title": "Interfacing",
    "titleEm": "Solutions",
    "tagline": "Modular and slim relays, relay interface boards and connector modules.",
    "intro": "Connectwell relays and interface modules sit between a PLC and the field. Slim relays are 6 mm wide for one changeover contact, plug-in relays switch 5 to 12 A, and relay boards carry up to 16 channels on one module. Connector modules bring flat cable, D-sub and RJ45 plugs out to terminals. SSC Control is an authorised Connectwell partner, with selection help from our engineers and supply across India.",
    "heroImage": "/products/connectwell/interfacing-solutions-relay-interface-boards.webp",
    "seriesLabel": "Interfacing Range",
    "seriesTitle": "Interfacing Solutions",
    "series": [
      {
        "name": "Modular Relays",
        "tag": "IMRE / IMERS",
        "desc": "DIN rail relay and solid state relay modules, 1 to 16 channels.",
        "features": [
          "EMR / SSR",
          "1 to 16 Channel",
          "DIN Rail"
        ],
        "image": "/products/connectwell/interfacing-solutions-modular-relays.webp"
      },
      {
        "name": "Slim Relays",
        "tag": "CSR / CSER",
        "desc": "Slim relays for PLC inputs and outputs, 6 mm wide with 1CO and 14 mm wide with 2CO, with spring or screw clamp terminals.",
        "features": [
          "6 mm Slim",
          "1CO 6 A / 2CO 8 A",
          "Spring / Screw"
        ],
        "image": "/products/connectwell/interfacing-solutions-slim-relays.webp"
      },
      {"name": "Glass Relays", "tag": "CRLA / CRMA", "desc": "Plug-in relays with a clear cover, with 1, 2 or 4 changeover contacts. CRLA is the relay alone and CRMA includes the DIN rail socket.", "features": ["Clear cover, plug-in", "1CO, 2CO or 4CO, 5 to 12 A", "Coil: 12 to 230 V", "Sockets and accessories"], "image": "/products/connectwell/interfacing-solutions-glass-relays.webp"},
      {
        "name": "Relay Interface Boards",
        "tag": "CIMRE / IMRE / IMERSF",
        "desc": "Relay interface boards with 1 to 16 channels, PLC ready wiring and optional fuse protection.",
        "features": [
          "PLC Interface",
          "Multi Channel",
          "Optional Fuse"
        ],
        "image": "/products/connectwell/interfacing-solutions-relay-interface-boards.webp"
      },
      {
        "name": "Connector to Connector Modules",
        "tag": "IMIDC / IMDSUB / IMRJ45",
        "desc": "Flat cable (IDC, FRC), D-sub and RJ45 connector modules linking PLC connectors to field wiring.",
        "features": [
          "IDC / FRC",
          "Ribbon Cable",
          "PLC Link"
        ],
        "image": "/products/connectwell/interfacing-solutions-connector-to-connector-modules.webp"
      },
      {
        "name": "Passive & Protection Modules",
        "tag": "IMD / IMDLT / IMCC",
        "desc": "Diode modules, lamp test modules and component carriers for DIN rail.",
        "features": [
          "Diode Modules",
          "Lamp Test",
          "Component Carriers"
        ],
        "image": "/products/connectwell/interfacing-solutions-passive-protection-modules.webp"
      },
      {
        "name": "Custom Interface Modules",
        "tag": "Built to Order",
        "desc": "Built to order interface modules configured to your wiring and control requirement.",
        "features": [
          "Built to Order",
          "Custom Wiring",
          "OEM"
        ],
        "image": ""
      }
    ],
    "highlights": [
      {
        "title": "Genuine Connectwell",
        "text": "Authentic Connectwell products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised Connectwell channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Panel Build Support",
        "text": "Terminal and panel selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need a relay or interface module?",
    "ctaText": "Our team can match the relay, interface board or connector module to your control scheme."
  },
  "connectwell/installation-products": {
    "metaTitle": "Connectwell DIN Rails, End Clamps, Markers and Sockets",
    "metaDescription": "Connectwell panel accessories: DIN rails, end clamps, markers, covers, tools and DIN rail power sockets. Part numbers and selection help from SSC Control.",
    "brandSlug": "connectwell",
    "slug": "installation-products",
    "category": "Installation Products",
    "label": "Rails, Clamps & Tools",
    "title": "Installation",
    "titleEm": "Products",
    "tagline": "DIN rails, end clamps, markers, covers, sockets and assembly tools.",
    "intro": "Connectwell installation products finish a terminal assembly: DIN 15, 32 and 35 rails, end clamps that stop the terminals sliding, markers, covers and tools. DIN rail power sockets come in Indian, Schuko and UK types for a laptop or service light inside the panel. SSC Control is an authorised Connectwell partner, with selection help from our engineers and supply across India.",
    "heroImage": "/products/connectwell/installation-products-group-carriers-markers.webp",
    "seriesLabel": "Installation Range",
    "seriesTitle": "Installation Products",
    "series": [
      {
        "name": "DIN Rails & Supports",
        "tag": "CSP / CPS",
        "desc": "DIN 15, 32 and 35 rails with support and holding plates.",
        "features": [
          "DIN 15 / 32 / 35",
          "Rails",
          "Supports"
        ],
        "image": "/products/connectwell/installation-products-din-rails-supports.webp"
      },
      {
        "name": "End Clamps",
        "tag": "CA",
        "desc": "Screw and snap on end clamps that lock terminal assemblies on the rail.",
        "features": [
          "End Clamp",
          "Screw / Snap-on",
          "DIN Rail"
        ],
        "image": "/products/connectwell/installation-products-end-clamps.webp"
      },
      {
        "name": "Lightetch Laser Marking System",
        "tag": "Lightetch",
        "desc": "Lightetch laser marking system that prints terminal and cable markers with no consumables.",
        "features": [
          "Laser Marking",
          "Zero Consumable",
          "Markers"
        ],
        "image": "/products/connectwell/installation-products-lightetch-laser-marking-system.webp"
      },
      {
        "name": "Group Carriers & Markers",
        "tag": "Markers",
        "desc": "Group marker carriers and marker tags for labelling terminal groups on the rail.",
        "features": [
          "Group Marker",
          "Carriers",
          "Labelling"
        ],
        "image": "/products/connectwell/installation-products-group-carriers-markers.webp"
      },
      {
        "name": "Professional Tools",
        "tag": "Tools",
        "desc": "Screwdrivers, marking and wiring tools for terminal block assembly and maintenance.",
        "features": [
          "Screwdrivers",
          "Marking Tools",
          "Wiring"
        ],
        "image": "/products/connectwell/installation-products-professional-tools.webp"
      },
      {
        "name": "Protective Covers & Supports",
        "tag": "CTSPC / CDTPC",
        "desc": "End covers, partition plates and protective covers for terminal assemblies.",
        "features": [
          "End Covers",
          "Partitions",
          "Protection"
        ],
        "image": "/products/connectwell/installation-products-protective-covers-supports.webp"
      },
      {
        "name": "DIN Rail Sockets",
        "tag": "CDS Series",
        "desc": "Connectwell CDS series DIN rail mounted utility power outlets for control panels, in Indian, Schuko and UK versions. The Indian and UK versions have a switch.",
        "features": [
        "Series: CDS, CDSIN India, CDSSH Schuko, CDSUK UK",
        "Built in switch for on or off disconnection",
        "UK version 13A at 220 to 240V, Schuko earth first contact",
        "LED indication and fuse terminal options"
      ],
        "image": "/products/connectwell/installation-products-din-rail-sockets.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Connectwell",
        "text": "Authentic Connectwell products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised Connectwell channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Panel Build Support",
        "text": "Terminal and panel selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need installation accessories?",
    "ctaText": "Our team can specify rails, clamps, markers and tools for your assembly."
  },
  "connectwell/power-control": {
    "metaTitle": "Connectwell SMPS and Panel Fan Monitors, 24 V DC",
    "metaDescription": "Connectwell DIN rail SMPS, 24 V DC, 60 to 480 W, with redundancy modules and panel fan monitors. Ratings by part number and help from SSC Control, India.",
    "brandSlug": "connectwell",
    "slug": "power-control",
    "category": "Power & Control Solutions",
    "label": "SMPS & Fan Control",
    "title": "Power &",
    "titleEm": "Control Solutions",
    "tagline": "DIN rail SMPS power supplies and fan monitoring and control devices.",
    "intro": "Connectwell CSS power supplies give 24 V DC at 2.5 to 20 A (60 to 480 W) from a 90 to 264 V AC input, and mount on a DIN rail. CDR modules join two supplies for redundancy, and CFTD monitors raise an alarm when one of two or four panel fans stops. SSC Control is an authorised Connectwell partner, with selection help from our engineers and supply across India.",
    "heroImage": "/products/connectwell/power-control-switch-mode-power-supply-smps.webp",
    "seriesLabel": "Power & Control Range",
    "seriesTitle": "Power & Control Solutions",
    "series": [
      {
        "name": "Switch Mode Power Supply (SMPS)",
        "tag": "CSS / CDR",
        "desc": "DIN rail SMPS from 60 to 480 W with 24V DC output, and redundancy modules of 10 to 40A.",
        "features": [
          "24V DC",
          "2.5 to 20A",
          "Redundancy"
        ],
        "image": "/products/connectwell/power-control-switch-mode-power-supply-smps.webp"
      },
      {
        "name": "Fan Monitoring & Control Devices",
        "tag": "CFTD2 / CFTD4 / CFTDPR4",
        "desc": "Fan monitors for 2 or 4 panel fans, with PT100 temperature sensing and relay alarms.",
        "features": [
          "Fan Monitor",
          "PT100 Temperature",
          "Alarm Output"
        ],
        "image": "/products/connectwell/power-control-fan-monitoring-control-devices.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Connectwell",
        "text": "Authentic Connectwell products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised Connectwell channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Panel Build Support",
        "text": "Terminal and panel selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need power or fan control?",
    "ctaText": "Our team can size the SMPS and fan monitoring devices for your panel."
  },
  "abb/contactors": {
    "brandSlug": "abb",
    "slug": "contactors",
    "category": "Contactors, A, AX & AF Series",
    "label": "Motor Contactors",
    "title": "ABB",
    "titleEm": "Contactors",
    "tagline": "AF electronic, AX and A contactors, 9A to 2850A.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/contactors-af09-to-af96-series.webp",
    "seriesLabel": "Contactor Lineup",
    "seriesTitle": "ABB Contactor Series",
    "series": [
      {
        "name": "AF09 to AF96 Series",
        "tag": "9 to 96A, electronic coil",
        "desc": "Block contactors with an electronic coil interface that accepts a wide control voltage range, with built in surge suppression for direct motor control.",
        "features": [
          "Rating: 9 to 96 A AC-3, up to 45 kW at 415V",
          "Poles: 3 / 4",
          "Coil: electronic wide band, 24 to 250V AC or DC",
          "Use: motor starting and power switching"
        ],
        "image": "/products/abb/contactors-af09-to-af96-series.webp",
        "family": "AF09 to AF96"
      },
      {
        "name": "AF116 to AF370 Series",
        "tag": "116 to 370A, electronic coil",
        "desc": "Large frame AF contactors with pre mounted auxiliary contacts and double clamp terminals for high power motor and distribution duty.",
        "features": [
          "Rating: 116 to 370 A AC-3, up to 200 kW at 415V",
          "Poles: 3 / 4",
          "Coil: electronic wide band, low holding consumption",
          "Use: high power motor control and switching"
        ],
        "image": "/products/abb/models/af-large.webp",
        "family": "AF116 to AF370"
      },
      {
        "name": "AF400 to AF2850 Series",
        "tag": "400 to 2850A, electronic coil",
        "desc": "The largest AF contactors, up to 1050 A for motors and up to 2850 A for resistive loads.",
        "features": [
          "Rating: 400 to 1050 A AC-3, 600 to 2850 A AC-1",
          "Poles: 3",
          "Coil: electronic wide band, AC or DC",
          "Use: large motors and power switching"
        ],
        "image": "/products/abb/models/af-large.webp",
        "family": "AF400 to AF2850"
      },
      {
        "name": "AX Series",
        "tag": "9 to 370A, AC coil",
        "desc": "Classic AC operated block contactors with conventional coils, a cost effective choice for standard three phase motor and power line control.",
        "features": [
          "Rating: 9 to 370 A AC-3, 4 to 200 kW",
          "Poles: 3",
          "Coil: AC operated, single voltage 24 to 400V AC",
          "Use: three phase motor and power circuits up to 690V"
        ],
        "image": "/products/abb/contactors-ax-series.webp",
        "family": "AX Series"
      },
      {
        "name": "A Series",
        "tag": "9 to 185A, AC coil",
        "desc": "Classic AC operated block contactors for switching three phase motors and power circuits across a wide rating span.",
        "features": [
          "Rating: 9 to 185 A AC-3, 4 to 90 kW at 415V",
          "Poles: 3 / 4",
          "Coil: AC operated",
          "Use: motor control, DOL and star delta starters up to 690V"
        ],
        "image": "/products/abb/models/a09.webp",
        "family": "A Series"
      },
      {
        "name": "B6 / B7 Mini Contactors",
        "tag": "9 to 12A, compact",
        "desc": "Miniature 3 pole contactors with low coil consumption and one built in auxiliary contact for compact panels.",
        "features": [
          "Rating: B6 9A, B7 12A AC-3, 4 to 5.5 kW",
          "Poles: 3",
          "Coil: AC or DC operated, 12 to 240V",
          "Use: small motor and resistive load switching"
        ],
        "image": "/products/abb/contactors-b6-b7-mini-contactors.webp",
        "family": false
      },
      {
        "name": "AFS Safety Contactors",
        "tag": "9 to 96A, mirror contacts",
        "desc": "AF contactors with mirror and mechanically linked auxiliary contacts dedicated to machine safety applications.",
        "features": [
          "Rating: 9 to 96 A AC-3, 4 to 45 kW at 400V",
          "Poles: 3",
          "Coil: electronic, 24 to 250V AC or DC",
          "Feature: mirror and mechanically linked contacts for safety",
          "Use: machine safety circuits and monitoring"
        ],
        "image": "/products/abb/models/afs.webp",
        "family": false
      },
      {
        "name": "UA / UA-RA Capacitor Contactors",
        "tag": "Capacitor duty",
        "desc": "Three pole contactors for switching capacitor banks, with UA-RA versions adding a damping resistor block to limit inrush current.",
        "features": [
          "Rating: capacitor banks 12.5 to 60 kVAr at 400V, UA16 to UA110",
          "Poles: 3",
          "Type: capacitor switching with damping resistors",
          "Use: power factor correction panels and capacitor bank switching"
        ],
        "image": "/products/abb/contactors-ua-ua-ra-capacitor-contactors.webp",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need a contactor?",
    "ctaText": "Our team can size the contactor rating and coil for your motor or load."
  },
  "abb/manual-motor-starters": {
    "brandSlug": "abb",
    "slug": "manual-motor-starters",
    "category": "Manual Motor Starters",
    "label": "MS116, MS132, MS165 and MO",
    "title": "Manual Motor",
    "titleEm": "Starters",
    "tagline": "MS starters with overload protection and MO magnetic only starters, 0.1 to 80 A.",
    "intro": "A manual motor starter switches a motor by hand, isolates it, and protects it from overload, phase loss and short circuit in one device. ABB lists MS116, MS132 and MS165 for motors, MO132 and MO165 for short circuit protection only, and MS132-T for control transformers. SSC Control matches the starter to your motor, contactor and fault level.",
    "heroImage": "/products/abb/models/ms132.webp",
    "seriesLabel": "MMS Lineup",
    "seriesTitle": "Manual Motor Starter Series",
    "series": [
      {
        "name": "MS116",
        "tag": "0.1 to 32 A",
        "desc": "For motors up to 15.5 kW at 415 V, where the fault level is moderate.",
        "features": [
          "Setting: 0.1 to 32 A in 15 sizes",
          "Breaking: 10 to 50 kA",
          "Poles: 3",
          "Protection: overload, phase loss and short circuit"
        ],
        "image": "/products/abb/models/ms116.webp",
        "family": "MS116"
      },
      {
        "name": "MS132",
        "tag": "0.1 to 32 A, up to 100 kA",
        "desc": "The same sizes as MS116 with a much higher breaking capacity.",
        "features": [
          "Setting: 0.1 to 32 A in 15 sizes",
          "Breaking: 50 or 100 kA",
          "Poles: 3",
          "Protection: overload, phase loss and short circuit"
        ],
        "image": "/products/abb/models/ms132.webp",
        "family": "MS132"
      },
      {
        "name": "MS165",
        "tag": "10 to 80 A",
        "desc": "For larger motors, up to 45 kW at 415 V.",
        "features": [
          "Setting: 10 to 80 A in 9 sizes",
          "Breaking: 100 kA to 32 A, 50 kA to 65 A",
          "Poles: 3",
          "Protection: overload, phase loss and short circuit"
        ],
        "image": "/products/abb/models/ms165.webp",
        "family": "MS165"
      },
      {
        "name": "MO132",
        "tag": "0.16 to 32 A, magnetic only",
        "desc": "Short circuit protection only, for feeders with a separate overload relay.",
        "features": [
          "Setting: fixed, 0.16 to 32 A in 15 ratings",
          "Breaking: 50 or 100 kA",
          "Poles: 3",
          "Use: above a contactor and overload relay"
        ],
        "image": "/products/abb/models/mo132.webp",
        "family": "MO132"
      },
      {
        "name": "MO165",
        "tag": "16 to 80 A, magnetic only",
        "desc": "The larger short circuit only version, for motor feeders up to 80 A.",
        "features": [
          "Setting: fixed, 16 to 80 A in 8 ratings",
          "Breaking: 30 to 100 kA",
          "Poles: 3",
          "Use: above a contactor and overload relay"
        ],
        "image": "/products/abb/models/mo165.webp",
        "family": "MO165"
      },
      {
        "name": "MS132-T",
        "tag": "0.1 to 25 A, for transformers",
        "desc": "Protects the primary of a control transformer and rides through its switching on current.",
        "features": [
          "Setting: 0.1 to 25 A in 14 sizes",
          "Breaking: 50 or 100 kA",
          "Poles: 3",
          "Short circuit trip: 20 times the operating current",
          "Use: control transformer primary"
        ],
        "image": "/products/abb/models/ms132-t.webp",
        "family": "MS132-T"
      },
      {
        "name": "MS495 and MS496",
        "tag": "28 to 100 A",
        "desc": "High power manual motor starter for large motors. Ask us for the exact type and its availability.",
        "features": [
          "Setting: 28 to 100 A",
          "Breaking: 50 kA Ics at 400V",
          "Poles: 3",
          "Use: motor protection for motors up to 45 kW"
        ],
        "image": "/products/abb/models/ms495.webp",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need a manual motor starter?",
    "ctaText": "Tell us the motor kW, nameplate current and fault level. Our engineers will match the starter, contactor and accessories."
  },
  "abb/mccb": {
    "brandSlug": "abb",
    "slug": "mccb",
    "category": "MCCBs, Tmax XT and Formula",
    "label": "Moulded Case Circuit Breakers",
    "title": "ABB",
    "titleEm": "MCCBs",
    "tagline": "Tmax XT, Formula DSP and Formula DSA moulded case breakers, 1 A to 1600 A.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/mccb-tmax-xt2.webp",
    "seriesLabel": "MCCB Lineup",
    "seriesTitle": "ABB MCCB Series",
    "series": [
      {
        "name": "Tmax XT1",
        "tag": "16 to 160 A",
        "desc": "Compact 160 A frame with thermal magnetic protection for feeders and distribution panels.",
        "features": [
          "Frame: 160 A",
          "Rating: 16 to 160 A",
          "Breaking: 18 / 25 / 36 / 50 / 70 kA at 415 V",
          "Poles: 3 / 4",
          "Trip: thermal magnetic, TMF or TMD",
          "Use: feeders and distribution panels"
        ],
        "image": "/products/abb/models/xt1-tm.webp",
        "family": "Tmax XT1"
      },
      {
        "name": "Tmax XT2",
        "tag": "1 to 160 A",
        "desc": "160 A frame with thermal magnetic or Ekip electronic protection, from 1 A motor circuits up to 160 A feeders.",
        "features": [
          "Frame: 160 A",
          "Rating: 1 to 160 A",
          "Breaking: 36 / 50 / 70 kA at 415 V",
          "Poles: 3 / 4",
          "Trip: TMD, TMA, Ekip Dip, Ekip Touch, motor protection",
          "Use: feeders, motors and metering"
        ],
        "image": "/products/abb/models/xt2.webp",
        "family": "Tmax XT2"
      },
      {
        "name": "Tmax XT3",
        "tag": "100 to 250 A",
        "desc": "250 A frame with thermal magnetic protection for sub distribution, and a magnetic only version for motors.",
        "features": [
          "Frame: 250 A",
          "Rating: 100 to 250 A",
          "Breaking: 36 / 50 kA at 415 V",
          "Poles: 3 / 4",
          "Trip: TMD, or MA for motors",
          "Use: sub distribution and motor feeders"
        ],
        "image": "/products/abb/models/xt3-tm.webp",
        "family": "Tmax XT3"
      },
      {
        "name": "Tmax XT4",
        "tag": "200 to 250 A",
        "desc": "250 A frame with TMA thermal magnetic or Ekip electronic protection, including Ekip Touch with metering.",
        "features": [
          "Frame: 250 A",
          "Rating: 200 to 250 A",
          "Breaking: 36 / 50 / 70 kA at 415 V",
          "Poles: 3 / 4",
          "Trip: TMA, Ekip Dip, Ekip Touch, motor protection",
          "Use: feeders, generators and motors"
        ],
        "image": "/products/abb/models/xt4-dip-3p.webp",
        "family": "Tmax XT4"
      },
      {
        "name": "Tmax XT5",
        "tag": "320 to 630 A",
        "desc": "400 A and 630 A frame for large feeders and incomers, thermal magnetic or electronic.",
        "features": [
          "Frame: 630 A",
          "Rating: 320 to 630 A",
          "Breaking: 36 / 50 / 70 kA at 415 V",
          "Poles: 3 / 4",
          "Trip: TMA, Ekip Dip, Ekip Touch, motor protection",
          "Use: incomers and large feeders"
        ],
        "image": "/products/abb/models/xt5.webp",
        "family": "Tmax XT5"
      },
      {
        "name": "Tmax XT6",
        "tag": "630 to 800 A",
        "desc": "800 A frame for incomers and large feeders, thermal magnetic or Ekip Dip electronic.",
        "features": [
          "Frame: 800 A",
          "Rating: 630 to 800 A",
          "Breaking: 36 / 50 / 70 kA at 415 V",
          "Poles: 3 / 4",
          "Trip: TMA, Ekip Dip, motor protection",
          "Use: incomers and large feeders"
        ],
        "image": "/products/abb/models/xt6-tm-4p.webp",
        "family": "Tmax XT6"
      },
      {
        "name": "Tmax XT7",
        "tag": "800 to 1600 A",
        "desc": "Largest Tmax XT frame. XT7M is the version for a motor operator.",
        "features": [
          "Frame: 1600 A",
          "Rating: 800 to 1600 A",
          "Breaking: 50 / 70 kA at 415 V",
          "Poles: 3 / 4",
          "Trip: Ekip Dip, Ekip Touch",
          "Use: main incomers and generator panels"
        ],
        "image": "/products/abb/models/xt7-dip.webp",
        "family": "Tmax XT7"
      },
      {
        "name": "Tmax XT Switch-Disconnectors",
        "tag": "160 to 1600 A",
        "desc": "Tmax XT frames without a trip unit, for isolating a circuit that a breaker or fuse above protects.",
        "features": [
          "Frame: XT1D to XT7D",
          "Rating: 160 to 1600 A",
          "Poles: 3 / 4",
          "Trip: none",
          "Use: sub panel incomers and bus couplers"
        ],
        "image": "/products/abb/models/xt-d.webp",
        "family": "Tmax XT Switch-Disconnectors"
      },
      {
        "name": "Formula DSP",
        "tag": "40 to 800 A",
        "desc": "SACE Formula DSP in four frames, P1 to P4, with thermal magnetic protection and Ics equal to Icu.",
        "features": [
          "Frame: P1 160 A, P2 250 A, P3 630 A, P4 800 A",
          "Breaking: 18 / 25 / 36 / 50 kA at 415 V",
          "Poles: 3 / 4",
          "Trip: thermal magnetic, TMD or TMA",
          "Use: industrial and commercial distribution"
        ],
        "image": "/products/abb/models/dsp-range.webp",
        "family": "Formula DSP"
      },
      {
        "name": "Formula DSA",
        "tag": "25 to 250 A",
        "desc": "SACE Formula A1 and A2 with a fixed thermal magnetic trip unit, for distribution boards and simple feeders.",
        "features": [
          "Frame: A1 25 to 125 A, A2 160 to 250 A",
          "Breaking: A1 10 / 18 / 25 / 36 kA, A2 18 / 25 / 36 kA at 415 V",
          "Poles: 3 / 4",
          "Trip: fixed thermal magnetic, TMF",
          "Use: distribution boards, machines and small panels"
        ],
        "image": "/products/abb/models/dsa-a1-3p.webp",
        "family": "Formula DSA"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need an MCCB?",
    "ctaText": "Our team can size the frame, breaking capacity and trip unit for your installation."
  },
  "abb/acb": {
    "brandSlug": "abb",
    "slug": "acb",
    "category": "ACBs, Emax 2 and Formula Air",
    "label": "Air Circuit Breakers",
    "title": "ABB",
    "titleEm": "Air Circuit Breakers",
    "tagline": "SACE Emax 2 and Formula Air circuit breakers, 630A to 6300A.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/acb-emax-2-e6-2.webp",
    "seriesLabel": "ACB Lineup",
    "seriesTitle": "ABB ACB Series",
    "series": [
      {
        "name": "Emax 2 E1.2",
        "tag": "Up to 1600A",
        "desc": "The most compact frame in the SACE Emax 2 air circuit breaker range for low voltage power distribution.",
        "features": [
          "Rating: 630 to 1600 A",
          "Breaking: up to 66 kA",
          "Poles: 3 / 4",
          "Type: fixed / withdrawable",
          "Trip: Ekip Dip / Touch / Hi-Touch"
        ],
        "image": "/products/abb/acb-emax-2-e1-2.webp",
        "family": false
      },
      {
        "name": "Emax 2 E2.2",
        "tag": "Up to 2500A",
        "desc": "Versatile mid range air circuit breaker delivering high breaking capacity in a space saving frame.",
        "features": [
          "Rating: 250 to 2500 A",
          "Breaking: up to 100 kA",
          "Poles: 3 / 4",
          "Type: fixed / withdrawable",
          "Trip: Ekip Dip / Touch / Hi-Touch"
        ],
        "image": "/products/abb/acb-emax-2-e2-2.webp",
        "family": false
      },
      {
        "name": "Emax 2 E4.2",
        "tag": "Up to 4000A",
        "desc": "High performance frame engineered for demanding installations needing strong short circuit withstand.",
        "features": [
          "Rating: 1600 to 4000 A",
          "Breaking: up to 100 kA",
          "Poles: 3 / 4",
          "Type: fixed / withdrawable",
          "Trip: Ekip Dip / Touch / Hi-Touch"
        ],
        "image": "/products/abb/acb-emax-2-e4-2.webp",
        "family": false
      },
      {
        "name": "Emax 2 E6.2",
        "tag": "Up to 6300A",
        "desc": "Top of the range air circuit breaker for the highest current and power management applications.",
        "features": [
          "Rating: 4000 to 6300 A",
          "Breaking: up to 100 kA",
          "Poles: 3 / 4",
          "Type: fixed / withdrawable",
          "Trip: Ekip Dip / Touch / Hi-Touch"
        ],
        "image": "/products/abb/acb-emax-2-e6-2.webp",
        "family": false
      },
      {
        "name": "SACE Formula Air",
        "tag": "800 to 4000 A",
        "desc": "Air circuit breaker in three frames with Ek 1 and Ek 2 trip units, for main incomers and distribution switchboards.",
        "features": [
          "Rating: FA1 800 to 1600 A, FA2 1600 to 2000 A, FA4 2500 to 4000 A",
          "Breaking: 50 kA at 415 V, Icw 50 kA for 1 s",
          "Poles: 3 / 4",
          "Type: fixed / withdrawable",
          "Trip: Ek 1 LI, Ek 1 LSIG, Ek 2 LSIG"
        ],
        "image": "/products/abb/models/formula-air.webp",
        "family": "Formula Air Circuit Breakers"
      },
      {
        "name": "Emax 2 for 800 V to 1500 V",
        "tag": "Special voltages",
        "desc": "Emax 2 versions for networks above 690 V: /E9, /E10 and /E12 for AC, and MS/DC-E for 1500 V DC.",
        "features": [
          "AC: 800 to 900 V, 1000 V and 1200 V",
          "DC: 1500 V switch disconnector up to 4000 A",
          "Type: fixed / withdrawable",
          "Use: solar, wind, mining and process plants"
        ],
        "image": "/products/abb/models/emax2.webp",
        "family": "Emax 2 Special Versions"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need an ACB?",
    "ctaText": "Our team can size the Emax 2 frame and Ekip trip unit for your switchboard."
  },
  "abb/mcb": {
    "brandSlug": "abb",
    "slug": "mcb",
    "category": "MCBs, System pro M compact",
    "label": "Miniature Circuit Breakers",
    "title": "ABB",
    "titleEm": "MCBs & RCDs",
    "tagline": "System pro M compact MCBs, RCCBs and RCBOs.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/mcb-mcbs-system-pro-m-compact.webp",
    "seriesLabel": "MCB Lineup",
    "seriesTitle": "System pro M compact Series",
    "series": [
      {
        "name": "SB200M",
        "tag": "0.5 to 63 A, B / C / D",
        "desc": "10 kA miniature circuit breaker to IS/IEC 60898-1 for distribution boards.",
        "features": [
          "Rating: 0.5 to 63 A",
          "Poles: 1 / 1+N / 2 / 3 / 3+N / 4",
          "Breaking: 10 kA",
          "Curve: B / C / D",
          "Use: final circuits and distribution boards"
        ],
        "image": "/products/abb/models/mcb-3p.webp",
        "family": "SB200M"
      },
      {
        "name": "SB200M Industrial",
        "tag": "0.5 to 63 A, B / C / D",
        "desc": "The same ratings tested to IS/IEC 60947-2 for industrial panels, for pollution degree 3.",
        "features": [
          "Rating: 0.5 to 63 A",
          "Poles: 1 / 1+N / 2 / 3 / 3+N / 4",
          "Breaking: Icu 10 kA, Ics 7.5 kA",
          "Curve: B / C / D",
          "Use: machine and industrial control panels"
        ],
        "image": "/products/abb/models/mcbi-3p.webp",
        "family": "SB200M Industrial"
      },
      {
        "name": "SB200 DC",
        "tag": "1.6 to 63 A, C curve",
        "desc": "Miniature circuit breaker made for DC circuits, with marked polarity.",
        "features": [
          "Rating: 1.6 to 63 A",
          "Poles: 1 / 2",
          "Breaking: 6 kA",
          "Curve: C",
          "Use: DC circuits up to 250 V (1 pole) or 500 V (2 pole)"
        ],
        "image": "/products/abb/models/mcb-dc-2p.webp",
        "family": "SB200 DC"
      },
      {
        "name": "S200 MCB",
        "tag": "0.5 to 63A, B/C/D",
        "desc": "General purpose miniature circuit breaker for overload and short circuit protection in distribution boards.",
        "features": [
          "Rating: 0.5 to 63 A",
          "Poles: 1 / 2 / 3 / 4",
          "Breaking: 6 to 25 kA",
          "Curve: B / C / D",
          "Use: final circuit and feeder protection"
        ],
        "image": "/products/abb/mcb-s200-mcb.webp",
        "family": false
      },
      {
        "name": "S800 High Performance MCB",
        "tag": "10 to 125A",
        "desc": "High performance current limiting MCB for heavy duty industrial and renewable systems.",
        "features": [
          "Rating: 10 to 125 A",
          "Poles: 1 / 2 / 3 / 4",
          "Breaking: up to 50 kA",
          "Curve: B / C / D / K",
          "Use: industrial heavy duty and back up protection"
        ],
        "image": "/products/abb/mcb-s800-high-performance-mcb.webp",
        "family": false
      },
      {
        "name": "F200 RCCB",
        "tag": "25 to 125A, 30mA",
        "desc": "Residual current circuit breaker that protects against earth fault currents and indirect contact.",
        "features": [
          "Rating: 25 to 125 A",
          "Poles: 2 / 4",
          "Sensitivity: 30 / 100 / 300 mA",
          "Breaking: 10 kA",
          "Use: earth fault and shock protection"
        ],
        "image": "/products/abb/mcb-f200-rccb.webp",
        "family": false
      },
      {
        "name": "DS201 RCBO",
        "tag": "6 to 40A, B/C",
        "desc": "Single module device combining overload, short circuit and earth fault protection for single phase circuits.",
        "features": [
          "Rating: 6 to 40 A",
          "Poles: 1P + N",
          "Breaking: 6 to 10 kA",
          "Curve: B / C",
          "Use: combined overcurrent and residual current protection"
        ],
        "image": "/products/abb/mcb-ds201-rcbo.webp",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need an MCB or RCD?",
    "ctaText": "Our team can specify the MCB, RCCB or RCBO rating and curve for your board."
  },
  "abb/ats-switches": {
    "brandSlug": "abb",
    "slug": "ats-switches",
    "category": "ATS & OT Switches",
    "label": "Automatic Transfer & OT Switches",
    "title": "Switches &",
    "titleEm": "Transfer",
    "tagline": "Changeover switches, motorised switches and automatic transfer switches, 16 to 3200 A.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/ats-switches-truone-ats.webp",
    "seriesLabel": "Switch Lineup",
    "seriesTitle": "Switches & Transfer Equipment",
    "series": [
      {
        "name": "OTM Automatic Transfer Switches",
        "tag": "40 to 1600 A",
        "desc": "Changeover switch with the C20D or C21D controller built in. It senses the supply and transfers the load by itself.",
        "features": [
          "Rating: Compact ATS 40 to 125 A, OTM_DPT 160 to 1600 A",
          "Poles: 4",
          "Controller: C20D, or C21D for generator use",
          "Operation: I-0-II, automatic or by hand",
          "Use: mains and standby generator changeover"
        ],
        "image": "/products/abb/models/dpt-c21d.webp",
        "family": "OTM Automatic Transfer Switches"
      },
      {
        "name": "TruONE ATS",
        "tag": "200 to 4000 A",
        "desc": "Automatic transfer switch with the switch, controller and sensing in one unit, for critical supplies.",
        "features": [
          "Rating: 200 to 1600 A, TruONE R5 1600 to 4000 A",
          "Poles: 4",
          "Controls: level 2 DIP switches, level 3 LCD, level 4 touch screen",
          "Operation: I-0-II, delayed transition",
          "Use: data centres, hospitals and industry"
        ],
        "image": "/products/abb/models/truone.webp",
        "family": "TruONE Automatic Transfer Switches"
      },
      {
        "name": "OTM Motorised Changeover Switches",
        "tag": "40 to 2500 A",
        "desc": "Changeover switches with a motor drive, for a panel that has its own controller, AMF relay or PLC.",
        "features": [
          "Rating: 40 to 2500 A",
          "Poles: 3 / 4",
          "Motor: 110 to 240 V AC/DC up to 125 A, 220 to 240 V AC above",
          "Operation: I-0-II",
          "Use: AMF panels and remote changeover"
        ],
        "image": "/products/abb/models/otm-c.webp",
        "family": "OTM Motorised Changeover Switches"
      },
      {
        "name": "OT Manual Changeover Switches",
        "tag": "16 to 3200 A",
        "desc": "Changeover switches operated by hand, for planned transfer between two supplies.",
        "features": [
          "Rating: OT 16 to 3200 A, OT Plus 16 to 160 A",
          "Poles: 3 / 4",
          "Operation: I-0-II with bridging bars and handle",
          "Standard: IEC 60947-3",
          "Use: mains and generator changeover by hand"
        ],
        "image": "/products/abb/models/ot-changeover.webp",
        "family": "OT Manual Changeover Switches"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need a switch or ATS?",
    "ctaText": "Our team can size the switch disconnector or transfer switch for your supply."
  },
  "abb/switch-disconnectors": {
    "brandSlug": "abb",
    "slug": "switch-disconnectors",
    "category": "Switch Disconnectors & SFU",
    "label": "Switch Disconnectors & Switch Fuses",
    "title": "ABB",
    "titleEm": "Switch Disconnectors",
    "tagline": "OT switch disconnectors up to 4000 A, and OESA and OS switch fuse units up to 1250 A.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/models/ot-large.webp",
    "seriesLabel": "Switch Lineup",
    "seriesTitle": "Switches, Switch Fuses & Fuse Links",
    "series": [
      {
        "name": "SFU for DIN Fuses",
        "tag": "32 to 1250 A",
        "desc": "OESA and OS switch fuse units for DIN type HRC fuse links. One unit switches, isolates and protects the circuit.",
        "features": [
          "Rating: OESA 32 to 160 A, OS 200 to 1250 A",
          "Poles: 2 / 3 / TPN / 4",
          "Fuse size: DIN 000 to 4",
          "Supply: shaft and handle included up to 800 A",
          "Use: feeders, motor circuits and panel incomers"
        ],
        "image": "/products/abb/models/sfu-os-3p.webp",
        "family": "SFU, DIN Fuse Type"
      },
      {
        "name": "SFU for BS Fuses",
        "tag": "32 to 1250 A",
        "desc": "OESA and OS switch fuse units for BS type bolted HRC fuse links.",
        "features": [
          "Rating: OESA 32 to 160 A, OS 200 to 1250 A",
          "Poles: 2 / 3 / TPN / 4",
          "Fuse size: BS A2 to D1",
          "Supply: shaft and handle included up to 800 A",
          "Use: feeders, motor circuits and panel incomers"
        ],
        "image": "/products/abb/models/sfu-oesa-b.webp",
        "family": "SFU, BS Fuse Type"
      },
      {
        "name": "OT Switch Disconnectors, 16 to 125 A",
        "tag": "16 to 125 A",
        "desc": "Compact front operated switches for machine panels and distribution boards.",
        "features": [
          "Rating: 16 / 25 / 40 / 63 / 80 / 100 / 125 A",
          "Poles: 3 / 4",
          "Handle: direct knob, or IP65 pistol type on a shaft",
          "Use: main switch and local isolation"
        ],
        "image": "/products/abb/models/ot-small.webp",
        "family": "OT Switch Disconnectors, 16 to 125 A"
      },
      {
        "name": "OT Switch Disconnectors, 160 to 4000 A",
        "tag": "160 to 4000 A",
        "desc": "Front operated load break switches for incomers, bus couplers and large feeders.",
        "features": [
          "Rating: 160 to 4000 A",
          "Poles: 2 / 3 / 4",
          "Handle: IP65 pistol type, included up to 3200 A",
          "Use: incomers, bus couplers and isolation"
        ],
        "image": "/products/abb/models/ot-large.webp",
        "family": "OT Switch Disconnectors, 160 to 4000 A"
      },
      {
        "name": "OT Door Mounted Switches",
        "tag": "16 to 125 A",
        "desc": "Switch disconnectors that fix to the panel door, with a separate handle.",
        "features": [
          "Rating: 16 to 125 A",
          "Poles: 3 / 4",
          "Fixing: snap on or screw type",
          "Handle: black, or red and yellow, IP65"
        ],
        "image": "/products/abb/models/ot-door.webp",
        "family": "OT Door Mounted Switch Disconnectors"
      },
      {
        "name": "OT Plus Switch Disconnectors",
        "tag": "63 to 160 A",
        "desc": "Base, DIN rail and door mounted switches in frames G2 and G3, for power distribution and motor loads.",
        "features": [
          "Rating: 63 to 160 A below 415 V AC",
          "Poles: 3 / 4",
          "Mounting: base, DIN rail or door",
          "Terminals: protected screw clamps"
        ],
        "image": "/products/abb/models/otplus-3p-bs.webp",
        "family": "OT Plus Switch Disconnectors"
      },
      {
        "name": "ONE20 Enclosed Switches",
        "tag": "20 A",
        "desc": "Small weatherproof switches in their own enclosure, for local isolation of pumps, HVAC and lighting.",
        "features": [
          "Thermal current: 20 A",
          "Poles: 2 / 3 / 4",
          "Protection: IP67, UV resistant",
          "Colour: light grey, dark grey, red and yellow"
        ],
        "image": "/products/abb/models/one20.webp",
        "family": "ONE20 Enclosed Switches"
      },
      {
        "name": "XLP Fuse Switch Disconnectors",
        "tag": "DIN 000 to 3",
        "desc": "EasyLine fuse switch disconnectors for DIN fuse links, for UPS, telecom and general distribution.",
        "features": [
          "Fuse size: 000 / 00 / 1 / 2 / 3",
          "Poles: 3",
          "Protection: IP30 closed, IP20 open",
          "Standard: IEC 60947-3"
        ],
        "image": "/products/abb/models/xlp.webp",
        "family": "XLP Fuse Switch Disconnectors"
      },
      {
        "name": "ZLBM Vertical Fuse Switches",
        "tag": "160 to 1250 A",
        "desc": "InLine II vertical fuse switch disconnectors for busbar mounting in distribution cabinets and substations.",
        "features": [
          "Rating: 160 to 1250 A",
          "Poles: 1 / 3",
          "Busbars: 185 mm distance",
          "Standard: IEC 60947-3"
        ],
        "image": "/products/abb/models/zlbm.webp",
        "family": "ZLBM Vertical Fuse Switch Disconnectors"
      },
      {
        "name": "HRC Fuse Links and Bases, DIN",
        "tag": "2 to 1250 A",
        "desc": "OFAF gG fuse links and fuse bases in DIN sizes.",
        "features": [
          "Size: 000 to 4a",
          "Class: gG",
          "Voltage: 500 V",
          "Breaking: 80 kA"
        ],
        "image": "/products/abb/models/fuse-base-din.webp",
        "family": "HRC Fuse Links and Bases, DIN"
      },
      {
        "name": "HRC Fuse Links and Bases, BS",
        "tag": "2 to 800 A",
        "desc": "OFF gG fuse links with offset blade, offset bolted and central bolted tags.",
        "features": [
          "Size: F1 to C3",
          "Class: gG",
          "Voltage: 415 V",
          "Breaking: 80 kA"
        ],
        "image": "/products/abb/models/fuse-link-bs.webp",
        "family": "HRC Fuse Links and Bases, BS"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need a main switch or SFU?",
    "ctaText": "Our team can size the switch and the fuse links for your load and cable."
  },
  "abb/rccb": {
    "brandSlug": "abb",
    "slug": "rccb",
    "category": "RCCB & RCBO",
    "label": "Residual Current Devices",
    "title": "ABB",
    "titleEm": "RCCB & RCBO",
    "tagline": "FB200 and F200 RCCBs, DSB200M and DS201M RCBOs, 6 to 125 A, 30 to 300 mA.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/models/rccb-fb202.webp",
    "seriesLabel": "RCCB and RCBO Lineup",
    "seriesTitle": "Earth Leakage Protection",
    "series": [
      {
        "name": "FB200 RCCB",
        "tag": "25 to 63 A",
        "desc": "Type AC residual current circuit breakers for homes, commercial buildings and industry.",
        "features": [
          "Rating: 25 / 40 / 63 A",
          "Sensitivity: 30 / 100 / 300 mA",
          "Poles: 2 / 4",
          "Type: AC",
          "Standard: IEC/EN 61008-1, ISI marked"
        ],
        "image": "/products/abb/models/rccb-fb202.webp",
        "family": "FB200 RCCB, Type AC"
      },
      {
        "name": "F200 RCCB",
        "tag": "80 to 125 A",
        "desc": "Type AC residual current circuit breakers for larger incomers.",
        "features": [
          "Rating: 2 pole 80 / 100 A, 4 pole 80 / 100 / 125 A",
          "Sensitivity: 30 / 100 / 300 mA",
          "Type: AC",
          "Standard: IEC/EN 61008-1"
        ],
        "image": "/products/abb/models/rccb-f204.webp",
        "family": "F200 RCCB, Type AC"
      },
      {
        "name": "F200 RCCB AP-R",
        "tag": "25 to 125 A",
        "desc": "High immunity version that does not trip on surges and short leakage from drives, lighting and computers.",
        "features": [
          "Rating: 25 to 125 A",
          "Sensitivity: 30 mA",
          "Poles: 2 / 4",
          "Type: A, AP-R"
        ],
        "image": "/products/abb/models/rccb-f202.webp",
        "family": "F200 RCCB, Type A AP-R"
      },
      {
        "name": "DSB201M RCBO, Type AC",
        "tag": "6 to 40 A",
        "desc": "Overload, short circuit and earth leakage protection in 2 modules.",
        "features": [
          "Rating: 6 to 40 A",
          "Sensitivity: 30 / 100 / 300 mA",
          "Poles: 1P+N",
          "Curve: C",
          "Breaking: 10 kA"
        ],
        "image": "/products/abb/models/rcbo-dsb201m.webp",
        "family": "DSB201M RCBO, Type AC"
      },
      {
        "name": "DSB201M RCBO, Type A",
        "tag": "6 to 40 A",
        "desc": "The same compact RCBO for circuits with electronic loads.",
        "features": [
          "Rating: 6 to 40 A",
          "Sensitivity: 30 / 100 / 300 mA",
          "Poles: 1P+N",
          "Curve: C",
          "Breaking: 10 kA"
        ],
        "image": "/products/abb/models/rcbo-dsb201m.webp",
        "family": "DSB201M RCBO, Type A"
      },
      {
        "name": "DSB202M RCBO",
        "tag": "25 to 63 A",
        "desc": "2 pole factory fitted RCBO, 4 modules wide.",
        "features": [
          "Rating: 25 / 40 / 63 A",
          "Sensitivity: 30 / 100 / 300 mA",
          "Poles: 2",
          "Curve: C, type AC",
          "Breaking: 10 kA"
        ],
        "image": "/products/abb/models/rcbo-dsb202m.webp",
        "family": "DSB202M RCBO, Type AC"
      },
      {
        "name": "DSB204M RCBO",
        "tag": "25 to 63 A",
        "desc": "4 pole factory fitted RCBO for three phase circuits.",
        "features": [
          "Rating: 25 / 40 / 63 A",
          "Sensitivity: 30 / 100 / 300 mA",
          "Poles: 4",
          "Curve: C, type AC",
          "Breaking: 10 kA"
        ],
        "image": "/products/abb/models/rcbo-dsb204m.webp",
        "family": "DSB204M RCBO, Type AC"
      },
      {
        "name": "DS201M RCBO AP-R",
        "tag": "6 to 40 A",
        "desc": "High immunity RCBO for circuits that trip without a real fault.",
        "features": [
          "Rating: 6 to 40 A",
          "Sensitivity: 30 / 100 / 300 mA",
          "Poles: 1P+N",
          "Curve: C",
          "Breaking: 10 kA"
        ],
        "image": "/products/abb/models/rcbo-ds201m.webp",
        "family": "DS201M RCBO, AP-R"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need earth leakage protection?",
    "ctaText": "Our team can match the RCCB, RCBO and MCBs for your board."
  },
  "abb/distribution-boards": {
    "brandSlug": "abb",
    "slug": "distribution-boards",
    "category": "Distribution Boards",
    "label": "Distribution Boards",
    "title": "ABB",
    "titleEm": "Distribution Boards",
    "tagline": "ITUS and Classic series boards, SPN, TPN and vertical, IP30 to IP54.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/models/itus-tpn-ad.webp",
    "seriesLabel": "Board Lineup",
    "seriesTitle": "ITUS and Classic Series",
    "series": [
      {
        "name": "ITUS SPN",
        "tag": "6 to 22 way",
        "desc": "Single phase boards for homes, shops and offices, with a 2 pole incomer.",
        "features": [
          "Ways: 6 to 22",
          "Door: none, metal, acrylic or IP54",
          "Protection: IP30 / IP43 / IP54",
          "Mounting: flush or surface"
        ],
        "image": "/products/abb/models/itus-spn-ad.webp",
        "family": "ITUS SPN Distribution Boards"
      },
      {
        "name": "ITUS TPN",
        "tag": "4 to 16 way",
        "desc": "Horizontal three phase boards with an 8 module incomer.",
        "features": [
          "Ways: 4 / 6 / 8 / 12 / 16",
          "Door: none, metal, acrylic or IP54",
          "Protection: IP30 / IP43 / IP54",
          "Mounting: flush or surface"
        ],
        "image": "/products/abb/models/itus-tpn-ad.webp",
        "family": "ITUS TPN Distribution Boards"
      },
      {
        "name": "ITUS Per Phase Isolation",
        "tag": "4 to 16 way",
        "desc": "Three phase boards with a separate isolating device for each phase.",
        "features": [
          "Ways: horizontal 6 to 16, vertical 4 to 14",
          "Sub incomer: one 2 pole device per phase",
          "Protection: IP43"
        ],
        "image": "/products/abb/models/itus-hppi.webp",
        "family": "ITUS Per Phase Isolation Boards"
      },
      {
        "name": "ITUS Vertical TPN",
        "tag": "4 to 16 way",
        "desc": "Vertical boards for three phase and single phase outgoing, with MCB or MCCB incomer.",
        "features": [
          "Ways: 4 / 6 / 8 / 12 / 16",
          "Incomer: MCB, Tmax XT1 160 A or Tmax XT3 250 A",
          "Protection: IP43"
        ],
        "image": "/products/abb/models/itus-vtpn.webp",
        "family": "ITUS Vertical TPN Boards"
      },
      {
        "name": "ITUS 8 Segment",
        "tag": "4 to 12 way",
        "desc": "Three phase boards with separate compartments for incoming, sub incoming and each phase.",
        "features": [
          "Ways: 4 / 6 / 8 / 12",
          "Sub incomer: 4 pole devices",
          "Protection: IP43"
        ],
        "image": "/products/abb/models/itus-8seg.webp",
        "family": "ITUS 8 Segment Boards"
      },
      {
        "name": "ITUS Phase Selector",
        "tag": "4 to 12 way",
        "desc": "Boards with three built in phase selector switches and LED indication.",
        "features": [
          "Ways: 4 / 6 / 8 / 12",
          "Selector: 63 A",
          "Protection: IP43"
        ],
        "image": "/products/abb/models/itus-ps.webp",
        "family": "ITUS Phase Selector Boards"
      },
      {
        "name": "ITUS Flexi Tier",
        "tag": "26 to 64 modules",
        "desc": "Open boards in rows of modules, for your own layout.",
        "features": [
          "Rows: 2 / 3 / 4",
          "Modules per row: 8 / 10 / 13 / 14 / 16",
          "Protection: IP43"
        ],
        "image": "/products/abb/models/itus-flexi.webp",
        "family": "ITUS Flexi Tier Boards"
      },
      {
        "name": "Classic SPN",
        "tag": "4 to 20 way",
        "desc": "Classic series single phase boards in ivory.",
        "features": [
          "Ways: 4 to 20",
          "Door: none, metal, acrylic or IP54",
          "Protection: IP30 / IP43 / IP54"
        ],
        "image": "/products/abb/models/classic-spn-ad.webp",
        "family": "Classic SPN Distribution Boards"
      },
      {
        "name": "Classic TPN",
        "tag": "4 to 16 way",
        "desc": "Classic series horizontal three phase boards in ivory.",
        "features": [
          "Ways: 4 / 6 / 8 / 12 / 16",
          "Door: none, metal, acrylic or IP54",
          "Protection: IP30 / IP43 / IP54"
        ],
        "image": "/products/abb/models/classic-tpn-ad.webp",
        "family": "Classic TPN Distribution Boards"
      },
      {
        "name": "Classic Per Phase Isolation",
        "tag": "6 to 16 way",
        "desc": "Horizontal and vertical boards with isolation for each phase.",
        "features": [
          "Ways: horizontal 6 to 16, vertical 6 to 12",
          "Protection: IP43"
        ],
        "image": "/products/abb/models/classic-ppi.webp",
        "family": "Classic Per Phase Isolation Boards"
      },
      {
        "name": "Classic Vertical TPN",
        "tag": "4 to 12 way",
        "desc": "Vertical boards with MCB, XT1 160 A or XT3 250 A incomer.",
        "features": [
          "Ways: 4 / 6 / 8 / 12",
          "Incomer: MCB or Tmax XT MCCB",
          "Protection: IP43"
        ],
        "image": "/products/abb/models/classic-vtpn-xt1.webp",
        "family": "Classic Vertical TPN Boards"
      },
      {
        "name": "Classic 7 Segment, Phase Selector and Flexy",
        "tag": "4 to 12 way",
        "desc": "Special Classic boards: 7 segment, 63 A phase selector, and flexy tier rows.",
        "features": [
          "7 segment: 4 / 6 / 8 / 12 way",
          "Phase selector: 4 / 6 / 8 / 12 way",
          "Flexy tier: 26 to 56 modules",
          "Protection: IP43"
        ],
        "image": "/products/abb/models/classic-7seg.webp",
        "family": "Classic 7 Segment, Phase Selector and Flexy Boards"
      },
      {
        "name": "Mistral IP65 Enclosures",
        "tag": "4 to 54 modules",
        "desc": "Sealed enclosures with a transparent door for dusty and wet places.",
        "features": [
          "Modules: 4 to 54",
          "Protection: IP65",
          "Terminals: with or without connectors"
        ],
        "image": "/products/abb/models/mistral.webp",
        "family": "Mistral IP65 Enclosures"
      },
      {
        "name": "Enclosures and Socket Boards",
        "tag": "2 to 8 modules",
        "desc": "Small metal enclosures, plug and socket boards, and single MCCB enclosures.",
        "features": [
          "Metal enclosure: 2 / 4 / 6 / 8 modules",
          "Socket board: 20 A, 30 A and 60 A",
          "MCCB enclosure: XT1, XT3, A1, A2"
        ],
        "image": "/products/abb/models/itus-enclosure.webp",
        "family": "Enclosures and Socket Boards"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need a distribution board?",
    "ctaText": "Our team can match the board, incomer and outgoing MCBs to your load list."
  },
  "abb/motor-controllers": {
    "brandSlug": "abb",
    "slug": "motor-controllers",
    "category": "Motor Controllers, UMC100.3",
    "label": "Intelligent Motor Management",
    "title": "ABB",
    "titleEm": "Motor Controllers",
    "tagline": "UMC100.3 motor protection, control and communication for motors from 0.24 to 63 A, and up to 850 A with current transformers.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/models/umc-dc.webp",
    "seriesLabel": "UMC100.3 System",
    "seriesTitle": "Controllers, Modules & Interfaces",
    "series": [
      {
        "name": "UMC100.3 Motor Controller",
        "tag": "0.24 to 63 A",
        "desc": "Motor protection, starter control and motor data in one device.",
        "features": [
          "Supply: 24 V DC, or 110 to 240 V AC/DC",
          "Trip classes: 5E to 40E",
          "I/O: 6 digital inputs, 4 digital outputs, 1 PTC input",
          "Versions: standard, ATEX, ATEX with conformal coating"
        ],
        "image": "/products/abb/models/umc-dc.webp",
        "family": "UMC100.3 Motor Controllers"
      },
      {
        "name": "Expansion Modules",
        "tag": "DX, VI and AI",
        "desc": "More inputs and outputs, voltage and power measurement, and temperature inputs.",
        "features": [
          "Digital: DX111, DX122",
          "Voltage: VI150, VI155, 150 to 690 V AC",
          "Analogue: AI111, PT100, mA and V"
        ],
        "image": "/products/abb/models/umc-dx122.webp",
        "family": "UMC100.3 Expansion Modules"
      },
      {
        "name": "Communication Interfaces",
        "tag": "5 networks",
        "desc": "Connect the controller to the PLC and SCADA network.",
        "features": [
          "Serial: Profibus DP, Modbus RTU",
          "Ethernet: Modbus TCP, Profinet IO, EtherNet/IP",
          "Controllers: 1, or up to 4 on one interface"
        ],
        "image": "/products/abb/models/umc-pdp32.webp",
        "family": "UMC100.3 Communication Interfaces"
      },
      {
        "name": "Earth Fault Monitors and Current Transformers",
        "tag": "CEM11, CT4L, CT5L",
        "desc": "Sensors for earth leakage and for motors above 63 A.",
        "features": [
          "CEM11: 20 / 35 / 60 / 120 mm hole",
          "CT4L: 60 to 300 A",
          "CT5L: 200 to 850 A"
        ],
        "image": "/products/abb/models/umc-ct5.webp",
        "family": "Earth Fault Monitors and Current Transformers"
      },
      {
        "name": "Panel, Cables and Adapters",
        "tag": "UMC100-PAN",
        "desc": "Operator panel, door mounting cables, adapters and terminal blocks.",
        "features": [
          "Panel: graphic display, 8 languages",
          "Cables: 0.3 to 3 m",
          "Adapter: SMK3.0"
        ],
        "image": "/products/abb/models/umc-pan.webp",
        "family": "UMC100.3 Accessories"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Planning a motor control centre?",
    "ctaText": "Our team can match the controller, modules and network interface to your motors and PLC."
  },
  "abb/energy-meters": {
    "brandSlug": "abb",
    "slug": "energy-meters",
    "category": "Energy Meters",
    "label": "M2M & EQmatic Energy Meters",
    "title": "ABB",
    "titleEm": "Energy Meters",
    "tagline": "Network analysers and DIN rail energy meters with Modbus.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/energy-meters-m2m-network-analyser.webp",
    "seriesLabel": "Meter Lineup",
    "seriesTitle": "ABB Energy Meters",
    "series": [
      {
        "name": "M4M Network Analyser",
        "tag": "Power quality",
        "desc": "Fully connected network analyser for accurate energy monitoring and complete power quality analysis.",
        "features": [
          "Phase: 3 phase",
          "Measures: kWh, power, power factor, THD",
          "Comms: Modbus RS485, Modbus TCP, BACnet",
          "Mount: DIN rail or panel",
          "Use: energy efficiency and power quality monitoring"
        ],
        "image": "/products/abb/energy-meters-m4m-network-analyser.webp"
      },
      {
        "name": "M2M Network Analyser",
        "tag": "Switchboard metering",
        "desc": "Panel mounted network analyser with LCD display for bidirectional energy metering and remote monitoring.",
        "features": [
          "Phase: 1 and 3 phase",
          "Measures: kWh bidirectional, A, V, frequency, THD",
          "Comms: Modbus RS485, Ethernet, digital and relay outputs",
          "Mount: panel 96 x 96 mm",
          "Use: remote switchboard and generation monitoring"
        ],
        "image": "/products/abb/energy-meters-m2m-network-analyser.webp"
      },
      {
        "name": "EQmatic Energy Analyzer QA/S",
        "tag": "Web data logger",
        "desc": "Compact web based energy analyser that logs, stores and visualises consumption data from connected meters.",
        "features": [
          "Inputs: electricity, gas, water, heat meters",
          "Storage: up to 3 years of logged data",
          "Comms: M-Bus master or Modbus RTU plus Ethernet web interface",
          "Mount: DIN rail",
          "Use: visualisation and cost analysis of up to 64 meters"
        ],
        "image": "/products/abb/energy-meters-eqmatic-energy-analyzer-qa-s.webp"
      },
      {
        "name": "B23 / B24 Energy Meter",
        "tag": "MID billing",
        "desc": "Compact three phase DIN rail energy meter with backlit display for billing grade consumption metering.",
        "features": [
          "Phase: 3 phase",
          "Measures: kWh import and export, multi tariff",
          "Comms: Modbus RS485, M-Bus, pulse output",
          "Mount: DIN rail, MID approved",
          "Use: sub metering, B23 direct 65 A, B24 via CT"
        ],
        "image": "/products/abb/energy-meters-b23-b24-energy-meter.webp"
      },
      {
        "name": "A43 / A44 Energy Meter",
        "tag": "Advanced metering",
        "desc": "Three phase DIN rail meter with instrumentation, alarms and event logging for demanding installations.",
        "features": [
          "Phase: 3 phase, 3 or 4 wire",
          "Measures: kWh import and export, multi tariff, min max, THD",
          "Comms: Modbus RS485, M-Bus, pulse I/O",
          "Mount: DIN rail, class 0.5S options",
          "Use: advanced sub metering, A43 direct 80 A, A44 via CT"
        ],
        "image": "/products/abb/energy-meters-a43-a44-energy-meter.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need an energy meter?",
    "ctaText": "Our team can match the meter, accuracy class and communication to your monitoring need."
  },
  "abb/soft-starters": {
    "brandSlug": "abb",
    "slug": "soft-starters",
    "category": "Soft Starters",
    "label": "PSR / PSE / PSTX Series",
    "title": "ABB",
    "titleEm": "Soft Starters",
    "tagline": "PSR, PSRC, PSE and PSTX soft starters, 3.9 A to 1250 A.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/soft-starters-soft-starters.webp",
    "seriesLabel": "Soft Starter Lineup",
    "seriesTitle": "ABB Softstarter Series",
    "series": [
      {
        "name": "PSR Compact",
        "tag": "3.9 to 105 A",
        "desc": "The compact range, for soft start and soft stop of small and medium motors.",
        "features": [
          "Current: 3.9 to 105 A",
          "Motor: 1.5 to 55 kW at 415 V",
          "Main voltage: 208 to 600 V AC",
          "Control: 100 to 240 V AC, or 24 V AC/DC",
          "Bypass: built in",
          "Use: pumps, fans, compressors and conveyors"
        ],
        "image": "/products/abb/models/psr.webp",
        "family": "PSR Compact"
      },
      {
        "name": "PSRC for Scroll Compressors",
        "tag": "3.9 to 105 A",
        "desc": "PSR version for scroll compressors, for ambient temperatures from -25 to +60 °C.",
        "features": [
          "Current: 3.9 to 105 A",
          "Motor: 1.5 to 55 kW at 415 V",
          "Control: 100 to 240 V AC",
          "Bypass: built in",
          "Use: scroll compressors"
        ],
        "image": "/products/abb/models/psrc.webp",
        "family": "PSRC for Scroll Compressors"
      },
      {
        "name": "PSE Efficient",
        "tag": "18 to 370 A",
        "desc": "General purpose soft starter with torque control and built in motor overload protection.",
        "features": [
          "Current: 18 to 370 A",
          "Motor: 7.5 to 200 kW at 415 V",
          "Main voltage: 208 to 600 V AC",
          "Control: 100 to 250 V AC",
          "Bypass and Modbus RTU: built in",
          "Use: pumps, fans, compressors and conveyors"
        ],
        "image": "/products/abb/models/pse.webp",
        "family": "PSE Efficient"
      },
      {
        "name": "PSTX Advanced",
        "tag": "30 to 1250 A",
        "desc": "Advanced soft starter that controls all three phases, with full motor protection and pump functions.",
        "features": [
          "Current: 30 to 1250 A",
          "Motor: 15 to 710 kW at 415 V",
          "Main voltage: 208 to 600 V or 208 to 690 V AC",
          "Control: 100 to 250 V AC",
          "Bypass and Modbus RTU: built in",
          "Use: large pumps, fans, compressors and heavy loads"
        ],
        "image": "/products/abb/models/pstx.webp",
        "family": "PSTX Advanced"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need a soft starter?",
    "ctaText": "Our team can size the softstarter current and bypass for your motor."
  },
  "abb/push-buttons": {
    "brandSlug": "abb",
    "slug": "push-buttons",
    "category": "Push Buttons & Signalling",
    "label": "Compact & Modular 22mm",
    "title": "Push Buttons",
    "titleEm": "& Signalling",
    "tagline": "22mm pushbuttons, pilot lights, selectors, joysticks and emergency stops.",
    "intro": "ABB is a global leader in electrification and automation, supplying contactors, circuit breakers, switches, metering and control products for industrial and building installations. SSC Control is an authorised ABB partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/abb/push-buttons-push-buttons-signalling.webp",
    "seriesLabel": "Pilot Device Lineup",
    "seriesTitle": "22mm Pilot Devices",
    "series": [
      {
        "name": "Compact Pushbuttons",
        "tag": "22mm, contacts built in",
        "desc": "Pushbuttons with the contacts built in, flush or extended, for fast panel mounting.",
        "features": [
          "Type: flush or extended, momentary or maintained",
          "Size: 22 mm",
          "Illumination: none",
          "Contacts: 1 or 2, built in",
          "Use: machine control panels"
        ],
        "image": "/products/abb/models/cp-flush.webp",
        "family": "Compact Pushbuttons"
      },
      {
        "name": "Compact Selector Switches",
        "tag": "2 and 3 position",
        "desc": "Two and three position selector switches with contacts built in, maintained or momentary.",
        "features": [
          "Type: selector, 2 or 3 position",
          "Size: 22 mm",
          "Illumination: none",
          "Contacts: 1 or 2, built in",
          "Use: hand and auto, local and remote"
        ],
        "image": "/products/abb/models/css.webp",
        "family": "Compact Selector Switches"
      },
      {
        "name": "Compact Emergency Stops",
        "tag": "30 and 40mm head",
        "desc": "Red emergency stops and black machine stops with twist, pull or key release and contacts built in.",
        "features": [
          "Type: emergency stop or machine stop",
          "Size: 22 mm hole, 30 or 40 mm mushroom",
          "Contacts: 1 NC, 2 NC or 1 NO + 1 NC, positive opening",
          "Use: stop circuits on machinery"
        ],
        "image": "/products/abb/models/ce4-twist.webp",
        "family": "Compact Emergency and Machine Stops"
      },
      {
        "name": "CL2 Compact Pilot Lights",
        "tag": "22mm modular",
        "desc": "Integrated LED indicator lamps in a single piece housing for clear panel status signalling.",
        "features": [
          "Type: pilot light",
          "Size: 22 mm",
          "Illumination: built in LED",
          "Use: status and signalling on control panels"
        ],
        "image": "/products/abb/models/cl2.webp",
        "family": "Compact Pilot Lights"
      },
      {
        "name": "Modular Pushbuttons",
        "tag": "22mm modular",
        "desc": "Flexible operator range where heads, fixing collars and contact blocks are ordered separately.",
        "features": [
          "Type: pushbutton, flush or extended",
          "Size: 22 mm",
          "Illumination: optional LED versions",
          "Contacts: snap on 1 NO or 1 NC, stackable",
          "Use: custom built control and signalling stations"
        ],
        "image": "/products/abb/models/mp-flush.webp",
        "family": "Modular Pushbuttons"
      },
      {
        "name": "Modular Emergency Stops",
        "tag": "30, 40 and 60mm head",
        "desc": "Mushroom operators with twist, pull or key release, plain or illuminated, for use with separate contact blocks.",
        "features": [
          "Type: emergency stop or machine stop",
          "Size: 22 mm hole, 30, 40 or 60 mm mushroom",
          "Illumination: optional",
          "Contacts: add-on blocks",
          "Use: machine stop circuits"
        ],
        "image": "/products/abb/models/mpep4-r.webp",
        "family": "Modular Emergency and Machine Stops"
      },
      {
        "name": "Modular Selector Switches",
        "tag": "2 and 3 position",
        "desc": "Selector switches with a short or long handle, or with a key, for use with separate contact blocks.",
        "features": [
          "Type: selector or key switch",
          "Size: 22 mm",
          "Illumination: none",
          "Contacts: add-on blocks",
          "Use: mode selection and authorised access"
        ],
        "image": "/products/abb/models/mss.webp",
        "family": "Modular Selector Switches"
      },
      {
        "name": "Modular Pilot Lights",
        "tag": "Lens and LED block",
        "desc": "ML1 pilot light heads and MLBL lamp blocks in five control voltages.",
        "features": [
          "Type: pilot light head and lamp block",
          "Size: 22 mm",
          "Illumination: LED block, 24 to 230 V",
          "Use: status lamps in control panels"
        ],
        "image": "/products/abb/models/ml1-red.webp",
        "family": "Modular Pilot Lights and Lamp Blocks"
      },
      {
        "name": "Joysticks and Special Operators",
        "tag": "Joystick, toggle, double button",
        "desc": "Joysticks, toggle switches, double pushbuttons, reset buttons and potentiometers.",
        "features": [
          "Type: joystick, toggle, double button, potentiometer",
          "Size: 22 mm",
          "Contacts: add-on blocks",
          "Use: cranes, positioning and drive speed setting"
        ],
        "image": "/products/abb/models/mjs.webp",
        "family": "Joysticks and Special Operators"
      },
      {
        "name": "Contact Blocks",
        "tag": "1 NO / 1 NC",
        "desc": "Snap-on contact blocks and holders for every modular operator.",
        "features": [
          "Type: contact block and holder",
          "Contacts: 1 NO or 1 NC, up to 6 per operator",
          "Use: behind modular operators"
        ],
        "image": "/products/abb/models/mcb-nc.webp",
        "family": "Contact Blocks and Holders"
      },
      {
        "name": "CB1 Buzzers",
        "tag": "Continuous or pulsating",
        "desc": "Panel buzzers for four control voltages.",
        "features": [
          "Type: buzzer",
          "Size: 22 mm",
          "Use: alarms on control panels"
        ],
        "image": "/products/abb/models/cb1.webp",
        "family": "Buzzers"
      },
      {
        "name": "Stop Stations and Enclosures",
        "tag": "1 to 6 seat",
        "desc": "Assembled stop stations and empty plastic enclosures for compact and modular operators.",
        "features": [
          "Type: assembled station or empty enclosure",
          "Size: 1, 2, 3, 4 or 6 operators",
          "Use: conveyors, pump sets and local control"
        ],
        "image": "/products/abb/models/enclosures.webp",
        "family": "Enclosures"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need pilot devices?",
    "ctaText": "Our team can specify pushbuttons, pilot lights and emergency stops for your panel."
  },
  "abb/overload-relays": {
    "brandSlug": "abb",
    "slug": "overload-relays",
    "category": "Overload Relays",
    "label": "Thermal and Electronic Relays",
    "title": "Overload",
    "titleEm": "Relays",
    "tagline": "TF, TA and T16 thermal relays, E and EF electronic relays, 0.1 to 1250 A.",
    "intro": "An overload relay sits below the contactor and trips it when the motor draws too much current or loses a phase. TF relays suit AF contactors, and TA relays suit A and AX contactors. E and EF electronic relays cover a wide range, with a trip class for normal or long starts. SSC Control matches the relay to your contactor and motor.",
    "heroImage": "/products/abb/models/tf42.webp",
    "seriesLabel": "OLR Lineup",
    "seriesTitle": "ABB Overload Relays",
    "series": [
      {
        "name": "TF42",
        "tag": "0.1 to 38 A, for AF contactors",
        "desc": "Thermal relay that mounts directly on AF09 to AF38.",
        "features": [
          "Setting: 0.1 to 38 A in 23 sizes",
          "Trip class: 10",
          "Reset: manual or automatic",
          "Contactors: AF09 to AF38"
        ],
        "image": "/products/abb/models/tf42.webp",
        "family": "TF42"
      },
      {
        "name": "TF65 and TF96",
        "tag": "22 to 96 A, for AF contactors",
        "desc": "Thermal relays for the middle AF contactors.",
        "features": [
          "Setting: TF65 22 to 67 A, TF96 40 to 96 A",
          "Trip class: 10",
          "Reset: manual or automatic",
          "Contactors: AF40 to AF65, AF80 and AF96"
        ],
        "image": "/products/abb/models/tf65.webp",
        "family": "TF65 and TF96"
      },
      {
        "name": "TF140DU",
        "tag": "66 to 142 A, for AF contactors",
        "desc": "Thermal relay for AF116 and AF140.",
        "features": [
          "Setting: 66 to 142 A in 4 sizes",
          "Trip class: ask us to confirm",
          "Reset: manual or automatic",
          "Contactors: AF116, AF140"
        ],
        "image": "/products/abb/models/tf140.webp",
        "family": "TF140DU"
      },
      {
        "name": "EF19 to EF146",
        "tag": "0.1 to 150 A, electronic",
        "desc": "Electronic relays for AF contactors, with one relay covering a wide setting range.",
        "features": [
          "Setting: 0.1 to 150 A in 10 sizes",
          "Trip class: 10E, 20E or 30E, selectable",
          "Contactors: AF09 to AF146",
          "Reset: manual or automatic"
        ],
        "image": "/products/abb/models/ef65.webp",
        "family": "EF19 to EF146"
      },
      {
        "name": "EF205 to E1250DU",
        "tag": "63 to 1250 A, electronic",
        "desc": "Electronic relays for the largest motors.",
        "features": [
          "Setting: 63 to 1250 A in 5 sizes",
          "Trip class: 10E, 20E or 30E, selectable",
          "Contactors: AF190 to AF1650",
          "Reset: manual or automatic"
        ],
        "image": "/products/abb/models/ef-large.webp",
        "family": "EF205 to E1250DU"
      },
      {
        "name": "TA25DU",
        "tag": "0.1 to 32 A, for A and AX contactors",
        "desc": "Thermal relay that mounts directly on A9 to A40 and AX9 to AX40.",
        "features": [
          "Setting: 0.1 to 32 A in 18 sizes",
          "Trip class: 10A",
          "Reset: manual or automatic",
          "Contactors: A9 to A40, AX9 to AX40"
        ],
        "image": "/products/abb/models/ta25.webp",
        "family": "TA25DU"
      },
      {
        "name": "TA42DU and TA75DU",
        "tag": "18 to 80 A, for A and AX contactors",
        "desc": "Thermal relays for the middle A and AX contactors.",
        "features": [
          "Setting: TA42DU 18 to 42 A, TA75DU 22 to 80 A",
          "Trip class: 10A",
          "Reset: manual or automatic",
          "Contactors: A30 to A75, AX32 to AX80"
        ],
        "image": "/products/abb/models/ta42.webp",
        "family": "TA42DU and TA75DU"
      },
      {
        "name": "TA80DU to TA200DU",
        "tag": "29 to 200 A, for A and AX contactors",
        "desc": "Thermal relays for the large A and AX contactors. TA200DU also fits AF190 and AF205.",
        "features": [
          "Setting: 29 to 200 A in 12 sizes",
          "Trip class: 10A",
          "Reset: manual or automatic",
          "Contactors: A95 to A185, AX95 to AX205"
        ],
        "image": "/products/abb/models/ta75.webp",
        "family": "TA80DU to TA200DU"
      },
      {
        "name": "E16DU to E140DU",
        "tag": "0.1 to 140 A, electronic",
        "desc": "Electronic relays for A contactors.",
        "features": [
          "Setting: 0.1 to 140 A in 9 sizes",
          "Trip class: 10E, 20E or 30E, selectable",
          "Contactors: A9 to A110, and B6 and B7 minis",
          "Reset: manual or automatic"
        ],
        "image": "/products/abb/models/e16.webp",
        "family": "E16DU to E140DU"
      },
      {
        "name": "T16",
        "tag": "0.1 to 16 A, for mini contactors",
        "desc": "Thermal relay for the B6, B7 and AS mini contactors.",
        "features": [
          "Setting: 0.1 to 16 A in 18 sizes",
          "Trip class: 10",
          "Reset: manual or automatic",
          "Contactors: B6, B7, AS and ASL"
        ],
        "image": "/products/abb/models/t16.webp",
        "family": "T16"
      }
    ],
    "highlights": [
      {
        "title": "Genuine ABB",
        "text": "Authentic ABB products with full manufacturer warranty."
      },
      {
        "title": "Authorised Partner",
        "text": "SSC Control is an authorised ABB channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Selection Support",
        "text": "Switchgear and control selection support from our engineering team."
      }
    ],
    "ctaTitle": "Need an overload relay?",
    "ctaText": "Tell us the contactor and the motor nameplate current. Our engineers will match the relay and trip class."
  },
  "schmersal/separate-actuator-switches": {
    "brandSlug": "schmersal",
    "slug": "separate-actuator-switches",
    "category": "Safety Switches with Separate Actuator",
    "label": "Separate Actuator",
    "title": "Safety",
    "titleEm": "Switches",
    "tagline": "Separate Actuator for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/separate-actuator-switches-az-16.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "metaTitle": "Schmersal Safety Switches: AZ 15, AZ 16 and AZ 17",
    "metaDescription": "Schmersal AZ 15, AZ 16 and AZ 17 safety switches with separate actuator. Part numbers, contacts, actuators and selection help from SSC Control, India.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Safety Switches with Separate Actuator",
    "series": [
      {
        "name": "AZ 15",
        "tag": "Thermoplastic, 75 mm high",
        "desc": "Mechanical safety switch with separate actuator in a short thermoplastic housing for sliding and hinged guards.",
        "features": [
          "Type: mechanical tongue actuator interlock",
          "Contacts: 1NC, positive break",
          "Actuation: separate actuator",
          "Housing: thermoplastic, double insulated"
        ],
        "image": "/products/schmersal/models/az-15.webp",
        "family": "AZ 15"
      },
      {
        "name": "AZ 16",
        "tag": "Thermoplastic",
        "desc": "Versatile mechanical safety switch with separate, individually coded actuator for guard monitoring.",
        "features": [
          "Type: mechanical tongue actuator interlock",
          "Contacts: up to 3, positive break NC",
          "Rated voltage: up to 240V AC",
          "Housing: thermoplastic, double insulated"
        ],
        "image": "/products/schmersal/separate-actuator-switches-az-16.webp",
        "family": "AZ 16"
      },
      {
        "name": "AZ 17",
        "tag": "Compact, 8 planes",
        "desc": "Small thermoplastic safety switch with eight actuating planes for flexible mounting in confined spaces.",
        "features": [
          "Type: mechanical tongue actuator interlock",
          "Contacts: 2NC or 1NO + 1NC, positive break",
          "Actuation: 8 actuating planes, coded actuator",
          "Housing: thermoplastic, double insulated"
        ],
        "image": "/products/schmersal/separate-actuator-switches-az-17.webp",
        "family": "AZ 17"
      },
      {
        "name": "AZ 200",
        "tag": "RFID electronic",
        "desc": "Electronic non contact safety sensor with separate RFID coded actuator and high coding to ISO 14119.",
        "features": [
          "Type: RFID electronic safety sensor",
          "Output: 2 safety outputs (OSSD)",
          "Rated voltage: 24V DC",
          "Housing: thermoplastic"
        ],
        "image": "/products/schmersal/separate-actuator-switches-az-200.webp",
        "family": "AZ 200"
      },
      {
        "name": "AZ 201",
        "tag": "RFID, series wiring",
        "desc": "Electronic RFID safety switch with actuator offset tolerance for serial wiring of multiple guards.",
        "features": [
          "Type: RFID electronic safety switch",
          "Output: 2 OSSD, series wirable",
          "Rated voltage: 24V DC",
          "Housing: thermoplastic with status LEDs"
        ],
        "image": "/products/schmersal/separate-actuator-switches-az-201.webp",
        "family": "AZ 201"
      },
      {
        "name": "Actuators",
        "tag": "For AZ, AZM and BNS",
        "desc": "Key actuators, contact bridges and coded magnets. Each switch works only with its own actuator.",
        "features": [
          "Type: actuators and magnets",
          "Smallest radius: 45 mm with the flexible B2"
        ],
        "image": "/products/schmersal/models/safety-switch-actuators.webp",
        "family": "Actuators"
      },
      {
        "name": "Accessories",
        "tag": "Slot seals, screws, retainers",
        "desc": "Slot seals, tamper-proof screws and holders for AZ switches and AZM interlocks.",
        "features": [
          "For: AZ and AZM switches",
          "Screws: M5 x 12, one-way",
          "Key: Triangular, M5"
        ],
        "image": "/products/schmersal/models/az-and-azm-accessories.webp",
        "family": "Accessories"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/solenoid-interlocks": {
    "brandSlug": "schmersal",
    "slug": "solenoid-interlocks",
    "category": "Solenoid Interlocks",
    "label": "Guard Locking",
    "title": "Solenoid",
    "titleEm": "Interlocks",
    "tagline": "Guard Locking for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/models/kazm1f03.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "metaTitle": "Schmersal Solenoid Interlocks: AZM 170 and TZF",
    "metaDescription": "Schmersal solenoid interlocks for guard doors: AZM 170, TZF, AZM161, AZM201 and more. Holding force, contacts and selection help from SSC Control, India.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Solenoid Interlocks",
    "series": [
      {
        "name": "AZM40",
        "tag": "RFID, ultra compact",
        "desc": "The compact electronic solenoid interlock with RFID coding and high holding force in a small body.",
        "features": [
          "Type: electronic guard locking, bistable RFID",
          "Locking force: 2000 N",
          "Output: 2 safety outputs (OSSD)",
          "Housing: thermoplastic, 119.5 x 40 x 20 mm"
        ],
        "image": "/products/schmersal/solenoid-interlocks-azm40.webp",
        "family": "AZM40"
      },
      {
        "name": "AZM150",
        "tag": "Slimline",
        "desc": "Slimline solenoid interlock combinable with three actuators for sliding and revolving doors.",
        "features": [
          "Type: electromechanical guard locking",
          "Locking force: 1500 N",
          "Contacts: NO / NC safety contacts",
          "Housing: glass fibre reinforced thermoplastic"
        ],
        "image": "/products/schmersal/solenoid-interlocks-azm150.webp",
        "family": "AZM150"
      },
      {
        "name": "AZM161",
        "tag": "Versatile",
        "desc": "Established electromechanical solenoid interlock with large wiring space for heavy guard doors.",
        "features": [
          "Type: electromechanical guard locking",
          "Locking force: up to 2000 N",
          "Contacts: up to 3, positive break NC",
          "Rated voltage: 24V DC or 230V AC"
        ],
        "image": "/products/schmersal/models/kazm1f03.webp",
        "family": "AZM 161"
      },
      {
        "name": "AZM201",
        "tag": "AS-i / series wiring",
        "desc": "Electromechanical solenoid interlock with detached design and series connection for multiple doors.",
        "features": [
          "Type: electromechanical guard locking",
          "Locking force: up to 2000 N",
          "Inputs/Outputs: 2 safety inputs and 2 outputs",
          "Housing: thermoplastic"
        ],
        "image": "/products/schmersal/solenoid-interlocks-azm201.webp",
        "family": "AZM201"
      },
      {
        "name": "AZM300",
        "tag": "RFID, 3D actuator",
        "desc": "RFID solenoid interlock with rotatable head and three actuating directions plus integrated latching.",
        "features": [
          "Type: electronic guard locking, RFID",
          "Locking force: 1000 N",
          "Output: 2 safety outputs (OSSD)",
          "Housing: thermoplastic, rotatable head"
        ],
        "image": "/products/schmersal/solenoid-interlocks-azm300.webp",
        "family": "AZM300"
      },
      {
        "name": "AZM 170",
        "tag": "Compact, 1000 N",
        "desc": "Slim solenoid interlock with a key actuator, in power to unlock and power to lock versions.",
        "features": [
          "Type: solenoid interlock, separate actuator",
          "Locking force: 1000 N",
          "Output: 1NO + 1NC contacts",
          "Housing: thermoplastic, IP67"
        ],
        "image": "/products/schmersal/models/azm-170.webp",
        "family": "AZM 170"
      },
      {
        "name": "TZF",
        "tag": "Power to unlock, 1500 N",
        "desc": "Solenoid interlock with separate contacts for the door and the solenoid, and a key for manual release.",
        "features": [
          "Type: solenoid interlock, separate actuator",
          "Locking force: 1500 N",
          "Output: door and solenoid contacts",
          "Housing: thermoplastic, IP65 and IP67"
        ],
        "image": "/products/schmersal/models/tzf.webp",
        "family": "TZF"
      },
      {
        "name": "AZM 190",
        "tag": "Narrow housing",
        "desc": "Solenoid interlock in a narrow housing for guard doors on aluminium profiles.",
        "features": [
          "Principle: Power to unlock",
          "Holding force, FZh: 1,950 N",
          "Contacts: Solenoid 1NO + 1NC, actuator 1NO",
          "Solenoid voltage: 24 V DC"
        ],
        "image": "/products/schmersal/models/kazm1f76.webp",
        "family": "AZM 190"
      },
      {
        "name": "AZM 415",
        "tag": "Heavy doors",
        "desc": "Metal solenoid interlock with a high holding force for heavy guard doors.",
        "features": [
          "Principle: Power to unlock",
          "Holding force, FZh: 3,500 N",
          "Contacts: Solenoid 1NO + 1NC, actuator 1NO + 1NC",
          "Solenoid voltage: 24 V AC/DC"
        ],
        "image": "/products/schmersal/models/kazm4f15.webp",
        "family": "AZM 415"
      },
      {
        "name": "Interlock Actuators",
        "tag": "For AZM interlocks",
        "desc": "Straight, angled and flexible actuators for AZM interlocks. Each interlock needs its own type.",
        "features": [
          "For: AZM and TZ interlocks",
          "Types: Straight, flexible and handle",
          "Smallest radius: 50 mm with B6"
        ],
        "image": "/products/schmersal/models/interlock-actuators.webp",
        "family": "Interlock Actuators"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/position-switches": {
    "brandSlug": "schmersal",
    "slug": "position-switches",
    "category": "Position Switches / Limit Switches",
    "label": "Limit Switches",
    "title": "Position",
    "titleEm": "Switches",
    "tagline": "Limit Switches for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/models/k335hf01.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "metaTitle": "Schmersal Position and Limit Switches: 236, 335, 336",
    "metaDescription": "Schmersal position and limit switches: 236, 335 and 336 series, PS116, PS215 and PS315. Part numbers, contacts and selection help from SSC Control, India.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Position Switches / Limit Switches",
    "series": [
      {
        "name": "PS116",
        "tag": "Compact modular",
        "desc": "Extremely compact modular position switch for monitoring presence and position of moving parts.",
        "features": [
          "Type: position switch, modular",
          "Contacts: snap or slow action, e.g. 1NO + 1NC",
          "Housing: die-cast zinc and thermoplastic, IP66/67",
          "Actuation: interchangeable actuators, elevator duty to EN 81"
        ],
        "image": "/products/schmersal/position-switches-ps116.webp",
        "family": "PS116"
      },
      {
        "name": "PS215",
        "tag": "Mid size modular",
        "desc": "Mid size position switch sharing the modular actuator system for general position sensing.",
        "features": [
          "Type: position switch, modular",
          "Contacts: snap or slow action elements",
          "Housing: die-cast metal / thermoplastic, IP66/67",
          "Actuation: wide range of interchangeable actuators"
        ],
        "image": "/products/schmersal/position-switches-ps215.webp",
        "family": "PS215"
      },
      {
        "name": "PS315",
        "tag": "Heavy duty modular",
        "desc": "Larger heavy duty position switch for robust industrial limit switching.",
        "features": [
          "Type: position switch, modular",
          "Contacts: snap or slow action elements",
          "Housing: die-cast metal, IP66/67",
          "Actuation: interchangeable plungers and roller levers"
        ],
        "image": "/products/schmersal/position-switches-ps315.webp",
        "family": "PS315"
      },
      {
        "name": "236 Series",
        "tag": "30 mm, thermoplastic",
        "desc": "Slim position switches to EN 50047 with roller plunger, offset roller lever or adjustable lever.",
        "features": [
          "Type: position switch, snap action",
          "Contacts: 1NO + 1NC",
          "Housing: thermoplastic, IP65 and IP67",
          "Actuation: roller plunger and roller levers"
        ],
        "image": "/products/schmersal/models/z1r-236.webp",
        "family": "236 Series"
      },
      {
        "name": "335 Series",
        "tag": "40 mm, metal",
        "desc": "Strong metal position switches to EN 50041 for machines, conveyors and lift tables.",
        "features": [
          "Type: position switch, snap or slow action",
          "Contacts: 1NO + 1NC, 2NC or 3NC",
          "Housing: painted metal",
          "Actuation: roller plunger and roller levers"
        ],
        "image": "/products/schmersal/models/z4vh-335.webp",
        "family": "335 Series"
      },
      {
        "name": "336 Series",
        "tag": "40 mm, thermoplastic",
        "desc": "The 335 size in a double-insulated plastic housing.",
        "features": [
          "Type: position switch, snap action",
          "Contacts: 1NO + 1NC",
          "Housing: thermoplastic, IP65 and IP67",
          "Actuation: adjustable roller lever"
        ],
        "image": "/products/schmersal/models/z4v7h-336.webp",
        "family": "336 Series"
      },
      {
        "name": "ZS 232",
        "tag": "Switch insert",
        "desc": "Open switch insert with plunger for use inside another housing.",
        "features": [
          "Type: switch insert, snap action",
          "Contacts: 1NO + 1NC",
          "Housing: open insert, IP40",
          "Actuation: stainless steel plunger"
        ],
        "image": "/products/schmersal/models/zs-232.webp",
        "family": "ZS 232"
      },
      {
        "name": "235 Series",
        "tag": "Metal, 30 mm",
        "desc": "Slim metal position switch to EN 50047, with plunger, roller plunger or roller lever.",
        "features": [
          "Actuator: Roller plunger",
          "Contacts: 1NO + 1NC",
          "Contact action: Snap action",
          "Housing: Zinc die-cast"
        ],
        "image": "/products/schmersal/models/k235rf01.webp",
        "family": "235 Series"
      },
      {
        "name": "256 Series",
        "tag": "Wide housing",
        "desc": "Thermoplastic position switch with two cable entries.",
        "features": [
          "Actuator: Angle roller lever",
          "Contacts: 1NO + 1NC",
          "Contact action: Snap action",
          "Housing: Glass-fibre reinforced thermoplastic"
        ],
        "image": "/products/schmersal/models/k256kf04.webp",
        "family": "256 Series"
      },
      {
        "name": "330 and 332 Series",
        "tag": "Metal, 40 mm",
        "desc": "Metal position switches with plunger, roller lever or spring rod.",
        "features": [
          "Actuator: Roller lever",
          "Contacts: 1NO + 1NC",
          "Contact action: Snap action",
          "Housing: Light alloy, die-cast, painted"
        ],
        "image": "/products/schmersal/models/km330f15.webp",
        "family": "330 and 332 Series"
      },
      {
        "name": "Heavy-Duty Series",
        "tag": "016, 422 and 441",
        "desc": "Robust position switches for cranes, gates, conveyors and other hard use.",
        "features": [
          "Actuator: Roller lever",
          "Contacts: 1NC",
          "Contact action: Slow action, double break",
          "Housing: Cast iron, galvanised, painted"
        ],
        "image": "/products/schmersal/models/kt422f09.webp",
        "family": "Heavy-Duty Series"
      },
      {
        "name": "Miniature Switches",
        "tag": "Small, with cable",
        "desc": "Very small position switch with a fixed cable for tight spaces.",
        "features": [
          "Actuator: Telescopic plunger",
          "Contacts: 1NO",
          "Contact action: Snap action, self-cleaning contact",
          "Housing: Glass-fibre reinforced thermoplastic"
        ],
        "image": "/products/schmersal/models/km661f03.webp",
        "family": "Miniature Switches"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/pull-wire-estop": {
    "brandSlug": "schmersal",
    "slug": "pull-wire-estop",
    "category": "Pull-Wire Emergency Stop Switches",
    "label": "Rope Pull E-Stop",
    "title": "Pull-Wire",
    "titleEm": "Emergency Stop",
    "tagline": "Rope Pull E-Stop for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/pull-wire-estop-zq-900.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "metaTitle": "Schmersal Pull-Wire Switches: ZQ 700 and ZQ 900",
    "metaDescription": "Schmersal pull-wire emergency stop switches ZQ 700 and ZQ 900 with rope fittings. Rope lengths, contacts and selection help from SSC Control, India.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Pull-Wire Emergency Stop Switches",
    "series": [
      {
        "name": "ZQ 700",
        "tag": "Thermoplastic",
        "desc": "Compact thermoplastic pull wire emergency stop switch for shorter rope runs on machines and conveyors.",
        "features": [
          "Type: pull wire emergency stop",
          "Rope length: up to 10 m",
          "Contacts: 1NO + 1NC or 2NC, snap action",
          "Reset: manual latching, IP67"
        ],
        "image": "/products/schmersal/pull-wire-estop-zq-700.webp",
        "family": "ZQ 700"
      },
      {
        "name": "ZQ 900",
        "tag": "Metal, long haul",
        "desc": "Rugged metal pull wire switch for long conveyor lines needing continuous emergency stop.",
        "features": [
          "Type: pull wire emergency stop",
          "Rope length: up to 75 m",
          "Contacts: NC / NO combinations",
          "Reset: manual latch, metal housing"
        ],
        "image": "/products/schmersal/pull-wire-estop-zq-900.webp",
        "family": "ZQ 900"
      },
      {
        "name": "ZQ 901",
        "tag": "Stainless steel",
        "desc": "Stainless steel pull wire emergency stop switch for hygienic and corrosive environments.",
        "features": [
          "Type: pull wire emergency stop",
          "Rope length: up to 75 m",
          "Contacts: NC / NO combinations",
          "Reset: manual latch, stainless housing"
        ],
        "image": "/products/schmersal/pull-wire-estop-zq-901.webp",
        "family": "ZQ 901"
      },
      {
        "name": "RS 655",
        "tag": "Two side",
        "desc": "Pull wire switch for two side rope operation covering very long protected sections from one device.",
        "features": [
          "Type: pull wire emergency stop",
          "Rope length: up to 2 x 100 m",
          "Contacts: safety NC plus signalling",
          "Reset: manual latch"
        ],
        "image": "/products/schmersal/pull-wire-estop-rs-655.webp",
        "family": "RS 655"
      },
      {
        "name": "T3Z 068",
        "tag": "Heavy duty",
        "desc": "Heavy duty metal pull wire switch with two side operation for demanding industrial lines.",
        "features": [
          "Type: pull wire emergency stop",
          "Rope length: up to 2 x 50 m",
          "Contacts: 1NC / 1NO and variants",
          "Reset: manual latch, cast housing"
        ],
        "image": "/products/schmersal/pull-wire-estop-t3z-068.webp",
        "family": "T3Z 068"
      },
      {
        "name": "Pull-Wire Fittings",
        "tag": "For 5 mm rope",
        "desc": "Eyebolt, shackle, tensioner, wire clamp and thimble for a complete rope run.",
        "features": [
          "Type: rope fittings",
          "Rope: 5 mm"
        ],
        "image": "/products/schmersal/models/pull-wire-fittings.webp",
        "family": "Pull-Wire Fittings"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/safety-sensors": {
    "brandSlug": "schmersal",
    "slug": "safety-sensors",
    "category": "Safety Sensors",
    "label": "Non-Contact Sensors",
    "title": "Safety",
    "titleEm": "Sensors",
    "tagline": "Non-Contact Sensors for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/safety-sensors-css-300.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "metaTitle": "Schmersal Safety Sensors: BNS, RSS and CSS",
    "metaDescription": "Schmersal safety sensors for guard doors: coded magnetic BNS 250 and BNS 33, RFID RSS and CSS 300. Part numbers and selection help from SSC Control, India.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Safety Sensors",
    "series": [
      {
        "name": "CSS 300",
        "tag": "Electronic coded",
        "desc": "Electronic coded safety sensor using pulse echo technology that can daisy chain up to 31 devices.",
        "features": [
          "Technology: coded electronic, pulse echo",
          "Coding: standard, individual, permanent",
          "Output: 2 PNP safety outputs, cross monitored",
          "Use: series wiring up to 31 sensors"
        ],
        "image": "/products/schmersal/safety-sensors-css-300.webp",
        "family": false
      },
      {
        "name": "RSS 16",
        "tag": "Compact RFID",
        "desc": "Compact RFID safety sensor with three actuating directions and individual coding for tamper resistant monitoring.",
        "features": [
          "Technology: RFID non contact",
          "Coding: standard, unique, repeatable",
          "Sensing: assured distance approx 8 mm",
          "Output: 2 OSSD plus diagnostic"
        ],
        "image": "/products/schmersal/safety-sensors-rss-16.webp",
        "family": "RSS 16"
      },
      {
        "name": "RSS 260",
        "tag": "Hinge friendly RFID",
        "desc": "RFID safety sensor in a flat housing with side and head actuation that mounts without angle brackets.",
        "features": [
          "Technology: RFID non contact",
          "Coding: standard, unique, individual",
          "Sensing: assured distance approx 8 mm",
          "Output: 2 OSSD plus diagnostic"
        ],
        "image": "/products/schmersal/safety-sensors-rss-260.webp",
        "family": "RSS 260"
      },
      {
        "name": "BNS 33",
        "tag": "Coded magnetic",
        "desc": "Coded magnetic safety sensor with dual reed contacts that only responds to its matching target.",
        "features": [
          "Technology: magnetic coded reed",
          "Coding: coded reed combination",
          "Sensing: assured distance approx 5 to 8 mm",
          "Output: 2 channel reed (1NO + 1NC variants)"
        ],
        "image": "/products/schmersal/safety-sensors-bns-33.webp",
        "family": "BNS 33"
      },
      {
        "name": "BNS 250",
        "tag": "Small coded magnetic",
        "desc": "Small coded magnetic sensor for guards, with reed contacts and a cable. Works with the BPS 250 magnet.",
        "features": [
          "Technology: magnetic coded reed",
          "Coding: coded reed combination",
          "Sensing: on within 4 mm, off beyond 14 mm",
          "Output: 1NO + 2NC reed contacts"
        ],
        "image": "/products/schmersal/models/bns-250.webp",
        "family": "BNS 250"
      },
      {
        "name": "EX-BNS 250",
        "tag": "ATEX Zone 2 and 22",
        "desc": "The BNS 250 sensor for areas with explosive gas or dust, in a protective enclosure.",
        "features": [
          "Technology: magnetic coded reed",
          "Coding: coded reed combination",
          "Sensing: on within 4 mm, off beyond 14 mm",
          "Output: 1NO + 2NC reed contacts"
        ],
        "image": "/products/schmersal/models/ex-bns-250.webp",
        "family": "EX-BNS 250"
      },
      {
        "name": "RSS 36",
        "tag": "RFID, 106 mm",
        "desc": "Electronic safety sensor with RFID, for hidden or visible mounting and for washdown areas.",
        "features": [
          "Coding: Universal",
          "Performance Level: Up to PL e, Category 4",
          "Switches on at: 10 mm",
          "Connection: Connector M12, 8-pole"
        ],
        "image": "/products/schmersal/models/krss3f11.webp",
        "family": "RSS 36"
      },
      {
        "name": "CSS 180",
        "tag": "M18 round",
        "desc": "Round M18 electronic safety sensor for wiring several guards in series.",
        "features": [
          "Performance Level: Up to PL e, Category 4",
          "Assured switch-on distance: 7 mm",
          "Safety output current: 500 mA",
          "Protection: IP65 and IP67"
        ],
        "image": "/products/schmersal/models/kcss1f03.webp",
        "family": "CSS 180"
      },
      {
        "name": "BNS 16",
        "tag": "Wide, IP69K",
        "desc": "Coded magnetic sensor with screw terminals inside, for washdown areas.",
        "features": [
          "Contacts: 1NO + 2NC",
          "Assured switch-on distance: 8 mm",
          "Actuated by: BPS 16",
          "Protection: IP67 and IP69K"
        ],
        "image": "/products/schmersal/models/kbns1f03.webp",
        "family": "BNS 16"
      },
      {
        "name": "BNS 36",
        "tag": "Side actuation",
        "desc": "Slim coded magnetic sensor that is worked from the side.",
        "features": [
          "Size: 88 x 25 x 13 mm",
          "Contacts: 2NC or 1NO + 1NC",
          "Actuated by: BPS 36",
          "Protection: IP67"
        ],
        "image": "/products/schmersal/models/bns-36-safety-sensors.webp",
        "family": "BNS 36"
      },
      {
        "name": "BNS 120 and BNS 180",
        "tag": "M12 and M18 round",
        "desc": "Round magnetic sensors with a large switching distance.",
        "features": [
          "Thread: M18",
          "Contacts: 2NC",
          "Switches on at: Up to 20 mm",
          "Protection: IP67"
        ],
        "image": "/products/schmersal/models/bns-180-safety-sensors.webp",
        "family": "BNS 120 and BNS 180"
      },
      {
        "name": "BNS 260",
        "tag": "26 x 36 mm",
        "desc": "Very small coded magnetic sensor for guards with little space.",
        "features": [
          "Size: 26 x 36 x 13 mm",
          "Contacts: 2NC, 3NC or 1NO + 1NC",
          "Actuated by: BPS 260",
          "Protection: IP67"
        ],
        "image": "/products/schmersal/models/bns-260-safety-sensors.webp",
        "family": "BNS 260"
      },
      {
        "name": "BNS 300 and BNS 303",
        "tag": "M30 round",
        "desc": "Round M30 coded magnetic sensors that need a single hole.",
        "features": [
          "Thread: M30",
          "Contacts: 2NC or 1NO + 1NC",
          "Connection: M12 connector",
          "Protection: IP67"
        ],
        "image": "/products/schmersal/models/bns-303-safety-sensors.webp",
        "family": "BNS 300 and BNS 303"
      },
      {
        "name": "BNS-B20",
        "tag": "Door handle",
        "desc": "Door handle with a built-in coded magnetic sensor.",
        "features": [
          "Contacts: 1NO + 2NC",
          "Latching force: 100 N",
          "Connection: M12 connector",
          "Protection: IP67"
        ],
        "image": "/products/schmersal/models/bns-b20-door-handle-sensors.webp",
        "family": "BNS-B20"
      },
      {
        "name": "Sensor Actuators",
        "tag": "Magnets and RFID",
        "desc": "Coded magnets and RFID actuators for BNS, RSS and CSS sensors.",
        "features": [
          "For: BNS, RSS and CSS sensors",
          "Types: Coded magnet and RFID",
          "Material: Plastic"
        ],
        "image": "/products/schmersal/models/sensor-actuators.webp",
        "family": "Sensor Actuators"
      },
      {
        "name": "Connecting Cables",
        "tag": "M12 and M8",
        "desc": "Connecting cables for safety sensors, interlocks and light curtains.",
        "features": [
          "Poles: 4 or 8",
          "Length: 5 m or 10 m",
          "Connector: M12 or M8",
          "Protection: IP67 or better"
        ],
        "image": "/products/schmersal/models/m12-connecting-cables.webp",
        "family": "Connecting Cables"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/light-curtains": {
    "brandSlug": "schmersal",
    "slug": "light-curtains",
    "category": "Safety Light Curtains & Light Grids",
    "label": "Type 4 Light Curtains",
    "title": "Safety Light",
    "titleEm": "Curtains & Grids",
    "tagline": "Type 4 Light Curtains for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/light-curtains-slc-440.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Safety Light Curtains & Light Grids",
    "series": [
      {
        "name": "SLC 440",
        "tag": "Finger & hand",
        "desc": "Compact Type 4 multifunctional safety light curtain for finger and hand protection on machines.",
        "features": [
          "Type: Type 4, up to PLe / SIL3",
          "Resolution: 14 / 30 / 50 mm",
          "Range: up to 10 m",
          "Use: finger and hand protection at access points"
        ],
        "image": "/products/schmersal/light-curtains-slc-440.webp",
        "family": "SLC 440"
      },
      {
        "name": "SLC 440 COM",
        "tag": "Bluetooth",
        "desc": "Type 4 light curtain with Bluetooth diagnostics for hand and body protection.",
        "features": [
          "Type: Type 4, up to PLe / SIL3",
          "Resolution: 14 / 30 / 50 mm",
          "Range: up to 10 m with 30 mm resolution",
          "Use: wide guarding zones with app diagnostics"
        ],
        "image": "/products/schmersal/light-curtains-slc-440-com.webp",
        "family": "SLC 440 COM"
      },
      {
        "name": "SLC 420",
        "tag": "High range",
        "desc": "Type 4 safety light curtain offering high range for finger and hand protection in larger areas.",
        "features": [
          "Type: Type 4",
          "Resolution: 14 / 30 / 50 mm",
          "Range: 0.3 to 18 m",
          "Use: finger and hand protection, extended range"
        ],
        "image": "/products/schmersal/light-curtains-slc-420.webp",
        "family": false
      },
      {
        "name": "SLG 440",
        "tag": "Body protection grid",
        "desc": "Type 4 safety light grid with two to four beams for access and body protection.",
        "features": [
          "Type: Type 4, up to PLe / SIL3",
          "Resolution: 2, 3 or 4 beam body detection",
          "Range: up to 12 m",
          "Use: access guarding at machine entry points"
        ],
        "image": "/products/schmersal/models/kslc4f37.webp",
        "family": "SLG 440"
      },
      {
        "name": "SLG 440 COM",
        "tag": "Light grid, Bluetooth",
        "desc": "Type 4 safety light grid with three beams for access protection, with status on a phone.",
        "features": [
          "Protected height: 800 mm",
          "Beams: 3",
          "Range: 0.3 to 12 m",
          "Performance Level: Up to PL e, Category 4"
        ],
        "image": "/products/schmersal/models/kslc4f131.webp",
        "family": "SLG 440 COM"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/emergency-stop-buttons": {
    "brandSlug": "schmersal",
    "slug": "emergency-stop-buttons",
    "category": "Emergency Stop Buttons",
    "label": "E-Stop Devices",
    "title": "Emergency Stop",
    "titleEm": "Buttons",
    "tagline": "E-Stop Devices for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/emergency-stop-buttons-emergency-stop-buttons.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Emergency Stop Buttons",
    "series": [
      {
        "name": "BDF 200",
        "tag": "Control station",
        "desc": "Complete control station combining an emergency stop with illuminated buttons and selector switches.",
        "features": [
          "Type: emergency stop control station",
          "Contacts: configurable contact blocks",
          "Reset: latching",
          "Mounting: surface or profile mount"
        ],
        "image": "/products/schmersal/emergency-stop-buttons-bdf-200.webp",
        "family": "BDF 200"
      },
      {
        "name": "NDR",
        "tag": "Washdown",
        "desc": "Hygienic design emergency stop pushbutton rated for high pressure washdown in food and pharma.",
        "features": [
          "Type: emergency stop pushbutton",
          "Contacts: single, dual or triple blocks",
          "Reset: latching, pull or turn to reset",
          "Mounting: 22.3 mm cutout, IP69K"
        ],
        "image": "/products/schmersal/emergency-stop-buttons-ndr.webp",
        "family": "NDR"
      },
      {
        "name": "RDRZ 45",
        "tag": "Compact mushroom",
        "desc": "Compact latching mushroom emergency stop pushbutton for standard panel mounting.",
        "features": [
          "Type: emergency stop pushbutton",
          "Contacts: NC / NO combinations",
          "Reset: latching, pull to reset",
          "Mounting: 22 mm panel cutout"
        ],
        "image": "/products/schmersal/models/krdr4f02.webp",
        "family": "RDRZ 45"
      },
      {
        "name": "EDRR",
        "tag": "Standard E-Stop",
        "desc": "Standard red mushroom emergency stop pushbutton for general machine control.",
        "features": [
          "Type: emergency stop pushbutton",
          "Contacts: NC / NO combinations",
          "Reset: latching, turn or pull to reset",
          "Mounting: 22 mm panel cutout"
        ],
        "image": "/products/schmersal/emergency-stop-buttons-edrr.webp",
        "family": "EDRR"
      },
      {
        "name": "HDR",
        "tag": "Heavy duty",
        "desc": "Heavy duty emergency stop pushbutton built for robust industrial and outdoor conditions.",
        "features": [
          "Type: emergency stop pushbutton",
          "Contacts: NC / NO combinations",
          "Reset: latching, pull or turn to reset",
          "Mounting: 22 mm panel cutout"
        ],
        "image": "/products/schmersal/models/khdrzf07.webp",
        "family": "HDR"
      },
      {
        "name": "BDF 100",
        "tag": "One device, M12 plug",
        "desc": "Small control station with an emergency stop and a signal lamp for aluminium profiles.",
        "features": [
          "Devices: Emergency stop, signal lamp",
          "Terminals: Connector plug M12, 8-pole",
          "Size (W x H x D): 40 x 99 x 69 mm",
          "Protection: IP65"
        ],
        "image": "/products/schmersal/models/kbdf1f08.webp",
        "family": "BDF 100"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/push-buttons": {
    "brandSlug": "schmersal",
    "slug": "push-buttons",
    "category": "Push Buttons and Selector Switches",
    "label": "Command Devices",
    "title": "Push Buttons",
    "titleEm": "and Selector Switches",
    "metaTitle": "Schmersal Push Buttons, Selector Switches and Joysticks",
    "metaDescription": "Schmersal push buttons, illuminated buttons, selector and key switches, indicator lights and joysticks, up to IP69K. Selection help from SSC Control, India.",
    "tagline": "Command devices for machines and control panels.",
    "finderNote": "Schmersal makes many more versions, such as printed symbols, so send us any part number that is not listed here.",
    "intro": "Schmersal command devices cover push buttons, selector switches, indicator lights and joysticks for 22.3 mm and 30.5 mm panel holes. The N series has a smooth, sealed front for food, pharma and washdown areas. SSC Control is Schmersal's No.1 channel partner and helps you match the button, contact element and lamp.",
    "heroImage": "/products/schmersal/push-buttons-ndl.webp",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Push Buttons, Selector Switches and Joysticks",
    "series": [
      {
        "name": "NDT",
        "tag": "Pushbutton",
        "desc": "Pushbutton with a sealed white membrane for food, pharma and washdown areas.",
        "features": [
          "Type: pushbutton, no lamp",
          "Material: chrome-plated plastic",
          "Panel hole: 22.3 mm",
          "Protection: IP67 and IP69K"
        ],
        "image": "/products/schmersal/push-buttons-ndt.webp",
        "family": "NDT"
      },
      {
        "name": "NDL",
        "tag": "Illuminated pushbutton",
        "desc": "Illuminated pushbutton in the same easy-to-clean shape as the NDT.",
        "features": [
          "Type: illuminated pushbutton",
          "Material: chrome-plated plastic",
          "Panel hole: 22.3 mm",
          "Protection: IP69K"
        ],
        "image": "/products/schmersal/push-buttons-ndl.webp",
        "family": "NDL"
      },
      {
        "name": "NDP and NDTP",
        "tag": "Mushroom button",
        "desc": "Mushroom button for quick hand operation, with a 50 mm (NDP50) or 30 mm (NDTP30) head. Not an emergency stop.",
        "features": [
          "Type: mushroom button, no latching",
          "Material: chrome-plated plastic",
          "Panel hole: 22.3 mm",
          "Protection: IP67 and IP69K"
        ],
        "image": "/products/schmersal/push-buttons-ndp.webp",
        "family": "NDP and NDTP"
      },
      {
        "name": "NWS and NWT",
        "tag": "Selector switch",
        "desc": "Selector switch with a large, easy-grip handle. NWS stays in position, NWT springs back.",
        "features": [
          "Type: selector switch, 2 or 3 positions",
          "Material: chrome-plated plastic",
          "Panel hole: 22.3 mm",
          "Protection: IP67 and IP69K"
        ],
        "image": "/products/schmersal/push-buttons-nws-nwt.webp",
        "family": "NWS and NWT"
      },
      {
        "name": "NML",
        "tag": "Indicator light",
        "desc": "Indicator light with a flat dome, for use with an LED element.",
        "features": [
          "Type: indicator light",
          "Material: chrome-plated plastic",
          "Panel hole: 22.3 mm",
          "Protection: IP67 and IP69K"
        ],
        "image": "/products/schmersal/push-buttons-nml.webp",
        "family": "NML"
      },
      {
        "name": "RDT",
        "tag": "Metal pushbutton",
        "desc": "Pushbutton in anodised aluminium for machine control panels.",
        "features": [
          "Type: pushbutton, no lamp",
          "Material: anodised aluminium",
          "Panel hole: 22.3 mm",
          "Protection: IP65"
        ],
        "image": "/products/schmersal/push-buttons-rdt.webp",
        "family": "RDT"
      },
      {
        "name": "EDT",
        "tag": "Slim metal pushbutton",
        "desc": "Slim aluminium pushbutton with a 29.5 mm front ring, for compact panels.",
        "features": [
          "Type: pushbutton, no lamp",
          "Material: anodised aluminium",
          "Panel hole: 22.3 mm",
          "Protection: IP65"
        ],
        "image": "/products/schmersal/push-buttons-edt.webp",
        "family": "EDT"
      },
      {
        "name": "ESS",
        "tag": "Key selector switch",
        "desc": "Key-operated selector switch for functions that only authorised people should change.",
        "features": [
          "Type: key selector switch",
          "Material: aluminium",
          "Panel hole: 22.3 mm",
          "Protection: IP65"
        ],
        "image": "/products/schmersal/push-buttons-ess.webp",
        "family": "ESS"
      },
      {
        "name": "NK and RK",
        "tag": "Joystick, M12 plug",
        "desc": "Joystick switch for control panels, with a silicone bellows and M12 plug. Spring-return and maintained versions.",
        "features": [
          "Type: joystick switch",
          "Material: plastic, silicone bellows",
          "Panel hole: 22.3 mm",
          "Protection: IP67 and IP69 at the front"
        ],
        "image": "/products/schmersal/push-buttons-nk-rk.webp",
        "family": "NK and RK"
      },
      {
        "name": "WKT",
        "tag": "Joystick, 30.5 mm",
        "desc": "Spring-return joystick switch with screw terminals, for controlling machine movements in two directions.",
        "features": [
          "Type: joystick switch, spring return",
          "Material: anodised aluminium, rubber bellows",
          "Panel hole: 30.5 mm",
          "Protection: IP65"
        ],
        "image": "/products/schmersal/push-buttons-wkt.webp",
        "family": "WKT"
      },
      {
        "name": "EF",
        "tag": "Contact element",
        "desc": "Plug-in contact element that fits behind the button. EF303S.1 has 1NO + 1NC, rated AC-15 8 A at 230 V.",
        "features": [
          "Type: contact element, screw terminals",
          "Material: glass-fibre reinforced plastic",
          "Panel hole: behind the button",
          "Protection: IP20 terminals"
        ],
        "image": "/products/schmersal/push-buttons-ef.webp",
        "family": "EF"
      },
      {
        "name": "ELDE",
        "tag": "LED element",
        "desc": "Plug-in LED element for illuminated buttons and indicator lights, for 24 V AC/DC or 230 V.",
        "features": [
          "Type: LED element, five colours",
          "Material: glass-fibre reinforced plastic",
          "Panel hole: behind the button",
          "Protection: IP20 terminals"
        ],
        "image": "/products/schmersal/push-buttons-elde.webp",
        "family": "ELDE"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Hygienic Fronts",
        "text": "N series buttons up to IP69K for high-pressure cleaning."
      },
      {
        "title": "Complete Sets",
        "text": "Button, mounting flange, contact element and LED element matched by our engineers."
      }
    ],
    "ctaTitle": "Planning an operator panel?",
    "ctaText": "Tell us the functions, colours and contacts you need. Our engineers will match the complete set."
  },
  "schmersal/enabling-devices": {
    "brandSlug": "schmersal",
    "slug": "enabling-devices",
    "category": "Enabling Devices",
    "label": "3-Position Enabling",
    "title": "Enabling",
    "titleEm": "Devices",
    "tagline": "3-Position Enabling for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/enabling-devices-zsd-6.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Enabling Devices",
    "series": [
      {
        "name": "ZSD 6",
        "tag": "Handheld",
        "desc": "Handheld three position enabling switch that permits machine motion only while held in the centre position.",
        "features": [
          "Type: three position enabling switch",
          "Actuation: thumb pressure, panic on overpress",
          "Contacts: 2NO + 1NC",
          "Rating: 1.5 A at 125 V AC, IP65"
        ],
        "image": "/products/schmersal/models/zsd6cc.webp",
        "family": "ZSD 6"
      },
      {
        "name": "ZSD 5",
        "tag": "Compact",
        "desc": "Compact three position enabling switch with prewired cable for handheld control devices.",
        "features": [
          "Type: three position enabling switch",
          "Actuation: thumb pressure with panic",
          "Contacts: 2NO + 1NC",
          "Rating: 1.5 A at 125 V AC, IP66"
        ],
        "image": "/products/schmersal/models/zsd5cc.webp",
        "family": "ZSD 5"
      },
      {
        "name": "ZSD 6 Module",
        "tag": "Switch module",
        "desc": "Three position enabling switch module supplied without cable for custom wiring into control housings.",
        "features": [
          "Type: three position enabling switch",
          "Actuation: two stage with panic position",
          "Contacts: 2NO enabling plus stop option",
          "Rating: up to 24V DC, IP54"
        ],
        "image": "/products/schmersal/enabling-devices-zsd-6-module.webp",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/safety-mats-edges": {
    "brandSlug": "schmersal",
    "slug": "safety-mats-edges",
    "category": "Safety Mats & Safety Edges",
    "label": "Pressure Sensitive",
    "title": "Safety Mats",
    "titleEm": "& Safety Edges",
    "tagline": "Pressure Sensitive for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/safety-mats-edges-sms-4.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Safety Mats & Safety Edges",
    "series": [
      {
        "name": "SMS 4",
        "tag": "Mat, alu profile",
        "desc": "Pressure sensitive safety mat with aluminium edge profile that detects when a person steps on the floor area.",
        "features": [
          "Type: pressure sensitive safety mat",
          "Actuation: foot pressure",
          "Output: 4 wire short circuit to controller",
          "Use: floor area guarding around machinery"
        ],
        "image": "/products/schmersal/safety-mats-edges-sms-4.webp",
        "family": "SMS 4"
      },
      {
        "name": "SE-P 40",
        "tag": "40 mm safety edge",
        "desc": "Pressure sensitive safety edge about 40 mm high that stops a hazardous movement on contact.",
        "features": [
          "Type: pressure sensitive safety edge",
          "Actuation: contact pressure deforms profile",
          "Sensing: light beam inside the profile",
          "Use: edge protection on moving guards and gates"
        ],
        "image": "/products/schmersal/safety-mats-edges-se-p-40.webp",
        "family": "SE Safety Edges"
      },
      {
        "name": "SE-P 70",
        "tag": "70 mm safety edge",
        "desc": "Pressure sensitive safety edge about 70 mm high for larger crushing gaps.",
        "features": [
          "Type: pressure sensitive safety edge",
          "Actuation: contact pressure deforms profile",
          "Sensing: light beam inside the profile",
          "Use: edge guarding on doors, lifts and moving parts"
        ],
        "image": "/products/schmersal/models/se-p70.webp",
        "family": "SE Safety Edges"
      },
      {
        "name": "SSG Safety Bumper",
        "tag": "Pressure bumper",
        "desc": "Pressure sensitive safety bumper that absorbs impact and stops motion when pressed.",
        "features": [
          "Type: pressure sensitive safety bumper",
          "Actuation: surface pressure over wide area",
          "Output: dual channel switching",
          "Use: collision protection on AGVs and machines"
        ],
        "image": "/products/schmersal/safety-mats-edges-ssg-safety-bumper.webp",
        "family": false
      },
      {
        "name": "SE Evaluation Units",
        "tag": "For safety edges",
        "desc": "Evaluation units for one to four safety edges, up to PL e.",
        "features": [
          "Edges: 1 to 4",
          "Safety contacts: 1NO",
          "Performance Level: Up to PL d, Category 3",
          "Operating voltage: 24 V AC (-10 / +10 %), 24 V DC (-10 / +20 %)"
        ],
        "image": "/products/schmersal/models/ksec3f02.webp",
        "family": "SE Safety Edges"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/safety-relays": {
    "brandSlug": "schmersal",
    "slug": "safety-relays",
    "category": "Safety Relays",
    "label": "SRB / SRR Relays",
    "title": "Safety",
    "titleEm": "Relays",
    "tagline": "SRB / SRR Relays for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/models/srb-e-301st.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "metaTitle": "Schmersal Safety Relays: SRB-E-301ST, 301MC",
    "metaDescription": "Schmersal safety relays SRB-E-301ST, SRB-E-301MC and SRB301MC, up to PL e and SIL 3. Contacts, timing and selection help from SSC Control, India.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Safety Relays",
    "series": [
      {
        "name": "PROTECT SRB-E",
        "tag": "Configurable",
        "desc": "Multifunctional electronic safety relay modules configurable for up to twelve applications.",
        "features": [
          "Type: configurable electronic safety controller",
          "Inputs: E-stop, interlocks, light curtains, sensors",
          "Safety: PL e / SIL 3",
          "Use: universal signal evaluation"
        ],
        "image": "/products/schmersal/models/srb-e-301st.webp",
        "family": "SRB-E"
      },
      {
        "name": "SRB-E-301MC",
        "tag": "Multifunction",
        "desc": "Electronic safety relay module with three safety contacts for contact and opto-electronic devices.",
        "features": [
          "Type: electronic safety relay module",
          "Outputs: 3 safety contacts plus signalling",
          "Safety: Cat. 4 / PL e / SIL 3",
          "Use: light grids, E-stop and contact sensors"
        ],
        "image": "/products/schmersal/models/srb-e-301mc.webp",
        "family": "SRB-E"
      },
      {
        "name": "SRB-EXi",
        "tag": "Intrinsically safe",
        "desc": "Safety relay modules combining functional safety with intrinsic safety for explosive atmospheres.",
        "features": [
          "Type: electromechanical safety relay, Ex i",
          "Inputs: E-stop, interlocks, reset, sensors",
          "Safety: PL e / SIL 3",
          "Use: safe signal evaluation in Ex zones"
        ],
        "image": "/products/schmersal/safety-relays-srb-exi.webp",
        "family": "SRB-EXi"
      },
      {
        "name": "SRB301MC",
        "tag": "6 A safety contacts",
        "desc": "Safety relay with three safety contacts rated 6 A and one signalling output.",
        "features": [
          "Type: safety relay module",
          "Outputs: 3 safety contacts plus signalling",
          "Safety: Cat. 4 / PL e / SIL 3",
          "Use: E-stop, guards and light curtains"
        ],
        "image": "/products/schmersal/models/srb301mc.webp",
        "family": "SRB301MC"
      },
      {
        "name": "SRB301 and SRB402",
        "tag": "Relay contacts",
        "desc": "Safety relay with three safety contacts, and a module that adds four more.",
        "features": [
          "Safety outputs: 3NO",
          "AC-15 rating: 6 A at 230 V AC",
          "Operating voltage: 24 V AC (-15 / +10 %), 24 V DC (-10 / +20 %)",
          "Performance Level: Up to PL e, Category 4"
        ],
        "image": "/products/schmersal/models/ksrb3f03.webp",
        "family": "SRB301 and SRB402"
      },
      {
        "name": "SSW303HV",
        "tag": "Standstill monitor",
        "desc": "Detects the standstill of three-phase motors without a sensor and frees the guard.",
        "features": [
          "Safety outputs: 3NO",
          "AC-15 rating: 6 A at 230 V AC",
          "Operating voltage: 24 V DC (-10 / +20 %)",
          "Performance Level: Up to PL e, Category 4"
        ],
        "image": "/products/schmersal/models/kssw3f01.webp",
        "family": "SSW303HV"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/key-transfer": {
    "brandSlug": "schmersal",
    "slug": "key-transfer",
    "category": "Key Transfer Systems",
    "label": "Trapped Key",
    "title": "Key Transfer",
    "titleEm": "Systems",
    "tagline": "Trapped Key for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/key-transfer-shgv.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Key Transfer Systems",
    "series": [
      {
        "name": "SHGV",
        "tag": "Trapped key guard lock",
        "desc": "Mechanical trapped key guard locking device that releases a door only when the captured key is transferred.",
        "features": [
          "Type: guard locking with key tumbler",
          "Wiring: no cable required at the door",
          "Variant: EX-SHGV rated Ex Zone 1 and 21",
          "Use: distributed maintenance and service doors"
        ],
        "image": "/products/schmersal/key-transfer-shgv.webp",
        "family": "SHGV"
      },
      {
        "name": "SVE",
        "tag": "Switch latch interlock",
        "desc": "Key interlock latch unit that holds keys until hazardous machine motion has stopped.",
        "features": [
          "Type: switch latch with key selector",
          "Keys: 1, 2 or 3 separate control keys",
          "Rating: IP65",
          "Use: sequences key release after safe standstill"
        ],
        "image": "/products/schmersal/key-transfer-sve.webp",
        "family": "SVE"
      },
      {
        "name": "SVM",
        "tag": "Key distribution station",
        "desc": "Central key distribution station that manages multiple secondary keys for several guard doors.",
        "features": [
          "Type: key transfer and distribution",
          "Keys: 6 or 10 secondary keys",
          "Rating: IP65, stainless or plastic",
          "Use: coordinates access to multiple doors"
        ],
        "image": "/products/schmersal/key-transfer-svm.webp",
        "family": "SVM"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/two-hand-control": {
    "brandSlug": "schmersal",
    "slug": "two-hand-control",
    "category": "Two-Hand Control Panels",
    "label": "Two-Hand Control",
    "title": "Two-Hand",
    "titleEm": "Control Panels",
    "tagline": "Two-Hand Control for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/two-hand-control-sepg-05-3.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Two-Hand Control Panels",
    "series": [
      {
        "name": "SEPK 02.0",
        "tag": "Thermoplastic",
        "desc": "Thermoplastic two hand control console with two guarded pushbuttons and an emergency stop.",
        "features": [
          "Type: two hand control console",
          "Contacts: 1NO + 1NC per button",
          "Standard: EN ISO 13851",
          "Mounting: stand or wall"
        ],
        "image": "/products/schmersal/two-hand-control-sepk-02-0.webp",
        "family": "SEPK 02.0"
      },
      {
        "name": "SEPG 05.3",
        "tag": "Ergonomic alloy",
        "desc": "Light alloy two hand console with ergonomic hand rests and space for extra command devices.",
        "features": [
          "Type: two hand control console",
          "Contacts: 1NO + 1NC per button",
          "Mounting: stand, up to 8 extra devices",
          "Housing: die-cast alloy"
        ],
        "image": "/products/schmersal/two-hand-control-sepg-05-3.webp",
        "family": "SEPG 05.3"
      },
      {
        "name": "SEP 09.0",
        "tag": "Aluminium",
        "desc": "Aluminium two hand control panel with removable base cover for separate actuator mounting.",
        "features": [
          "Type: two hand control console",
          "Contacts: 1NO + 1NC per button",
          "Mounting: separate actuator mounting",
          "Housing: aluminium"
        ],
        "image": "/products/schmersal/two-hand-control-sep-09-0.webp",
        "family": "SEP 09.0"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/foot-switches": {
    "brandSlug": "schmersal",
    "slug": "foot-switches",
    "category": "Foot Switches",
    "label": "Industrial Foot Switches",
    "title": "Foot",
    "titleEm": "Switches",
    "tagline": "Industrial Foot Switches for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/foot-switches-tfh-232.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "metaTitle": "Schmersal Foot Switches: TFH 232, LKF and NKF",
    "metaDescription": "Schmersal foot switches TFH 232, T2FH 232, LKF and NKF for machines and presses. Part numbers and selection help from SSC Control, India.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Foot Switches",
    "series": [
      {
        "name": "TFH 232",
        "tag": "Safety foot switch",
        "desc": "Single pedal safety foot switch in a die-cast aluminium housing with a protective shield.",
        "features": [
          "Type: single pedal safety foot switch",
          "Actuation: foot pressure, enabling option",
          "Contacts: two or four contacts",
          "Rating: die-cast aluminium, IP65"
        ],
        "image": "/products/schmersal/foot-switches-tfh-232.webp",
        "family": "TFH 232"
      },
      {
        "name": "T2FH 232",
        "tag": "Two pedal",
        "desc": "Two pedal safety foot switch in a die-cast aluminium housing for separate forward and reverse.",
        "features": [
          "Type: two pedal safety foot switch",
          "Actuation: foot pressure per pedal",
          "Contacts: four, six or eight",
          "Rating: die-cast aluminium, IP65"
        ],
        "image": "/products/schmersal/foot-switches-t2fh-232.webp",
        "family": "T2FH 232"
      },
      {
        "name": "LKF",
        "tag": "Thermoplastic",
        "desc": "Single pedal foot switch in a light thermoplastic enclosure for standard industrial duty.",
        "features": [
          "Type: single pedal foot switch",
          "Actuation: foot pressure",
          "Contacts: NO and NC elements",
          "Housing: glass fibre reinforced thermoplastic"
        ],
        "image": "/products/schmersal/foot-switches-lkf.webp",
        "family": "LKF"
      },
      {
        "name": "NKF",
        "tag": "Compact flat",
        "desc": "Compact low profile foot switch in single, double and triple pedal versions.",
        "features": [
          "Type: compact foot switch, up to 3 pedals",
          "Actuation: foot pressure, low height",
          "Contacts: NO / NC per pedal",
          "Use: ergonomic control in confined areas"
        ],
        "image": "/products/schmersal/foot-switches-nkf.webp",
        "family": "NKF"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/safety-plcs": {
    "brandSlug": "schmersal",
    "slug": "safety-plcs",
    "category": "Safety PLCs",
    "label": "Programmable Safety",
    "title": "Safety",
    "titleEm": "PLCs",
    "tagline": "Programmable Safety for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/models/kpsc1f67.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Safety PLCs",
    "series": [
      {
        "name": "PROTECT PSC1-C-10",
        "tag": "Compact",
        "desc": "Freely programmable compact safety controller for safe processing of mechanical and electronic devices.",
        "features": [
          "Type: programmable compact safety controller",
          "I/O: 14 safe inputs, 4 semiconductor + 2 relay outputs",
          "Safety: PL e / SIL 3",
          "Comms: EtherCAT, PROFINET, EtherNet/IP, Modbus TCP"
        ],
        "image": "/products/schmersal/models/kpsc1f09.webp",
        "family": "PSC1-C-10"
      },
      {
        "name": "PROTECT PSC1-C-100",
        "tag": "Modular",
        "desc": "Modular freely programmable safety controller with expanded I/O and full fieldbus integration.",
        "features": [
          "Type: modular programmable safety controller",
          "I/O: 14 inputs plus up to 20 adjustable I/O",
          "Safety: PL e / SIL 3",
          "Comms: EtherCAT, PROFINET, EtherNet/IP, Modbus TCP"
        ],
        "image": "/products/schmersal/models/kpsc1f67.webp",
        "family": "PSC1-C-100"
      },
      {
        "name": "PSC1 Expansion Modules",
        "tag": "More inputs and outputs",
        "desc": "Modules that add safe inputs and outputs to a PSC1 safety controller.",
        "features": [
          "Safe inputs: 12, plus 10 switchable",
          "Safe outputs: Up to 10, switchable",
          "Performance Level: Up to PL e, Category 4",
          "Operating voltage: 24 V DC (-15 / +20 %)"
        ],
        "image": "/products/schmersal/models/kpsc1f19.webp",
        "family": "PSC1 Expansion Modules"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/safety-field-boxes": {
    "brandSlug": "schmersal",
    "slug": "safety-field-boxes",
    "category": "Safety Field Boxes",
    "label": "Decentralised",
    "title": "Safety",
    "titleEm": "Field Boxes",
    "tagline": "Decentralised for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/models/ksfb-f01.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Safety Field Boxes",
    "series": [
      {
        "name": "Safety Fieldbox SFB",
        "tag": "Field box",
        "desc": "Decentralised safety field box with universal device interface linking up to eight safety devices.",
        "features": [
          "Type: decentralised safety field box",
          "Ports: up to 8 via 8-pole M12",
          "Safety: PL e / SIL 3",
          "Comms: PROFIsafe, CIP Safety, FSoE"
        ],
        "image": "/products/schmersal/models/ksfb-f01.webp",
        "family": "SFB"
      },
      {
        "name": "SFB Port Extender",
        "tag": "Expansion",
        "desc": "Extension module that adds digital inputs and outputs to a Safety Fieldbox slot.",
        "features": [
          "Type: SFB extension module",
          "I/O: additional digital inputs and outputs",
          "Safety: PL e / SIL 3",
          "Use: expanding diagnostic and signal capacity"
        ],
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/safety-scanners": {
    "brandSlug": "schmersal",
    "slug": "safety-scanners",
    "category": "Safety Area Scanners",
    "label": "Laser Safety Scanners",
    "title": "Safety Area",
    "titleEm": "Scanners",
    "tagline": "Laser Safety Scanners for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/safety-scanners-uam-05lp-t301.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Safety Area Scanners",
    "series": [
      {
        "name": "UAM-05LP",
        "tag": "2D LiDAR scanner",
        "desc": "Compact 2D LiDAR safety laser scanner that monitors a configurable protection field with a wide field of view.",
        "features": [
          "Type: up to PLd, Cat. 3 / SIL2",
          "Detection: hand and arm",
          "Range: 5 m protection, up to 20 m warning",
          "Use: area and access protection"
        ],
        "image": "/products/schmersal/safety-scanners-uam-05lp.webp",
        "family": false
      },
      {
        "name": "UAM-05LP-T301",
        "tag": "270 degree",
        "desc": "Safety laser scanner with a 270 degree field of view and Ethernet interface.",
        "features": [
          "Type: up to PLd, Cat. 3 / SIL2",
          "Detection: hand and arm",
          "Range: 5 m protection, 270 degree view",
          "Use: stationary area guarding"
        ],
        "image": "/products/schmersal/safety-scanners-uam-05lp-t301.webp",
        "family": "UAM Scanners and Brackets"
      },
      {
        "name": "UAM-05LPA-T301",
        "tag": "Multi-zone",
        "desc": "Safety laser scanner supporting multiple switchable protection zones for mobile and stationary use.",
        "features": [
          "Type: up to PLd, Cat. 3 / SIL2",
          "Detection: hand and arm",
          "Range: 5 m protection, up to 20 m warning",
          "Use: multi-zone protection for AGVs"
        ],
        "image": "/products/schmersal/safety-scanners-uam-05lpa-t301.webp",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/ex-zone-devices": {
    "brandSlug": "schmersal",
    "slug": "ex-zone-devices",
    "category": "Devices for Ex Zones",
    "label": "ATEX / IECEx Safety",
    "title": "Devices for",
    "titleEm": "Ex Zones",
    "tagline": "ATEX / IECEx Safety for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/ex-zone-devices-ex-az16.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Devices for Ex Zones",
    "series": [
      {
        "name": "EX-AZ16",
        "tag": "Safety switch",
        "desc": "ATEX rated safety switch with separate actuator for monitoring movable guards in explosive atmospheres.",
        "features": [
          "Zones: ATEX / IECEx, gas Zone 1/2, dust Zone 21/22",
          "Type: position safety switch, coded actuator",
          "Contacts: up to 3NC + 1NO, positive break",
          "Use: guards in hazardous Ex areas"
        ],
        "image": "/products/schmersal/ex-zone-devices-ex-az16.webp",
        "family": "EX-AZ 16"
      },
      {
        "name": "EX-AZM161",
        "tag": "Ex solenoid interlock",
        "desc": "ATEX certified solenoid interlock that keeps a guard locked until hazardous conditions have ended.",
        "features": [
          "Zones: ATEX / IECEx, gas Zone 1/2, dust Zone 21/22",
          "Type: solenoid guard interlock",
          "Contacts: positive break NC and NO",
          "Use: guard locking in Ex zones"
        ],
        "image": "/products/schmersal/ex-zone-devices-ex-azm161.webp",
        "family": "EX-AZM 161"
      },
      {
        "name": "EX-T / EX-Z 235",
        "tag": "Ex position switch",
        "desc": "Metal housed ATEX position switch with snap action contacts for travel and limit monitoring.",
        "features": [
          "Zones: ATEX / IECEx, Zone 2 and 22",
          "Type: position switch, plunger or roller",
          "Contacts: slow or snap action",
          "Use: position and limit sensing in Ex areas"
        ],
        "image": "/products/schmersal/ex-zone-devices-ex-t-ex-z-235.webp",
        "family": false
      },
      {
        "name": "EX-AZM 170",
        "tag": "Interlock, Zone 2 and 22",
        "desc": "Compact solenoid interlock for guards in Zone 2 and Zone 22, with a protective housing.",
        "features": [
          "Principle: Power to unlock",
          "Holding force, FZh: 1,000 N",
          "Solenoid voltage: 24 V AC/DC",
          "Zones: 2 (gas) and 22 (dust)"
        ],
        "image": "/products/schmersal/models/kxazm1f09.webp",
        "family": "EX-AZM 170"
      },
      {
        "name": "EX-T 335",
        "tag": "Position switch",
        "desc": "Metal position switches with roller plunger or roller lever for Ex zones.",
        "features": [
          "Contacts: 1NO + 1NC",
          "Actuator: Angle roller lever",
          "Zones: 1 (gas) and 21 (dust)",
          "Protection: IP65"
        ],
        "image": "/products/schmersal/models/k335kf02.webp",
        "family": "EX-T 335"
      },
      {
        "name": "EX-BNS 120",
        "tag": "Magnetic sensor",
        "desc": "Round M12 magnetic safety sensor for Zone 2 and Zone 22.",
        "features": [
          "Contacts: 2NC",
          "Assured switch-on distance: 10 or 20 mm",
          "Zones: 2 (gas) and 22 (dust)",
          "Cable: 5 m, PVC"
        ],
        "image": "/products/schmersal/models/kbns1f01.webp",
        "family": "EX-BNS 120"
      },
      {
        "name": "EX-RDRZ45",
        "tag": "Emergency stop",
        "desc": "Emergency stop button and contact element for Zone 1 and Zone 21.",
        "features": [
          "Panel hole: 22.3 mm",
          "Zones: 1 and 2 (gas), 21 and 22 (dust)",
          "Category: 2G, 2D",
          "Front ring: Aluminium"
        ],
        "image": "/products/schmersal/models/krdr4f02.webp",
        "family": "EX-RDRZ45"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/elevator-safety": {
    "brandSlug": "schmersal",
    "slug": "elevator-safety",
    "category": "Elevator Safety Products",
    "label": "Lift & Elevator",
    "title": "Elevator",
    "titleEm": "Safety Products",
    "tagline": "Lift & Elevator for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/elevator-safety-az-door-contacts.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Elevator Safety Products",
    "series": [
      {
        "name": "AZ Door Contacts",
        "tag": "Positive break",
        "desc": "Positive break door contacts that let the lift move only when doors are closed and locked.",
        "features": [
          "Function: monitors door position and locking",
          "Type: AZ series, self cleaning contact bridges",
          "Contacts: positively driven NC",
          "Use: all elevator types, EN and US standards"
        ],
        "image": "/products/schmersal/elevator-safety-az-door-contacts.webp",
        "family": false
      },
      {
        "name": "AZ 16 Keyed Interlocks",
        "tag": "Coded interlock",
        "desc": "Keyed safety interlock switches with double insulation and multiple actuator coding for lift door circuits.",
        "features": [
          "Function: interlocks door, signals safe state",
          "Type: AZ 16 series, double insulated",
          "Coding: multiple coding options",
          "Use: door position and locking monitoring"
        ],
        "image": "/products/schmersal/models/kaz16f01.webp",
        "family": false
      },
      {
        "name": "AV 15 / 20 / 25 Door Locks",
        "tag": "Certified door locks",
        "desc": "Certified door locking devices with magnetic fail safe device approved for passenger lifts under EN 81-20/50.",
        "features": [
          "Function: mechanically locks landing doors",
          "Engagement: 22 mm bolt travel, 16 mm depth",
          "Variants: metal or plastic, 1 or 2 elements",
          "Use: passenger lifts per EN 81-20/50"
        ],
        "image": "/products/schmersal/elevator-safety-av-door-locks.webp",
        "family": "AV Door Locks"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/door-contacts": {
    "brandSlug": "schmersal",
    "slug": "door-contacts",
    "category": "Positive-Operation Door Contacts",
    "label": "Elevator Door Contacts",
    "title": "Positive-Operation",
    "titleEm": "Door Contacts",
    "tagline": "Elevator Door Contacts for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/elevator-safety-az-door-contacts.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Positive-Operation Door Contacts",
    "series": [
      {
        "name": "AZ 05",
        "tag": "Compact",
        "desc": "Compact positive break door contact for monitoring door position in elevator and access applications.",
        "features": [
          "Type: positive operation door contact",
          "Contacts: 1NC positive break",
          "Housing: thermoplastic, captive screws",
          "Use: door position and lock monitoring"
        ],
        "image": "/products/schmersal/elevator-safety-az-door-contacts.webp",
        "family": false
      },
      {
        "name": "AZ 06",
        "tag": "Plunger",
        "desc": "Positive break door contact with plunger actuation for reliable interlock monitoring of closed doors.",
        "features": [
          "Type: positive operation door contact",
          "Contacts: NC positive break",
          "Actuation: plunger",
          "Use: interlock monitoring to ISO 14119"
        ],
        "image": "/products/schmersal/models/kaz61f01.webp",
        "family": "AZ 06"
      },
      {
        "name": "AZ 13",
        "tag": "Hinge",
        "desc": "Positive break door contact suited to hinged doors that must be closed for operational safety.",
        "features": [
          "Type: positive operation door contact",
          "Contacts: NC positive break",
          "Actuation: lever / hinge",
          "Use: door closed verification"
        ],
        "image": "/products/schmersal/door-contacts-az-13.webp",
        "family": "AZ 13"
      },
      {
        "name": "AZ 15 Tongue",
        "tag": "Tongue actuator",
        "desc": "Positive break door contact with separate tongue actuator for forced disconnection when the door opens.",
        "features": [
          "Type: positive operation, separate actuator",
          "Contacts: NC positive break",
          "Actuation: coded tongue actuator",
          "Use: removable and hinged guard doors"
        ],
        "image": "/products/schmersal/door-contacts-az-15-tongue.webp",
        "family": false
      },
      {
        "name": "AZ 09",
        "tag": "30 x 38 mm",
        "desc": "Very small lift door contact with a separate contact bridge.",
        "features": [
          "Contacts: 1NC",
          "AC-15 rating: 2 A at 230 V AC",
          "Size (W x H x D): 30 x 38 x 15.5 mm",
          "Protection: IP20"
        ],
        "image": "/products/schmersal/models/kaz09f01.webp",
        "family": "AZ 09"
      },
      {
        "name": "AZ 14-1",
        "tag": "Wiring compartment",
        "desc": "Lift door contact with a wiring compartment and two actuating planes.",
        "features": [
          "Contacts: 1NC",
          "AC-15 rating: 2 A at 230 V AC",
          "Size (W x H x D): 44 x 61 x 19 mm",
          "Protection: IP20"
        ],
        "image": "/products/schmersal/models/kaz14f02.webp",
        "family": "AZ 14-1"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/toci": {
    "brandSlug": "schmersal",
    "slug": "toci",
    "category": "Top of Car Inspection (TOCI)",
    "label": "Top of Car Inspection",
    "title": "Top of Car",
    "titleEm": "Inspection",
    "tagline": "Top of Car Inspection for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/toci-toci-inspection-unit.webp",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Top of Car Inspection (TOCI)",
    "series": [
      {
        "name": "TOCI Inspection Unit",
        "tag": "Inspection station",
        "desc": "Pre wired top of car inspection station giving the technician sole control over car motion during maintenance.",
        "features": [
          "Function: inspection control and emergency stop from the car roof",
          "Type: inspection boxes, e-stops, junction boxes",
          "Build: custom assembled, pre wired",
          "Use: maintenance from the car roof"
        ],
        "image": "/products/schmersal/toci-toci-inspection-unit.webp"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/inductive-switches": {
    "brandSlug": "schmersal",
    "slug": "inductive-switches",
    "category": "Inductive Proximity Switches",
    "label": "Elevator Inductive",
    "title": "Inductive",
    "titleEm": "Proximity Switches",
    "tagline": "Elevator Inductive for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/inductive-switches-ifl-333.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Inductive Proximity Switches",
    "series": [
      {
        "name": "IFL 333",
        "tag": "Block inductive",
        "desc": "Rectangular block inductive proximity switch with double insulated housing and M20 cable entry.",
        "features": [
          "Technology: inductive metal detection",
          "Sensing: rated distance approx 15 mm",
          "Output: DC 3 or 4 wire PNP, NO and NC",
          "Use: floor and shaft position sensing in lifts"
        ],
        "image": "/products/schmersal/inductive-switches-ifl-333.webp",
        "family": false
      },
      {
        "name": "IFL Cylindrical",
        "tag": "Cylindrical",
        "desc": "Cylindrical inductive proximity switch that signals a metal target without contact for compact mounting.",
        "features": [
          "Technology: inductive non contact",
          "Output: DC PNP or NPN, NO or NC",
          "Mounting: cylindrical thread",
          "Use: position and limit sensing"
        ],
        "image": "/products/schmersal/inductive-switches-ifl-cylindrical.webp",
        "family": "IFL Cylindrical"
      },
      {
        "name": "IFL Slot",
        "tag": "Slot inductive",
        "desc": "Slotted form inductive proximity switch for reliable detection of passing metal vanes.",
        "features": [
          "Technology: inductive slot sensor",
          "Detection: across the sensing slot",
          "Output: DC NO and NC",
          "Use: vane based position and counting"
        ],
        "image": "",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/reed-switches": {
    "brandSlug": "schmersal",
    "slug": "reed-switches",
    "category": "Magnetic Reed Switches",
    "label": "Elevator Reed",
    "title": "Magnetic",
    "titleEm": "Reed Switches",
    "tagline": "Elevator Reed for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/reed-switches-bn-20.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Magnetic Reed Switches",
    "series": [
      {
        "name": "BN 20",
        "tag": "Rugged reed",
        "desc": "Magnetic reed switch in a rugged aluminium housing with high vibration resistance for lift shaft positions.",
        "features": [
          "Technology: magnetic reed, non contact",
          "Sensing: actuating distance up to 50 mm",
          "Output: 1 or 2 reed contacts",
          "Use: floor levelling and position signalling"
        ],
        "image": "/products/schmersal/reed-switches-bn-20.webp",
        "family": "BN 20"
      },
      {
        "name": "BN 310",
        "tag": "Flat reed",
        "desc": "Flat thermoplastic magnetic reed switch with side actuation and a long actuating range.",
        "features": [
          "Technology: magnetic reed, non contact",
          "Sensing: actuating distance up to 60 mm",
          "Output: 1 or 2 reed contacts",
          "Use: side actuated position sensing"
        ],
        "image": "/products/schmersal/reed-switches-bn-310.webp",
        "family": "BN 310"
      },
      {
        "name": "EX-BN 20",
        "tag": "Explosion proof",
        "desc": "Explosion protected magnetic reed switch for position sensing in hazardous lift and industrial zones.",
        "features": [
          "Technology: magnetic reed, non contact",
          "Sensing: actuating distance up to 50 mm",
          "Output: reed contacts NO and NC",
          "Use: ATEX rated areas"
        ],
        "image": "/products/schmersal/reed-switches-ex-bn-20.webp",
        "family": "EX-BN 20"
      },
      {
        "name": "BN 325",
        "tag": "Rectangular",
        "desc": "Rectangular reed switch that holds its state until the opposite magnet pole passes.",
        "features": [
          "Switching: Holds its state",
          "Protection: IP00",
          "Size (W x H x D): 85 x 26 x 24 mm",
          "Housing: Glass-fibre reinforced thermoplastic"
        ],
        "image": "/products/schmersal/models/kbn32f01.webp",
        "family": "BN 325"
      },
      {
        "name": "BP Magnets",
        "tag": "For BN and BNS",
        "desc": "Actuating magnets for BN reed switches and round BNS sensors.",
        "features": [
          "For: BN and BNS switches",
          "Poles: Marked N and S",
          "Housing: Open, plastic or metal"
        ],
        "image": "/products/schmersal/models/bp-magnets.webp",
        "family": "BP Magnets"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/elevator-control": {
    "brandSlug": "schmersal",
    "slug": "elevator-control",
    "category": "Elevator Control Systems",
    "label": "Lift Control Electronics",
    "title": "Elevator",
    "titleEm": "Control Systems",
    "tagline": "Lift Control Electronics for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/elevator-control-usp-ultrasonic-positioning.webp",
    "finderNote": "Schmersal makes many more versions, so send us any part number that is not listed here.",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Elevator Control Systems",
    "series": [
      {
        "name": "USP Ultrasonic Positioning",
        "tag": "Absolute positioning",
        "desc": "Non contact ultrasonic positioning system that locates the lift cabin to the millimetre.",
        "features": [
          "Function: absolute car position measurement",
          "Type: USP 30 and USP 100",
          "Range: up to 30 m (USP 30) or 130 m (USP 100)",
          "Use: cabin positioning, wear free"
        ],
        "image": "/products/schmersal/elevator-control-usp-ultrasonic-positioning.webp",
        "family": "USP Ultrasonic Positioning"
      },
      {
        "name": "Magnetic Reed Position",
        "tag": "Zone signals",
        "desc": "Magnetic reed switches that generate zone, levelling and delay signals to determine car position.",
        "features": [
          "Function: zone, levelling and delay signals",
          "Type: non contact magnetic reed",
          "Actuation: by shaft magnet",
          "Use: positioning input to the controller"
        ],
        "image": "/products/schmersal/models/kssbrf09.webp",
        "family": "Magnetic Reed Position"
      },
      {
        "name": "ZSM 241",
        "tag": "Latching switch",
        "desc": "Small latching switch for lifts that is reset by a solenoid.",
        "features": [
          "Contacts: 1NC",
          "Reset: By solenoid, 230 V AC",
          "AC-15 rating: 4 A at 230 V AC",
          "Protection: IP54"
        ],
        "image": "/products/schmersal/models/kzsm2f02.webp",
        "family": "ZSM 241"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "schmersal/tof-camera": {
    "brandSlug": "schmersal",
    "slug": "tof-camera",
    "category": "Time-of-Flight (ToF) Camera",
    "label": "ToF Camera Sensor",
    "title": "Time-of-Flight",
    "titleEm": "Camera",
    "tagline": "ToF Camera Sensor for machine safety.",
    "intro": "Schmersal is a global leader in machine safety, supplying safety switchgear, sensors, opto-electronic guards and safety control systems that protect people at industrial machinery. SSC Control is Schmersal's No.1 channel partner, supplying the full range with genuine products, warranty and technical support across Gujarat and India.",
    "heroImage": "/products/schmersal/tof-camera-am-t100.webp",
    "seriesLabel": "Product Lineup",
    "seriesTitle": "Time-of-Flight (ToF) Camera",
    "series": [
      {
        "name": "AM-T100",
        "tag": "3D ToF camera",
        "desc": "Time of Flight 3D camera that creates millimetre accurate depth images and point clouds for automation.",
        "features": [
          "Type: 3D ToF camera, 850 nm infrared",
          "Resolution: 640 x 480, up to 60 fps",
          "Range: up to 6 m, 67 x 51 degree field",
          "Use: volume, fill level and 3D zone monitoring"
        ],
        "image": "/products/schmersal/tof-camera-am-t100.webp",
        "family": "AM-T100"
      }
    ],
    "highlights": [
      {
        "title": "Genuine Schmersal",
        "text": "Authentic Schmersal safety products with full manufacturer warranty."
      },
      {
        "title": "No.1 Channel Partner",
        "text": "SSC Control is Schmersal's No.1 channel partner."
      },
      {
        "title": "Stock & Fast Delivery",
        "text": "Ready availability from our Ahmedabad and Baroda bases across Gujarat."
      },
      {
        "title": "Safety Engineering",
        "text": "Machine safety selection and PL or SIL sizing support from our engineering team."
      }
    ],
    "ctaTitle": "Need a safety device?",
    "ctaText": "Our team can match the safety device, PL or SIL level and wiring to your machine."
  },
  "klauke/crimping-tools": {
    "brandSlug": "klauke",
    "slug": "crimping-tools",
    "category": "Hand Crimping Tools",
    "label": "Crimping Tools",
    "title": "Klauke",
    "titleEm": "Hand Crimping Tools",
    "tagline": "Ratchet crimping tools for ferrules, insulated terminals and lugs from 0.08 to 50 mm².",
    "intro": "Klauke is a German maker of cable connection technology and the tools to install it. Its hand crimping tools use a ratchet that only releases once the crimp is complete, so every connection gets the full press, every time. SSC Control is an authorised Klauke partner, supplying genuine tools and dies with manufacturer warranty across Gujarat and India.",
    "heroImage": "/products/klauke/klauke-k507wf-crimping-tool.jpg",
    "seriesLabel": "Tool Lineup",
    "seriesTitle": "Klauke Hand Crimping Tools",
    "series": [
      {
        "name": "K507",
        "tag": "Interchangeable dies, 0.5 to 10 mm²",
        "desc": "Ratchet crimping tool with dies that change without tools or readjustment. Spare dies store in the handle.",
        "features": [
          "Dies: IS5071, AE5071, Q5071",
          "Insulated connectors 0.5 to 6 mm²",
          "End sleeves 0.5 to 6 mm²",
          "Wear adjusting disc",
          "Length 220 mm, 0.635 kg"
        ],
        "image": "/products/klauke/models/k507.webp",
        "item": "k507",
        "family": false
      },
      {
        "name": "K507WF",
        "tag": "End sleeves 0.5 to 50 mm²",
        "desc": "Ferrule crimping tool covering 0.5 to 50 mm² with one crimp profile for every size.",
        "features": [
          "Supplied with AE5071, AE5072, AE5073 dies",
          "0.5 to 6, 10 to 25, 35 to 50 mm²",
          "Twin ferrule die ZAE5072 (2×6 to 2×16)",
          "One crimp profile for all sizes",
          "Length 220 mm, 0.657 kg"
        ],
        "image": "/products/klauke/models/k507wf.webp",
        "item": "k507wf",
        "family": false
      },
      {
        "name": "K50",
        "tag": "Series 50 dies, 0.1 to 50 mm²",
        "desc": "Ratchet crimping tool with parallel guided jaws for the full Series 50 die range.",
        "features": [
          "Dies from 0.1 to 50 mm²",
          "Parallel guided jaws",
          "Fast die change with locating pins",
          "Slip guard handle",
          "Length 220 mm, 0.6 kg, case MK55"
        ],
        "image": "/products/klauke/models/k50.webp",
        "item": "k50",
        "family": false
      },
      {
        "name": "K30/3 (K303)",
        "tag": "End sleeves 0.08 to 10 mm²",
        "desc": "Square crimp for end sleeves going into box and spring clamp terminals, with lateral insertion.",
        "features": [
          "End sleeves 0.08 to 10 mm²",
          "Twin sleeves 2×0.25 to 2×4 mm²",
          "Square crimp profile",
          "Lateral insertion, ratchet",
          "Length 190 mm, 0.3 kg"
        ],
        "image": "/products/klauke/models/k303.webp",
        "item": "k303",
        "family": false
      },
      {
        "name": "K30/4 K (K304K)",
        "tag": "Self adjusting, 0.08 to 16 mm²",
        "desc": "Self adjusting ferrule tool that sets itself to the sleeve size, with a positioner for small sleeves.",
        "features": [
          "End sleeves 0.08 to 16 mm²",
          "Twin sleeves 2×0.5 to 2×6 mm²",
          "Self adjusting to cross section",
          "Positioner for small sleeves",
          "Length 215 mm, 0.5 kg"
        ],
        "image": "/products/klauke/models/k304k.webp",
        "item": "k304k",
        "family": false
      },
      {
        "name": "K32 TWIST-it",
        "tag": "Auto adjusting, 0.14 to 10 mm²",
        "desc": "Adjusts to the cross section automatically and switches between front and lateral insertion.",
        "features": [
          "End sleeves 0.14 to 10 mm²",
          "Twin sleeves 2×0.25 to 2×4 mm²",
          "Front or lateral insertion",
          "For push-in, spring clamp and screw terminals",
          "Length 177 mm, 0.298 kg"
        ],
        "image": "/products/klauke/models/k32.webp",
        "item": "k32",
        "family": false
      },
      {
        "name": "K36",
        "tag": "Front insertion, 0.5 to 6 mm²",
        "desc": "Light ferrule crimping tool with front insertion and a spring that opens the handles.",
        "features": [
          "End sleeves 0.5 to 2.5 and 4 to 6 mm²",
          "Twin 2×0.25 to 2×1.5 and 2×2.5 to 2×4 mm²",
          "Front insertion",
          "Spring opening handles",
          "Length 200 mm, 0.22 kg"
        ],
        "image": "/products/klauke/models/k36.webp",
        "item": "k36",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine Klauke",
        "text": "Authentic Klauke tools and dies with full manufacturer warranty."
      },
      {
        "title": "Authorised Klauke Partner",
        "text": "SSC Control is an authorised channel partner for Klauke."
      },
      {
        "title": "Delivery Across India",
        "text": "Supplied across Gujarat and India from our Ahmedabad and Baroda offices."
      },
      {
        "title": "Tool Selection",
        "text": "Help matching the tool and die to your ferrules, lugs and terminals."
      }
    ],
    "ctaTitle": "Need a Klauke crimping tool?",
    "ctaText": "Tell us the terminal type and cross section and we will match the tool and die."
  },
  "klauke/crimping-dies": {
    "brandSlug": "klauke",
    "slug": "crimping-dies",
    "category": "Series 50 Crimping Dies",
    "label": "Crimping Dies",
    "title": "Klauke",
    "titleEm": "Series 50 Crimping Dies",
    "tagline": "One tool, many profiles: indent, hexagon, square and oval dies from 0.1 to 50 mm².",
    "intro": "Klauke is a German maker of cable connection technology and the tools to install it. Series 50 dies fit the K50 hand tool and the EK 50 ML battery tool, so one tool covers lugs, ferrules, terminals and connectors by changing the die. The AE and ZAE dies also fit the K507 and K507WF. SSC Control is an authorised Klauke partner, supplying genuine tools and dies with manufacturer warranty across Gujarat and India.",
    "heroImage": "/products/klauke/klauke-k50-crimping-tool.jpg",
    "seriesLabel": "Die Lineup",
    "seriesTitle": "Series 50 Dies by Profile",
    "series": [
      {
        "name": "R50 indent",
        "tag": "Tubular lugs, 0.75 to 10 mm²",
        "desc": "Indent crimp for tubular copper cable lugs and connectors.",
        "features": [
          "R501: 0.75 to 2.5 mm²",
          "R502: 4 to 10 mm²",
          "Indent profile"
        ],
        "image": "/products/klauke/klauke-r501-crimping-die.jpg",
        "family": false
      },
      {
        "name": "R50 hexagon",
        "tag": "Tubular lugs, 6 to 25 mm²",
        "desc": "Hexagon crimp for standard tubular copper cable lugs.",
        "features": [
          "R504: 6 to 16 mm²",
          "R505: 16 to 25 mm²",
          "Hexagon profile"
        ],
        "image": "/products/klauke/klauke-r504-crimping-die.jpg",
        "family": false
      },
      {
        "name": "D50 hexagon",
        "tag": "DIN lugs, 6 to 25 mm²",
        "desc": "Hexagon crimp for DIN 46235 compression lugs and DIN 46267-1 connectors.",
        "features": [
          "D504: 6 to 16 mm²",
          "D505: 16 to 25 mm²",
          "DIN 46235 / DIN 46267-1"
        ],
        "image": "/products/klauke/klauke-d504-crimping-die.jpg",
        "family": false
      },
      {
        "name": "Q50",
        "tag": "DIN terminals, 0.5 to 10 mm²",
        "desc": "Crimp for DIN 46234 terminals, DIN 46230 pin terminals and DIN 46341 connectors.",
        "features": [
          "Q501: 0.5 to 10 mm²",
          "DIN 46234 / 46230 / 46341"
        ],
        "image": "/products/klauke/klauke-q501-crimping-die.jpg",
        "family": false
      },
      {
        "name": "M50",
        "tag": "Solid conductor lugs",
        "desc": "For cable lugs made for solid conductors.",
        "features": [
          "M50154: 1.5 to 4 mm²",
          "M50610: 6 to 10 mm²"
        ],
        "image": "/products/klauke/klauke-m50-crimping-die.jpg",
        "family": false
      },
      {
        "name": "AE507",
        "tag": "End sleeves, 0.5 to 50 mm²",
        "desc": "Square crimp for end sleeves. Also fits the K507 and K507WF.",
        "features": [
          "AE5071: 0.5 to 6 mm²",
          "AE5072: 10 to 25 mm²",
          "AE5073: 35 to 50 mm²"
        ],
        "image": "/products/klauke/klauke-ae507-crimping-die.jpg",
        "family": false
      },
      {
        "name": "ZAE507",
        "tag": "Twin end sleeves",
        "desc": "Square crimp for twin end sleeves.",
        "features": [
          "ZAE5072: 2×6 to 2×16 mm²"
        ],
        "image": "/products/klauke/klauke-zae507-crimping-die.jpg",
        "family": false
      },
      {
        "name": "IS50 single",
        "tag": "Insulated, 0.5 to 16 mm²",
        "desc": "Oval crimp in one step for insulated connectors, terminals and pin terminals.",
        "features": [
          "IS504: 0.5 to 2.5 mm²",
          "IS505: 4 to 6 mm²",
          "IS5072: 10 to 16 mm²"
        ],
        "image": "/products/klauke/klauke-is50-single-crimping-die.jpg",
        "family": false
      },
      {
        "name": "IS50 double",
        "tag": "Insulated, 0.1 to 6 mm²",
        "desc": "Double crimp that grips the conductor and the insulation of insulated terminals.",
        "features": [
          "IS503: 0.1 to 1 mm²",
          "IS5071: 0.5 to 6 mm²"
        ],
        "image": "/products/klauke/klauke-is50-double-crimping-die.jpg",
        "family": false
      },
      {
        "name": "CR50",
        "tag": "Receptacles, 0.25 to 6 mm²",
        "desc": "For non-insulated receptacles with 2.8, 4.8 and 6.3 mm tabs.",
        "features": [
          "CR501: 0.25 to 6 mm² (2.8 / 6.3)",
          "CR502: 0.5 to 2.5 mm² (4.8)",
          "CR504: 0.5 to 2.5 mm² (6.3)",
          "CR505: 0.5 to 1.5 mm² (6.3)"
        ],
        "image": "/products/klauke/klauke-cr50-crimping-die.jpg",
        "family": false
      },
      {
        "name": "SB50",
        "tag": "Turned pins, 0.1 to 4 mm²",
        "desc": "For turned pin receptacles and pin connectors.",
        "features": [
          "SB501: 0.1 to 1, 1.5 to 2.5, 4 mm²"
        ],
        "image": "/products/klauke/klauke-sb50-crimping-die.jpg",
        "family": false
      },
      {
        "name": "BNC50",
        "tag": "Coax connectors",
        "desc": "For BNC coaxial connectors. Tell us the cable type and we will confirm the die.",
        "features": [
          "BNC501"
        ],
        "image": "/products/klauke/klauke-bnc50-crimping-die.jpg",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine Klauke",
        "text": "Authentic Klauke tools and dies with full manufacturer warranty."
      },
      {
        "title": "Authorised Klauke Partner",
        "text": "SSC Control is an authorised channel partner for Klauke."
      },
      {
        "title": "Delivery Across India",
        "text": "Supplied across Gujarat and India from our Ahmedabad and Baroda offices."
      },
      {
        "title": "Die Matching",
        "text": "Send the lug or terminal part number and we will confirm the right die."
      }
    ],
    "ctaTitle": "Not sure which die?",
    "ctaText": "Share the lug, ferrule or terminal and the cross section. We will match the die and tool."
  },
  "klauke/cable-cutters": {
    "brandSlug": "klauke",
    "slug": "cable-cutters",
    "category": "Cable Cutters",
    "label": "Cable Cutters",
    "title": "Klauke",
    "titleEm": "Cable Cutters",
    "tagline": "Hand cable cutters for copper and aluminium cables up to 20 mm diameter.",
    "intro": "Klauke is a German maker of cable connection technology and the tools to install it. Its hand cable cutters shear cleanly without crushing the conductor, so lugs and ferrules go on a round, full cross section. SSC Control is an authorised Klauke partner, supplying genuine tools and dies with manufacturer warranty across Gujarat and India.",
    "heroImage": "/products/klauke/klauke-k102-cable-cutter.jpg",
    "seriesLabel": "Cutter Lineup",
    "seriesTitle": "Klauke Hand Cable Cutters",
    "series": [
      {
        "name": "K118",
        "tag": "One hand, up to 12 mm",
        "desc": "One hand cutter with two cutting profiles, for cables up to 12 mm diameter such as 1×50 mm² H07V-K.",
        "features": [
          "Up to 12 mm diameter",
          "Cu class 5/6 up to 50 mm²",
          "Cu class 2 up to 16 mm², Al class 2 up to 25 mm²",
          "Solid class 1 up to 10 mm²",
          "Length 165 mm, 0.17 kg"
        ],
        "image": "/products/klauke/models/k118.webp",
        "item": "k118",
        "family": false
      },
      {
        "name": "K100",
        "tag": "Two hand, up to 14 mm",
        "desc": "Compact two hand cable cutter for cables up to 14 mm diameter.",
        "features": [
          "Up to 14 mm diameter",
          "Two hand operation",
          "Length 280 mm, 0.55 kg"
        ],
        "image": "/products/klauke/models/k100.webp",
        "item": "k100",
        "family": false
      },
      {
        "name": "K102",
        "tag": "Fine strand, up to 20 mm",
        "desc": "For fine and superfine stranded copper (class 5 and 6) up to 20 mm diameter, such as 1×95 mm² H07V-K.",
        "features": [
          "Up to 20 mm diameter",
          "Cu class 5 and 6",
          "Adjustable pivot",
          "Two hand locking",
          "Length 210 mm, 0.38 kg"
        ],
        "image": "/products/klauke/models/k102.webp",
        "item": "k102",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine Klauke",
        "text": "Authentic Klauke tools and dies with full manufacturer warranty."
      },
      {
        "title": "Authorised Klauke Partner",
        "text": "SSC Control is an authorised channel partner for Klauke."
      },
      {
        "title": "Delivery Across India",
        "text": "Supplied across Gujarat and India from our Ahmedabad and Baroda offices."
      },
      {
        "title": "Cutter Selection",
        "text": "Help choosing a cutter by cable diameter and conductor class (DIN EN 60228)."
      }
    ],
    "ctaTitle": "Need a cable cutter?",
    "ctaText": "Tell us the cable size and conductor class and we will suggest the right cutter."
  },
  "klauke/wire-strippers": {
    "brandSlug": "klauke",
    "slug": "wire-strippers",
    "category": "Wire Strippers",
    "label": "Wire Strippers",
    "title": "Klauke",
    "titleEm": "Automatic Wire Strippers",
    "tagline": "Self adjusting strippers for flexible conductors from 0.02 to 16 mm².",
    "intro": "Klauke is a German maker of cable connection technology and the tools to install it. The K43/2 strippers adjust to the insulation themselves and pull it off without nicking or splicing the strands. SSC Control is an authorised Klauke partner, supplying genuine tools and dies with manufacturer warranty across Gujarat and India.",
    "heroImage": "/products/klauke/klauke-k432-wire-stripper.jpg",
    "seriesLabel": "Stripper Lineup",
    "seriesTitle": "Klauke Wire Strippers",
    "series": [
      {
        "name": "K43/2 (K432)",
        "tag": "Flexible 0.02 to 10 mm²",
        "desc": "Automatic wire stripper with replaceable blade cassettes and a built in side cutter.",
        "features": [
          "Flexible 0.02 to 10 mm², solid to 1.5 mm²",
          "K432E cassette (black): 0.02 to 10 mm²",
          "K432E2 cassette (blue): PTFE 0.1 to 4 mm²",
          "K432E3 cassette (red): 4 to 16 mm²",
          "Integrated side cutter, 140 g"
        ],
        "image": "/products/klauke/models/k432.webp",
        "item": "k432",
        "family": false
      },
      {
        "name": "K43/2 U (K432U)",
        "tag": "Flexible 4 to 16 mm²",
        "desc": "Stripper for larger flexible conductors in wind energy, robotics, eMobility, marine and rail wiring.",
        "features": [
          "4 to 16 mm²",
          "Automatic jaw opening",
          "No splicing of strands",
          "Adjustable stop, metric and imperial",
          "Length 190 mm, 140 g"
        ],
        "image": "/products/klauke/models/k432u.webp",
        "item": "k432u",
        "family": false
      }
    ],
    "highlights": [
      {
        "title": "Genuine Klauke",
        "text": "Authentic Klauke tools and dies with full manufacturer warranty."
      },
      {
        "title": "Authorised Klauke Partner",
        "text": "SSC Control is an authorised channel partner for Klauke."
      },
      {
        "title": "Delivery Across India",
        "text": "Supplied across Gujarat and India from our Ahmedabad and Baroda offices."
      },
      {
        "title": "Cassette Selection",
        "text": "Help choosing the blade cassette for your wire size and insulation."
      }
    ],
    "ctaTitle": "Need a wire stripper?",
    "ctaText": "Tell us the wire sizes and insulation and we will match the stripper and cassette."
  },
};

export const PRODUCT_KEYS = Object.keys(PRODUCT_PAGES);

// Look up a product page by brand + product slug (own keys only).
export const getProductPage = (brand, product) => {
  const key = `${brand}/${product}`;
  return Object.hasOwn(PRODUCT_PAGES, key) ? PRODUCT_PAGES[key] : undefined;
};
