// Dessin SVG commun aux scènes de la planche de géométrie : passage des centimètres aux
// pixels (y vers le haut sur la planche, vers le bas à l'écran), droites coupées au bord
// de la planche, codages (angle droit, longueurs égales), arcs, rapporteur, étiquettes.
// Les couleurs et les épaisseurs sont dans ../geometrie.css (classes geo-…).
import { PLANCHE, clipperDemiDroite, clipperDroite, direction } from '@/lib/maths/geometrie';

/** Vue de la planche : s pixels par centimètre, coin haut gauche de la planche en (ox, oy). */
export function creerVue(s, ox, oy) {
  const X = (x) => ox + x * s;
  const Y = (y) => oy + (PLANCHE.ymax - y) * s;
  return { s, ox, oy, X, Y, P: (p) => [X(p[0]), Y(p[1])] };
}

const unitaire = (dx, dy) => {
  const n = Math.hypot(dx, dy);
  return n < 1e-9 ? [0, 0] : [dx / n, dy / n];
};

/** Direction (à l'écran) qui éloigne P de `centre` ; vers le haut à gauche si P est au centre. */
export function eloigner(v, P, centre) {
  const [px, py] = v.P(P);
  const [cx, cy] = v.P(centre);
  const u = unitaire(px - cx, py - cy);
  return u[0] || u[1] ? u : [-Math.SQRT1_2, -Math.SQRT1_2];
}

/** Texte posé à côté du point (x, y) de l'écran, dans la direction (nx, ny), à d pixels. */
export function Etiquette({ x, y, n = [0, -1], d = 10, className = 'geo-txt', children }) {
  const [nx, ny] = n;
  const ancre = Math.abs(nx) < 0.4 ? 'middle' : nx > 0 ? 'start' : 'end';
  return (
    <text x={x + nx * d} y={y + ny * d} textAnchor={ancre} dominantBaseline="central" className={className}>
      {children}
    </text>
  );
}

/** Nom d'un point, placé à l'opposé de `centre`. */
export function NomPoint({ v, P, nom, centre, d = 15, className = 'geo-txt geo-nom' }) {
  const [x, y] = v.P(P);
  return (
    <Etiquette x={x} y={y} n={eloigner(v, P, centre)} d={d} className={className}>
      {nom}
    </Etiquette>
  );
}

/** Point construit (non déplaçable) : une croix et son nom. */
export function PointFixe({ v, P, nom, centre, className = '' }) {
  const [x, y] = v.P(P);
  return (
    <g className={`geo-fixe ${className}`}>
      <path d={`M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x - 5} ${y + 5} L${x + 5} ${y - 5}`} />
      {nom ? <NomPoint v={v} P={P} nom={nom} centre={centre} /> : null}
    </g>
  );
}

export function Seg({ v, a, b, className = 'geo-trait' }) {
  const [x1, y1] = v.P(a);
  const [x2, y2] = v.P(b);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className={className} />;
}

/** Droite (AB), coupée au bord de la planche. */
export function Droite({ v, a, b, className = 'geo-trait' }) {
  const c = clipperDroite(a, b);
  return c ? <Seg v={v} a={c[0]} b={c[1]} className={className} /> : null;
}

/** Demi-droite [AB), coupée au bord de la planche. */
export function DemiDroite({ v, a, b, className = 'geo-trait' }) {
  const c = clipperDemiDroite(a, b);
  return c ? <Seg v={v} a={c[0]} b={c[1]} className={className} /> : null;
}

/** Nom d'une droite, écrit près d'un de ses bouts visibles (fraction t de la partie visible). */
export function NomDroite({ v, a, b, nom, t = 0.88, cote = 1, className = 'geo-txt geo-nom-droite' }) {
  const c = clipperDroite(a, b);
  if (!c) return null;
  const [x1, y1] = v.P(c[0]);
  const [x2, y2] = v.P(c[1]);
  const [ux, uy] = unitaire(x2 - x1, y2 - y1);
  return (
    <Etiquette x={x1 + (x2 - x1) * t} y={y1 + (y2 - y1) * t} n={[-uy * cote, ux * cote]} d={12} className={className}>
      {nom}
    </Etiquette>
  );
}

export function Polygone({ v, points, className = 'geo-surface' }) {
  return <polygon points={points.map((p) => v.P(p).join(',')).join(' ')} className={className} />;
}

