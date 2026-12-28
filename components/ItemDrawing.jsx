// Front and side outline of a product, drawn to scale from its height, width and depth.
export default function ItemDrawing({ item }) {
  const { h, w, d, plateH, plateW, mpn } = item;
  const gap = 78;
  const k = Math.min(380 / h, (440 - gap) / (w + d));
  const [H, W, D] = [h * k, w * k, d * k];
  const x = 320 - (W + gap + D) / 2 + 22;
  const y = 306 - H / 2;
  const sx = x + W + gap;
  const base = y + H + 34;
  const tick = (cx, cy, up) => <path d={up ? `M${cx - 6} ${cy}h12` : `M${cx} ${cy - 6}v12`} />;
  return (
    <svg className="it-drawing" viewBox="0 0 640 640" role="img" aria-label={`${mpn} outline: ${h} mm high, ${w} mm wide, ${d} mm deep`}>
      <g className="dr-body">
        <rect x={x} y={y} width={W} height={H} rx="4" />
        <rect x={sx} y={y} width={D} height={H} rx="4" />
      </g>
      {plateH && <rect className="dr-plate" x={x + (W - plateW * k) / 2} y={y + (H - plateH * k) / 2} width={plateW * k} height={plateH * k} rx="2" />}
      <g className="dr-dim">
        <path d={`M${x - 24} ${y}v${H}`} />{tick(x - 24, y, true)}{tick(x - 24, y + H, true)}
        <path d={`M${x} ${base}h${W}`} />{tick(x, base)}{tick(x + W, base)}
        <path d={`M${sx} ${base}h${D}`} />{tick(sx, base)}{tick(sx + D, base)}
      </g>
      <g className="dr-text" textAnchor="middle">
        <text transform={`translate(${x - 38} ${y + H / 2}) rotate(-90)`}>{h} mm</text>
        <text x={x + W / 2} y={base + 28}>{w} mm</text>
        <text x={sx + D / 2} y={base + 28}>{d} mm</text>
      </g>
      <g className="dr-label" textAnchor="middle">
        <text x={x + W / 2} y={y - 18}>Front</text>
        <text x={sx + D / 2} y={y - 18}>Side</text>
      </g>
    </svg>
  );
}
