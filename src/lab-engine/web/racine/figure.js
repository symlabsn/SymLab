// Figure plane de l'atelier « racine carrée », commune aux vues 3D et 2D (repère de Terrain).
import { fr } from '@/lab-engine/core/atelier';
import { ecrireR } from '@/lab-engine/models/racine/moteur';

const carre = (x, y, c, couleur = '#f4f1e6') => {
  const s = [{ x, y }, { x: x + c, y }, { x: x + c, y: y + c }, { x, y: y + c }];
  return { s, segments: s.map((a, i) => ({ a, b: s[(i + 1) % 4], genre: 'corde', couleur })) };
};
/** Largeur de terrain utile à chaque poste (m). */
export const etendue = (m, r) => (m.poste === 'carre' ? Math.max(Math.ceil(Math.sqrt(m.aire)) + 0.6, r.cote) : m.poste === 'partage' ? Math.sqrt(m.aire) : r.somme);

export function figure(m, r) {
  if (m.poste === 'carre') {
    const { s, segments } = carre(0, 0, r.cote);
    segments[0].label = `${fr(r.cote)} m`;
    segments[0].decale = [0, -0.35];
    return {
      segments,
      points: [...s.filter((_, i) => i !== 2).map((p, i) => ({ id: `s${i}`, ...p, couleur: '#7a4a21' })), { id: 'coin', ...s[2], couleur: '#f07b22', mobile: true, nom: `${fr(r.aire, 4)} m²` }],
      polygones: [],
      droits: [{ en: s[0], u: { x: 1, y: 0 }, v: { x: 0, y: 1 } }],
    };
  }
  if (m.poste === 'partage') {
    const c = Math.sqrt(m.aire);
    const { s, segments } = carre(0, 0, c);
    const k = c / m.n;
    const net = [];
    for (let i = 1; i < m.n; i++) net.push({ a: { x: i * k, y: 0 }, b: { x: i * k, y: c }, genre: 'corde', couleur: '#f2a71b' }, { a: { x: 0, y: i * k }, b: { x: c, y: i * k }, genre: 'corde', couleur: '#f2a71b' });
    segments[0].label = m.ecriture?.juste ? `${m.ecriture.a === 1 ? '' : m.ecriture.a}√${m.ecriture.b} m` : `√${m.aire} m`;
    segments[0].decale = [0, -0.35];
    if (m.n > 1) net.push({ a: { x: 0, y: c }, b: { x: k, y: c }, genre: 'nom', label: r.partEntiere ? `${ecrireR(r.part)} m` : `√${fr(r.part, 3)} m`, variante: 'fg-aire', decale: [0, 0.35] });
    return { segments: [...segments, ...net], points: s.map((p, i) => ({ id: `s${i}`, ...p, couleur: '#7a4a21' })), polygones: [] };
  }
  const [u, v] = r.cotes;
  const g = carre(0, 0, r.coteGrand, '#d2422f');
  const A = carre(0, 0, u);
  const B = carre(u, 0, v);
  A.segments[0].label = `${ecrireR(r.paire[0])} m`;
  B.segments[0].label = `${ecrireR(r.paire[1])} m`;
  A.segments[0].decale = B.segments[0].decale = [0, -0.35];
  if (m.grand) g.segments[2].label = `√${r.paire[0] + r.paire[1]} m`;
  return { segments: [...A.segments, ...B.segments, ...(m.grand ? g.segments.map((x) => ({ ...x, ep: 1.25, h: 0.24 })) : [])], points: [...A.s, B.s[1], B.s[2], B.s[3]].map((p, i) => ({ id: `s${i}`, ...p, couleur: '#7a4a21' })), polygones: [] };
}
