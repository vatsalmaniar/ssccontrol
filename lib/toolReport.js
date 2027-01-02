// PDF report for the free tools: SSC letterhead, the recommended model, what the visitor entered
// and the model's technical specifications. Points on A4. Runs in the browser; jsPDF, the fonts
// and the specifications load on first use.
import { COMPANY, SITE_URL } from '@/data/site';
import { specKey } from '@/lib/specKey';

const INK = '#0f172a', TEXT = '#272d37', SOFT = '#475569', MUTE = '#505864', BLUE = '#1d4ed8';
const RULE = '#e2e8f0', HAIR = '#eef2f6', PANEL = '#f5f7fa';
const L = 39.8, R = 555.8, COL = 246, X2 = R - COL;
const TOP = 48, BOTTOM = 774;

const base64 = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} ${res.status}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  let s = '';
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(s);
};

// Product photo on the panel colour, as a JPEG. null when it cannot be loaded.
const photoData = (src) => new Promise((done) => {
  if (!src) { done(null); return; }
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 480 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    const g = c.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height);
    done({ data: c.toDataURL('image/jpeg', 0.9), ratio: c.height / c.width });
  };
  img.onerror = () => done(null);
  img.src = src;
});

const day = (d) => `${d.getDate()} ${d.toLocaleString('en-GB', { month: 'short' }).slice(0, 3)} ${d.getFullYear()}`;

