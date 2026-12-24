// Droites du système (commandes de départ, puis commandes transformées) pour le tableau 3D et le 2D.
import { PRIX_MAX, segment, systemeDe } from '@/lab-engine/models/systeme/modele';

export const AXE = { min: 0, max: PRIX_MAX, pas: 200 };
export const COULEURS = ['#1553c1', '#17823b'];
export function droitesDe(m) {
  const s = systemeDe(m.systeme);
  const l = s.lignes.map((c, i) => ({ c, couleur: COULEURS[i], rayon: 0.02 }));
  // Une ligne transformée ne change de droite que si on a retranché ou remplacé.
  m.lignes.forEach((c) => {
    if (!c.a && !c.b) return;
    const meme = l.some((d) => Math.abs(d.c.a * c.b - d.c.b * c.a) < 1e-9 && Math.abs(d.c.a * c.c - d.c.c * c.a) < 1e-9 && Math.abs(d.c.b * c.c - d.c.c * c.b) < 1e-9);
    if (!meme) l.push({ c, couleur: '#d2622f', rayon: 0.013 });
  });
  return l.map((d) => ({ ...d, s: segment(d.c) })).filter((d) => d.s).map(({ s: [de, vers], couleur, rayon }) => ({ de, vers, couleur, rayon }));
}
