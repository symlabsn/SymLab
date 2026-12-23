// Mise en mots de l'atelier « carrière de calcaire ».
import { CRITERES, NOTE_MIN, SITES, site } from '@/lab-engine/models/carriere/modele';

export const NOM_POSTE = { usages: 'À quoi servent ces roches', carte: 'Choisir un site', carriere: 'Exploiter la carrière', apres: 'Remettre en état' };
export const fr = (x, n = 1) => Number(x.toFixed(n)).toLocaleString('fr-FR');
/** Milliers de tonnes, puis millions de tonnes. */
export const tonnes = (kt) => (kt >= 1000 ? `${fr(kt / 1000)} millions de t` : `${fr(kt, 0)} 000 t`.replace(/^0 000/, '0'));
export const nomSite = (id) => `Site ${site(id).lettre}`;
export const motPoussiere = (p) => (p < 8 ? 'presque pas' : p < 25 ? 'un peu' : p < 55 ? 'beaucoup' : 'énormément');
export const motBruit = (d) => (d < 45 ? 'calme' : d < 56 ? 'on entend les engins' : d < 65 ? 'gênant' : 'très gênant');
/** Premier critère trop faible, avec son conseil. */
export const faible = (notes) => CRITERES.find((c) => notes[c.id] < NOTE_MIN);
/** Légendes de la coupe : couches et repères visibles. */
export const LEGENDES = {
  terre: { id: 'terre', nom: 'Terre fertile', texte: 'La couche où poussent les plantes. Mise à part au début, elle sert à replanter à la fin.' },
  sterile: { id: 'sterile', nom: 'Couche stérile', texte: 'Terre et roche sans intérêt pour la cimenterie. Il faut l’enlever pour atteindre le calcaire.' },
  calcaire: { id: 'calcaire', nom: 'Calcaire', texte: 'La roche exploitée. Elle s’est déposée dans une mer, il y a des millions d’années. On la creuse en marches, appelées gradins, pour éviter les éboulements.' },
  nappe: { id: 'nappe', nom: 'Nappe d’eau', texte: 'L’eau remplit les vides de la roche. Les puits du village la puisent. Creuser plus bas oblige à pomper.' },
};
export const legendesVisibles = (s) => (s.poste === 'carriere' || s.poste === 'apres' ? Object.values(LEGENDES) : []);
export const lettres = SITES.map((s) => s.lettre);
/** Ce que l'on voit à chaque moment de l'exploitation. */
export function etape(ans, b) {
  if (ans === 0) return 'Rien n’est encore creusé. Avance dans le temps.';
  if (b.epuise) return 'La carrière occupe toute la surface autorisée : 400 m de côté. Il ne reste plus rien à extraire à cette profondeur.';
  if (b.sousNappe > 0) return `Le fond est ${fr(b.sousNappe)} m sous la nappe : il faut pomper, et l’eau baisse de ${fr(b.baissePuits)} m dans les puits du village.`;
  if (b.boue) return 'L’eau de pluie sort boueuse de la carrière et salit le marigot.';
  return 'La carrière reste au-dessus de la nappe, et l’eau sort claire.';
}