// r = { title, tool, label, headline, sub, key: [[label, value]], inputs: [[label, value]],
//       parts?: [[role, model]], specs?: [[group, [[label, value]]]], specsTitle?, note, warning?, url }
// `parts` are looked up in the part number pages; `specs` are given by the tool itself.
export async function buildReport(r) {
  const [{ jsPDF }, regular, semi, heavy, logo, library] = await Promise.all([
    import('jspdf'),
    base64('/report/Geist-Regular.ttf'), base64('/report/Geist-SemiBold.ttf'),
    base64('/report/Geist-Bold.ttf'), base64('/report/logo.png'),
    r.parts ? fetch('/tools/specs.json').then((x) => { if (!x.ok) throw new Error(`specs ${x.status}`); return x.json(); }) : {},
  ]);
  const found = (r.parts || []).map(([role, model]) => ({ role, model, spec: library[specKey(model)] }));
  const main = found[0]?.spec;
  const photo = await photoData(main?.photo);

  // `k` tightens the rows and gaps.
  const make = (k) => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
    [['Geist', 'normal', regular], ['Geist', 'bold', semi], ['GeistHeavy', 'normal', heavy]].forEach(([name, style, data]) => {
      doc.addFileToVFS(`${name}-${style}.ttf`, data);
      doc.addFont(`${name}-${style}.ttf`, name, style);
    });
    doc.setProperties({ title: `${r.title}: ${r.headline}`, author: COMPANY.legalName, subject: r.tool });

    const font = (size, color, bold) => { doc.setFont('Geist', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(color); };
    const heavyFont = (size) => { font(size, INK); doc.setFont('GeistHeavy', 'normal'); };
    const line = (x1, x2, y, h, color) => { doc.setFillColor(color); doc.rect(x1, y, x2 - x1, h, 'F'); };
    const wrap = (s, w) => doc.splitTextToSize(String(s).replace(/ (?=°C)/g, '\u00a0'), w);
    const caps = (s, x, y) => doc.text(s, x, y, { charSpace: 0.45 });
    let y;
    const room = (h) => { if (y + h > BOTTOM) { doc.addPage(); y = TOP; } };

    // Letterhead
    heavyFont(12.75); doc.text(COMPANY.legalName, L, 58.5);
    font(8.25, TEXT); doc.text('Engineering Industry. Powering Progress.', L, 75);
    font(7.5, TEXT); doc.text('Industrial Automation  |  Product Distribution  |  Safety Solutions  |  Robotics', L, 92.2);
    font(7.88, SOFT); doc.text(['E/12, Siddhivinayak Towers, B/H DCP Office', 'Off. SG Highway, Makarba, Ahmedabad – 380 051'], L, 110.2, { lineHeightFactor: 1.62 });
    const lp = doc.getImageProperties(logo);
    doc.addImage(logo, 'PNG', R - 67.3, 47, 67.3, (67.3 * lp.height) / lp.width);
    line(L, R, 140, 0.75, RULE);

    // Title
    heavyFont(17); doc.text(r.title, L, 168);
    font(8.25, SOFT); doc.text(day(new Date()), R, 168, { align: 'right' });

    // Recommended model
    y = 184;
    const pic = photo ? 88 : 0;
    const textW = R - L - 36 - (pic ? pic + 24 : 0);
    heavyFont(15);
    const head = wrap(r.headline, textW);
    font(8.25, SOFT);
    const sub = wrap(r.sub, textW);
    const cols = Math.min(r.key.length, pic ? 3 : 4) || 1;
    const cw = textW / cols;
    font(9.4, INK, true);
    const cells = r.key.map(([a, b]) => [a, wrap(b, cw - 10)]);
    const keyRows = [];
    for (let i = 0; i < cells.length; i += cols) keyRows.push(cells.slice(i, i + cols));
    const rowH = (row) => 15 + Math.max(...row.map((c) => c[1].length)) * 12;
    const caption = photo && main.photoNote ? wrap(main.photoNote, pic) : [];
    const keyH = keyRows.reduce((s, row) => s + rowH(row) + 7, 0);
    const boxH = Math.max(41 + head.length * 18 + sub.length * 11.5 + keyH, pic ? pic + 30 + caption.length * 8 : 0);
    doc.setFillColor(PANEL); doc.roundedRect(L, y, R - L, boxH, 8, 8, 'F');
    if (photo) {
      const px = R - 16 - pic, py = y + 14;
      doc.setFillColor('#ffffff'); doc.roundedRect(px, py, pic, pic, 5, 5, 'F');
      const s = (pic - 12) / Math.max(1, photo.ratio);
      doc.addImage(photo.data, 'JPEG', px + (pic - s) / 2, py + (pic - s * photo.ratio) / 2, s, s * photo.ratio);
      font(6, MUTE); if (caption.length) doc.text(caption, px + pic / 2, py + pic + 9, { align: 'center', lineHeightFactor: 1.3 });
    }
    font(7.5, BLUE, true); caps((r.label || 'Recommended model').toUpperCase(), L + 18, y + 22);
    heavyFont(15); doc.text(head, L + 18, y + 42, { lineHeightFactor: 1.2 });
    let ky = y + 42 + (head.length - 1) * 18 + 14;
    font(8.25, SOFT); doc.text(sub, L + 18, ky, { lineHeightFactor: 1.4 });
    ky += (sub.length - 1) * 11.5 + 20;
    keyRows.forEach((row) => {
      row.forEach(([a, b], i) => {
        font(7.5, MUTE); doc.text(a, L + 18 + i * cw, ky);
        font(9.4, INK, true); doc.text(b, L + 18 + i * cw, ky + 12.5, { lineHeightFactor: 1.25 });
      });
      ky += rowH(row) + 7;
    });
    y += boxH + Math.max(16, 26 * k);

    const lead = k < 0.8 ? 9.7 : 10.4;
    // A group of label and value rows in one column. Returns its height; draws when `at` is given.
    const group = (title, rows, at) => {
      let h = 0;
      if (title) { if (at) { font(8.25, INK, true); doc.text(title, at[0], at[1] + 8); } h += 15; }
      rows.forEach(([a, b]) => {
        font(7.88, INK, true);
        const v = wrap(b, COL - 95);
        font(7.88, SOFT);
        const l = wrap(a, 91);
        if (at) {
          line(at[0], at[0] + COL, at[1] + h + 0.2, 0.6, HAIR);
          doc.text(l, at[0], at[1] + h + 9, { lineHeightFactor: lead / 7.88 });
          font(7.88, INK, true); doc.text(v, at[0] + 95, at[1] + h + 9, { lineHeightFactor: lead / 7.88 });
        }
        h += Math.max(l.length, v.length) * lead + 4 * k;
      });
      return h + 9 * k;
    };
    const heading = (t, sub2) => {
      heavyFont(11); doc.text(t, L, y + 8);
      if (sub2) { font(7.88, SOFT); doc.text(sub2, R, y + 8, { align: 'right' }); }
      line(L, R, y + 15, 1, INK); y += 23;
    };
    // Height of a whole block when its groups fill the shorter column each time.
    const tall = (groups) => {
      const at = [0, 0];
      groups.forEach(([t, rows]) => { at[at[1] < at[0] ? 1 : 0] += group(t, rows); });
      return Math.max(...at);
    };
    const columns = (groups) => {
      let at = [y, y];
      groups.forEach(([t, rows]) => {
        const h = group(t, rows);
        let c = at[1] < at[0] ? 1 : 0;
        if (at[c] + h > BOTTOM) { doc.addPage(); at = [TOP, TOP]; c = 0; }
        group(t, rows, [c ? X2 : L, at[c]]);
        at[c] += h;
      });
      y = Math.max(...at) + 9 * k;
    };

    // What was entered
    const half = Math.ceil(r.inputs.length / 2);
    const sides = [r.inputs.slice(0, half), r.inputs.slice(half)];
    const inH = Math.max(...sides.map((s) => group('', s)));
    room(inH + 23);
    heading('Your inputs');
    sides.forEach((s, i) => s.length && group('', s, [i ? X2 : L, y]));
    y += inH + Math.max(6, 9 * k);

    // Technical specifications
    const blocks = [
      ...(r.specs ? [[r.specsTitle || 'Technical specifications', '', r.specs]] : []),
      ...found.filter((p) => p.spec).map((p, i, all) => [all.length > 1 ? `${p.role}: ${p.model}` : 'Technical specifications', all.length > 1 ? 'Technical specifications' : p.model, p.spec.groups]),
    ];
    // The second and later components move to the next page rather than break across it.
    blocks.forEach(([t, s, groups], i) => { room(23 + (i ? tall(groups) : group(...groups[0]))); heading(t, s); columns(groups); });

    // Notes. Models without a part number page have no specification block, so say how to get it.
    const gaps = found.filter((p) => !p.spec).map((p) => p.model);
    const ask = gaps.length ? ` For the detailed data of ${gaps.join(', ')}, contact our engineers.` : '';
    [['Check before use.', r.warning], ['Note.', r.note + ask]].forEach(([lead, body]) => {
      if (!body) return;
      font(8.25, SOFT);
      const t = wrap(`${lead} ${body}`, R - L - 14);
      const h = t.length * 12 + 8;
      room(h);
      line(L, L + 2, y, h, lead === 'Note.' ? RULE : INK);
      font(8.25, lead === 'Note.' ? SOFT : INK); doc.text(t, L + 12, y + 12.5, { lineHeightFactor: 12 / 8.25 });
      y += h + 7;
    });

    // Footer on every page
    const pages = doc.getNumberOfPages();
    for (let p = 1; p <= pages; p += 1) {
      doc.setPage(p);
      line(L, R, 784, 0.75, RULE);
      font(7.5, MUTE);
      doc.text(`${COMPANY.legalName}  |  ${COMPANY.email}  |  ${COMPANY.phone}  |  www.ssccontrol.com`, L, 800);
      if (pages > 1) doc.text(`Page ${p} of ${pages}`, R, 812, { align: 'right' });
      font(7.5, BLUE, true);
      const open = 'Open this selection online';
      doc.textWithLink(open, R - doc.getTextWidth(open), 800, { url: r.url });
      if (main) doc.textWithLink('See the product page', L, 812, { url: SITE_URL + main.path });
    }
    return doc;
  };
  // One page where the content allows it.
  const docs = [];
  for (const k of [1, 0.85, 0.7, 0.5, 0.35]) { docs.push(make(k)); if (docs.at(-1).getNumberOfPages() === 1) break; }
  const fewest = Math.min(...docs.map((d) => d.getNumberOfPages()));
  return docs.find((d) => d.getNumberOfPages() === fewest);
}

// Builds the PDF and hands it to the browser as SSC_<name>_<date>.pdf
export async function downloadReport(name, r) {
  const doc = await buildReport({ ...r, url: SITE_URL + window.location.pathname + window.location.search });
  const d = new Date();
  const stamp = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  doc.save(`SSC_${name}_${stamp}.pdf`);
}
