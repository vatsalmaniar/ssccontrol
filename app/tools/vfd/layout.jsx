import JsonLd from '@/components/JsonLd';
import { TOOLS } from '@/lib/llms';
import { graph, breadcrumbNode, toolNode } from '@/lib/schema';

export const metadata = {
  alternates: { canonical: '/tools/vfd' },
  title: 'VFD Selection Tool',
  description: 'Free tool: find the correct Mitsubishi FR-A840 variable frequency drive for your motor power and duty type.',
};
const tool = TOOLS[2];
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
