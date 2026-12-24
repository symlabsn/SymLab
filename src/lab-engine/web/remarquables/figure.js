/** Figure du triangle et de ses droites remarquables, pour la scène 3D et le plan 2D. */
import { abscisse, cap, couper, dist, milieu, pied, plus, fois, unite } from '@/lab-engine/models/commun/plan';
import { CADRE_R, FAMILLE, SOMMETS, autres, concours, droite } from '@/lab-engine/models/remarquables/modele';
import { longueur } from '@/lab-engine/models/remarquables/moteur';

export const COULEURS = { mediatrices: '#1f63c4', hauteurs: '#d2422f', medianes: '#1f9d4d', bissectrices: '#e08a12' };
const COULEUR_COTE = '#6b4a2b';

export function figure(m, r) {
  const { pts, p, poste } = m;
  const L = (v) => longueur(poste, v);
  const f = FAMILLE[poste];
  const fig = { segments: [], points: [], marques: [], droits: [], arcs: [], cercles: [], polygones: [] };
  for (const s of SOMMETS) {
    const [b, c] = autres(s).map((k) => pts[k]);
    fig.segments.push({ a: b, b: c, genre: 'craie', couleur: poste === 'plaque' ? '#3b2a17' : COULEUR_COTE, ep: 1.1 });
  }
  for (const s of f ? m.traces : []) {
    const [o, u] = droite(pts, f, s);
    const [b, c] = autres(s).map((k) => pts[k]);
    const h = f === 'mediatrices' ? o : f === 'hauteurs' ? pied(pts[s], b, c) : null;
    const [x, y] = f === 'medianes' ? [pts[s], milieu(b, c)] : couper(o, u, CADRE_R);
    fig.segments.push({ a: x, b: y, genre: 'craie', couleur: COULEURS[f], ep: 1.25 });
    if (h) {
      // Pied de la hauteur sur le prolongement : on prolonge le côté en pointillés.
      const t = abscisse(h, b, c);
      if (t < 0 || t > 1) fig.segments.push({ a: t < 0 ? b : c, b: plus(h, fois(0.4, unite(t < 0 ? b : c, h))), genre: 'pointille', couleur: COULEUR_COTE });
      fig.droits.push({ en: h, u: unite(h, t > 0.5 ? b : c), v: dist(h, pts[s]) > 0.3 && f === 'hauteurs' ? unite(h, pts[s]) : u, couleur: COULEURS[f] });
      if (f === 'hauteurs' && dist(h, pts[s]) > 0.3) fig.segments.push({ a: pts[s], b: h, genre: 'nom', label: L(dist(h, pts[s])), variante: 'fg-diagonale', decale: [0.45, 0] });
    }
    if (f === 'mediatrices' || f === 'medianes') {
      const i = SOMMETS.indexOf(s) + 1;
      const mi = milieu(b, c);
      fig.marques.push({ a: b, b: mi, n: i, couleur: COULEURS[f] }, { a: mi, b: c, n: i, couleur: COULEURS[f] });
    }
    if (f === 'medianes') fig.points.push({ id: `${s}m`, ...milieu(b, c), nom: `${s}′`, genre: 'plot', couleur: COULEURS[f] });
    if (f === 'bissectrices') {
      const [c1, c2, c0] = [cap(pts[s], b), cap(pts[s], c), cap(pts[s], plus(pts[s], u))];
      const petit = (a, z) => ((((z - a) % 360) + 360) % 360 < 180 ? [a, z] : [z, a]);
      for (const [k, q] of [[0.75, c1], [0.88, c2]]) {
        const [de, a] = petit(q, c0);
        fig.arcs.push({ c: pts[s], r: k, de, a, couleur: COULEURS[f] });
      }
    }
  }
  if (poste === 'puits') {
    fig.segments.push(...SOMMETS.map((s, i) => ({ a: p, b: pts[s], genre: 'pointille', couleur: '#ffffff', label: L(r.d[i]), variante: r.juste ? 'fg-aire' : 'fg-mesure' })));
    if (r.juste) fig.cercles.push({ c: p, r: r.d[0], couleur: COULEURS.mediatrices, plein: '#1f63c4', opacite: 0.1 });
  }
  if (poste === 'bassin') {
    const [i] = r.d.map((v, k) => [v, k]).sort((a, b) => a[0] - b[0])[0].slice(1);
    fig.segments.push(...SOMMETS.map((s, k) => {
      const [b, c] = autres(s).map((n) => pts[n]);
      return { a: p, b: pied(p, b, c), genre: 'pointille', couleur: '#ffffff', label: L(r.d[k]), variante: r.juste ? 'fg-aire' : k === i ? 'fg-diagonale' : 'fg-mesure' };
    }));
    fig.cercles.push({ c: p, r: r.d[i], couleur: r.juste ? COULEURS.bissectrices : '#ffffff', plein: '#5fa6b8', opacite: 0.35 });
  }
  if (poste === 'plaque' && m.traces.includes('A') && r.penche === 0) {
    const a = milieu(pts.B, pts.C);
    fig.segments.push({ a: pts.A, b: p, genre: 'nom', label: `AG = ${L(dist(pts.A, p))}`, variante: 'fg-aire', decale: [-0.7, 0] }, { a: p, b: a, genre: 'nom', label: `GA′ = ${L(dist(p, a))}`, variante: 'fg-aire', decale: [0.8, 0] });
  }
  fig.points.push(...SOMMETS.map((s) => ({ id: s, ...pts[s], nom: s, genre: poste === 'plaque' ? 'nom' : 'piquet', mobile: poste !== 'plaque', couleur: poste === 'plaque' ? '#1553c1' : '#f07b22', cote: s === 'B' ? -1 : 1 })));
  if (poste === 'quatre') {
    const l = [['O', 'mediatrices'], ['H', 'hauteurs'], ['G', 'medianes'], ['I', 'bissectrices']].map(([n, k]) => [n, k, concours(pts, k)]);
    const [o, h] = [l[0][2], l[1][2]];
    if (dist(o, h) > 0.15) fig.segments.push({ a: o, b: h, genre: 'pointille', couleur: '#ffffff' });
    fig.cercles.push({ c: o, r: dist(o, pts.A), couleur: COULEURS.mediatrices }, { c: l[3][2], r: r.d[0], couleur: COULEURS.bissectrices });
    fig.points.push(...l.map(([n, k, q]) => ({ id: n, ...q, nom: n, genre: 'plot', couleur: COULEURS[k] })));
  } else fig.points.push({ id: 'P', ...p, nom: { puits: r.juste ? 'O' : 'P', sentiers: r.juste ? 'H' : 'P', plaque: r.penche === 0 ? 'G' : 'P', bassin: r.juste ? 'I' : 'P' }[poste], mobile: true, genre: poste === 'plaque' ? 'plot' : 'piquet', couleur: r.juste || (poste === 'plaque' && r.penche === 0) ? COULEURS[f] : '#f07b22' });
  return fig;
}
