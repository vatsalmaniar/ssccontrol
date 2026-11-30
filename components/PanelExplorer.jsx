'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import './panel-explorer.css';
import { OPEN_SPECS, doorPoint } from './panel-specs';
import { MACHINES } from './machines-data';

// 3D view: separate chunk, loaded only when the panel nears the viewport
const Panel3D = dynamic(() => import('./Panel3D'), { ssr: false });

// Interactive 2D front view of an open double-door panel, with numbered callouts
// joined to each component by leader lines. Two panels: a Control (PLC) panel
// and a Power panel. Hover / tap / focus a callout or hotspot to highlight the
// component and show its range below. Blue pulses show power and signals moving
// through the panel. Phones get the panel drawing with numbered hotspots plus a
// numbered list. Motion stops under prefers-reduced-motion.

const VB_W = 1200;
const VB_H = 660;
// brand name (as written in a part's "brand" line) -> logo file
const LOGOS = {
  'Mitsubishi Electric': '/logos/mitsubishi-brand.svg',
  ABB: '/logos/abb-brand.svg',
  Connectwell: '/logos/connectwell-brand.svg',
  Schmersal: '/logos/schmersal-brand.svg',
  'nVent Hoffman': '/logos/nvent-brand.svg',
  Hicool: '/logos/hicool.png',
  Hummel: '/logos/hummel.png',
  Klauke: '/logos/klauke.png',
  Unison: '/logos/unison.png',
  'Secure Meters': '/logos/secure.png',
};

// callout rows: spread evenly down the stage for however many are on a side
const rowsFor = (n) => Array.from({ length: n }, (_, i) => (n === 1 ? 300 : n > 7 ? 46 + (i * 568) / (n - 1) : 84 + (i * 450) / (n - 1)));


// hotspot for a VFD / APFC callout: centre of its first part, or its door item
const specHot = (kind, id) => {
  const sp = OPEN_SPECS[kind];
  const pt = sp.parts.find((q) => q.id === id);
  if (pt) { const [x, y, w, h] = pt.r; return { hx: x + w / 2, hy: y + h / 2 }; }
  const d = sp.door.find((q) => q.id === id);
  const { x, y } = doorPoint(d);
  return { hx: x, hy: y };
};
const SPEC_TBD = 'Supplied to your specification';
const ASK = { label: 'Ask our team', href: '/contact' };