/** Codage de l'angle droit en S entre [SA) et [SB). */
export function AngleDroit({ v, S, A, B, t = 11 }) {
  const [sx, sy] = v.P(S);
  const [ax, ay] = v.P(A);
  const [bx, by] = v.P(B);
  const u = unitaire(ax - sx, ay - sy);
  const w = unitaire(bx - sx, by - sy);
  const d = `M${sx + u[0] * t} ${sy + u[1] * t} L${sx + (u[0] + w[0]) * t} ${sy + (u[1] + w[1]) * t} L${sx + w[0] * t} ${sy + w[1] * t}`;
  return <path d={d} className="geo-code" />;
}

/** Codage des longueurs égales : n petits traits au milieu de [AB]. */
export function Codage({ v, a, b, n, className = 'geo-code' }) {
  if (!n) return null;
  const [ax, ay] = v.P(a);
  const [bx, by] = v.P(b);
  const [ux, uy] = unitaire(bx - ax, by - ay);
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  // Traits penchés (« // ») : direction perpendiculaire tournée de 25°.
  const c = Math.cos(0.44);
  const s = Math.sin(0.44);
  const tx = -uy * c + ux * s;
  const ty = ux * c + uy * s;
  const traits = Array.from({ length: n }, (_, k) => {
    const o = (k - (n - 1) / 2) * 5;
    const cx = mx + ux * o;
    const cy = my + uy * o;
    return `M${cx - tx * 6} ${cy - ty * 6} L${cx + tx * 6} ${cy + ty * 6}`;
  });
  return <path d={traits.join(' ')} className={className} />;
}

// Angle (radians, repère de l'écran) de la direction de S vers P.
const angleEcran = (v, S, P) => {
  const [sx, sy] = v.P(S);
  const [px, py] = v.P(P);
  return Math.atan2(py - sy, px - sx);
};

/** Arc de cercle de rayon r (px) qui marque l'angle ASB, du côté de l'angle saillant. */
export function ArcAngle({ v, S, A, B, r = 18, className = 'geo-arc', sens }) {
  const [sx, sy] = v.P(S);
  const a1 = angleEcran(v, S, A);
  let d = angleEcran(v, S, B) - a1;
  while (d <= -Math.PI) d += 2 * Math.PI;
  while (d > Math.PI) d -= 2 * Math.PI;
  if (sens && Math.abs(Math.abs(d) - Math.PI) < 1e-6) d = sens * Math.PI;
  const a2 = a1 + d;
  const p1 = [sx + r * Math.cos(a1), sy + r * Math.sin(a1)];
  const p2 = [sx + r * Math.cos(a2), sy + r * Math.sin(a2)];
  return <path d={`M${p1[0]} ${p1[1]} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${p2[0]} ${p2[1]}`} className={className} />;
}

/**
 * Rapporteur centré en O, son zéro sur [OA), gradué vers le côté de B (de 0 à 180°).
 * sens : +1 ou −1 à l'écran ; rayon en pixels.
 */
export function Rapporteur({ v, O, A, sens, rayon }) {
  const [ox, oy] = v.P(O);
  const a0 = -direction(O, A) * (Math.PI / 180); // à l'écran, y vers le bas
  const pt = (deg, r) => {
    const a = a0 + sens * deg * (Math.PI / 180);
    return [ox + r * Math.cos(a), oy + r * Math.sin(a)];
  };
  const [x0, y0] = pt(0, rayon);
  const [x1, y1] = pt(180, rayon);
  const pasTexte = rayon >= 120 ? 20 : 30;
  const traits = [];
  const textes = [];
  for (let g = 0; g <= 180; g += 5) {
    const l = g % 30 === 0 ? 11 : g % 10 === 0 ? 8 : 4;
    const [ax, ay] = pt(g, rayon);
    const [bx, by] = pt(g, rayon - l);
    traits.push(`M${ax} ${ay} L${bx} ${by}`);
    if (g % pasTexte === 0) {
      const [tx, ty] = pt(g, rayon - 22);
      textes.push(
        <text key={g} x={tx} y={ty} textAnchor="middle" dominantBaseline="central" className="geo-rapporteur-txt">
          {g}
        </text>,
      );
    }
  }
  return (
    <g aria-hidden="true">
      <path d={`M${x0} ${y0} A${rayon} ${rayon} 0 0 ${sens > 0 ? 1 : 0} ${x1} ${y1} Z`} className="geo-rapporteur" />
      <path d={traits.join(' ')} className="geo-rapporteur-trait" />
      <circle cx={ox} cy={oy} r={3} className="geo-rapporteur-trait" />
      {textes}
    </g>
  );
}

/** Largeur approchée d'un caractère de .geo-mesure (police à chasse fixe, 12,5 px). */
const LARGEUR_CARACTERE = 7.6;

