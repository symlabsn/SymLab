// Figure d'un cours du lycée : schéma SVG fixe décrit par des données (src/contenus/<programme>).
// Rendu côté serveur, sans JavaScript dans le navigateur. Toutes les coordonnées sont celles de la
// figure (axe des ordonnées vers le haut) ; tests/unit/lycee.test.js vérifie chaque figure.
//
// fig = { titre, desc, vue: [xmin, xmax, ymin, ymax], l (largeur), h (hauteur), axes, courbes, objets }
//   axes : { x, y, px, py, grille, sansNombres } — px, py : pas des graduations ;
//   courbes : [[f, { c, de, a, t, nom, en }], …] — en : abscisse de l'étiquette ;
//   objets : [[type, …], …], voir DESSINS. Sans `h`, le repère est orthonormé.
import Texte from './Texte';

const COULEURS = { b: '#1553C1', r: '#C62839', v: '#1A7437', o: '#C2560C', m: '#6A3FD0', n: '#152238', g: '#8694A8', c: '#0B7F8C' };
const FONDS = { b: '#DCE9FD', r: '#FBE0E3', v: '#DCF3E3', o: '#FDE9D6', m: '#EAE3FC', g: '#E9EDF3', j: '#FFF1C4', c: '#D6F1F3', n: '#152238', w: '#FFFFFF' };
const T = 15;
const n2 = (x) => Math.round(x * 100) / 100;
export const couleur = (c) => COULEURS[c] || c || COULEURS.n;
const fr = (x) => String(Math.round(x * 1000) / 1000).replace('.', ',').replace('-', '−');

/** Morceaux d'une étiquette : « x_1 », « v_{max} », « 10^{-3} » ; « >AB » met une flèche de vecteur. */
export function decouper(t) {
  const vecteur = t.startsWith('>');
  const s = vecteur ? t.slice(1) : t;
  const m = [];
  const re = /([_^])(?:\{([^}]*)\}|(.))|([^_^]+)/g;
  for (const [, op, bloc, un, texte] of s.matchAll(re)) m.push(op ? { t: bloc ?? un, p: op === '_' ? 1 : -1 } : { t: texte, p: 0 });
  return { vecteur, morceaux: m, largeur: m.reduce((l, x) => l + x.t.length * (x.p ? 0.4 : 0.56), 0) };
}

function Etiquette({ x, y, t, c, a = 'middle', s = T, i, g }) {
  const { vecteur, morceaux, largeur } = decouper(String(t));
  const l = largeur * s;
  const x0 = a === 'middle' ? x - l / 2 : a === 'end' ? x - l : x;
  let decale = 0;
  return (
    <g>
      <text x={n2(x)} y={n2(y)} textAnchor={a} fontSize={s} fill={couleur(c)} fontStyle={i ? 'italic' : undefined} fontWeight={g ? 700 : 600} stroke="#FFFFFF" strokeWidth={3.5} paintOrder="stroke" strokeLinejoin="round">
        {morceaux.map((m, k) => {
          const vise = m.p * s * 0.28;
          const dy = vise - decale;
          decale = vise;
          return (
            <tspan key={k} dy={dy ? n2(dy) : undefined} fontSize={m.p ? n2(s * 0.72) : undefined}>
              {m.t}
            </tspan>
          );
        })}
      </text>
      {vecteur ? <path d={`M${n2(x0)} ${n2(y - s * 0.92)}h${n2(l)}m-4 -2.6l4 2.6l-4 2.6`} fill="none" stroke={couleur(c)} strokeWidth={1.2} /> : null}
    </g>
  );
}

function Pointe({ x, y, ang, c, s = 9 }) {
  const p = (d, e) => `${n2(x + d * Math.cos(ang) - e * Math.sin(ang))},${n2(y + d * Math.sin(ang) + e * Math.cos(ang))}`;
  return <polygon points={`${p(0, 0)} ${p(-s, s * 0.42)} ${p(-s, -s * 0.42)}`} fill={couleur(c)} />;
}

const PLACES = { n: [0, -9, 'middle'], s: [0, 20, 'middle'], e: [9, 5, 'start'], o: [-9, 5, 'end'], ne: [7, -7, 'start'], no: [-7, -7, 'end'], se: [7, 18, 'start'], so: [-7, 18, 'end'] };

