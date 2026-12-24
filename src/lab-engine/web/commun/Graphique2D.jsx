'use client';
// Graphique 2D (SVG) : axes gradués, points, droites et poignée. Même vocabulaire que
// TableauGraphique. `onPoint(x, y)` : toucher le quadrillage.
const ecrireN = (n) => `${n < 0 ? '−' : ''}${String(Math.round(Math.abs(n) * 1000) / 1000).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;
export default function Graphique2D({ axeX, axeY, titreX, titreY, points = [], droites = [], courbes = [], zones = [], poignee, onPoint, label, pied }) {
  const [W, H, g, b] = [16, 12, 2.4, 1.1];
  const X = (x) => g + ((x - axeX.min) / (axeX.max - axeX.min)) * (W - g - 1);
  const Y = (y) => H - b - ((y - axeY.min) / (axeY.max - axeY.min)) * (H - b - 1.2);
  const pas = (o) => Array.from({ length: Math.round((o.max - o.min) / o.pas) + 1 }, (_, i) => o.min + i * o.pas);
  const y0 = Math.min(axeY.max, Math.max(axeY.min, 0));
  const x0 = Math.min(axeX.max, Math.max(axeX.min, 0));
  const dessous = y0 === axeY.max ? -0.35 : 0.7;
  return (
    <div className="fg2">
      <svg
        viewBox={`0 0 ${W} ${H + (pied ? 1 : 0)}`}
        className="gf-feuille"
        role="img"
        aria-label={label}
        onClick={(e) => {
          if (!onPoint) return;
          const r = e.currentTarget.getBoundingClientRect();
          const u = ((e.clientX - r.left) / r.width) * W;
          const v = ((e.clientY - r.top) / r.height) * (H + (pied ? 1 : 0));
          onPoint(axeX.min + ((u - g) / (W - g - 1)) * (axeX.max - axeX.min), axeY.min + ((H - b - v) / (H - b - 1.2)) * (axeY.max - axeY.min));
        }}
      >
        <rect width={W} height={H + 1} fill="#fdfcf6" />
        {pas(axeX).map((x) => (
          <g key={`x${x}`}>
            <line x1={X(x)} x2={X(x)} y1={Y(axeY.min)} y2={Y(axeY.max)} stroke="#cddbeb" strokeWidth="0.04" />
            {x !== x0 && (
              <text x={X(x)} y={Y(y0) + dessous} textAnchor="middle" fontSize="0.46" fill="#12233f">
                {ecrireN(x)}
              </text>
            )}
          </g>
        ))}
        {pas(axeY).map((y) => (
          <g key={`y${y}`}>
            <line x1={X(axeX.min)} x2={X(axeX.max)} y1={Y(y)} y2={Y(y)} stroke="#cddbeb" strokeWidth="0.04" />
            <text x={X(x0) - 0.2} y={Y(y) + 0.16} textAnchor="end" fontSize="0.46" fill="#12233f">
              {ecrireN(y)}
            </text>
          </g>
        ))}
        <line x1={X(axeX.min)} x2={X(axeX.max) + 0.4} y1={Y(y0)} y2={Y(y0)} stroke="#12233f" strokeWidth="0.09" />
        <line x1={X(x0)} x2={X(x0)} y1={Y(axeY.min)} y2={Y(axeY.max) - 0.3} stroke="#12233f" strokeWidth="0.09" />
        <text x={W - 0.3} y={Y(y0) + dessous * (dessous > 0 ? 1.7 : 2.6)} textAnchor="end" fontSize="0.5" fontWeight="700" fill="#1553c1">
          {titreX}
        </text>
        <text x="0.2" y="0.65" fontSize="0.5" fontWeight="700" fill="#1553c1">
          {titreY}
        </text>
        {zones.map((q, i) => (
          <polygon key={i} points={q.points.map((p) => `${X(p[0])},${Y(p[1])}`).join(' ')} fill={q.couleur} fillOpacity={q.opacite ?? 0.3} />
        ))}
        {droites.map((d, i) => (
          <line key={i} x1={X(d.de[0])} y1={Y(d.de[1])} x2={X(d.vers[0])} y2={Y(d.vers[1])} stroke={d.couleur} strokeWidth="0.13" strokeDasharray={d.pointille ? '0.35 0.25' : undefined} />
        ))}
        {courbes.map((c, i) => (
          <polyline key={i} points={c.points.map((p) => `${X(p[0])},${Y(p[1])}`).join(' ')} fill="none" stroke={c.couleur} strokeWidth="0.12" strokeLinejoin="round" />
        ))}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={X(p.x)} cy={Y(p.y)} r={p.r ? 0.16 : 0.2} fill={p.couleur ?? '#1553c1'} stroke="#fff" strokeWidth="0.05" />
            {p.label && (
              <text x={X(p.x) + 0.3} y={Y(p.y) - 0.3} fontSize="0.44" fontWeight="700" fill={p.couleur ?? '#1553c1'} textAnchor={p.x > (axeX.max + axeX.min) / 2 ? 'end' : 'start'}>
                {p.label}
              </text>
            )}
          </g>
        ))}
        {poignee && <circle cx={X(poignee.x)} cy={Y(poignee.y)} r="0.32" fill={poignee.couleur ?? '#f0a51e'} stroke="#fff" strokeWidth="0.1" />}
        {pied && (
          <text x={W / 2} y={H + 0.45} textAnchor="middle" fontSize="0.55" fontWeight="700" fill="#0a2257">
            {pied}
          </text>
        )}
      </svg>
    </div>
  );
}
