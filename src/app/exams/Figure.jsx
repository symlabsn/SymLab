// Dessine une figure de la banque (src/modules/assessments/banque/figures.js) en SVG.
const TRACES = {
  l: ([x1, y1, x2, y2, s], k) => <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} className={`fx-${s}`} />,
  p: ([pts, s], k) => <polyline key={k} points={pts.map((p) => p.join(',')).join(' ')} className={`fx-${s}`} />,
  z: ([pts, s], k) => <polygon key={k} points={pts.map((p) => p.join(',')).join(' ')} className={`fx-${s}`} />,
  c: ([cx, cy, r, s], k) => <circle key={k} cx={cx} cy={cy} r={r} className={`fx-${s}`} />,
  r: ([x, y, w, h, s], k) => <rect key={k} x={x} y={y} width={w} height={h} className={`fx-${s}`} />,
  d: ([d, s], k) => <path key={k} d={d} className={`fx-${s}`} />,
  t: ([x, y, texte, ancre, s], k) => <text key={k} x={x} y={y} textAnchor={ancre || 'start'} className={`fx-texte fx-${s || 'normal'}`}>{texte}</text>,
};

export default function Figure({ figure }) {
  if (!figure) return null;
  return (
    <figure className="exam-figure">
      <svg viewBox={`0 0 ${figure.w} ${figure.h}`} role="img" aria-label={figure.alt} style={{ maxWidth: figure.w * 1.35 }}>
        <defs>
          <marker id="fx-pointe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fx-pointe" />
          </marker>
        </defs>
        {figure.el.map(([type, ...args], i) => TRACES[type](args, i))}
      </svg>
      {figure.legende && <figcaption>{figure.legende}</figcaption>}
    </figure>
  );
}
