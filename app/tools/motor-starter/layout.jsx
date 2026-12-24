import { withOg } from '@/lib/og';
import JsonLd from '@/components/JsonLd';
import { TOOLS } from '@/lib/llms';
import { graph, breadcrumbNode, toolNode, abs } from '@/lib/schema';
import { TOOL_INFO } from '@/data/tool-info';

export const metadata = withOg({
  alternates: { canonical: '/tools/motor-starter' },
  title: 'Motor Starter Selection Tool',
  description: 'Free tool: find the correct contactor, overload relay and SCPD combination for your motor (IEC Type 2 coordination).',
});
const tool = TOOLS[0];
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
    mainEntity: TOOL_INFO['motor-starter'].faq.map((f) => ({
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
