// Matching for the product search box. No page code here, so it can be tested on its own.
export const plainCode = (s) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
// Codes with the zeros forgiven, for when a zero is missed or added: FR-A840-0930 and FR-A840-930 for FR-A840-00930.
// The first ignores zeros at the start of each part of the code, the second reads a run of zeros as one.
// Decimals are left alone: 0.03 A and 0.3 A are different parts.
const looseCodes = (s) => [
  plainCode(s.replace(/(^|[^a-z0-9.])0+(?=\d)/gi, '$1')),
  /\.\d/.test(s) ? plainCode(s) : plainCode(s).replace(/0{2,}/g, '0'),
];
// Numbers and units are split, so "24V" and "24 V" read the same. Sizes stay together: "600 x 600" is one word.
export const plainText = (s) => s.toLowerCase()
  .replace(/(\d),(?=\d{3})/g, '$1')
  .replace(/\bsq\.? ?mm\b|mm²|mm2\b/g, 'mm')
  .replace(/(\d)\s*[x×*]\s*(?=\d)/g, '$1x')
  .replace(/(\d)(?=(?!x\d)[a-z])/g, '$1 ')
  .replace(/[^a-z0-9.]+/g, ' ').trim();

// Adds the search keys once, after the list is downloaded.
export function prepare(index) {
  const brandOf = Object.fromEntries(index.brands.map(([slug, label, name]) => [slug, { label, words: plainText(`${label} ${name} ${slug}`) }]));
  const pageOf = index.pages.map(([b, href, cat, label]) => ({
    brand: brandOf[b].label, href, label, kind: ` ${plainText(cat)} `, text: `${plainText(cat)} ${brandOf[b].words}`, brandWords: new Set(brandOf[b].words.split(' ')),
  }));
  const typeText = index.texts.map(() => null);
  const kindOf = (t) => (typeText[t] ??= plainText(index.texts[t]));
  const codes = index.codes.map(([code, label, item, page, anchor]) => {
    const p = pageOf[item >= 0 ? index.items[item][2] : page];
    const type = item >= 0 ? kindOf(index.items[item][3]) : '';
    return {
      code, label, item, page: p, brand: p.brand, range: p.label,
      href: item >= 0 ? index.items[item][1] : `${p.href}#sizes-${anchor}`,
      key: plainCode(code), loose: looseCodes(code), kind: type ? `${p.kind}${type} ` : p.kind, text: ` ${plainText(label)} ${type} ${p.text} `,
    };
  });
  const range = (title, sub, href, text) => ({ title, sub, href, text: ` ${plainText(text)} ` });
  const ranges = [
    ...index.brands.map(([slug, label, name]) => range(label, 'Brand', `/partners/${slug}/`, `${label} ${name} ${slug}`)),
    ...index.pages.map(([b, href, cat, label]) => range(label, brandOf[b].label, href, `${label} ${cat} ${brandOf[b].words}`)),
    ...index.tools.map(([label, href, desc]) => range(label, 'Tool', href, `${label} ${desc}`)),
  ];
  return { ...index, codes, ranges, brandWords: new Set(Object.values(brandOf).flatMap((b) => b.words.split(' '))) };
}

// A typed word has to start a word in the text. Numbers and one or two letters match a whole word,
// so "16" does not find "160". Plurals are forgiven.
const finders = (words) => words.map((w) => {
  if (/^[\d.]+$|^..?$/.test(w)) return [` ${w} `];
  return w.length > 3 && w.endsWith('s') ? [` ${w}`, ` ${w.slice(0, -1)}`] : [` ${w}`];
});
const has = (text, f) => text.includes(f[0]) || (f.length > 1 && text.includes(f[1]));

export function search(ix, query, limit = 8) {
  const q = query.trim();
  if (plainCode(q).length < 2) return { exact: null, codes: [], ranges: [], total: 0 };
  const find = finders(plainText(q).split(' ').filter(Boolean));
  // "Connectwell CTS4UN" looks for CTS4UN within Connectwell.
  const isBrand = (w) => { const p = plainText(w); return p && ix.brandWords.has(p); };
  const typed = q.split(/\s+/);
  const named = typed.filter(isBrand).map(plainText);
  const rest = typed.filter((w) => !isBrand(w)).join(' ');
  const whole = plainCode(q);
  const part = named.length ? plainCode(rest) : '';

  const rankOf = (key, k) => (key === k ? 0 : key.startsWith(k) ? 1 : k.length > 2 && key.includes(k) ? 2 : 9);
  const found = [];
  for (const c of ix.codes) {
    let rank = rankOf(c.key, whole);
    if (rank && part.length > 1 && named.every((w) => c.page.brandWords.has(w))) rank = Math.min(rank, rankOf(c.key, part));
    // Parts whose product type is what was typed come before parts that only mention it.
    if (rank === 9 && find.every((f) => has(c.text, f))) rank = find.some((f) => f[0].length > 4 && has(c.kind, f)) ? 3 : 4;
    if (rank < 9) found.push([rank, c]);
  }
  // No code matches as typed: look again with the zeros forgiven.
  const asked = named.length ? rest : q;
  if (!found.some(([r]) => r < 3) && /\d/.test(asked) && plainCode(asked).length > 4) {
    const loose = looseCodes(asked);
    const listed = new Map(found.map((f) => [f[1], f]));
    for (const c of ix.codes) {
      if (named.length && !named.every((w) => c.page.brandWords.has(w))) continue;
      const rank = Math.min(...loose.map((k, i) => (k.length > 3 ? rankOf(c.loose[i], k) : 9)));
      if (rank > 2) continue;
      // Never shown as the exact part: the code typed is not the code found.
      if (listed.has(c)) listed.get(c)[0] = rank + 0.5;
      else found.push([rank + 0.5, c]);
    }
  }
  const natural = new Intl.Collator('en', { numeric: true }).compare;
  found.sort((a, b) => a[0] - b[0] || (Math.floor(a[0]) === 1 ? a[1].key.length - b[1].key.length : 0) || (a[0] < 3 ? natural(a[1].code, b[1].code) : 0));
  const same = found.filter(([r]) => r === 0).map(([, c]) => c);
  // Two parts that differ only by punctuation: prefer the one typed exactly.
  const exact = same.length === 1 ? same[0] : same.find((c) => c.code.toLowerCase() === (rest || q).toLowerCase()) || null;
  const ranges = ix.ranges.filter((r) => find.every((f) => has(r.text, f))).slice(0, 5);
  return { exact, codes: found.filter(([, c]) => c !== exact).slice(0, limit).map(([, c]) => c), ranges, total: found.length };
}