const PANELS = {
  control: {
    label: 'Control panel (PLC)',
    intro: 'Automation logic: control power, the PLC and its I/O, drives, relays and safety.',
    parts: [
      { id: 'c-mccb', side: 'L', name: 'Main incomer (MCCB)', sub: 'Incoming protection for the panel', brand: 'Mitsubishi Electric · ABB', hx: 444, hy: 166,
        desc: 'A moulded case circuit breaker as the main incomer: the incoming supply lands here first.',
        links: [{ label: 'Mitsubishi MCCB', href: '/partners/mitsubishi/mccb' }, { label: 'ABB MCCB', href: '/partners/abb/mccb' }] },
      { id: 'c-supply', side: 'L', name: '24 V DC power supply', sub: 'Clean control power', brand: 'Connectwell', hx: 517, hy: 138,
        desc: 'Switched-mode 24 V DC power supplies that feed the PLC, sensors and relays.',
        links: [{ label: 'Connectwell power supplies', href: '/partners/connectwell/power-control' }] },
      { id: 'c-mcb', side: 'L', name: 'MCB distribution', sub: 'Protection for every circuit', brand: 'ABB · Mitsubishi Electric', hx: 540, hy: 200,
        desc: 'Miniature circuit breakers protecting each control circuit, power supply and drive.',
        links: [{ label: 'ABB MCB', href: '/partners/abb/mcb' }, { label: 'Mitsubishi MCB', href: '/partners/mitsubishi/mcb' }] },
      { id: 'c-hmi', side: 'L', name: 'HMI & energy meter', sub: 'On the door, for the operator', brand: 'Mitsubishi Electric · Secure Meters', hx: 364, hy: 232,
        desc: 'A Mitsubishi GOT touchscreen HMI for control, alarms and trends, with a Secure Meters multifunction energy meter on the door.',
        links: [{ label: 'Mitsubishi HMI (GOT)', href: '/partners/mitsubishi/hmi' }, { label: 'Secure Meters', href: '/partners' }] },
      { id: 'c-relays', side: 'L', name: 'Interface & glass relays', sub: 'Isolated outputs to the field', brand: 'Connectwell', hx: 540, hy: 254,
        desc: 'Relay interface modules and plug-in glass relays between the PLC and field devices, solenoids and contactor coils.',
        links: [{ label: 'Connectwell relays & interfaces', href: '/partners/connectwell/interfacing-solutions' }] },
      { id: 'c-drives', side: 'L', name: 'VFD & servo drives', sub: 'Speed and motion control', brand: 'Mitsubishi Electric', hx: 463, hy: 362,
        desc: 'FR-series inverters for motor speed control and MELSERVO servo amplifiers for precise motion.',
        links: [{ label: 'Mitsubishi inverters', href: '/partners/mitsubishi/inverter' }, { label: 'Mitsubishi servo', href: '/partners/mitsubishi/servo' }],
        tool: { label: 'VFD selector', href: '/tools/vfd' } },
      { id: 'c-contactors', side: 'L', name: 'Contactors & overload relays', sub: 'Motor switching and protection', brand: 'ABB', hx: 470, hy: 486,
        desc: 'A line of ABB contactors with thermal overload relays for the motors the panel controls.',
        links: [{ label: 'ABB contactors', href: '/partners/abb/contactors' }, { label: 'ABB overload relays', href: '/partners/abb/overload-relays' }],
        tool: { label: 'Motor Starter selector', href: '/tools/motor-starter' } },
      { id: 'c-plc', side: 'R', name: 'PLC, I/O & remote I/O', sub: 'The logic of the machine', brand: 'Mitsubishi Electric', hx: 690, hy: 92,
        desc: 'A MELSEC iQ-R PLC with I/O modules, and a remote I/O station on the network for field signals further away.',
        links: [{ label: 'Mitsubishi PLC', href: '/partners/mitsubishi/plc' }, { label: 'Mitsubishi I/O modules', href: '/partners/mitsubishi/modular-io' }] },
      { id: 'c-safety', side: 'R', name: 'Safety relays', sub: 'E-stops and guard monitoring', brand: 'Schmersal', hx: 634, hy: 160,
        desc: 'Safety relays and safety PLCs that monitor emergency stops, guard interlocks and light curtains.',
        links: [{ label: 'Schmersal safety relays', href: '/partners/schmersal/safety-relays' }, { label: 'Schmersal safety PLCs', href: '/partners/schmersal/safety-plcs' }] },
      { id: 'c-encl', side: 'R', name: 'Enclosure, panel AC & glands', sub: 'Housing, cooling and cable entry', brand: 'nVent Hoffman · Hummel', hx: 836, hy: 196,
        desc: 'nVent Hoffman floor-standing enclosures and door-mounted panel air conditioners, with Hummel cable glands at the gland plate.',
        links: [{ label: 'nVent Hoffman enclosures', href: '/partners/nvent/ms-floor-standing' }, { label: 'Hummel cable glands', href: '/partners/hummel' }],
        tool: { label: 'nVent Hoffman Panel AC selector', href: '/tools/panel-ac' } },
      { id: 'c-doorsw', side: 'R', name: 'Door limit switch', sub: 'Cuts power when the door opens', brand: 'Schmersal', hx: 791, hy: 297,
        desc: 'A positive-operation door switch on the frame that safely interlocks the panel when a door is opened.',
        links: [{ label: 'Schmersal door contacts', href: '/partners/schmersal/door-contacts' }, { label: 'Schmersal position switches', href: '/partners/schmersal/position-switches' }] },
      { id: 'c-terms', side: 'R', name: 'Terminal blocks & ferrules', sub: 'Labelled, traceable connections', brand: 'Connectwell · Klauke', hx: 700, hy: 330,
        desc: 'Feed-through, earth and fuse terminals on vertical DIN rails for every field wire, finished with ferrules.',
        links: [{ label: 'Connectwell terminal blocks', href: '/partners/connectwell/terminal-blocks' }, { label: 'Klauke ferrules', href: '/partners/klauke' }] },
      { id: 'c-socket', side: 'R', name: 'Panel sockets', sub: 'Service power inside the panel', brand: 'Connectwell', hx: 640, hy: 502,
        desc: 'DIN-rail plug sockets inside the panel for service tools, laptops and lighting during commissioning.',
        links: [{ label: 'Connectwell installation products', href: '/partners/connectwell/installation-products' }] },
      { id: 'c-fan', side: 'R', name: 'Filter fan', sub: 'Keeps the panel cool', brand: 'Hicool', hx: 836, hy: 508,
        desc: 'Compact and filter fans on the door or side wall keep electronics within their temperature rating.',
        links: [{ label: 'Hicool compact fans', href: '/partners/hicool/compact-fans' }] },
    ],
  },
  power: {
    label: 'MCC / PCC',
    intro: 'Power distribution: an incomer section, feeder modules for every motor, and drive sections.',
    parts: [
      { id: 'p-door', side: 'L', name: 'Meters, lamps & push buttons', sub: 'On every door, for the operator', brand: 'Secure Meters · ABB', hx: 421, hy: 151,
        desc: 'Secure Meters multifunction energy meters, with ABB indicating lamps, selector switches and push buttons on the section and feeder doors.',
        links: [{ label: 'Secure Meters', href: '/partners' }, { label: 'ABB push buttons & lamps', href: '/partners/abb/push-buttons' }] },
      { id: 'p-acb', side: 'L', name: 'ACB incomer', sub: 'Main incoming protection', brand: 'Mitsubishi Electric · ABB', hx: 440, hy: 246,
        desc: 'Air circuit breakers as the main incomer, with electronic trip units, behind the incomer door.',
        links: [{ label: 'Mitsubishi ACB', href: '/partners/mitsubishi/acb' }, { label: 'ABB ACB', href: '/partners/abb/acb' }] },
      { id: 'p-starters', side: 'L', name: 'Motor starter feeders', sub: 'MPCB, contactor and overload per motor', brand: 'ABB · Mitsubishi Electric', hx: 598, hy: 307,
        desc: 'Each feeder module holds a Type-2 coordinated starter: manual motor starter, contactor and thermal overload relay.',
        links: [{ label: 'ABB manual motor starters', href: '/partners/abb/manual-motor-starters' }, { label: 'Mitsubishi contactors', href: '/partners/mitsubishi/contactors' }, { label: 'Mitsubishi overload relays', href: '/partners/mitsubishi/overload-relay' }],
        tool: { label: 'Motor Starter selector', href: '/tools/motor-starter' } },
      { id: 'p-terms', side: 'L', name: 'Power terminals & lugs', sub: 'Outgoing cables in the cable alley', brand: 'Connectwell · Klauke', hx: 520, hy: 420,
        desc: 'High-current terminal blocks in the cable alley and crimped copper lugs for every outgoing feeder.',
        links: [{ label: 'Connectwell terminal blocks', href: '/partners/connectwell/terminal-blocks' }, { label: 'Klauke lugs', href: '/partners/klauke' }] },
      { id: 'p-goc', side: 'L', name: 'GOC: data logging to cloud', sub: 'Energy data over MQTT', brand: 'Mitsubishi Electric', hx: 440, hy: 452,
        desc: 'A Mitsubishi GOC (HMI with built-in PLC) on the incomer door logs energy and feeder data and publishes it over MQTT to your cloud dashboard.',
        links: [{ label: 'Mitsubishi GOC', href: '/partners/mitsubishi/goc' }, { label: 'Guide: make your LT, MCC or PCC panel a smart IoT panel', href: '/insights/convert-lt-panel-to-smart-iot-panel-goc' }, { label: 'Industrial software & IIoT', href: '/solutions/industrial-software' }] },
      { id: 'p-mcb', side: 'L', name: 'MCB & RCCB', sub: 'Auxiliary and lighting circuits', brand: 'ABB · Mitsubishi Electric', hx: 598, hy: 536,
        desc: 'Miniature breakers and residual current protection for auxiliary, lighting and small-power feeders.',
        links: [{ label: 'ABB MCB', href: '/partners/abb/mcb' }, { label: 'Mitsubishi MCB', href: '/partners/mitsubishi/mcb' }, { label: 'Mitsubishi RCCB', href: '/partners/mitsubishi/rccb' }] },
      { id: 'p-encl', side: 'R', name: 'Enclosure, cooling & glands', sub: 'Cubicles, airflow and cable entry', brand: 'nVent Hoffman · Hicool · Hummel', hx: 790, hy: 90,
        desc: 'nVent Hoffman enclosures and panel air conditioners, Hicool fans behind the louvres, and Hummel cable glands for sealed entry.',
        links: [{ label: 'nVent Hoffman enclosures', href: '/partners/nvent/ms-floor-standing' }, { label: 'Hicool filter fans', href: '/partners/hicool/compact-fans' }, { label: 'Hummel cable glands', href: '/partners/hummel' }],
        tool: { label: 'nVent Hoffman Panel AC selector', href: '/tools/panel-ac' } },
      { id: 'p-mccb', side: 'R', name: 'MCCB feeders', sub: 'Protection for each outgoing feeder', brand: 'Mitsubishi Electric · ABB', hx: 646, hy: 151,
        desc: 'Moulded case circuit breakers in the feeder modules for each outgoing feeder and distribution board.',
        links: [{ label: 'Mitsubishi MCCB', href: '/partners/mitsubishi/mccb' }, { label: 'ABB MCCB', href: '/partners/abb/mccb' }] },
      { id: 'p-ats', side: 'R', name: 'Changeover (ATS)', sub: 'Mains to generator, automatically', brand: 'ABB', hx: 790, hy: 205,
        desc: 'Automatic transfer switches that change over between mains and generator supply.',
        links: [{ label: 'ABB ATS switches', href: '/partners/abb/ats-switches' }] },
      { id: 'p-drives', side: 'R', name: 'Soft starter & VFD', sub: 'Smooth starts and speed control', brand: 'ABB · Mitsubishi Electric', hx: 760, hy: 300,
        desc: 'Soft starters to limit starting current and Mitsubishi VFDs for variable-speed motors, in the drive section.',
        links: [{ label: 'ABB soft starters', href: '/partners/abb/soft-starters' }, { label: 'Mitsubishi inverters', href: '/partners/mitsubishi/inverter' }],
        tool: { label: 'VFD selector', href: '/tools/vfd' } },
      { id: 'p-heat', side: 'R', name: 'Heater control', sub: 'Thyristor controllers and SSRs', brand: 'Unison', hx: 760, hy: 500,
        desc: 'Thyristor power controllers and solid state relays for furnaces, ovens and heater banks.',
        links: [{ label: 'Unison thyristor controllers', href: '/partners/unison/thyristor-controllers' }, { label: 'Unison three-phase SSR', href: '/partners/unison/three-phase-ssr' }] },
    ],
  },
  vfd: {
    label: 'VFD panel',
    intro: 'Variable-speed drives: incomer, line reactors and filters, drives, bypass starters and control power.',
    parts: [
      { id: 'v-mccb', side: 'L', name: 'Main incomer (MCCB)', sub: 'Incoming protection', brand: 'Mitsubishi Electric · ABB', ...specHot('vfd', 'v-mccb'),
        desc: 'A moulded case circuit breaker as the main incomer for the drive panel.',
        links: [{ label: 'Mitsubishi MCCB', href: '/partners/mitsubishi/mccb' }, { label: 'ABB MCCB', href: '/partners/abb/mccb' }] },
      { id: 'v-reactor', side: 'L', name: 'Line reactors & EMI filter', sub: 'Clean supply in, protected motor out', brand: SPEC_TBD, ...specHot('vfd', 'v-reactor'),
        desc: 'Input and output reactors and EMI filters that cut harmonics, protect the drives and meet EMC limits. Selected to your drive ratings.',
        links: [ASK] },
      { id: 'v-mcb', side: 'L', name: 'MCB distribution', sub: 'Protection for control circuits', brand: 'ABB · Mitsubishi Electric', ...specHot('vfd', 'v-mcb'),
        desc: 'Miniature circuit breakers for control power, fans and auxiliary circuits.',
        links: [{ label: 'ABB MCB', href: '/partners/abb/mcb' }, { label: 'Mitsubishi MCB', href: '/partners/mitsubishi/mcb' }] },
      { id: 'v-drives', side: 'L', name: 'VFDs (inverters)', sub: 'Speed control for every motor', brand: 'Mitsubishi Electric', ...specHot('vfd', 'v-drives'),
        desc: 'Mitsubishi FR-A800 and F800 inverters for pumps, fans, conveyors and process drives.',
        links: [{ label: 'Mitsubishi inverters', href: '/partners/mitsubishi/inverter' }],
        tool: { label: 'VFD selector', href: '/tools/vfd' } },
      { id: 'v-bypass', side: 'L', name: 'Bypass contactors & OLRs', sub: 'Run the motor direct if needed', brand: 'ABB', ...specHot('vfd', 'v-bypass'),
        desc: 'ABB contactors and thermal overload relays for drive bypass and direct-on-line backup.',
        links: [{ label: 'ABB contactors', href: '/partners/abb/contactors' }, { label: 'ABB overload relays', href: '/partners/abb/overload-relays' }],
        tool: { label: 'Motor Starter selector', href: '/tools/motor-starter' } },
      { id: 'v-door', side: 'R', name: 'Energy meter & lamps', sub: 'On the door, for the operator', brand: 'Secure Meters · ABB', ...specHot('vfd', 'v-door'),
        desc: 'A Secure Meters multifunction meter and ABB indicating lamps on the panel door.',
        links: [{ label: 'Secure Meters', href: '/partners' }, { label: 'ABB push buttons & lamps', href: '/partners/abb/push-buttons' }] },
      { id: 'v-supply', side: 'R', name: 'Control power & relays', sub: '24 V DC and interface relays', brand: 'Connectwell', ...specHot('vfd', 'v-supply'),
        desc: 'Connectwell 24 V DC power supplies and relay cards for drive run, fault and speed signals.',
        links: [{ label: 'Connectwell power supplies', href: '/partners/connectwell/power-control' }, { label: 'Connectwell relays', href: '/partners/connectwell/interfacing-solutions' }] },
      { id: 'v-terms', side: 'R', name: 'Terminal blocks & ferrules', sub: 'Labelled, traceable connections', brand: 'Connectwell · Klauke', ...specHot('vfd', 'v-terms'),
        desc: 'Power and control terminals for every motor and field cable, finished with ferrules and lugs.',
        links: [{ label: 'Connectwell terminal blocks', href: '/partners/connectwell/terminal-blocks' }, { label: 'Klauke lugs & ferrules', href: '/partners/klauke' }] },
      { id: 'v-encl', side: 'R', name: 'Enclosure & panel AC', sub: 'Drives need cooling', brand: 'nVent Hoffman · Hummel', ...specHot('vfd', 'v-encl'),
        desc: 'nVent Hoffman enclosures and door-mounted panel air conditioners sized for drive losses, with Hummel cable glands.',
        links: [{ label: 'nVent Hoffman enclosures', href: '/partners/nvent/ms-floor-standing' }, { label: 'Hummel cable glands', href: '/partners/hummel' }],
        tool: { label: 'nVent Hoffman Panel AC selector', href: '/tools/panel-ac' } },
      { id: 'v-fan', side: 'R', name: 'Filter fan', sub: 'Airflow for the drives', brand: 'Hicool', ...specHot('vfd', 'v-fan'),
        desc: 'Filter fans that move air across the drive heatsinks.',
        links: [{ label: 'Hicool compact fans', href: '/partners/hicool/compact-fans' }] },
    ],
  },
  apfc: {
    hidden: true, // owner, 30 Nov 2026: no APFC solution for now; layout kept for later
    label: 'APFC panel',
    intro: 'Automatic power factor correction: an APFC relay switches capacitor steps through capacitor-duty contactors.',
    parts: [
      { id: 'a-relay', side: 'L', name: 'APFC relay & energy meter', sub: 'Reads PF and switches the steps', brand: 'Secure Meters', ...specHot('apfc', 'a-relay'),
        desc: 'A Secure Meters APFC relay that measures power factor and switches capacitor steps, with a multifunction energy meter on the door.',
        links: [{ label: 'Secure Meters', href: '/partners' }] },
      { id: 'a-mccb', side: 'L', name: 'Main incomer (MCCB)', sub: 'Incoming protection', brand: 'Mitsubishi Electric · ABB', ...specHot('apfc', 'a-mccb'),
        desc: 'A moulded case circuit breaker protecting the capacitor bank, feeding the copper busbar.',
        links: [{ label: 'Mitsubishi MCCB', href: '/partners/mitsubishi/mccb' }, { label: 'ABB MCCB', href: '/partners/abb/mccb' }] },
      { id: 'a-contactors', side: 'L', name: 'Capacitor-duty contactors', sub: 'One per capacitor step', brand: 'ABB', ...specHot('apfc', 'a-contactors'),
        desc: 'ABB capacitor-duty contactors that limit inrush current each time a step switches in.',
        links: [{ label: 'ABB contactors', href: '/partners/abb/contactors' }] },
      { id: 'a-caps', side: 'L', name: 'Power capacitors', sub: 'The kVAr steps', brand: SPEC_TBD, ...specHot('apfc', 'a-caps'),
        desc: 'Power capacitor banks rated to your kVAr requirement and supply voltage.',
        links: [ASK] },
      { id: 'a-reactor', side: 'R', name: 'Detuned reactors', sub: 'Protect capacitors from harmonics', brand: SPEC_TBD, ...specHot('apfc', 'a-reactor'),
        desc: 'Detuned reactors in series with each step, selected to the harmonic profile of your plant.',
        links: [ASK] },
      { id: 'a-terms', side: 'R', name: 'Terminal blocks', sub: 'Control and CT connections', brand: 'Connectwell', ...specHot('apfc', 'a-terms'),
        desc: 'Terminals for the CT input, APFC relay outputs and control wiring.',
        links: [{ label: 'Connectwell terminal blocks', href: '/partners/connectwell/terminal-blocks' }] },
      { id: 'a-fan', side: 'R', name: 'Filter fans', sub: 'Capacitors run cooler, last longer', brand: 'Hicool', ...specHot('apfc', 'a-fan'),
        desc: 'Filter fans in and out keep the capacitors and reactors within temperature.',
        links: [{ label: 'Hicool compact fans', href: '/partners/hicool/compact-fans' }] },
      { id: 'a-encl', side: 'R', name: 'Enclosure & glands', sub: 'Housing and cable entry', brand: 'nVent Hoffman · Hummel', ...specHot('apfc', 'a-encl'),
        desc: 'nVent Hoffman floor-standing enclosures with Hummel cable glands.',
        links: [{ label: 'nVent Hoffman enclosures', href: '/partners/nvent/ms-floor-standing' }, { label: 'Hummel cable glands', href: '/partners/hummel' }] },
    ],
  },
};

