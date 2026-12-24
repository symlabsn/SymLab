// Noms affichés sur le matériel de l'atelier « hydrocarbures », et dessin de la formule développée.
import { planche } from '@/lab-engine/models/hydrocarbures/modele';
export const NOMS = {
  'atomes-ch': 'Boîte d’atomes',
  'molecule-hc': 'Modèle de la molécule',
  'bulle-gaz': 'Anneau et eau savonneuse',
  'bec-gaz': 'Bec à gaz',
  'sulfate-hc': 'Sulfate de cuivre anhydre',
  'chaux-hc': 'Eau de chaux',
  'detecteur-co-hc': 'Détecteur de CO',
  'bouteille-gaz': 'Bouteille, robinet et tuyau',
  'ouvertures-hc': 'Porte, fenêtre et interrupteur',
};
export const prises = (actions, sel) => (id, props) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...props });
/** Atomes et traits de la formule développée, centrés dans un cadre l × h : [traits, lettres]. */
export function developpee(m, ramifie, l, h) {
  const { carbones, hydrogenes, liaisons } = planche(m.nC, m.liaison, ramifie);
  const tous = [...carbones, ...hydrogenes.map((x) => x.p)];
  const [xs, ys] = [0, 1].map((k) => tous.map((p) => p[k]));
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = Math.min(l / (x1 - x0 + 0.9), h / (y1 - y0 + 0.8), Math.min(l, h) * 0.42);
  const P = ([x, y]) => [l / 2 + (x - (x0 + x1) / 2) * k, h / 2 - (y - (y0 + y1) / 2) * k];
  const traits = [];
  const segment = (a, b, ordre, libre) => {
    const [d, n] = [[b[0] - a[0], b[1] - a[1]], Math.hypot(b[0] - a[0], b[1] - a[1])];
    const [ux, uy] = [d[0] / n, d[1] / n];
    for (let j = 0; j < ordre; j++) {
      const e = (j - (ordre - 1) / 2) * 0.13 * k;
      const r = 0.2 * k;
      traits.push({ a: [a[0] + ux * r - uy * e, a[1] + uy * r + ux * e], b: [b[0] - ux * r - uy * e, b[1] - uy * r + ux * e], libre });
    }
  };
  liaisons.forEach((q) => segment(P(carbones[q.a]), P(carbones[q.b]), q.ordre, false));
  hydrogenes.forEach((x, i) => segment(P(carbones[x.c]), P(x.p), 1, !m.poses.includes(i)));
  return { k, traits, lettres: [...carbones.map((p) => ({ p: P(p), t: 'C', pose: true, i: -1 })), ...hydrogenes.map((x, i) => ({ p: P(x.p), t: 'H', pose: m.poses.includes(i), i }))] };
}
