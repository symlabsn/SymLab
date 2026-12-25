// Figures des énoncés et des corrigés : des listes de tracés simples, dessinées par la page
// (src/app/exams/Figure.jsx). Elles restent de la donnée : aucune dépendance à l'interface.
//
// Tracés : ['l', x1, y1, x2, y2, style]  ['p', [[x, y], …], style]  ['z', [[x, y], …], style] (fermé)
//          ['c', cx, cy, r, style]  ['r', x, y, largeur, hauteur, style]  ['t', x, y, texte, ancre, style]
//          ['d', chemin SVG, style]
// Styles : trait, fin, axe, grille, tiret, a, b, c (couleurs), plein-a, plein-b, plein-c, plein-gris, fleche.

const n = (x) => Math.round(x * 100) / 100;

/** Figure libre. */
export const figure = (alt, w, h, el, legende) => ({ alt, w, h, el, ...(legende ? { legende } : {}) });

const graduations = (min, max, pas) => {
  const out = [];
  for (let v = min; v <= max + pas / 1e6; v += pas) out.push(Math.round(v * 1e6) / 1e6);
  return out;
};
const virgule = (v) => String(v).replace('.', ',').replace('-', '−');

/**
 * Courbes dans un repère gradué. `x` et `y` : { min, max, pas, nom } ; `x.etiquettes` : [[valeur, texte]]
 * remplace les nombres écrits sous l'axe.
 * `series` : { pts } ou { f, de, a }, avec style et nom (écrit au bout de la courbe).
 * `reperes` : pointillés { x, y, nom } vers les axes ; `points` : { x, y, nom }.
 * `zones` : { pts, style } (surface coloriée) ; `barres` : { x, largeur, y, style, nom } (histogramme).
 */
export function graphe(alt, { x, y, series = [], reperes = [], points = [], zones = [], barres = [], w = 460, h = 280, legende }) {
  const g = { gauche: 52, droite: 16, haut: 26, bas: 38 };
  const X = (v) => n(g.gauche + ((v - x.min) / (x.max - x.min)) * (w - g.gauche - g.droite));
  const Y = (v) => n(h - g.bas - ((v - y.min) / (y.max - y.min)) * (h - g.haut - g.bas));
  const x0 = Math.min(Math.max(0, x.min), x.max);
  const y0 = Math.min(Math.max(0, y.min), y.max);
  const el = [];
  for (const v of graduations(x.min, x.max, x.pas)) {
    el.push(['l', X(v), Y(y.min), X(v), Y(y.max), 'grille']);
    if (!x.etiquettes) el.push(['t', X(v), Y(y.min) + 16, virgule(v), 'middle', 'petit']);
  }
  for (const [v, texte] of x.etiquettes || []) el.push(['t', X(v), Y(y.min) + 16, texte, 'middle', 'petit']);
  for (const v of graduations(y.min, y.max, y.pas)) {
    el.push(['l', X(x.min), Y(v), X(x.max), Y(v), 'grille']);
    el.push(['t', X(x.min) - 6, Y(v) + 4, virgule(v), 'end', 'petit']);
  }
  for (const z of zones) el.push(['z', z.pts.map(([a, b]) => [X(a), Y(b)]), z.style || 'zone-c']);
  for (const b of barres) {
    const [haut, bas] = [Y(Math.max(b.y, y0)), Y(Math.min(b.y, y0))];
    el.push(['r', X(b.x - b.largeur / 2), haut, n(X(b.x + b.largeur / 2) - X(b.x - b.largeur / 2)), n(bas - haut), b.style || 'zone-a']);
    if (b.nom) el.push(['t', X(b.x), n(haut - 5), b.nom, 'middle', 'petit']);
  }
  el.push(['l', X(x.min), Y(y0), X(x.max), Y(y0), 'axe'], ['l', X(x0), Y(y.min), X(x0), Y(y.max), 'axe']);
  el.push(['t', w - g.droite, h - 4, x.nom, 'end', 'petit'], ['t', 6, 14, y.nom, 'start', 'petit']);
  for (const s of series) {
    let pts = s.pts;
    if (s.f) {
      const de = s.de ?? x.min;
      const a = s.a ?? x.max;
      pts = Array.from({ length: 81 }, (_, i) => de + ((a - de) * i) / 80).map((v) => [v, s.f(v)]).filter(([, v]) => v >= y.min - 1e-9 && v <= y.max + 1e-9);
    }
    const p = pts.map(([a, b]) => [X(a), Y(b)]);
    if (s.nuage) p.forEach(([a, b]) => el.push(['c', a, b, 3.5, `plein-${s.style || 'a'}`]));
    else el.push(['p', p, s.style || 'a']);
    if (s.nom) {
      const [a, b] = p[s.nomAu ?? p.length - 1];
      el.push(['t', n(a + (s.dx ?? -4)), n(b + (s.dy ?? -8)), s.nom, s.ancre || 'end', `texte-${s.style || 'a'}`]);
    }
  }
  for (const r of reperes) {
    if (r.y != null && r.x != null) el.push(['p', [[X(x.min), Y(r.y)], [X(r.x), Y(r.y)], [X(r.x), Y(y.min)]], 'tiret']);
    else if (r.y != null) el.push(['l', X(x.min), Y(r.y), X(x.max), Y(r.y), 'tiret']);
    else el.push(['l', X(r.x), Y(y.min), X(r.x), Y(y.max), 'tiret']);
    // Le nom est écrit au pied du pointillé vertical, ou au bout du pointillé horizontal.
    if (r.nom) el.push(['t', n(r.x != null ? X(r.x) + 6 : X(x.max) - 4), n(r.x != null ? (r.y != null ? Y(y.min) - 7 : Y(y.max) + 12) : Y(r.y) - 6), r.nom, r.x != null ? 'start' : 'end', 'petit']);
  }
  for (const p of points) {
    el.push(['c', X(p.x), Y(p.y), 3.5, 'plein-c'], ['t', n(X(p.x) + (p.dx ?? 7)), n(Y(p.y) + (p.dy ?? -7)), p.nom, p.ancre || 'start', 'fort']);
  }
  return figure(alt, w, h, el, legende);
}

