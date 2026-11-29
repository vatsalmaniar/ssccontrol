import JsonLd from '@/components/JsonLd';
import { TOOLS } from '@/lib/llms';
import { graph, breadcrumbNode, toolNode } from '@/lib/schema';

export const metadata = {
  alternates: { canonical: '/tools/panel-ac' },
  title: 'Panel AC Selection Tool',
  description: 'Free tool: calculate the heat load of your electrical enclosure and get the right panel air-conditioner rating.',
};
const tool = TOOLS[1];
const ld = graph(
  breadcrumbNode([
    ['Home', '/'],
    ['Tools', tool.path],
    [tool.name, tool.path],
  ]),
  toolNode({ path: tool.path, name: tool.name, description: tool.summary, featureList: tool.features }),
);

export default function Layout({ children }) {
  return (
    <>
      <JsonLd data={ld} />
      {children}
    </>
  );
}
