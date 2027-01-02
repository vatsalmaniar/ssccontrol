import { ROUTES } from '@/lib/routes';

export const COMPANY = {
  name: 'SSC Control Pvt Ltd',
  legalName: 'SSC Control Pvt. Ltd.',
  cin: 'U51909GJ2021PTC122539',
  gstin: '24ABGCS0605M1ZE',
  email: 'sales@ssccontrol.com',
  phone: '+91 93130 80866',
  phoneHref: '+919313080866',
  address: ['E-12, Siddhivinayak Tower,', 'S.G. Highway, Makarba,', 'Ahmedabad, Gujarat 380051'],
  blurb:
    'Leading industrial automation, safety solutions, and electrical distribution for over 60 years. Your link to excellence.',
  social: {
    instagram: 'https://www.instagram.com/ssc.control',
    linkedin: 'https://www.linkedin.com/company/ssc-control/',
  },
};

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Solutions',
    links: [
      { label: 'Industrial Automation', href: ROUTES.industrialAutomation },
      { label: 'Industrial Software', href: ROUTES.industrialSoftware },
      { label: 'Industrial Safety', href: ROUTES.industrialSafety },
      { label: 'Product Distribution', href: ROUTES.productDistribution },
      { label: 'Panel Manufacturing', href: ROUTES.panelManufacturing },
      { label: 'Robotics', href: ROUTES.robotics },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: ROUTES.about },
      { label: 'Partners', href: ROUTES.partners },
      { label: 'Contact Us', href: ROUTES.contact },
      { label: 'Downloads', href: ROUTES.downloads },
      { label: 'Insights', href: ROUTES.insights },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    title: 'Free Tools',
    links: [
      { label: 'Motor Starter Selection', href: ROUTES.tools.motorStarter, badge: 'FREE' },
      { label: 'Panel AC Selection', href: ROUTES.tools.panelAc, badge: 'FREE' },
      { label: 'VFD Selection Tool', href: ROUTES.tools.vfd, badge: 'FREE' },
      { label: 'HP to kW Converter', href: ROUTES.tools.hpToKw, badge: 'FREE' },
      { label: 'Cable Size Calculator', href: ROUTES.tools.cableSize, badge: 'FREE' },
    ],
  },
  {
    title: 'Partners',
    links: [
      { label: 'Mitsubishi Electric', href: ROUTES.brand('mitsubishi') },
      { label: 'ABB', href: ROUTES.brand('abb') },
      { label: 'Schmersal', href: ROUTES.brand('schmersal') },
      { label: 'Connectwell', href: ROUTES.brand('connectwell') },
      { label: 'View All →', href: ROUTES.partners },
    ],
  },
];

export const SITE_URL = 'https://www.ssccontrol.com';

// Machine-readable office list. The contact page renders its own richer JSX;
// this plain copy feeds structured data and /llms.txt so agents get exact addresses.
export const OFFICES = [
  {
    id: 'ho',
    name: 'SSC Control Pvt Ltd, Head Office',
    type: 'Head office & sales',
    street: 'E-12, Siddhivinayak Tower, S.G. Highway, Makarba',
    city: 'Ahmedabad',
    postalCode: '380051',
  },
  {
    id: 'kaveri',
    name: 'SSC Control Pvt Ltd, Kaveri Fulfilment Centre',
    type: 'Inventory & fulfilment centre',
    street: '17(A) Ashwamegh Warehouse, Sarkhej Bavla Highway, Sarkhej',
    city: 'Ahmedabad',
    postalCode: '382210',
  },
  {
    id: 'baroda',
    name: 'SSC Control Pvt Ltd, Baroda Branch & Godawari Fulfilment Centre',
    type: 'Branch office & fulfilment centre',
    street: '31, GIDC Estate, Makarpura',
    city: 'Vadodara',
    postalCode: '390010',
  },
];
