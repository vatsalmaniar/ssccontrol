import Link from 'next/link';

// Site links load the next page only when clicked. Preloading every linked page
// multiplied the number of requests per visit across thousands of part pages.
export default function SiteLink({ prefetch = false, ...props }) {
  return <Link prefetch={prefetch} {...props} />;
}
