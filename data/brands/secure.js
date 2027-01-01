const icon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 14a5 5 0 0 1 10 0M12 14l3-4"/></svg>';
const P = '/products/secure/models/';

const secure = {
  slug: 'secure',
  name: 'Secure Meters',
  // Pages for this brand must not use the partner, distributor or warranty wording.
  supplyOnly: true,
  accent: '#782050',
  heroTag: 'Energy Measurement',
  title: 'Secure Meters',
  titleEm: 'Panel Meters, Transducers and CTs',
  heroSub: 'Digital and multifunction panel meters, power quality meters, transducers and current transformers, to see where energy goes.',
  metaTitle: 'Secure Meters: Panel Meters, MFMs, Transducers and CTs',
  metaDescription: 'Secure Meters digital panel meters, Elite multifunction meters, transducers and current transformers. Selection help and supply across India from SSC Control.',
  badges: ['Digital Panel Meters', 'Elite Multifunction Meters', 'Power Quality', 'Transducers', 'Analogue Meters', 'Current Transformers'],
  logo: '/logos/secure.png',
  logoMaxH: 42,
  stats: [
    { num: '0.2s', label: 'Best Accuracy Class' },
    { num: 'Modbus', label: 'Communication' },
    { num: '4000 A', label: 'CT Range' },
  ],
  catsLabel: 'Product Range',
  catsTitle: 'Secure Meters, Product Categories',
  catsSub: 'Choose by what you need to measure. Our engineers match the meter with its CTs and connect it to your PLC or SCADA system.',
  categories: [
    { icon, color: '#782050', label: 'DPM Series', name: 'Digital Panel Meters', slug: 'digital-panel-meters', image: `${P}dpm-led.webp`, desc: 'LED and LCD meters for one value: voltage, current, frequency, power, power factor or energy.', tags: ['96 x 96', '72 x 72', '96 x 48', 'AC and DC'] },
    { icon, color: '#782050', label: 'Elite 100, 300 and 440', name: 'Multifunction Meters', slug: 'multifunction-meters', image: `${P}elite-300.webp`, desc: 'One meter for voltage, current, power, power factor, demand and energy, with Modbus.', tags: ['Class 1.0 to 0.2s', 'RS-485 Modbus', 'THD', '96 x 96'] },
    { icon, color: '#782050', label: 'Elite 500', name: 'Power Quality Meters', slug: 'power-quality-meters', image: `${P}elite-500.webp`, desc: 'Graphical power meters with harmonics and power quality values, for CTs or Rogowski coils.', tags: ['PROFINET', 'BACnet', 'IEC 61850', 'Rogowski Coil'] },
    { icon, color: '#782050', label: 'PT1 and PT3', name: 'Transducers', slug: 'transducers', image: `${P}transducers.webp`, desc: 'Turn voltage, current, power and other values into mA or V signals for a PLC or recorder.', tags: ['Class 0.5 and 0.2', '2 or 4 Outputs', 'mA or V', 'Self Powered'] },
    { icon, color: '#782050', label: 'MCT Series', name: 'Current Transformers', slug: 'current-transformers', image: `${P}mct-current-transformers.webp`, desc: 'Low voltage CTs for cables and busbars, with openings from 14 to 100 mm.', tags: ['30 to 4000 A', 'Class 1.0 to 0.2s', '5 A Secondary'] },
    { icon, color: '#782050', label: 'Moving Iron and Moving Coil', name: 'Analogue Panel Meters', slug: 'analogue-meters', image: `${P}analogue-meters.webp`, desc: 'Pointer meters for voltage, current, frequency, power and maximum demand.', tags: ['48, 72 and 96 mm', '90° and 240° Scale', 'Maximum Demand'] },
    { icon, color: '#782050', label: 'PI Series', name: 'Position Indicators', slug: 'position-indicators', image: `${P}position-indicators.webp`, desc: 'Semaphore indicators that show breaker and isolator position on a mimic panel.', tags: ['24 to 39 mm', '24 to 230 V', 'IP54'] },
  ],
  ctaTitle: 'Planning energy monitoring?',
  ctaText: 'Tell us how many feeders you want to measure and where the readings should go. Our engineers will suggest the meters and CTs.',
};

export default secure;