/**
 * Figure de géométrie plane. `points` : { A: [x, y] } (y vers le haut). `segments` : 'AB' ou ['AB', style].
 * `cercles` : [centre, rayon]. Les noms sont écrits vers l'extérieur de la figure. `textes` : [x, y, texte].
 */
export function geometrie(alt, { points, segments = [], cercles = [], textes = [], droits = [], surfaces = [], w = 380, h = 260, marge = 30, legende, decale = {} }) {
  const noms = Object.keys(points);
  const xs = noms.map((k) => points[k][0]).concat(cercles.flatMap(([c, r]) => [points[c][0] - r, points[c][0] + r]));
  const ys = noms.map((k) => points[k][1]).concat(cercles.flatMap(([c, r]) => [points[c][1] - r, points[c][1] + r]));
  const [x1, x2, y1, y2] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = Math.min((w - 2 * marge) / (x2 - x1 || 1), (h - 2 * marge) / (y2 - y1 || 1));
  const ox = (w - k * (x2 - x1)) / 2;
  const oy = (h - k * (y2 - y1)) / 2;
  const P = ([x, y]) => [n(ox + (x - x1) * k), n(h - oy - (y - y1) * k)];
  const cx = noms.reduce((s, q) => s + points[q][0], 0) / noms.length;
  const cy = noms.reduce((s, q) => s + points[q][1], 0) / noms.length;
  const extremites = (s) => [points[s.match(/[A-Z]'?/g)[0]], points[s.match(/[A-Z]'?/g)[1]]];
  const el = [];
  for (const [s, style] of surfaces) el.push(['z', s.match(/[A-Z]'?/g).map((q) => P(points[q])), style || 'plein-gris']);
  for (const [c, r] of cercles) el.push(['c', ...P(points[c]), n(r * k), 'trait']);
  for (const s of segments) {
    const [nom, style] = [s].flat();
    const [a, b] = extremites(nom);
    el.push(['l', ...P(a), ...P(b), style || 'trait']);
  }
  // Angle droit : [sommet, vers un point, vers l'autre].
  for (const [s, a, b] of droits) {
    const o = points[s];
    const u = [a, b].map((q) => { const d = Math.hypot(points[q][0] - o[0], points[q][1] - o[1]); return [((points[q][0] - o[0]) / d) * (10 / k), ((points[q][1] - o[1]) / d) * (10 / k)]; });
    el.push(['p', [P([o[0] + u[0][0], o[1] + u[0][1]]), P([o[0] + u[0][0] + u[1][0], o[1] + u[0][1] + u[1][1]]), P([o[0] + u[1][0], o[1] + u[1][1]])], 'fin']);
  }
  for (const q of noms) {
    const [px, py] = P(points[q]);
    const d = Math.hypot(points[q][0] - cx, points[q][1] - cy) || 1;
    const [ex, ey] = decale[q] || [((points[q][0] - cx) / d) * 15, (-(points[q][1] - cy) / d) * 15];
    el.push(['c', px, py, 2.5, 'plein'], ['t', n(px + ex), n(py + ey + 5), q, 'middle', 'fort']);
  }
  for (const [x, y, texte, style] of textes) el.push(['t', ...P([x, y]), texte, 'middle', style || 'petit']);
  return figure(alt, w, h, el, legende);
}

/** Ellipse en tracé SVG : la moitié avant ('avant'), la moitié cachée ('arriere') ou le tour complet. */
export const ellipse = (cx, cy, rx, ry, partie) => {
  const arc = (x1, x2, sens) => `M${x1} ${cy} A${rx} ${ry} 0 0 ${sens} ${x2} ${cy}`;
  if (partie === 'avant') return arc(cx - rx, cx + rx, 0);
  if (partie === 'arriere') return arc(cx - rx, cx + rx, 1);
  return `${arc(cx - rx, cx + rx, 0)} A${rx} ${ry} 0 0 0 ${cx - rx} ${cy} z`;
};

/**
 * Schéma fonctionnel : des boîtes reliées par des flèches.
 * `boites` : { A: [x, y, largeur, hauteur, 'texte' ou ['ligne 1', 'ligne 2'], style] } (x, y : centre).
 * `fleches` : ['A', 'B', 'texte', { dx, dy, style, de: [dx, dy], a: [dx, dy] }] ; `de` et `a` décalent les extrémités.
 */
export function schema(alt, { boites, fleches = [], textes = [], w = 460, h = 260, legende }) {
  const el = [];
  const bord = ([x, y, l, ht], [vx, vy]) => {
    const [ux, uy] = [vx - x, vy - y];
    const t = Math.min(ux ? (l / 2 + 2) / Math.abs(ux) : Infinity, uy ? (ht / 2 + 2) / Math.abs(uy) : Infinity);
    return [x + ux * t, y + uy * t];
  };
  for (const [a, b, texte, o = {}] of fleches) {
    const decale = ([x, y, ...r], [dx, dy] = [0, 0]) => [x + dx, y + dy, ...r];
    const [A, B] = [decale(boites[a], o.de), decale(boites[b], o.a)];
    const [p, q] = [bord(A, B), bord(B, A)];
    el.push(['l', n(p[0]), n(p[1]), n(q[0]), n(q[1]), o.style || 'fleche']);
    if (texte) [texte].flat().forEach((t, i) => el.push(['t', n((p[0] + q[0]) / 2 + (o.dx ?? 0)), n((p[1] + q[1]) / 2 + (o.dy ?? -7) + 14 * i), t, o.ancre || 'middle', 'petit']));
  }
  for (const [x, y, l, ht, texte, style] of Object.values(boites)) {
    el.push(['r', x - l / 2, y - ht / 2, l, ht, style || 'zone-a']);
    const lignes = [texte].flat();
    lignes.forEach((t, i) => el.push(['t', x, n(y + 4.5 + (i - (lignes.length - 1) / 2) * 15), t, 'middle', i === 0 ? 'fort' : 'petit']));
  }
  for (const [x, y, t, style, ancre] of textes) el.push(['t', x, y, t, ancre || 'middle', style || 'petit']);
  return figure(alt, w, h, el, legende);
}

/**
 * Arbre généalogique. `generations` : une liste par génération de [nom, sexe 'F'|'H', atteint, x].
 * `couples` : [pere, mere, [enfants]] (noms). Atteint : symbole plein.
 */
export function pedigree(alt, generations, couples, { w = 440, pas = 88, legende } = {}) {
  const pos = {};
  const el = [];
  generations.forEach((g, i) => g.forEach(([nom, , , x]) => { pos[nom] = [x, 34 + i * pas]; }));
  for (const [p, m, enfants] of couples) {
    const [[xp, y], [xm]] = [pos[p], pos[m]];
    const milieu = (xp + xm) / 2;
    el.push(['l', xp, y, xm, y, 'trait']);
    const yb = pos[enfants[0]][1] - 34;
    el.push(['l', milieu, y, milieu, yb, 'trait']);
    const xe = enfants.map((e) => pos[e][0]).concat(milieu);
    el.push(['l', Math.min(...xe), yb, Math.max(...xe), yb, 'trait']);
    enfants.forEach((e) => el.push(['l', pos[e][0], yb, pos[e][0], pos[e][1], 'trait']));
  }
  generations.forEach((g, i) => {
    el.push(['t', 14, pos[g[0][0]][1] + 5, ['I', 'II', 'III', 'IV'][i], 'middle', 'fort']);
    for (const [nom, sexe, atteint] of g) {
      const [x, y] = pos[nom];
      const style = atteint ? 'symbole-plein' : 'symbole';
      el.push(sexe === 'F' ? ['c', x, y, 11, style] : ['r', x - 11, y - 11, 22, 22, style]);
      el.push(['t', x + 15, y + 22, nom.replace(/^[IV]+/, ''), 'start', 'petit']);
    }
  });
  return figure(alt, w, 34 + generations.length * pas - 20, el, legende || 'Cercle : femme ; carré : homme ; symbole plein : personne atteinte.');
}
