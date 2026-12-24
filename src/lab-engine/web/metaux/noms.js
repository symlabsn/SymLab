// Noms affichés sur le matériel de l'atelier « métaux usuels ».
import { IDS } from '@/lab-engine/models/metaux/modele';
export const NOMS = {
  'lames-metaux': 'Cinq lames de métal',
  'aimant-metaux': 'Aimant droit',
  'balance-metaux': 'Balance électronique',
  'presentoir-air': 'Présentoir d’exposition',
  'chalumeau-metaux': 'Chalumeau',
  'dioxygene-metaux': 'Bouteille de dioxygène',
  'tubes-metaux': 'Cinq tubes d’acide',
  'allumette-metaux': 'Allumette et bougie',
  'cuve-gaz': 'Éprouvette sur la cuve à eau',
};
export const prises = (actions, sel) => (id, props) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...props });
export const ORDRE = IDS;
/** Couleur des ions en solution, dans la loupe et en 2D. */
export const TEINTE_ION = { aluminium: '#7c8aa0', zinc: '#4f79b0', fer: '#4f8f5a', plomb: '#4d5160', cuivre: '#c2622d' };
