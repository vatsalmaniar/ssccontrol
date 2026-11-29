// Serialise structured data for a <script type="application/ld+json"> tag.
// JSON.stringify does not escape "<", so a value containing "</script>" could
// close the tag early. Escaping <, > and & as unicode keeps the JSON identical
// for parsers while making it inert as HTML.
export function jsonLd(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}
