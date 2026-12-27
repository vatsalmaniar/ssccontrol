import { withOg } from '@/lib/og';
import JsonLd from '@/components/JsonLd';
import { TOOLS } from '@/lib/llms';
import { graph, breadcrumbNode, toolNode, abs } from '@/lib/schema';
import { TOOL_INFO } from '@/data/tool-info';

export const metadata = withOg({
  alternates: { canonical: '/tools/hp-to-kw' },
  title: 'HP to kW Converter with Motor Amps',
  description: 'Convert HP to kW or kW to HP (1 HP = 0.746 kW). See the standard motor size and approximate full load amps at 415 V, with a table from 0.25 to 475 HP.',
});
const tool = TOOLS.find((t) => t.path === '/tools/hp-to-kw');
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
    mainEntity: TOOL_INFO['hp-to-kw'].faq.map((f) => ({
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
