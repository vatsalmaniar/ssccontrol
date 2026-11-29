import './globals.css';
import { GeistSans } from 'geist/font/sans';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { EnquiryProvider } from '@/components/EnquiryModal';
import Analytics from '@/components/Analytics';
import WhatsAppButton from '@/components/WhatsAppButton';
import CookieConsent from '@/components/CookieConsent';
import RouteProgress from '@/components/RouteProgress';
import { COMPANY, SITE_URL } from '@/data/site';
import JsonLd from '@/components/JsonLd';
import { graph, organizationNode, websiteNode } from '@/lib/schema';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SSC Control Pvt Ltd, Industrial Automation & Electrical Solutions',
    template: '%s | SSC Control',
  },
  description:
    "SSC Control Pvt Ltd, 60 years of trust in industrial automation, electrical distribution, safety, and cooling. Authorised channel partner for the world's best brands.",
  keywords: [
    'industrial automation',
    'electrical distribution',
    'panel manufacturing',
    'ABB',
    'Mitsubishi Electric',
    'Schmersal',
    'motor starter',
    'VFD',
    'SSC Control',
    'Ahmedabad',
  ],
  authors: [{ name: COMPANY.name }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: COMPANY.name,
    title: 'SSC Control Pvt Ltd, Industrial Automation & Electrical Solutions',
    description:
      '60 years of trust in industrial automation, electrical distribution, safety, and cooling. Authorised channel partner for the world\'s best brands.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: COMPANY.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SSC Control Pvt Ltd, Industrial Automation & Electrical Solutions',
    description:
      '60 years of trust in industrial automation, electrical distribution, safety, and cooling.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  manifest: '/manifest.webmanifest',
};

export const viewport = {
  themeColor: '#00489c',
};

const siteGraph = graph(organizationNode, websiteNode);

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <JsonLd data={siteGraph} />
        <Analytics />
        <RouteProgress />
        <EnquiryProvider>
          <Navbar />
          {children}
          <Footer />
        </EnquiryProvider>
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}
