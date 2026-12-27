import { withOg } from '@/lib/og';
import JsonLd from '@/components/JsonLd';
import { TOOLS } from '@/lib/llms';
import { graph, breadcrumbNode, toolNode, abs } from '@/lib/schema';
import { TOOL_INFO } from '@/data/tool-info';

export const metadata = withOg({
  alternates: { canonical: '/tools/cable-size' },
  title: 'Cable Size Calculator, Copper and Aluminium',
  description: 'Find the cable size in sq mm from load, length and laying. Checks current rating, derating, voltage drop and short circuit, and shows every step.',
});
const tool = TOOLS.find((t) => t.path === '/tools/cable-size');
const ld = graph(
  breadcrumbNode([
    ['Home', '/'],
    ['Tools', '/tools'],
    [tool.name, tool.path],
  ]),
  toolNode({ path: tool.path, name: tool.name, description: tool.summary, featureList: tool.features }),
  {
    '@type': 'FAQPage',
    '@id': `${abs(tool.path)}#faq`,
    mainEntity: TOOL_INFO['cable-size'].faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
);

export default function Layout({ children }) {
  return (
    <>
      <JsonLd data={ld} />
      {children}
    </>
  );
}
