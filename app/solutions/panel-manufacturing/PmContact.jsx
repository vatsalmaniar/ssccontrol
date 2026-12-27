import { COMPANY } from '@/data/site';

export const whatsappHref = (ask) =>
  `https://wa.me/${COMPANY.phoneHref.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello SSC, I need help with: ${ask}. I will send the drawing or load list here.`)}`;

// Contact strip under the section menu: the quickest way to send a drawing or call.
export default function PmContact({ ask = 'Control panel' }) {
  return (
    <aside className="pm-contact" aria-label="Contact an engineer">
      <p>Have a drawing or load list? Send it to our engineers.</p>
      <div className="pm-contact-btns">
        <a className="btn-w" href={whatsappHref(ask)} target="_blank" rel="noopener noreferrer">Send Your Drawing on WhatsApp</a>
        <a className="btn-ghost" href={`tel:${COMPANY.phoneHref}`}>Call {COMPANY.phone}</a>
      </div>
    </aside>
  );
}
