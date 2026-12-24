import { withOg } from '@/lib/og';
import './enquiry.css';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode, webPageNode, orgRef } from '@/lib/schema';
import EnquiryClient from './EnquiryClient';

export const metadata = withOg({
  alternates: { canonical: '/enquiry' },
  title: 'Product Enquiry',
  description:
    'Send a product enquiry in four quick steps: Mitsubishi Electric, ABB, Schmersal, nVent Hoffman, Hicool and more. Our team replies within 2 business hours.',
});

const ld = graph(
  breadcrumbNode([
    ['Home', '/'],
    ['Product Enquiry', '/enquiry'],
  ]),
  webPageNode({
    path: '/enquiry',
    name: 'Product enquiry, SSC Control',
    description: metadata.description,
    extra: { about: orgRef },
  }),
);

export default function EnquiryPage() {
  return (
    <main className="page-enquiry">
      <JsonLd data={ld} />
      <EnquiryClient />
    </main>
  );
}
