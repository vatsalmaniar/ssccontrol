import { withOg } from '@/lib/og';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode, webPageNode, orgRef } from '@/lib/schema';

export const metadata = withOg({
  alternates: { canonical: '/contact' },
  title: 'Contact Us, Offices Across Gujarat',
  description: 'Call, WhatsApp or visit SSC Control: head office in Ahmedabad, branch in Vadodara (Baroda) and fulfilment centre in Sarkhej. Replies within 2 business hours.',
});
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
