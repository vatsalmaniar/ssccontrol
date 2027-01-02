// PDF report for the free tools, in the layout of the SSC quotation (same font, sizes, colours
// and positions, in points on A4). Runs in the browser; jsPDF and the fonts load on first use.
import { COMPANY, SITE_URL } from '@/data/site';

const INK = '#0f172a', TEXT = '#272d37', SOFT = '#475569', MUTE = '#505864', BLUE = '#1d4ed8';
const RULE = '#e2e8f0', ROW = '#f1f5f9', SIGN = '#94a3b8';
const L = 39.8, R = 555.8, COL2 = 306.8, COL2V = 422, SUM = 290;
const BOTTOM = 818;

const base64 = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} ${res.status}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  let s = '';
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(s);
};

const reportDate = (d) => `${d.getDate()} ${d.toLocaleString('en-GB', { month: 'short' }).slice(0, 3)} ${d.getFullYear()}, ${d.toTimeString().slice(0, 5)}`;

// r = { kind?, title, tool, basis, headline, sub, inputs: [[label, value]], results: [[label, value, note?]],
//       total: [label, value], note, warning?, url }
export async function buildReport(r) {
  const [{ jsPDF }, regular, semi, heavy, logo] = await Promise.all([
    import('jspdf'),
    base64('/report/Geist-Regular.ttf'), base64('/report/Geist-SemiBold.ttf'),
    base64('/report/Geist-Bold.ttf'), base64('/report/logo.png'),
  ]);
  const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  [['Geist', 'normal', regular], ['Geist', 'bold', semi], ['GeistHeavy', 'normal', heavy]].forEach(([name, style, data]) => {
    doc.addFileToVFS(`${name}-${style}.ttf`, data);
    doc.addFont(`${name}-${style}.ttf`, name, style);
  });
  doc.setProperties({ title: `${r.title}, ${COMPANY.legalName}`, author: COMPANY.legalName, subject: r.tool });

  // One pass over the page. `k` tightens the gaps, `draw` false only measures.
  const layout = (k, draw) => {
    const font = (size, color, bold) => { doc.setFont('Geist', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(color); };
    const heavyFont = (size) => { font(size, INK); doc.setFont('GeistHeavy', 'normal'); };
    const text = (s, x, y, o) => { if (draw) doc.text(s, x, y, o); };
    const line = (x1, x2, y, h, color) => { if (draw) { doc.setFillColor(color); doc.rect(x1, y, x2 - x1, h, 'F'); } };
    const wrap = (s, w) => doc.splitTextToSize(String(s), w);
    const caps = (s, x, y, o) => text(s, x, y, { charSpace: 0.45, ...o });

    // Letterhead
    const kind = r.kind || 'SELECTION REPORT';
    heavyFont(12.75); text(COMPANY.legalName, L, 58.5);
    font(8.25, TEXT); text('Engineering Industry. Powering Progress.', L, 75);
    font(7.5, TEXT); text('Industrial Automation  |  Product Distribution  |  Safety Solutions  |  Robotics', L, 92.2);
    font(7.88, SOFT); text(['E/12, Siddhivinayak Towers, B/H DCP Office', 'Off. SG Highway, Makarba, Ahmedabad – 380 051', `GSTIN: ${COMPANY.gstin}`], L, 110.2, { lineHeightFactor: 1.62 });
    if (draw) doc.addImage(logo, 'PNG', 488.5, 52.5, 67.3, 67.3 * r.logoRatio);
    font(7.5, BLUE, true); caps(kind, R - doc.getTextWidth(kind) - kind.length * 0.45, 134.2);
    heavyFont(21); text(r.title, R, 167.2, { align: 'right' });
    line(L, R, 199.5, 0.75, RULE);

    // Selection and reference
    font(7.5, MUTE, true); caps('SELECTION', L, 223.5); caps('REFERENCE', COL2, 223.5);
    heavyFont(9.75);
    const head = wrap(r.headline, 245); text(head, L, 241.5, { lineHeightFactor: 1.3 });
    let y = 241.5 + (head.length - 1) * 12.7 + 15.7;
    font(8.25, SOFT);
    const sub = wrap(r.sub, 245); text(sub, L, y, { lineHeightFactor: 1.45 });
    y += (sub.length - 1) * 12;
    const refs = [['Tool', r.tool], ['Date', reportDate(r.date)], ['Basis', r.basis]];
    let ry = 242.2;
    refs.forEach(([a, b]) => {
      font(8.25, TEXT); text(a, COL2, ry);
      font(8.25, INK, true);
      const v = wrap(b, R - COL2V + 30); text(v, COL2V - 30, ry, { lineHeightFactor: 1.4 });
      ry += 17 + (v.length - 1) * 11.6;
    });
    y = Math.max(y, ry - 17) + 26 * k;
    line(L, R, y, 0.75, RULE);

    // What was entered
    y += 29 * k;
    font(7.5, TEXT, true); caps('#', 47.2, y); caps('DETAILS ENTERED', 74.2, y);
    y += 9; line(L, R, y, 1.5, INK);
    r.inputs.forEach(([a, b], i) => {
      font(8.62, INK, true);
      const v = wrap(b, 548 - 215);
      const top = y + 8 + 8 * k;
      font(8.62, TEXT); text(String(i + 1), 47.2, top); text(a, 74.2, top);
      font(8.62, INK, true); text(v, 215, top, { lineHeightFactor: 1.4 });
      y = top + (v.length - 1) * 12 + 9 * k;
      if (i < r.inputs.length - 1) line(L, R, y, 0.75, ROW);
    });

    // Result, set like the quotation totals
    y += 20 * k;
    r.results.forEach(([a, b, n]) => {
      font(8.62, INK, true);
      const v = wrap(b, 170);
      font(8.62, TEXT); text(a, SUM, y);
      font(8.62, INK, true); text(v, R, y, { align: 'right', lineHeightFactor: 1.4 });
      y += (v.length - 1) * 12;
      if (n) { font(7.5, SOFT); y += 10.5; text(n, R, y, { align: 'right' }); }
      y += 8 + 10 * k;
    });
    y -= 8; line(SUM, R, y - 3, 1.5, INK); y += 14;
    heavyFont(9.75);
    const tv = wrap(r.total[1], 185);
    text(r.total[0], SUM, y); text(tv, R, y, { align: 'right', lineHeightFactor: 1.3 });
    y += (tv.length - 1) * 12.7 + 24 * k;

    // Notes
    [['Check before use:', r.warning], ['Note:', r.note]].forEach(([lead, body]) => {
      if (!body) return;
      font(8.25, SOFT, true);
      const lw = doc.getTextWidth(lead + ' ');
      // the bold lead-in shares the first line, so the body is wrapped around it
      font(8.25, SOFT);
      const words = body.split(' ');
      let first = '';
      while (words.length && doc.getTextWidth(`${first} ${words[0]}`) < R - 52.5 - 8 - lw) first = (first ? first + ' ' : '') + words.shift();
      const rest = words.length ? wrap(words.join(' '), R - 52.5 - 8) : [];
      const h = 15 + 12 * (1 + rest.length);
      line(L, 42, y, h, lead === 'Note:' ? RULE : INK);
      font(8.25, lead === 'Note:' ? SOFT : INK, true); text(lead, 52.5, y + 16.5);
      font(8.25, SOFT); text(first, 52.5 + lw, y + 16.5);
      if (rest.length) text(rest, 52.5, y + 28.5, { lineHeightFactor: 12 / 8.25 });
      y += h + 8;
    });
    y += 16 * k - 8;

    // Sign-off and footer stay together
    const foot = 51 * k + 27 + 21 * k + 20 + 24;
    if (y + foot > BOTTOM + 1) { if (draw) doc.addPage(); y = draw ? 40 : y; }
    line(L, R, y, 0.75, RULE);
    y += 42 * k;
    [['Selected By', 54.8], ['Checked By', 231], ['Approved By', 406.5]].forEach(([a, x]) => {
      line(x, x + 134.2, y, 0.75, SIGN);
      font(8.25, INK, true); text(a, x + 67.1, y + 15.7, { align: 'center' });
      font(7.5, TEXT); text('Name and date', x + 67.1, y + 27.7, { align: 'center' });
    });
    y += 27.7 + 21 * k;
    line(L, R, y, 0.75, RULE);
    y += 19.5;
    font(7.5, MUTE);
    text(`${COMPANY.legalName}  |  GSTIN: ${COMPANY.gstin}  |  CIN: ${COMPANY.cin}`, L, y);
    text('Ahmedabad: E/12, Siddhivinayak Towers, Off. SG Highway, Makarba, Ahmedabad – 380 051', L, y + 12);
    text('Baroda: 31 GIDC Estate, B/h Bank Of Baroda, Makarpura, Vadodara – 390 010', L, y + 24);
    text(COMPANY.email, R, y, { align: 'right' });
    text(COMPANY.phone, R, y + 12, { align: 'right' });
    font(7.5, BLUE, true);
    const open = 'Open this selection online';
    if (draw) doc.textWithLink(open, R - doc.getTextWidth(open), y + 24, { url: r.url });
    return y + 24;
  };

  const props = doc.getImageProperties(logo);
  r = { date: new Date(), ...r, logoRatio: props.height / props.width };
  const k = [1, 0.9, 0.8, 0.7, 0.6, 0.5].find((n) => layout(n, false) <= BOTTOM) || 0.8;
  layout(k, true);
  return doc;
}

// Builds the PDF and hands it to the browser as SSC_<name>_<date>.pdf
export async function downloadReport(name, r) {
  const url = SITE_URL + window.location.pathname + window.location.search;
  const doc = await buildReport({ ...r, url });
  const d = new Date();
  const day = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  doc.save(`SSC_${name}_${day}.pdf`);
}
