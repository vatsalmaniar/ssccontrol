import { withOg } from '@/lib/og';

export const metadata = withOg({
  alternates: { canonical: '/partners' },
  title: 'Authorised Channel Partners',
  description: "SSC Control is an authorised channel partner for leading global manufacturers in industrial automation, electrical distribution, safety and cooling.",
});
export default function PartnersLayout({ children }) {
  return children;
}