/** Dessins : chaque fonction reçoit le repère (X, Y, k) et les arguments de l'objet. */
export const DESSINS = {
  // Point : ['pt', x, y, nom, place, { c, croix }]
  pt: ({ X, Y }, x, y, nom, place = 'ne', { c = 'n', croix, s } = {}) => (
    <g>
      {croix ? <path d={`M${n2(X(x) - 4)} ${n2(Y(y) - 4)}l8 8m0 -8l-8 8`} stroke={couleur(c)} strokeWidth={1.8} /> : <circle cx={n2(X(x))} cy={n2(Y(y))} r={3.4} fill={couleur(c)} />}
      {nom ? <Etiquette x={X(x) + PLACES[place][0]} y={Y(y) + PLACES[place][1]} a={PLACES[place][2]} t={nom} c={c} s={s} /> : null}
    </g>
  ),
  // Segment : ['seg', x1, y1, x2, y2, { c, t: tirets, e: épaisseur, nom, dx, dy }]
  seg: ({ X, Y }, x1, y1, x2, y2, { c = 'n', t, e = 1.8, nom, dx = 0, dy = -7, s } = {}) => (
    <g>
      <line x1={n2(X(x1))} y1={n2(Y(y1))} x2={n2(X(x2))} y2={n2(Y(y2))} stroke={couleur(c)} strokeWidth={e} strokeDasharray={t ? '6 4' : undefined} strokeLinecap="round" />
      {nom ? <Etiquette x={(X(x1) + X(x2)) / 2 + dx} y={(Y(y1) + Y(y2)) / 2 + dy} t={nom} c={c} s={s} /> : null}
    </g>
  ),
  // Droite prolongée jusqu'au cadre : ['dr', x1, y1, x2, y2, { c, t, e, nom, k }] — k : place de l'étiquette (0 à 1)
  dr: ({ X, Y, vue }, x1, y1, x2, y2, { c = 'n', t, e = 1.8, nom, k = 0.92, dx = 0, dy = -8 } = {}) => {
    const [a, b] = borner(vue, x1, y1, x2, y2);
    const P = (u) => [X(x1 + u * (x2 - x1)), Y(y1 + u * (y2 - y1))];
    const [p, q, m] = [P(a), P(b), P(a + k * (b - a))];
    return (
      <g>
        <line x1={n2(p[0])} y1={n2(p[1])} x2={n2(q[0])} y2={n2(q[1])} stroke={couleur(c)} strokeWidth={e} strokeDasharray={t ? '6 4' : undefined} />
        {nom ? <Etiquette x={m[0] + dx} y={m[1] + dy} t={nom} c={c} /> : null}
      </g>
    );
  },
  // Flèche (vecteur, rayon, force) : ['vec', x1, y1, x2, y2, nom, { c, dx, dy, t, e, k, mi }] — mi : pointe au milieu
  vec: ({ X, Y }, x1, y1, x2, y2, nom, { c = 'b', dx = 0, dy = -8, t, e = 2.4, k = 0.5, mi, s } = {}) => {
    const [a, b, u, v] = [X(x1), Y(y1), X(x2), Y(y2)];
    const ang = Math.atan2(v - b, u - a);
    const [px, py] = mi ? [(a + u) / 2 + 4 * Math.cos(ang), (b + v) / 2 + 4 * Math.sin(ang)] : [u, v];
    return (
      <g>
        <line x1={n2(a)} y1={n2(b)} x2={n2(mi ? u : u - 7 * Math.cos(ang))} y2={n2(mi ? v : v - 7 * Math.sin(ang))} stroke={couleur(c)} strokeWidth={e} strokeDasharray={t ? '6 4' : undefined} />
        <Pointe x={px} y={py} ang={ang} c={c} s={e > 2 ? 11 : 9} />
        {nom ? <Etiquette x={a + k * (u - a) + dx} y={b + k * (v - b) + dy} t={nom} c={c} s={s} /> : null}
      </g>
    );
  },
  // Polygone : ['poly', [[x, y], …], { c, f: fond, t, e, o: opacité }] ; ligne brisée si ouvert: true
  poly: ({ X, Y }, pts, { c = 'n', f, t, e = 1.8, o = 1, ouvert } = {}) => {
    const P = pts.map(([x, y]) => `${n2(X(x))},${n2(Y(y))}`).join(' ');
    const p = { points: P, fill: f ? FONDS[f] || f : 'none', fillOpacity: o, stroke: c ? couleur(c) : 'none', strokeWidth: e, strokeDasharray: t ? '6 4' : undefined, strokeLinejoin: 'round' };
    return ouvert ? <polyline {...p} /> : <polygon {...p} />;
  },
  // Rectangle : ['rect', x, y, largeur, hauteur, { c, f, nom }] — (x, y) : coin inférieur gauche
  rect: (r, x, y, l, h, { nom, ct, s, ...o } = {}) => (
    <g>
      {DESSINS.poly(r, [[x, y], [x + l, y], [x + l, y + h], [x, y + h]], o)}
      {nom ? <Etiquette x={r.X(x + l / 2)} y={r.Y(y + h / 2) + 5} t={nom} c={ct || o.c} s={s} /> : null}
    </g>
  ),
  // Cercle : ['cer', x, y, rayon, { c, f, t, nom }] ; ellipse : ['ell', x, y, rx, ry, { … }]
  cer: (r, x, y, R, o) => DESSINS.ell(r, x, y, R, R, o),
  ell: ({ X, Y, kx, ky }, x, y, rx, ry, { c = 'n', f, t, e = 1.8, o = 1, nom, ct, s } = {}) => (
    <g>
      <ellipse cx={n2(X(x))} cy={n2(Y(y))} rx={n2(rx * kx)} ry={n2(ry * ky)} fill={f ? FONDS[f] || f : 'none'} fillOpacity={o} stroke={c ? couleur(c) : 'none'} strokeWidth={e} strokeDasharray={t ? '6 4' : undefined} />
      {nom ? <Etiquette x={X(x)} y={Y(y) + 5} t={nom} c={ct || c} s={s} /> : null}
    </g>
  ),
  // Arc d'angle, en degrés : ['arc', x, y, rayon, a1, a2, nom, { c, fl: flèche, f, t }]
  arc: ({ X, Y, kx, ky }, x, y, R, a1, a2, nom, { c = 'o', fl, f, t, e = 1.8, dr = 12, s } = {}) => {
    const rad = Math.PI / 180;
    const P = (a, d = 0) => [X(x) + (R * kx + d) * Math.cos(a * rad), Y(y) - (R * ky + d) * Math.sin(a * rad)];
    const [p, q, m] = [P(a1), P(a2), P((a1 + a2) / 2, dr)];
    const d = `M${n2(p[0])} ${n2(p[1])}A${n2(R * kx)} ${n2(R * ky)} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${n2(q[0])} ${n2(q[1])}`;
    const ang = a2 > a1 ? -(a2 + 90) * rad + 0.16 : -(a2 - 90) * rad - 0.16;
    return (
      <g>
        {f ? <path d={`${d}L${n2(X(x))} ${n2(Y(y))}Z`} fill={FONDS[f] || f} /> : null}
        <path d={d} fill="none" stroke={couleur(c)} strokeWidth={e} strokeDasharray={t ? '5 4' : undefined} />
        {fl ? <Pointe x={q[0]} y={q[1]} ang={ang} c={c} s={9} /> : null}
        {nom ? <Etiquette x={m[0]} y={m[1] + 5} t={nom} c={c} s={s} /> : null}
      </g>
    );
  },
  // Angle droit : ['droit', x, y, direction en degrés, { c, s: taille en pixels }]
  droit: ({ X, Y }, x, y, a, { c = 'n', s = 10 } = {}) => {
    const r = (-a * Math.PI) / 180;
    const u = [Math.cos(r) * s, Math.sin(r) * s];
    const v = [Math.sin(r) * s, -Math.cos(r) * s];
    return <path d={`M${n2(X(x) + u[0])} ${n2(Y(y) + u[1])}l${n2(v[0])} ${n2(v[1])}l${n2(-u[0])} ${n2(-u[1])}`} fill="none" stroke={couleur(c)} strokeWidth={1.5} />;
  },
  // Bloc de texte : ['bloc', x, y, largeur, hauteur, 'ligne 1|ligne 2', { f, c, ct, s }] — (x, y) : coin inférieur gauche
  bloc: (r, x, y, l, h, texte, { f = 'w', c = 'n', ct = 'n', s = 12, t } = {}) => {
    const lignes = texte.split('|');
    const [a, b] = [r.X(x), r.Y(y + h)];
    const pas = s * 1.28;
    const haut = r.Y(y + h / 2) - ((lignes.length - 1) * pas) / 2 + s * 0.36;
    return (
      <g>
        <rect x={n2(a)} y={n2(b)} width={n2(l * r.kx)} height={n2(h * r.ky)} rx={7} fill={FONDS[f] || f} stroke={c ? couleur(c) : 'none'} strokeWidth={1.5} strokeDasharray={t ? '6 4' : undefined} />
        {lignes.map((m, i) => <Etiquette key={i} x={r.X(x + l / 2)} y={haut + i * pas} t={m} c={ct} s={s} />)}
      </g>
    );
  },
  // Diagramme circulaire : ['sect', x, y, rayon, [[valeur, nom, fond], …], { s }]
  sect: ({ X, Y, kx }, x, y, R, parts, { s = 12 } = {}) => {
    const total = parts.reduce((a, p) => a + p[0], 0);
    let a0 = 0;
    return (
      <g>
        {parts.map(([v, nom, f], i) => {
          const a1 = a0 + v / total;
          const P = (u, k = 1) => [X(x) + k * R * kx * Math.sin(2 * Math.PI * u), Y(y) - k * R * kx * Math.cos(2 * Math.PI * u)];
          const [p, q, m] = [P(a0), P(a1), P((a0 + a1) / 2, 1)];
          const u = (a0 + a1) / 2;
          const [sx, sy] = [Math.sin(2 * Math.PI * u), -Math.cos(2 * Math.PI * u)];
          const grand = v / total > 0.5 ? 1 : 0;
          a0 = a1;
          return (
            <g key={i}>
              <path d={`M${n2(X(x))} ${n2(Y(y))}L${n2(p[0])} ${n2(p[1])}A${n2(R * kx)} ${n2(R * kx)} 0 ${grand} 1 ${n2(q[0])} ${n2(q[1])}Z`} fill={FONDS[f] || f} stroke={COULEURS.n} strokeWidth={1.4} />
              {nom ? <Etiquette x={m[0] + sx * 9} y={m[1] + sy * 10 + 4} t={nom} s={s} a={Math.abs(sx) < 0.25 ? 'middle' : sx > 0 ? 'start' : 'end'} /> : null}
            </g>
          );
        })}
      </g>
    );
  },
  // Texte : ['txt', x, y, texte, { c, a: 'start' | 'middle' | 'end', s, i }]
  txt: ({ X, Y }, x, y, t, o = {}) => <Etiquette x={X(x)} y={Y(y) + 5} t={t} {...o} />,
  // Aire sous une courbe : ['aire', f, a, b, { g: autre courbe, f: fond }]
  aire: ({ X, Y }, f, a, b, { g = () => 0, f: fond = 'b', o = 0.85 } = {}) => {
    const N = 80;
    const xs = Array.from({ length: N + 1 }, (_, i) => a + ((b - a) * i) / N);
    const P = [...xs.map((x) => [x, f(x)]), ...xs.reverse().map((x) => [x, g(x)])];
    return <polygon points={P.map(([x, y]) => `${n2(X(x))},${n2(Y(y))}`).join(' ')} fill={FONDS[fond] || fond} fillOpacity={o} />;
  },
  // Courbe paramétrée : ['par', t => [x, y], t1, t2, { c, t, e, fl }]
  par: ({ X, Y }, f, t1, t2, { c = 'b', t, e = 2.2, fl, n = 160 } = {}) => {
    const P = Array.from({ length: n + 1 }, (_, i) => f(t1 + ((t2 - t1) * i) / n)).map(([x, y]) => [X(x), Y(y)]);
    const [p, q] = P.slice(-2);
    return (
      <g>
        <polyline points={P.map(([x, y]) => `${n2(x)},${n2(y)}`).join(' ')} fill="none" stroke={couleur(c)} strokeWidth={e} strokeDasharray={t ? '6 4' : undefined} strokeLinejoin="round" />
        {fl ? <Pointe x={q[0]} y={q[1]} ang={Math.atan2(q[1] - p[1], q[0] - p[0])} c={c} /> : null}
      </g>
    );
  },
  // Dipôle sur un fil : ['dip', type, x1, y1, x2, y2, nom, { c, cote: 1 | -1 }]
  dip: ({ X, Y }, type, x1, y1, x2, y2, nom, { c = 'n', cote = 1, s } = {}) => {
    const [a, b, u, v] = [X(x1), Y(y1), X(x2), Y(y2)];
    const L = Math.hypot(u - a, v - b);
    const ang = (Math.atan2(v - b, u - a) * 180) / Math.PI;
    const d = DIPOLES[type];
    const m = d.l / 2;
    const r = ang * (Math.PI / 180);
    const ecart = (d.e || 16) + 9;
    return (
      <g>
        <g transform={`translate(${n2((a + u) / 2)} ${n2((b + v) / 2)}) rotate(${n2(ang)})`} fill="none" stroke={couleur(c)} strokeWidth={1.8}>
          <path d={`M${n2(-L / 2)} 0H${-m}M${m} 0H${n2(L / 2)}`} />
          {d.d(ang)}
        </g>
        {nom ? <Etiquette x={(a + u) / 2 + cote * ecart * Math.sin(r) * 1.25} y={(b + v) / 2 - cote * ecart * Math.cos(r) + 5} t={nom} c={c} s={s} /> : null}
      </g>
    );
  },
  // Molécule : ['mol', [[symbole, x, y], …], [[i, j, ordre], …], { s }]
  mol: ({ X, Y }, atomes, liens, { s = 16, c = 'n' } = {}) => (
    <g>
      {liens.map(([i, j, ordre = 1], k) => {
        const [A, B] = [atomes[i], atomes[j]].map(([t, x, y]) => ({ t, x: X(x), y: Y(y) }));
        const L = Math.hypot(B.x - A.x, B.y - A.y);
        const [ux, uy] = [(B.x - A.x) / L, (B.y - A.y) / L];
        const marge = (t) => (t ? 11 + (Math.abs(ux) > 0.8 ? Math.max(0, decouper(t).largeur - 0.7) * 6 : 0) : 0);
        const [p, q] = [marge(A.t), marge(B.t)];
        return Array.from({ length: ordre }, (_, o) => (o - (ordre - 1) / 2) * 4.6).map((d, o) => (
          <line key={`${k}-${o}`} x1={n2(A.x + ux * p - uy * d)} y1={n2(A.y + uy * p + ux * d)} x2={n2(B.x - ux * q - uy * d)} y2={n2(B.y - uy * q + ux * d)} stroke={couleur(c)} strokeWidth={1.8} />
        ));
      })}
      {atomes.map(([t, x, y, col], k) => (t ? <Etiquette key={k} x={X(x)} y={Y(y) + 5.5} t={t} c={col || c} s={s} /> : null))}
    </g>
  ),
};