/* ── drawing primitives ─────────────────────────────────────────────────── */
const Duct = ({ x, y, w, h = 14, v = '' }) => (
  <g className={`pd-duct ${v}`}>
    <rect x={x} y={y} width={w} height={h} rx="1.5" />
    {Array.from({ length: Math.floor(w / 8) }).map((_, i) => (
      <path key={i} d={`M${x + 4 + i * 8} ${y + 2} V${y + h - 2}`} />
    ))}
  </g>
);
const VDuct = ({ x, y, h, w = 12, v = '' }) => (
  <g className={`pd-duct ${v}`}>
    <rect x={x} y={y} width={w} height={h} rx="1.5" />
    {Array.from({ length: Math.floor(h / 8) }).map((_, i) => (
      <path key={i} d={`M${x + 2} ${y + 4 + i * 8} H${x + w - 2}`} />
    ))}
  </g>
);
const Rail = ({ x, y, w }) => <rect className="pd-rail" x={x} y={y} width={w} height="5" rx="1" />;
const Wires = ({ x, y, n, gap, h, cls = '' }) => (
  <g className={`pd-wires ${cls}`}>
    {Array.from({ length: n }).map((_, i) => <path key={i} d={`M${x + i * gap} ${y} V${y + h}`} />)}
  </g>
);

