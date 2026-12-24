import { withOg } from '@/lib/og';
import JsonLd from '@/components/JsonLd';
import { TOOLS } from '@/lib/llms';
import { graph, breadcrumbNode, toolNode, abs } from '@/lib/schema';
import { TOOL_INFO } from '@/data/tool-info';

export const metadata = withOg({
  alternates: { canonical: '/tools/vfd' },
  title: 'VFD Selection Tool',
  description: 'Free tool: find the right Mitsubishi FR-D800 or FR-A800 VFD for your supply, motor power and duty, with rated current. 0.1 to 630 kW.',
});
const tool = TOOLS[2];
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
    mainEntity: TOOL_INFO['vfd'].faq.map((f) => ({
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