const DIPOLES = {
  R: { l: 44, e: 9, d: () => <path d="M-22 -8h44v16h-44z" fill="#FFFFFF" /> },
  L: { l: 48, e: 11, d: () => <path d="M-24 0a6 8 0 0 1 12 0a6 8 0 0 1 12 0a6 8 0 0 1 12 0a6 8 0 0 1 12 0" /> },
  C: { l: 10, e: 14, d: () => <path d="M-5 -13v26M5 -13v26" strokeWidth={2.4} /> },
  pile: { l: 10, e: 14, d: () => <path d="M-5 -14v28M5 -7v14" strokeWidth={2.4} /> },
  G: { l: 30, e: 15, d: (a) => <><circle r="15" fill="#FFFFFF" /><Lettre t="G" a={a} /></> },
  A: { l: 30, e: 15, d: (a) => <><circle r="15" fill="#FFFFFF" /><Lettre t="A" a={a} /></> },
  V: { l: 30, e: 15, d: (a) => <><circle r="15" fill="#FFFFFF" /><Lettre t="V" a={a} /></> },
  M: { l: 30, e: 15, d: (a) => <><circle r="15" fill="#FFFFFF" /><Lettre t="M" a={a} /></> },
  lampe: { l: 28, e: 14, d: () => <><circle r="14" fill="#FFF9DE" /><path d="M-9.9 -9.9L9.9 9.9M-9.9 9.9L9.9 -9.9" /></> },
  int: { l: 34, e: 14, d: () => <><circle cx="-15" r="2.4" fill="#152238" /><circle cx="15" r="2.4" fill="#152238" /><path d="M-15 0L12 -13" /></> },
  ferme: { l: 34, e: 10, d: () => <><circle cx="-15" r="2.4" fill="#152238" /><circle cx="15" r="2.4" fill="#152238" /><path d="M-15 0H15" /></> },
  diode: { l: 20, e: 10, d: () => <path d="M-10 -9L8 0L-10 9zM9 -9v18" fill="#FFFFFF" /> },
  zener: { l: 20, e: 10, d: () => <path d="M-10 -9L8 0L-10 9zM4 -9h5v18h5" fill="#FFFFFF" /> },
  fil: { l: 0, e: 4, d: () => null },
};
const Lettre = ({ t, a }) => <text y="5.5" textAnchor="middle" fontSize="16" fontWeight="700" stroke="none" fill="#152238" transform={`rotate(${n2(-a)})`}>{t}</text>;

