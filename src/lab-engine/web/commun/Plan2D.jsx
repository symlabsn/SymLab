'use client';
// Dessin 2D (SVG) d'une figure de Terrain : mêmes points, segments, cercles et angles droits.
// `cadre` = [xmin, ymin, xmax, ymax]. Les points mobiles se glissent ou se déplacent au clavier.
import { useRef } from 'react';

export default function Plan2D({ fig, cadre, onDeplacer, onTouche, label, pas = 0.5, fond = '#f7ecd2', quadrillage = 1, children }) {
  const svg = useRef(null);
  const prise = useRef(null);
  const [x0, y0, x1, y1] = cadre;
  const [w, h] = [x1 - x0, y1 - y0];
  const u = w / 32;
  const lire = (e) => {
    const r = svg.current.getBoundingClientRect();
    return [x0 + ((e.clientX - r.left) / r.width) * w, y1 - ((e.clientY - r.top) / r.height) * h];
  };
  const { points = [], segments = [], cercles = [], droits = [], polygones = [], arcs = [], marques = [] } = fig;
  const lignes = (a, b) => Array.from({ length: Math.floor(b / quadrillage) - Math.ceil(a / quadrillage) + 1 }, (_, i) => (Math.ceil(a / quadrillage) + i) * quadrillage);
  const haut = (c) => (c === '#ffffff' ? '#64748b' : c);
  return (
    <div className="fg2">
      <svg
        ref={svg}
        viewBox={`${x0} ${-y1} ${w} ${h}`}
        className="gf-feuille"
        role="img"
        aria-label={label}
        style={{ touchAction: 'none' }}
        onPointerMove={(e) => prise.current && onDeplacer(prise.current, ...lire(e))}
        onPointerUp={() => (prise.current = null)}
        onPointerCancel={() => (prise.current = null)}
      >
        <rect x={x0} y={-y1} width={w} height={h} fill={fond} />
        {quadrillage > 0 && (
          <g stroke="#7a5c37" strokeOpacity="0.14" strokeWidth={u * 0.05}>
            {lignes(x0, x1).map((x) => (
              <line key={`x${x}`} x1={x} x2={x} y1={-y1} y2={-y0} />
            ))}
            {lignes(y0, y1).map((y) => (
              <line key={`y${y}`} x1={x0} x2={x1} y1={-y} y2={-y} />
            ))}
          </g>
        )}
        {children}
        {polygones.map((o, i) => (
          <polygon key={i} points={o.pts.map((p) => `${p.x},${-p.y}`).join(' ')} fill={o.couleur ?? '#1553c1'} fillOpacity={o.motif ? 0.72 : (o.opacite ?? 0.35) * 0.8} stroke={o.motif ? '#ffffff' : 'none'} strokeWidth={u * 0.08} transform={o.rot ? `rotate(${-o.rot.deg} ${o.rot.c.x} ${-o.rot.c.y})` : undefined} />
        ))}
        {cercles.map((o, i) => (
          <circle key={i} cx={o.c.x} cy={-o.c.y} r={o.r} fill={o.plein ?? 'none'} fillOpacity={o.opacite ?? 0.25} stroke={haut(o.couleur ?? '#ffffff')} strokeWidth={u * 0.13} />
        ))}
        {arcs.map((o, i) => {
          const a = (((o.a - o.de) % 360) + 360) % 360;
          const q = (t) => [o.c.x + o.r * Math.cos((t * Math.PI) / 180), -(o.c.y + o.r * Math.sin((t * Math.PI) / 180))];
          const [d, f, m] = [q(o.de), q(o.de + a), (((o.de + a / 2) * Math.PI) / 180)];
          return (
            <g key={i}>
              <path d={`M${d} A${o.r} ${o.r} 0 ${a > 180 ? 1 : 0} 0 ${f}`} fill="none" stroke={o.couleur ?? '#d2422f'} strokeWidth={u * 0.16} />
              {o.label && (
                <text x={o.c.x + (o.r + u * 1.2) * Math.cos(m)} y={-(o.c.y + (o.r + u * 1.2) * Math.sin(m)) + u * 0.3} textAnchor="middle" fontSize={u * 0.95} fontWeight="700" fill={o.couleur ?? '#d2422f'}>
                  {o.label}
                </text>
              )}
            </g>
          );
        })}
        {segments.map((s, i) => (
          <g key={i}>
            {s.genre !== 'nom' && <line x1={s.a.x} y1={-s.a.y} x2={s.b.x} y2={-s.b.y} stroke={haut(s.couleur ?? '#ffffff')} strokeWidth={u * (s.genre === 'corde' ? 0.24 : 0.15) * (s.ep ?? 1)} strokeDasharray={s.genre === 'pointille' ? `${u * 0.6} ${u * 0.4}` : undefined} />}
            {s.genre === 'fleche' && (() => {
              const l = Math.hypot(s.b.x - s.a.x, s.b.y - s.a.y) || 1;
              const [vx, vy, k] = [(s.b.x - s.a.x) / l, (s.b.y - s.a.y) / l, u * 0.9];
              const q = (r, t) => `${s.b.x - vx * r - vy * t},${-(s.b.y - vy * r + vx * t)}`;
              return <polygon points={`${s.b.x},${-s.b.y} ${q(k, k * 0.42)} ${q(k, -k * 0.42)}`} fill={haut(s.couleur ?? '#ffffff')} />;
            })()}
            {s.label && (
              <text x={(s.a.x + s.b.x) / 2 + (s.decale?.[0] ?? 0)} y={-(s.a.y + s.b.y) / 2 - (s.decale?.[1] ?? 0) - u * 0.35} textAnchor="middle" fontSize={u * 0.95} fontWeight="700" fill="#0a2257" stroke="#f7ecd2" strokeWidth={u * 0.25} paintOrder="stroke">
                {s.label}
              </text>
            )}
          </g>
        ))}
        {droits.map((o, i) => {
          const k = u * 0.9;
          const p = (a, b) => `${o.en.x + (o.u.x * a + o.v.x * b) * k},${-(o.en.y + (o.u.y * a + o.v.y * b) * k)}`;
          return <polyline key={i} points={`${p(1, 0)} ${p(1, 1)} ${p(0, 1)}`} fill="none" stroke={o.couleur ?? '#d2422f'} strokeWidth={u * 0.12} />;
        })}
        {marques.map((o, i) => {
          const l = Math.hypot(o.b.x - o.a.x, o.b.y - o.a.y) || 1;
          const v = [(o.b.x - o.a.x) / l, (o.b.y - o.a.y) / l];
          return Array.from({ length: o.n ?? 1 }, (_, k) => {
            const d = (k - ((o.n ?? 1) - 1) / 2) * u * 0.35;
            const [cx, cy, tx, ty] = [(o.a.x + o.b.x) / 2 + v[0] * d, (o.a.y + o.b.y) / 2 + v[1] * d, (v[0] * 0.35 - v[1]) * u * 0.45, (v[1] * 0.35 + v[0]) * u * 0.45];
            return <line key={`${i}-${k}`} x1={cx - tx} y1={-(cy - ty)} x2={cx + tx} y2={-(cy + ty)} stroke={o.couleur ?? '#1f9d4d'} strokeWidth={u * 0.14} />;
          });
        })}
        {points.map((p) => (
          <g
            key={p.id}
            style={{ cursor: p.mobile ? 'grab' : undefined }}
            {...(p.clic
              ? {
                  role: 'button',
                  tabIndex: 0,
                  'aria-label': `Choisir ${p.nom}`,
                  onClick: () => onTouche(p.id),
                  onKeyDown: (e) => e.key === 'Enter' && onTouche(p.id),
                }
              : p.mobile
              ? {
                  role: 'button',
                  tabIndex: 0,
                  'aria-label': `Point ${p.nom ?? p.id}, à déplacer`,
                  onPointerDown: (e) => {
                    prise.current = p.id;
                    svg.current.setPointerCapture(e.pointerId);
                  },
                  onKeyDown: (e) => {
                    const d = { ArrowLeft: [-pas, 0], ArrowRight: [pas, 0], ArrowUp: [0, pas], ArrowDown: [0, -pas] }[e.key];
                    if (!d) return;
                    e.preventDefault();
                    onDeplacer(p.id, p.x + d[0], p.y + d[1]);
                  },
                }
              : {})}
          >
            {p.mobile && <circle cx={p.x} cy={-p.y} r={u * 1.1} fill="#f0a51e" fillOpacity="0.28" />}
            {p.genre !== 'nom' && <circle cx={p.x} cy={-p.y} r={u * (p.genre === 'plot' ? 0.3 : 0.42)} fill={p.couleur ?? '#1553c1'} stroke="#fff" strokeWidth={u * 0.1} />}
            {p.nom && (
              <text x={p.x + u * 0.75 * (p.cote ?? 1)} y={-p.y - u * 0.6} textAnchor={p.cote === -1 ? 'end' : 'start'} fontSize={u * 1.1} fontWeight="800" fill="#0a2257" stroke="#f7ecd2" strokeWidth={u * 0.25} paintOrder="stroke">
                {p.nom}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