// Lighting for the rendered look: soft top-left light, gradients on every
// surface, drop shadows that lift components off the mounting plate.
const Defs = () => (
  <defs>
    <linearGradient id="pdgCab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ecece7" /><stop offset="1" stopColor="#d3d4ce" /></linearGradient>
    <linearGradient id="pdgDoorL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#d6d7d1" /><stop offset="1" stopColor="#f1f1ec" /></linearGradient>
    <linearGradient id="pdgDoorR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d2d3cd" /><stop offset="1" stopColor="#ecece7" /></linearGradient>
    <linearGradient id="pdgWallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#bfc1bc" /><stop offset="1" stopColor="#d8dad5" /></linearGradient>
    <linearGradient id="pdgWallR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#c6c8c3" /><stop offset="1" stopColor="#dcded9" /></linearGradient>
    <linearGradient id="pdgTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b3b6b1" /><stop offset="1" stopColor="#cfd1cc" /></linearGradient>
    <linearGradient id="pdgPlate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3f5f6" /><stop offset="1" stopColor="#dfe3e7" /></linearGradient>
    <linearGradient id="pdgPost" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9ccc7" /><stop offset=".5" stopColor="#e4e5e1" /><stop offset="1" stopColor="#c4c7c2" /></linearGradient>
    <linearGradient id="pdgDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4c5866" /><stop offset="1" stopColor="#262e38" /></linearGradient>
    <linearGradient id="pdgMid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b9c2cc" /><stop offset="1" stopColor="#8e99a6" /></linearGradient>
    <linearGradient id="pdgLight" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dde2e7" /></linearGradient>
    <linearGradient id="pdgSilver" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e3e7eb" /><stop offset=".5" stopColor="#f7f8f9" /><stop offset="1" stopColor="#c8cfd6" /></linearGradient>
    <linearGradient id="pdgYellow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8d65a" /><stop offset="1" stopColor="#dda715" /></linearGradient>
    <linearGradient id="pdgBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef4fb" /><stop offset="1" stopColor="#c6d6eb" /></linearGradient>
    <linearGradient id="pdgLav" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9acd4" /><stop offset="1" stopColor="#8487b6" /></linearGradient>
    <linearGradient id="pdgBeige" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3eee4" /><stop offset="1" stopColor="#d6cdbb" /></linearGradient>
    <linearGradient id="pdgUpright" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e9ebe8" /><stop offset=".5" stopColor="#fbfbfa" /><stop offset="1" stopColor="#dcdfdb" /></linearGradient>
    <linearGradient id="pdgDuct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e6e9ec" /></linearGradient>
    <linearGradient id="pdgTerm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9dee3" /><stop offset=".5" stopColor="#c3cad2" /><stop offset="1" stopColor="#aab3bd" /></linearGradient>
    <linearGradient id="pdgScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f7ad9" /><stop offset="1" stopColor="#0b3a6e" /></linearGradient>
    <radialGradient id="pdgFloor" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#000" stopOpacity=".28" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
    <filter id="pdShadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="1.4" dy="2.4" stdDeviation="1.6" floodColor="#1f2933" floodOpacity=".28" />
    </filter>
    <filter id="pdSoft" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodColor="#1f2933" floodOpacity=".16" />
    </filter>
  </defs>
);

// cabinet shell (RAL 7035 grey), doors with thickness, gasket and hinges,
// recessed galvanised mounting plates, gland plate, plinth and floor shadow
function Cabinet({ door }) {
  return (
    <g className="pd-cab" aria-hidden="true">
      <Defs />
      <ellipse cx="600" cy="624" rx="330" ry="18" fill="url(#pdgFloor)" />
      {/* doors (open, in perspective): face, free-edge thickness, gasket, hinges, lock */}
      <path className="pd-door" d="M402 50 L332 76 V568 L402 592 Z" />
      <path className="pd-door-edge" d="M332 76 L322 80 V564 L332 568 Z" />
      <path className="pd-gasket" d="M394 64 L342 84 V560 L394 578 Z" />
      <path className="pd-door pd-door-r" d="M798 50 L868 76 V568 L798 592 Z" />
      <path className="pd-door-edge" d="M868 76 L878 80 V564 L868 568 Z" />
      <path className="pd-gasket" d="M806 64 L858 84 V560 L806 578 Z" />
      {[96, 300, 540].map((y) => (
        <g key={y} className="pd-hinge"><rect x="397" y={y} width="7" height="22" rx="2" /><rect x="796" y={y} width="7" height="22" rx="2" /></g>
      ))}
      <rect className="pd-lock" x="335" y="300" width="5" height="36" rx="2" />
      <rect className="pd-lock" x="860" y="300" width="5" height="36" rx="2" />
      {door}
      {/* cabinet body with inner depth: top face and side walls */}
      <rect className="pd-frame" x="398" y="36" width="404" height="568" rx="5" />
      <path fill="url(#pdgTop)" d="M404 42 H796 L784 54 H416 Z" />
      <path fill="url(#pdgWallL)" d="M404 42 L416 54 V554 L404 598 Z" />
      <path fill="url(#pdgWallR)" d="M796 42 L784 54 V554 L796 598 Z" />
      <rect className="pd-plate" x="416" y="54" width="178" height="498" rx="2" />
      <rect className="pd-plate" x="606" y="54" width="178" height="498" rx="2" />
      {/* recess shadow along the top and left of each plate */}
      <path className="pd-recess" d="M416 54 H594 V58 H420 V552 H416 Z" />
      <path className="pd-recess" d="M606 54 H784 V58 H610 V552 H606 Z" />
      <rect fill="url(#pdgUpright)" x="592" y="42" width="16" height="556" />
      <g className="pd-perf">
        {Array.from({ length: 50 }).map((_, i) => (
          <g key={i}><rect x="597" y={50 + i * 10.6} width="2.4" height="5" rx="1" /><rect x="601.5" y={50 + i * 10.6} width="2.4" height="5" rx="1" /></g>
        ))}
      </g>
      {/* gland plate + glands */}
      <rect className="pd-gland-plate" x="416" y="556" width="368" height="38" rx="2" />
      {[452, 506, 560, 640, 694, 748].map((x) => (
        <g key={x} className="pd-gland">
          <path d={`M${x - 11} 575 l5.5 -9.5 h11 l5.5 9.5 l-5.5 9.5 h-11 z`} />
          <circle cx={x} cy="575" r="4.5" />
          <path className="pd-cable" d={`M${x} 575 V604`} />
        </g>
      ))}
      <rect className="pd-plinth" x="394" y="604" width="412" height="18" rx="2" />
    </g>
  );
}

// ── Drawn components, modelled on the real products ──────────────────────
// Mitsubishi iQ-R rack: red power supply, black CPU (display + LEDs), black I/O
// modules with light-grey terminal covers.
const IqrRack = ({ x, y, n = 9 }) => (
  <g>
    <rect className="c-base" x={x} y={y} width={52 + n * 13 + 4} height="66" rx="2" />
    {/* power supply: red front */}
    <rect className="c-red" x={x + 3} y={y + 3} width="22" height="60" rx="1.5" />
    <rect className="c-red-top" x={x + 3} y={y + 3} width="22" height="10" rx="1.5" />
    <circle className="c-led-g" cx={x + 9} cy={y + 20} r="1.6" />
    <rect className="c-port" x={x + 7} y={y + 44} width="14" height="12" rx="1" />
    {/* CPU: black, small display, LEDs, card slot */}
    <rect className="c-black" x={x + 27} y={y + 3} width="24" height="60" rx="1.5" />
    <rect className="c-lcd" x={x + 30} y={y + 9} width="18" height="9" rx="1" />
    {[0, 1, 2].map((i) => <circle key={i} className={i === 1 ? 'c-led-r' : 'c-led-g'} cx={x + 32 + i * 6} cy={y + 24} r="1.4" />)}
    <rect className="c-port" x={x + 31} y={y + 34} width="16" height="6" rx="1" />
    <rect className="c-port" x={x + 31} y={y + 44} width="16" height="10" rx="1" />
    {/* I/O modules */}
    {Array.from({ length: n }).map((_, i) => {
      const mx = x + 53 + i * 13;
      return (
        <g key={i}>
          <rect className="c-black" x={mx} y={y + 3} width="12" height="60" rx="1.2" />
          <rect className="c-ledwin" x={mx + 2} y={y + 6} width="8" height="10" rx="1" />
          <circle className="pd-led" cx={mx + 6} cy={y + 9} r="1.2" style={{ '--i': i % 4 }} />
          <rect className="c-tcover" x={mx + 1.5} y={y + 20} width="9" height="40" rx="1" />
          {[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} className="c-screw" cx={mx + 6} cy={y + 25 + j * 6} r="1.1" />)}
        </g>
      );
    })}
  </g>
);

// Mitsubishi FR-A800: black body with fins, operation panel with red LED readout,
// setting dial and keys, red accent stripe.
const Fra800 = ({ x, y, w = 60, h = 130 }) => (
  <g>
    <rect className="c-black" x={x} y={y} width={w} height={h} rx="4" />
    <rect className="c-fin" x={x + w - 7} y={y + 6} width="5" height={h - 12} rx="1" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} className="c-finline" d={`M${x + w - 7} ${y + 12 + i * ((h - 24) / 10)} h5`} />)}
    <rect className="c-black-hi" x={x + 3} y={y + 3} width={w - 12} height="12" rx="2" />
    {/* operation panel */}
    <rect className="c-panel" x={x + 8} y={y + 20} width={w - 22} height="46" rx="3" />
    <rect className="c-7seg-bg" x={x + 11} y={y + 24} width={w - 28} height="12" rx="1" />
    <text className="c-7seg" x={x + 8 + (w - 22) / 2} y={y + 33.5} textAnchor="middle">50.00</text>
    <circle className="c-dial" cx={x + 8 + (w - 22) / 2} cy={y + 50} r="8" />
    <circle className="c-dial-in" cx={x + 8 + (w - 22) / 2} cy={y + 50} r="4" />
    <rect className="c-key" x={x + 11} y={y + 46} width="6" height="4" rx="1" />
    <rect className="c-key" x={x + w - 25} y={y + 46} width="6" height="4" rx="1" />
    <rect className="c-key" x={x + 11} y={y + 55} width="6" height="4" rx="1" />
    <rect className="c-key c-key-r" x={x + w - 25} y={y + 55} width="6" height="4" rx="1" />
    <rect className="c-red" x={x + 8} y={y + 72} width="14" height="3" rx="1" />
    {/* rating label + vent slots */}
    <rect className="c-label" x={x + 8} y={y + 82} width={w - 22} height="20" rx="1.5" />
    {Array.from({ length: 4 }).map((_, i) => <path key={i} className="c-vent" d={`M${x + 10} ${y + 110 + i * 4} H${x + w - 16}`} />)}
  </g>
);