export const TYPES_DIPOLE = Object.keys(DIPOLES);

/** Paramètres d'entrée et de sortie d'une droite dans le cadre. */
function borner([xmin, xmax, ymin, ymax], x1, y1, x2, y2) {
  let [a, b] = [-Infinity, Infinity];
  for (const [p, d, m, M] of [[x1, x2 - x1, xmin, xmax], [y1, y2 - y1, ymin, ymax]]) {
    if (Math.abs(d) < 1e-12) continue;
    const [u, v] = [(m - p) / d, (M - p) / d].sort((s, t) => s - t);
    a = Math.max(a, u);
    b = Math.min(b, v);
  }
  return [a, b];
}

/** Portions visibles d'une courbe : coupée hors du cadre et aux discontinuités. */
export function tracer(f, [xmin, xmax, ymin, ymax], de = xmin, a = xmax, n = 320) {
  const H = ymax - ymin;
  const dehors = (y) => !Number.isFinite(y) || y > ymax + H * 0.02 || y < ymin - H * 0.02;
  const portions = [];
  let p = [];
  let avant = null;
  for (let i = 0; i <= n; i += 1) {
    const x = de + ((a - de) * i) / n;
    const y = f(x);
    if (dehors(y) || (avant !== null && Math.abs(y - avant) > H * 0.6)) {
      if (p.length > 1) portions.push(p);
      p = [];
      avant = null;
      if (dehors(y)) continue;
    }
    p.push([x, y]);
    avant = y;
  }
  if (p.length > 1) portions.push(p);
  return portions;
}