/** Décalage horizontal qui garde dans la planche le texte posé en (x + nx·d) avec l'ancre d'Etiquette. */
function recentrage(v, x, n, d, texte) {
  const l = String(texte).length * LARGEUR_CARACTERE;
  const x0 = x + n[0] * d;
  const [g, dr] = Math.abs(n[0]) < 0.4 ? [x0 - l / 2, x0 + l / 2] : n[0] > 0 ? [x0, x0 + l] : [x0 - l, x0];
  const [gmin, dmax] = [v.X(PLANCHE.xmin) + 2, v.X(PLANCHE.xmax) - 2];
  if (g < gmin) return gmin - g;
  if (dr > dmax) return dmax - dr;
  return 0;
}

/** Longueur écrite au milieu de [AB], du côté opposé à `centre`, ramenée dans la planche si besoin. */
export function Cote({ v, a, b, centre, texte, d = 12 }) {
  const [ax, ay] = v.P(a);
  const [bx, by] = v.P(b);
  const [ux, uy] = unitaire(bx - ax, by - ay);
  let n = [-uy, ux];
  const [cx, cy] = v.P(centre);
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  if ((cx - mx) * n[0] + (cy - my) * n[1] > 0) n = [uy, -ux];
  return (
    <Etiquette x={mx + recentrage(v, mx, n, d, texte)} y={my} n={n} d={d} className="geo-txt geo-mesure">
      {texte}
    </Etiquette>
  );
}

/** Mesure d'un angle écrite à l'intérieur, sur la bissectrice, à d pixels du sommet. */
export function MesureAngle({ v, S, A, B, texte, d = 34 }) {
  const [sx, sy] = v.P(S);
  const [ax, ay] = v.P(A);
  const [bx, by] = v.P(B);
  const u = unitaire(ax - sx, ay - sy);
  const w = unitaire(bx - sx, by - sy);
  let m = unitaire(u[0] + w[0], u[1] + w[1]);
  if (!m[0] && !m[1]) m = [-u[1], u[0]];
  return (
    <text x={sx + m[0] * d} y={sy + m[1] * d} textAnchor="middle" dominantBaseline="central" className="geo-txt geo-mesure">
      {texte}
    </text>
  );
}

/** Quadrillage en centimètres (traits fins tous les 0,5 cm) et échelle « 1 cm ». */
export function Grille({ v, grille }) {
  const { xmax, ymax } = PLANCHE;
  const traits = { fin: [], cm: [] };
  if (grille) {
    for (let k = 0; k <= xmax * 2; k += 1) traits[k % 2 ? 'fin' : 'cm'].push(`M${v.X(k / 2)} ${v.Y(0)} V${v.Y(ymax)}`);
    for (let k = 0; k <= ymax * 2; k += 1) traits[k % 2 ? 'fin' : 'cm'].push(`M${v.X(0)} ${v.Y(k / 2)} H${v.X(xmax)}`);
  }
  const yE = v.Y(0) + 18;
  return (
    <g aria-hidden="true">
      <rect x={v.X(0)} y={v.Y(ymax)} width={xmax * v.s} height={ymax * v.s} className="geo-fond" />
      <path d={traits.fin.join(' ')} className="geo-grille-fine" />
      <path d={traits.cm.join(' ')} className="geo-grille" />
      <path d={`M${v.X(0)} ${yE - 5} V${yE + 5} M${v.X(0)} ${yE} H${v.X(1)} M${v.X(1)} ${yE - 5} V${yE + 5}`} className="geo-echelle" />
      <text x={v.X(1) + 6} y={yE} dominantBaseline="central" className="geo-txt geo-mesure">
        1 cm
      </text>
    </g>
  );
}

/** Nom d'angle avec un chapeau, comme dans le cahier : BÂC s'écrit ABC surmonté d'un accent circonflexe large. */
export function Chapeau({ children }) {
  return (
    <span className="geo-chapeau">
      <span className="sr-only">angle </span>
      {children}
      <svg viewBox="0 0 20 6" preserveAspectRatio="none" aria-hidden="true">
        <path d="M1 5.5 L10 1 L19 5.5" />
      </svg>
    </span>
  );
}

/** Liste de mesures : [[nom, valeur], …] (nom : texte ou élément). */
export function Mesures({ lignes }) {
  return (
    <dl className="geo-mesures">
      {lignes.map(([nom, valeur], i) => (
        <div key={i}>
          <dt>{nom}</dt>
          <dd>{valeur}</dd>
        </div>
      ))}
    </dl>
  );
}