// Connectwell SMPS: perforated silver case, green terminals, orange DIN clip
const Smps = ({ x, y, w = 30, h = 50 }) => (
  <g>
    <rect className="c-silver" x={x} y={y} width={w} height={h} rx="2" />
    <rect className="c-green" x={x + 3} y={y + 2} width={w - 6} height="6" rx="1" />
    {Array.from({ length: Math.floor((w - 6) / 5) }).map((_, i) => <circle key={i} className="c-screw" cx={x + 6 + i * 5} cy={y + 5} r="1" />)}
    <rect className="c-plate" x={x + 4} y={y + 11} width={w - 8} height="10" rx="1" />
    {Array.from({ length: 4 }).map((_, r) => Array.from({ length: Math.floor((w - 8) / 4) }).map((__, c) => (
      <circle key={`${r}-${c}`} className="c-perf" cx={x + 6 + c * 4} cy={y + 25 + r * 4} r=".9" />
    )))}
    <rect className="c-green" x={x + 3} y={y + h - 9} width={w - 6} height="6" rx="1" />
    <rect className="c-orange" x={x + w / 2 - 4} y={y + h - 2} width="8" height="4" rx="1" />
  </g>
);

// MCB (single module): white body, black toggle, status window, screw terminals
const Mcb = ({ x, y, w = 12, h = 36 }) => (
  <g>
    <rect className="c-white" x={x} y={y} width={w} height={h} rx="1.5" />
    <circle className="c-screw" cx={x + w / 2} cy={y + 4} r="1.4" />
    <circle className="c-screw" cx={x + w / 2} cy={y + h - 4} r="1.4" />
    <rect className="c-toggle" x={x + w / 2 - 2.5} y={y + 12} width="5" height="10" rx="1" />
    <rect className="c-win-g" x={x + w / 2 - 2} y={y + 25} width="4" height="3" rx=".6" />
  </g>
);

// Connectwell relay module: grey base, black relay cubes, terminal screws, orange feet
const RelayModule = ({ x, y, w = 52, h = 34, n = 6 }) => (
  <g>
    <rect className="c-lgrey" x={x} y={y} width={w} height={h} rx="2" />
    {Array.from({ length: n }).map((_, i) => (
      <g key={i}>
        <circle className="c-screw" cx={x + 5 + i * ((w - 10) / (n - 1))} cy={y + 4} r="1.2" />
        <rect className="c-relaycube" x={x + 3 + i * ((w - 10) / (n - 1))} y={y + 9} width={(w - 10) / (n - 1) - 1.5} height="15" rx="1" />
        <circle className="c-screw" cx={x + 5 + i * ((w - 10) / (n - 1))} cy={y + h - 5} r="1.2" />
      </g>
    ))}
    <rect className="c-orange" x={x + 6} y={y + h - 1} width="7" height="3" rx="1" />
    <rect className="c-orange" x={x + w - 13} y={y + h - 1} width="7" height="3" rx="1" />
  </g>
);

// Schmersal safety relay: yellow face, black side, grey terminals, green LEDs
const SafetyRelay = ({ x, y, w = 17, h = 46 }) => (
  <g>
    <rect className="c-black" x={x} y={y} width={w} height={h} rx="1.5" />
    <rect className="c-lgrey" x={x + 1} y={y + 1} width={w - 2} height="7" rx="1" />
    <rect className="c-yellow" x={x + 4} y={y + 9} width={w - 5} height={h - 18} rx="1" />
    {[0, 1, 2].map((i) => <circle key={i} className="c-led-g" cx={x + 8} cy={y + 14 + i * 4} r="1.1" />)}
    <rect className="c-ylabel" x={x + 6} y={y + 28} width={w - 9} height="6" rx=".6" />
    <rect className="c-lgrey" x={x + 1} y={y + h - 8} width={w - 2} height="7" rx="1" />
  </g>
);

// a row of Connectwell terminal blocks: grey and orange slices, earth in green-yellow
const TermRow = ({ x, y, n }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const cls = i % 8 === 7 ? 'c-earth' : i % 4 === 1 ? 'c-orange' : 'c-tgrey';
      return (
        <g key={i}>
          <rect className={cls} x={x + i * 8.6} y={y} width="8" height="24" rx="1" />
          <circle className="c-hole" cx={x + 4 + i * 8.6} cy={y + 5} r="1.6" />
          <circle className="c-hole" cx={x + 4 + i * 8.6} cy={y + 19} r="1.6" />
          <rect className="c-marker" x={x + 1.5 + i * 8.6} y={y + 10} width="5" height="4" rx=".5" />
        </g>
      );
    })}
  </g>
);

// vertical terminal strip on a DIN rail with coloured wires to the next duct
const TermStrip = ({ x, y, n, wire = '#c0392b', dir = 1 }) => (
  <g>
    <rect className="pd-rail" x={x + 3} y={y - 4} width="5" height={n * 9 + 8} rx="1" />
    {Array.from({ length: n }).map((_, i) => (
      <g key={i}>
        <rect className={`pd-tblk${i % 6 === 5 ? ' earth' : i % 9 === 4 ? ' blue' : ''}`} x={x - 2} y={y + i * 9} width="15" height="8" rx="1" />
        <path className="pd-twire" stroke={i % 3 === 0 ? '#2b2f35' : wire} d={dir > 0 ? `M${x + 13} ${y + 4 + i * 9} h9` : `M${x - 2} ${y + 4 + i * 9} h-9`} />
      </g>
    ))}
  </g>
);

