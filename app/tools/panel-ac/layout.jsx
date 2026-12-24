import { withOg } from '@/lib/og';
import JsonLd from '@/components/JsonLd';
import { TOOLS } from '@/lib/llms';
import { graph, breadcrumbNode, toolNode, abs } from '@/lib/schema';
import { TOOL_INFO } from '@/data/tool-info';

export const metadata = withOg({
  alternates: { canonical: '/tools/panel-ac' },
  title: 'Panel AC Selection Tool',
  description: 'Free tool: calculate the heat load of your electrical enclosure and get the right panel air-conditioner rating.',
});
const tool = TOOLS[1];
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
    mainEntity: TOOL_INFO['panel-ac'].faq.map((f) => ({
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
