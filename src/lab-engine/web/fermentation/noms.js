// Matériel de l'atelier « Au travail, les levures ! » : noms affichés, sélection, couleurs, places des levures à compter.
import { alea } from '../svt3d/bruit';

export const NOMS = {
  'flacon-levures': 'Flacon',
  'chaux-ballon': 'Eau de chaux et ballon',
  'pompe-bulles': 'Pompe à air',
  'bandelettes-levures': 'Bandelettes',
  'bains-pate': 'Pâtes à pain',
  'planche-pains': 'Pains',
  'pots-lait': 'Pots de lait',
  'sonde-lait': 'pH-mètre',
  'cellule-comptage': 'Cellule de comptage',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
export const COULEUR = { glucose: '#2f6fd0', alcool: '#d2622f', co2: '#7d8794', air: '#1f9aa8', sansAir: '#b0558e' };
export const TEINTE_TEST = { glucose: { '+': '#8a4a1c', '-': '#5fb7d6', '': '#7cc6df' }, alcool: { '+': '#3d8f4f', '-': '#e8b91c', '': '#e8b91c' } };
export const BAIN_COULEUR = ['#2f7fd0', '#3aa6a0', '#4aa84f', '#e09a2a', '#d2452b'];
/** Rectangle de comptage : 5 colonnes de 4 petits carrés, comme sur une cellule de Malassez. */
export const RECT = { l: 2.4, p: 1.92, nx: 5, nz: 4 };
/** Places des levures dans le rectangle : jamais deux levures l'une sur l'autre, ni à cheval sur le bord. */
export const PLACES = Object.fromEntries([['air', 11], ['sansAir', 29]].map(([c, graine]) => {
  const h = alea(graine); const l = []; let d = 0.235; let essai = 0;
  while (l.length < 70) {
    const [x, z] = [(h() - 0.5) * (RECT.l - 0.24), (h() - 0.5) * (RECT.p - 0.24)];
    if (l.every((q) => Math.hypot(q[0] - x, q[1] - z) > d)) l.push([x, z, 0.82 + h() * 0.3, h() * 6.28, h()]);
    if (++essai % 400 === 0) d *= 0.96;
  }
  return [c, l];
}));