// layer="plate": only what is mounted on the plates (used as the 3D texture atlas)
export function ControlDrawing({ hl, layer }) {
  const g = (id) => `pd-part${hl === id ? ' is-hl' : ''}`;
  const plate = layer === 'plate';
  return (
    <>
      {plate && (
        <>
          <Defs />
          <rect x="410" y="50" width="380" height="510" fill="#d9dde2" />
          <rect className="pd-plate" x="410" y="50" width="186" height="510" />
          <rect className="pd-plate" x="604" y="50" width="186" height="510" />
        </>
      )}
      {!plate && <Cabinet
        door={
          <>
            {/* left door: HMI */}
            <g className={g('c-hmi')}>
              <path className="pd-hmi" d="M346 196 L388 184 V268 L346 278 Z" />
              <path className="pd-hmi-screen" d="M351 203 L383 194 V256 L351 264 Z" />
              <path className="pd-meter-bezel" d="M352 304 L382 296 V330 L352 338 Z" />
              <path className="pd-meter-lcd" d="M356 309 L378 303 V318 L356 324 Z" />
            </g>
            {/* right door: nVent Hoffman panel AC unit + Hicool filter fan */}
            <g className={g('c-encl')}>
              <path className="pd-ac" d="M810 110 L862 128 V352 L810 338 Z" />
              <circle className="pd-ac-fan" cx="836" cy="168" r="17" />
              {[0, 1, 2, 3].map((i) => <circle key={i} className="pd-ac-ring" cx="836" cy="168" r={4 + i * 4} />)}
              <path className="pd-ac-vent" d="M818 260 L854 272 V322 L818 312 Z" />
            </g>
            <g className={g('c-fan')}>
              <path className="pd-fan" d="M818 478 L854 490 V538 L818 528 Z" />
              {[0, 1, 2, 3, 4].map((i) => <path key={i} className="pd-fan-slat" d={`M822 ${487 + i * 9} L850 ${497 + i * 9}`} />)}
            </g>
          </>
        }
      />}

      {/* Schmersal door limit switch on the right frame upright */}
      {!plate && (
        <g className={g('c-doorsw')}>
          <rect className="pd-sw-body" x="785" y="284" width="11" height="26" rx="1.5" />
          <rect className="pd-sw-head" x="785" y="278" width="11" height="7" rx="1" />
          <path className="pd-sw-lever" d="M790 278 L781 268" />
          <circle className="pd-sw-roller" cx="781" cy="268" r="2.6" />
        </g>
      )}

      {/* ── left bay ── */}
      {/* incoming: black supply cables down into the EMI filter (modelled as tubes in 3D) */}
      <g aria-hidden="true" style={plate ? { display: 'none' } : undefined}>
        <path className="pd-incab" d="M432 54 C430 90, 422 110, 432 140 M440 54 C440 92, 432 112, 444 140 M448 54 C450 94, 444 114, 456 140" />
        <rect className="pd-label-y" x="470" y="66" width="18" height="11" rx="1" />
      </g>
      <g className={g('c-supply')}>
        <Smps x={486} y={113} w={30} h={50} />
        <Smps x={518} y={113} w={30} h={50} />
      </g>
      {/* main incomer MCCB: the incoming cables land on its top terminals */}
      <g className={g('c-mccb')}>
        <rect className="c-black" x="424" y="134" width="40" height="66" rx="3" />
        <rect className="c-mccb-face" x="430" y="150" width="28" height="30" rx="2" />
        <rect className="c-mccb-tog" x="440" y="156" width="8" height="16" rx="1.5" />
        {[0, 1, 2].map((i) => <rect key={i} className="c-mccb-term" x={428 + i * 12} y="136" width="8" height="8" rx="1" />)}
        <rect className="c-label" x="432" y="186" width="24" height="7" rx="1" />
      </g>
      <Duct x={474} y={100} w={116} h={12} v="lav" />
      <VDuct x={468} y={112} h={168} w={13} v="lav" />
      <Duct x={484} y={168} w={106} h={11} v="lav" />
      <Rail x={486} y={198} w={102} />
      <g className={g('c-mcb')}>
        {Array.from({ length: 8 }).map((_, i) => <Mcb key={i} x={488 + i * 12.6} y={181} />)}
      </g>
      <Duct x={484} y={222} w={106} h={11} v="lav" />
      <Rail x={486} y={252} w={102} />
      <g className={g('c-relays')}>
        <RelayModule x={486} y={236} />
        <RelayModule x={538} y={236} />
      </g>
      <Duct x={422} y={282} w={168} h={12} v="lav" />
      {/* two Mitsubishi FR-A800 VFDs (black and red) */}
      <g className={g('c-drives')}>
        <Fra800 x={432} y={300} />
        <Fra800 x={518} y={300} />
      </g>
      <VDuct x={500} y={296} h={140} w={11} v="lav" />
      <Duct x={422} y={440} w={168} h={12} v="lav" />
      {/* ABB contactors with overload relays */}
      <Rail x={426} y={474} w={164} />
      <g className={g('c-contactors')}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect className="c-abb" x={432 + i * 31} y="458" width="27" height="34" rx="2" />
            <rect className="c-abb-face" x={436 + i * 31} y="466" width="19" height="14" rx="1.5" />
            {[0, 1, 2].map((j) => <circle key={j} className="c-screw" cx={437 + i * 31 + j * 8.5} cy="462" r="1.2" />)}
            <rect className="c-olr" x={432 + i * 31} y="494" width="27" height="20" rx="2" />
            <circle className="c-olr-dial" cx={440 + i * 31} cy="504" r="3.2" />
            <rect className="c-red" x={449 + i * 31} y="500" width="6" height="4" rx="1" />
          </g>
        ))}
      </g>
      <Wires x={436} y={514} n={15} gap={10.3} h={22} cls="power" />

      {/* Connectwell panel sockets (right bay, below the remote I/O) */}
      <g className={g('c-socket')}>
        <Rail x={614} y={496} w={100} />
        {[618, 648].map((x) => (
          <g key={x}>
            <rect className="c-white" x={x} y="478" width="28" height="38" rx="2" />
            <rect className="c-sock-face" x={x + 4} y="484" width="20" height="20" rx="3" />
            <circle className="c-hole" cx={x + 10} cy="491" r="1.6" />
            <circle className="c-hole" cx={x + 18} cy="491" r="1.6" />
            <circle className="c-hole" cx={x + 14} cy="498" r="1.8" />
            <rect className="c-orange" x={x + 10} y="514" width="8" height="3" rx="1" />
          </g>
        ))}
        <Mcb x={680} y={480} />
      </g>

      {/* ── right bay ── */}
      {/* Mitsubishi iQ-R PLC rack (red and black) */}
      <Rail x={612} y={90} w={166} />
      <g className={g('c-plc')}>
        <IqrRack x={612} y={58} n={9} />
      </g>
      <Duct x={612} y={128} w={170} h={12} v="lav" />
      {/* Schmersal safety relays + Connectwell relay module */}
      <Rail x={614} y={164} w={164} />
      <g className={g('c-safety')}>
        {[0, 1, 2].map((i) => <SafetyRelay key={i} x={616 + i * 19} y={144} />)}
      </g>
      {/* plug-in glass relays on sockets (part of the relays callout) */}
      <g className={g('c-relays')}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect className="c-tgrey" x={684 + i * 11.4} y="168" width="10.4" height="20" rx="1" />
            <rect className="c-glass" x={685 + i * 11.4} y="146" width="8.4" height="24" rx="1.5" />
            <rect className="c-coil" x={687 + i * 11.4} y="153" width="4.4" height="9" rx="1" />
            <circle className="c-led-g" cx={689.2 + i * 11.4} cy="149.5" r="1" />
          </g>
        ))}
      </g>
      <Smps x={746} y={144} w={26} h={46} />
      <Duct x={612} y={196} w={170} h={12} v="lav" />
      {/* rows of Connectwell terminal blocks (orange and grey) between ducts */}
      <g className={g('c-terms')}>
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect className="pd-rail" x="614" y={226 + r * 52} width="164" height="5" rx="1" />
            <TermRow x={615} y={214 + r * 52} n={19} />
            <Wires x={620} y={208 + r * 52} n={17} gap={9.4} h={6} cls={r % 2 ? 'purple' : 'blue'} />
          </g>
        ))}
      </g>
      {[0, 1, 2, 3].map((r) => <Duct key={r} x={612} y={240 + r * 52} w={170} h={10} v="lav" />)}
      {/* Mitsubishi remote I/O station (part of the PLC callout) */}
      <Rail x={614} y={432} w={164} />
      <g className={g('c-plc')}>
        <rect className="c-black" x="618" y="412" width="26" height="44" rx="1.5" />
        <rect className="c-lcd" x="622" y="418" width="18" height="7" rx="1" />
        <circle className="c-led-g" cx="624" cy="432" r="1.3" /><circle className="c-led-g" cx="630" cy="432" r="1.3" />
        <rect className="c-port" x="622" y="440" width="18" height="10" rx="1" />
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i}>
            <rect className="c-black" x={646 + i * 13} y="412" width="12" height="44" rx="1.2" />
            <circle className="pd-led" cx={652 + i * 13} cy="417" r="1.1" style={{ '--i': i % 4 }} />
            <rect className="c-tcover" x={647.5 + i * 13} y="422" width="9" height="31" rx="1" />
          </g>
        ))}
      </g>
      <Duct x={612} y={462} w={170} h={10} v="lav" />

      {/* live: 24 V to the PLC rack, PLC out to the field terminals */}
      <g className="pd-flows" aria-hidden="true" style={plate ? { display: 'none' } : undefined}>
        <path className="pd-flow" pathLength="1" style={{ '--d': 0 }} d="M440 54 V140 M499 162 V176 H600 V84 H618" />
        <path className="pd-flow" pathLength="1" style={{ '--d': 1 }} d="M700 104 V118 H652 V186 M652 300 V536" />
        <path className="pd-flow" pathLength="1" style={{ '--d': 2 }} d="M528 268 V288 H463 V312" />
      </g>
    </>
  );
}

