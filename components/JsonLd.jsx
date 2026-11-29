import { jsonLd } from '@/lib/jsonLd';

// Renders one schema.org block. Server component: no client JS.
export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}
