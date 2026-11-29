// Re-mounts on every navigation (Next.js template), so each page gets a short,
// soft entrance. Styles: .page-enter in app/globals.css (off under reduced motion).
export default function Template({ children }) {
  return <div className="page-enter">{children}</div>;
}