const MARGE = 12;
export default function Figure({ fig }) {
  const { titre, desc, vue, l = 440, h, axes, courbes = [], objets = [] } = fig;
  const [xmin, xmax, ymin, ymax] = vue;
  const pas = (min, max, p) => Array.from({ length: Math.floor((max - min) / p + 1e-9) + 2 }, (_, i) => Math.ceil(min / p - 1e-9) * p + i * p).filter((v) => v <= max + 1e-9);
  // Axe au bord du cadre : on garde la place des graduations écrites sous l'axe ou à sa gauche.
  const nombres = axes && !axes.sansNombres;
  const place = nombres && axes.py ? Math.max(...pas(ymin, ymax, axes.py).map((y) => fr(y).length)) * 6.6 + 7 : 0;
  const k0 = (l - 2 * MARGE) / (xmax - xmin);
  const MG = Math.max(MARGE, place - Math.max(0, -xmin) * k0);
  const kx = (l - MG - MARGE) / (xmax - xmin);
  const MB = Math.max(MARGE, nombres && axes.px ? 20 - Math.max(0, -ymin) * (h ? h / (ymax - ymin) : kx) : 0);
  const H = h || n2((ymax - ymin) * kx + MARGE + MB);
  const ky = (H - MARGE - MB) / (ymax - ymin);
  const X = (x) => MG + (x - xmin) * kx;
  const Y = (y) => H - MB - (y - ymin) * ky;
  const rep = { X, Y, kx, ky, vue };
  const ox = Math.min(Math.max(0, xmin), xmax);
  const oy = Math.min(Math.max(0, ymin), ymax);
  return (
    <figure className="chap-figure">
      <div className="chap-figure-zone" style={{ '--l': `${Math.min(l, 420)}px` }}>
      <svg viewBox={`0 0 ${l} ${H}`} role="img" aria-label={desc || titre} style={{ maxWidth: Math.round(l * 1.25) }}>
        {axes ? (
          <g>
            {axes.px && axes.grille !== false ? pas(xmin, xmax, axes.px).map((x) => <line key={`gx${x}`} x1={n2(X(x))} x2={n2(X(x))} y1={MARGE} y2={n2(H - MB)} stroke="#E3E9F2" />) : null}
            {axes.py && axes.grille !== false ? pas(ymin, ymax, axes.py).map((y) => <line key={`gy${y}`} y1={n2(Y(y))} y2={n2(Y(y))} x1={n2(MG)} x2={l - MARGE} stroke="#E3E9F2" />) : null}
          </g>
        ) : null}
        {objets.filter((o) => o[0] === 'aire').map(([t, ...o], i) => <g key={`a${i}`}>{DESSINS[t](rep, ...o)}</g>)}
        {axes ? (
          <g>
            <line x1={n2(MG)} x2={l - 4} y1={n2(Y(oy))} y2={n2(Y(oy))} stroke={COULEURS.n} strokeWidth={1.4} />
            <Pointe x={l - 3} y={Y(oy)} ang={0} c="n" />
            <line y1={n2(H - MB)} y2={4} x1={n2(X(ox))} x2={n2(X(ox))} stroke={COULEURS.n} strokeWidth={1.4} />
            <Pointe x={X(ox)} y={3} ang={-Math.PI / 2} c="n" />
            {axes.px && !axes.sansNombres ? pas(xmin, xmax, axes.px).filter((x) => Math.abs(x - ox) > 1e-9 && X(x) < l - 26).map((x) => <Etiquette key={`x${x}`} x={X(x)} y={Y(oy) + 15} t={fr(x)} s={11.5} c="#56657A" />) : null}
            {axes.py && !axes.sansNombres ? pas(ymin, ymax, axes.py).filter((y) => Math.abs(y - oy) > 1e-9 && Y(y) > 24).map((y) => <Etiquette key={`y${y}`} x={X(ox) - 5} y={Y(y) + 4} t={fr(y)} s={11.5} a="end" c="#56657A" />) : null}
            <Etiquette x={l - 8} y={Y(oy) - 9} t={axes.x || 'x'} a="end" s={13.5} />
            <Etiquette x={X(ox) + 8} y={15} t={axes.y || 'y'} a="start" s={13.5} />
          </g>
        ) : null}
        {courbes.map(([f, { c = 'b', de, a, t, nom, en, e = 2.4, dx = 0, dy = -10 } = {}], i) => (
          <g key={`c${i}`}>
            {tracer(f, vue, de, a).map((p, j) => (
              <polyline key={j} points={p.map(([x, y]) => `${n2(X(x))},${n2(Y(y))}`).join(' ')} fill="none" stroke={couleur(c)} strokeWidth={e} strokeDasharray={t ? '6 4' : undefined} strokeLinejoin="round" />
            ))}
            {nom ? <Etiquette x={X(en) + dx} y={Y(f(en)) + dy} t={nom} c={c} /> : null}
          </g>
        ))}
        {objets.filter((o) => o[0] !== 'aire').map(([t, ...o], i) => <g key={`o${i}`}>{DESSINS[t](rep, ...o)}</g>)}
      </svg>
      </div>
      {titre ? <figcaption><Texte inline>{titre}</Texte></figcaption> : null}
    </figure>
  );
}