// louvre grille (ventilation slots)
const Louvre = ({ x, y, w, rows = 5 }) => (
  <g className="pd-louvre">
    <rect x={x} y={y} width={w} height={rows * 6 + 4} rx="1.5" />
    {Array.from({ length: rows }).map((_, i) => <path key={i} d={`M${x + 4} ${y + 5 + i * 6} H${x + w - 4}`} />)}
  </g>
);
// corner screws on a door
const Screws = ({ x, y, w, h }) => (
  <g className="pd-screw">
    {[[x + 4, y + 4], [x + w - 4, y + 4], [x + 4, y + h - 4], [x + w - 4, y + h - 4]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.6" />)}
  </g>
);
// one feeder module door: lamps, label, ammeter, selector switch, push buttons
const Feeder = ({ x, y, w = 116, h = 72, lit = 'g', aux = false }) => (
  <g>
    <rect className="pd-mod" x={x} y={y} width={w} height={h} rx="2" />
    <Screws x={x} y={y} w={w} h={h} />
    <circle className={`pd-lamp-s l-r${lit === 'r' ? ' on' : ''}`} cx={x + 14} cy={y + 15} r="3.4" />
    <circle className={`pd-lamp-s l-a${lit === 'a' ? ' on' : ''}`} cx={x + 24} cy={y + 15} r="3.4" />
    <circle className={`pd-lamp-s l-g${lit === 'g' ? ' on' : ''}`} cx={x + 34} cy={y + 15} r="3.4" />
    <rect className="pd-label" x={x + 10} y={y + 26} width="24" height="7" rx="1" />
    {aux
      ? <rect className="pd-meter-s" x={x + 10} y={y + 40} width="40" height="20" rx="1.5" />
      : <rect className="pd-meter-s" x={x + 10} y={y + 42} width="26" height="16" rx="1.5" />}
    <circle className="pd-sel" cx={x + 66} cy={y + 34} r="7" />
    <rect className="pd-sel-bar" x={x + 64.5} y={y + 27} width="3" height="14" rx="1" />
    <circle className="pd-pb-k" cx={x + 86} cy={y + 34} r="6" />
    <circle className="pd-pb-r" cx={x + 102} cy={y + 34} r="6" />
    <rect className="pd-handle-s" x={x + w - 10} y={y + h / 2 - 9} width="4" height="18" rx="1.5" />
  </g>
);

// layer="front": the lineup front only (used as the 3D texture atlas)
export function PowerDrawing({ hl, layer }) {
  const g = (id) => `pd-part${hl === id ? ' is-hl' : ''}`;
  const front = layer === 'front';
  // sections: incomer | cable alley | feeders | cable alley | drives
  const S = [380, 500, 540, 660, 700, 820];
  return (
    <>
      <Defs />
      {!front && <ellipse cx="600" cy="606" rx="320" ry="16" fill="url(#pdgFloor)" />}
      {/* lineup body, roof and plinth */}
      <rect className="pd-frame" x="378" y="56" width="444" height="532" rx="3" />
      <rect fill="url(#pdgTop)" x="378" y="56" width="444" height="10" />
      {!front && <rect className="pd-plinth" x="376" y="586" width="448" height="18" rx="2" />}
      {/* section joints */}
      {S.slice(1, 5).map((x) => <rect key={x} className="pd-joint" x={x - 1.5} y="66" width="3" height="520" />)}

      {/* busbar chamber band across every section (top) */}
      <g className={g('p-encl')}>
        {[[384, 112], [504, 32], [544, 112], [664, 32], [704, 112]].map(([x, w]) => (
          <g key={x}>
            <rect className="pd-mod" x={x} y="70" width={w} height="46" rx="2" />
            {w > 40
              ? <><Louvre x={x + 10} y={78} w={40} /><Louvre x={x + w - 50} y={78} w={40} /></>
              : <Louvre x={x + 5} y={78} w={w - 10} />}
          </g>
        ))}
      </g>

      {/* incomer section */}
      <g className={g('p-door')}>
        <rect className="pd-mod" x="384" y="120" width="112" height="462" rx="2" />
        <Screws x={384} y={120} w={112} h={462} />
        <rect className="pd-meter-s big" x="404" y="138" width="34" height="26" rx="2" />
        <text className="pd-lcd" x="421" y="155" textAnchor="middle">415V</text>
        <circle className="pd-lamp-s l-r on" cx="452" cy="151" r="4" />
        <circle className="pd-lamp-s l-a on" cx="466" cy="151" r="4" />
        <circle className="pd-lamp-s l-b on" cx="480" cy="151" r="4" />
      </g>
      <g className={g('p-acb')}>
        <rect className="pd-window" x="400" y="190" width="80" height="112" rx="3" />
        <rect className="pd-acb" x="408" y="198" width="64" height="96" rx="2" />
        <rect className="pd-acb-face" x="414" y="206" width="52" height="28" rx="1.5" />
        <rect className="pd-acb-handle" x="430" y="246" width="20" height="36" rx="2" />
        <text className="pd-tag" x="440" y="216" textAnchor="middle">ACB</text>
      </g>
      <path className="pd-warn" d="M440 328 l10 17 h-20 z" />
      <g className={g('p-goc')}>
        <rect className="pd-hmi" x="414" y="420" width="52" height="64" rx="4" />
        <rect className="pd-hmi-screen" x="419" y="425" width="42" height="40" rx="2" />
        {[0, 1, 2, 3].map((i) => <rect key={i} className="pd-key-s" x={419 + i * 11} y="470" width="8" height="8" rx="1" />)}
      </g>
      <rect className="pd-handle-s" x="486" y="330" width="4" height="40" rx="1.5" />
      <Louvre x={404} y={520} w={72} rows={6} />

      {/* cable alleys */}
      <g className={g('p-terms')}>
        {[504, 664].map((x) => (
          <g key={x}>
            <rect className="pd-mod" x={x} y="120" width="32" height="462" rx="2" />
            <Louvre x={x + 5} y={140} w={22} rows={6} />
            <Louvre x={x + 5} y={520} w={22} rows={6} />
            <rect className="pd-handle-s" x={x + 14} y="330" width="4" height="34" rx="1.5" />
          </g>
        ))}
      </g>

      {/* feeder section: six modules */}
      <g className={g('p-mccb')}><Feeder x={542} y={121} lit="g" /></g>
      <Feeder x={542} y={197} lit="g" />
      <g className={g('p-starters')}><Feeder x={542} y={273} lit="g" /></g>
      <Feeder x={542} y={349} lit="a" />
      <Feeder x={542} y={425} lit="r" />
      <g className={g('p-mcb')}><Feeder x={542} y={501} lit="g" aux h={80} /></g>

      {/* drive section: ATS module, VFD door, heater-control module */}
      <g className={g('p-ats')}>
        <rect className="pd-mod" x="704" y="120" width="112" height="108" rx="2" />
        <Screws x={704} y={120} w={112} h={108} />
        <circle className="pd-lamp-s l-g on" cx="720" cy="138" r="3.6" />
        <circle className="pd-lamp-s l-a" cx="732" cy="138" r="3.6" />
        <rect className="pd-label" x="714" y="150" width="34" height="8" rx="1" />
        <circle className="pd-sel" cx="790" cy="195" r="9" />
        <rect className="pd-sel-bar" x="788" y="186" width="4" height="18" rx="1" />
        <text className="pd-door-txt" x="760" y="180" textAnchor="middle">MAINS · DG</text>
      </g>
      <g className={g('p-drives')}>
        <rect className="pd-mod" x="704" y="232" width="112" height="210" rx="2" />
        <Screws x={704} y={232} w={112} h={210} />
        <rect className="pd-window" x="730" y="254" width="60" height="62" rx="3" />
        <rect className="pd-drive" x="736" y="260" width="48" height="50" rx="2" />
        <rect className="pd-drive-screen" x="741" y="266" width="38" height="14" rx="1.5" />
        {[0, 1, 2].map((i) => <circle key={i} className="pd-pb-k" cx={748 + i * 12} cy="296" r="3.5" />)}
        <Louvre x={722} y={350} w={76} rows={6} />
        <rect className="pd-handle-s" x="806" y="320" width="4" height="30" rx="1.5" />
      </g>
      <g className={g('p-heat')}>
        <rect className="pd-mod" x="704" y="446" width="112" height="136" rx="2" />
        <Screws x={704} y={446} w={112} h={136} />
        <circle className="pd-lamp-s l-g on" cx="720" cy="464" r="3.6" />
        <rect className="pd-meter-s" x="722" y="482" width="30" height="18" rx="1.5" />
        <rect className="pd-meter-s" x="764" y="482" width="30" height="18" rx="1.5" />
        <circle className="pd-pb-k" cx="738" cy="530" r="6" />
        <circle className="pd-pb-r" cx="756" cy="530" r="6" />
        <Louvre x={722} y={548} w={76} rows={4} />
      </g>

      {/* live: current along the busbar chamber, then down to each section */}
      <g className="pd-flows" aria-hidden="true" style={front ? { display: 'none' } : undefined}>
        <path className="pd-flow" pathLength="1" style={{ '--d': 0 }} d="M378 108 H822" />
        <path className="pd-flow" pathLength="1" style={{ '--d': 1 }} d="M520 116 V582" />
        <path className="pd-flow" pathLength="1" style={{ '--d': 2 }} d="M680 116 V582" />
      </g>
    </>
  );
}


// 2D fallback for the VFD / APFC panels (shown until 3D loads, or without WebGL)
const FILL = { mccb: 'c-black', smps: 'c-silver', mcb: 'c-white', vfd: 'c-black', contactor: 'c-abb', olr: 'c-olr', relaycard: 'c-lgrey',
  terms: 'c-tgrey', reactor: 'pd-thy', capacitor: 'c-silver', filter: 'pd-beige', busbar: 'c-orange' };
function SpecDrawing({ kind, hl }) {
  const sp = OPEN_SPECS[kind];
  const g = (id) => `pd-part${hl === id ? ' is-hl' : ''}`;
  return (
    <>
      <Cabinet door={sp.door.map((d, i) => { const p = doorPoint(d); return (
        <g key={i} className={g(d.id)}><rect className={d.t === 'fan' || d.t === 'ac' ? 'pd-fan' : 'pd-hmi'} x={p.x - 16} y={p.y - (d.t === 'ac' ? 60 : 16)} width="32" height={d.t === 'ac' ? 120 : 32} rx="3" /></g>
      ); })} />
      {sp.ducts.map(([x, y, w, h], i) => (w >= h ? <Duct key={i} x={x} y={y} w={w} h={h} v="lav" /> : <VDuct key={i} x={x} y={y} h={h} w={w} v="lav" />))}
      {sp.rails.map(([x, y, w], i) => <Rail key={i} x={x} y={y} w={w} />)}
      {sp.parts.map(({ t, r: [x, y, w, h], id }, i) => (
        <g key={i} className={id ? g(id) : undefined}>
          {t === 'vfd' ? <Fra800 x={x} y={y} w={w} h={h} />
            : t === 'smps' ? <Smps x={x} y={y} w={w} h={h} />
            : t === 'mcb' ? <Mcb x={x} y={y} w={w} h={h} />
            : t === 'terms' ? <TermRow x={x} y={y} n={19} />
            : <rect className={FILL[t]} x={x} y={y} width={w} height={h} rx={t === 'capacitor' ? Math.min(w, h) / 2.4 : 3} />}
        </g>
      ))}
    </>
  );
}

// placeholder for machines while the 3D scene loads (or without WebGL)
const MachinePlaceholder = () => (
  <g aria-hidden="true">
    <rect x="330" y="120" width="540" height="420" rx="22" className="pe-ph" />
    <text x="600" y="336" textAnchor="middle" className="pe-ph-t">Loading the 3D machine…</text>
  </g>
);

export default function PanelExplorer({ set = 'panels' }) {
  const ALL = set === 'machines' ? MACHINES : PANELS;
  const [panelKey, setPanelKey] = useState(Object.keys(ALL)[0]);
  const panel = ALL[panelKey];
  const [active, setActive] = useState(panel.parts[0].id);
  const [focus, setFocus] = useState(null); // click = zoom to a part (machines)
  const [narrow, setNarrow] = useState(false);
  const stageRef = useRef(null);
  const atlasRef = useRef(null);
  const [near, setNear] = useState(false);   // panel is close to the viewport
  const [ready3d, setReady3d] = useState(false);
  const [failed3d, setFailed3d] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)');
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const switchPanel = (k) => {
    setPanelKey(k);
    setReady3d(false);
    setActive(ALL[k].parts[0].id);
  };

  const parts = panel.parts.map((p, i) => ({ ...p, n: i + 1 }));
  const left = parts.filter((p) => p.side === 'L');
  const right = parts.filter((p) => p.side === 'R');
  const part = parts.find((p) => p.id === active) || parts[0];

  const pick = (id) => { setActive(id); setFocus({ id, k: Date.now() }); };
  const select = (id) => ({
    onMouseEnter: () => setActive(id),
    onFocus: () => setActive(id),
    onClick: () => pick(id),
  });

  const Drawing = set === 'machines' ? MachinePlaceholder : panelKey === 'control' ? ControlDrawing : panelKey === 'power' ? PowerDrawing : (props) => <SpecDrawing kind={panelKey} {...props} />;
  const callY = (p) => (p.side === 'L' ? rowsFor(left.length)[left.indexOf(p)] : rowsFor(right.length)[right.indexOf(p)]);
  const use3d = near && !failed3d;
  const show3d = use3d && ready3d;
  const layout3d = parts.map((p) => ({ id: p.id, n: p.n, side: p.side, cy: callY(p), hx: p.hx, hy: p.hy }));

  return (
    <div className="pe">
      <div className="pe-switch" role="tablist" aria-label="Panel type">
        {Object.entries(ALL).filter(([, v]) => !v.hidden).map(([k, v]) => (
          <button key={k} type="button" role="tab" aria-selected={panelKey === k}
            className={`pe-switch-btn${panelKey === k ? ' active' : ''}`} onClick={() => switchPanel(k)}>
            {v.label}
          </button>
        ))}
      </div>
      <p className="pe-intro">{panel.intro}</p>

      <div ref={stageRef} className={`pe-stage${show3d ? ' is-3d' : ''}${Math.max(left.length, right.length) > 6 ? ' is-dense' : ''}`}>
        {use3d && (
          <>
            {/* hidden: the 2D layer serialised into the 3D texture atlas */}
            {set === 'machines' || panelKey === 'vfd' || panelKey === 'apfc' ? null : panelKey === 'control' ? (
              <svg key="atlas-c" ref={atlasRef} className="pe-atlas" viewBox="410 50 380 510" width="380" height="510" aria-hidden="true">
                <ControlDrawing hl={null} layer="plate" />
              </svg>
            ) : (
              <svg key="atlas-p" ref={atlasRef} className="pe-atlas" viewBox="376 54 448 536" width="448" height="536" aria-hidden="true">
                <PowerDrawing hl={null} layer="front" />
              </svg>
            )}
            <Panel3D key={panelKey} kind={panelKey} layout={layout3d} active={active} onActive={setActive} focus={focus} narrow={narrow} atlasRef={atlasRef}
              onReady={() => setReady3d(true)} onFail={() => setFailed3d(true)} />
          </>
        )}
        <svg className="pe-svg" viewBox={narrow ? '322 30 556 600' : `0 0 ${VB_W} ${VB_H}`} aria-hidden="true">
          <Drawing hl={active} />
          {/* leader lines (desktop) */}
          {!narrow && parts.filter((p) => p.hx != null).map((p) => {
            const y = callY(p);
            const x0 = p.side === 'L' ? 314 : 886;
            const xBend = p.side === 'L' ? Math.min(p.hx - 18, 404) : Math.max(p.hx + 18, 796);
            return (
              <path key={p.id} className={`pe-leader${active === p.id ? ' is-active' : ''}`}
                d={`M${x0} ${y} H${xBend} L${p.hx} ${p.hy}`} />
            );
          })}
          {/* hotspots */}
          {parts.filter((p) => p.hx != null).map((p) => (
            <g key={p.id} className={`pe-hot${active === p.id ? ' is-active' : ''}`} {...select(p.id)}>
              <circle className="pe-hot-halo" cx={p.hx} cy={p.hy} r="14" />
              <circle className="pe-hot-ring" cx={p.hx} cy={p.hy} r="9" />
              {narrow
                ? <text className="pe-hot-n" x={p.hx} y={p.hy + 3.6} textAnchor="middle">{p.n}</text>
                : <circle className="pe-hot-dot" cx={p.hx} cy={p.hy} r="3.5" />}
            </g>
          ))}
        </svg>

        {/* callouts (desktop): HTML boxes placed on the same grid as the leader lines */}
        {!narrow && parts.map((p) => (
          <button key={p.id} type="button"
            className={`pe-call pe-call-${p.side}${active === p.id ? ' is-active' : ''}`}
            style={{ top: `${(callY(p) / VB_H) * 100}%` }}
            aria-pressed={active === p.id} {...select(p.id)}>
            <span className="pe-call-n">{String(p.n).padStart(2, '0')}</span>
            <span className="pe-call-name">{p.name}</span>
            <span className="pe-call-sub">{p.sub}</span>
          </button>
        ))}
      </div>

      {/* detail card for the selected component */}
      <div className="pe-card" aria-live="polite">
        <div className="pe-card-head">
          <span className="pe-card-n">{String(part.n).padStart(2, '0')}</span>
          <div>
            <h3 className="pe-card-name">{part.name}</h3>
            <div className="pe-card-logos">
              {part.brand.split(' · ').map((b) => (LOGOS[b]
                ? <img key={b} className="pe-logo" src={LOGOS[b]} alt={b} loading="lazy" decoding="async" />
                : <span key={b} className="pe-card-brand">{b}</span>))}
            </div>
          </div>
        </div>
        <p className="pe-card-desc">{part.desc}</p>
        <div className="pe-card-links">
          {part.links.map((l) => <Link key={l.href + l.label} href={l.href} className="ui-link">{l.label}</Link>)}
          {part.tool && <Link href={part.tool.href} className="ui-link pe-card-tool">{part.tool.label}</Link>}
        </div>
      </div>
      {/* phones: numbered list */}
      {narrow && (
        <ol className="pe-list">
          {parts.map((p) => (
            <li key={p.id}>
              <button type="button" className={`pe-list-item${active === p.id ? ' is-active' : ''}`}
                aria-pressed={active === p.id} onClick={() => pick(p.id)}>
                <span className="pe-call-n">{String(p.n).padStart(2, '0')}</span>
                <span className="pe-list-name">{p.name}</span>
              </button>
            </li>
          ))}
        </ol>
      )}

    </div>
  );
}
