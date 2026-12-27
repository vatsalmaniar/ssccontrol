// Questions and answers. Pass the same items to faqNode so the schema matches the page.
export const faqNode = (url, items) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export default function PmFaq({ items, title, alt = false }) {
  return (
    <section className={`sol-section${alt ? ' alt' : ''}`} id="questions">
      <div className="sol-wrap pm-faq">
        <div className="sec-label">Questions</div>
        <h2 className="sec-title">{title}</h2>
        <div className="pm-faq-list">
          {items.map((f, i) => (
            <details className="pm-faq-item" key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
