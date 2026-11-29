import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode, webPageNode, orgRef } from '@/lib/schema';

export const metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact Us, Offices Across Gujarat',
  description: 'Reach SSC Control across Gujarat, Head Office in Ahmedabad, Baroda branch in Vadodara, and fulfilment centre in Sarkhej. Product inquiries and support within 2 business hours.',
};
const ld = graph(
  breadcrumbNode([
    ['Home', '/'],
    ['Contact', '/contact'],
  ]),
  webPageNode({
    type: 'ContactPage',
    path: '/contact',
    name: 'Contact SSC Control',
    description: metadata.description,
    extra: { mainEntity: orgRef },
  }),
);

export default function ContactLayout({ children }) {
  return (
    <>
      <JsonLd data={ld} />
      {children}
    </>
  );
}
