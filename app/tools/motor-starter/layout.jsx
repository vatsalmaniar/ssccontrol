import JsonLd from '@/components/JsonLd';
import { TOOLS } from '@/lib/llms';
import { graph, breadcrumbNode, toolNode } from '@/lib/schema';

export const metadata = {
  alternates: { canonical: '/tools/motor-starter' },
  title: 'Motor Starter Selection Tool',
  description: 'Free tool: find the correct contactor, overload relay and SCPD combination for your motor (IEC Type 2 coordination).',
};
const tool = TOOLS[0];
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
