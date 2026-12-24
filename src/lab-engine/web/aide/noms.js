// Matériel de l'atelier « Vaccin, sérum ou antibiotique ? » : noms affichés, sélection, couleurs, plan de la boîte de culture.
import { LISTE_DISQUES } from '@/lab-engine/models/aide/modele';

export const NOMS = {
  'carnet-vaccins': 'Carnet de vaccination',
  'glaciere-vaccins': 'Glacière et vaccins',
  'ecran-anticorps': 'Écran des anticorps',
  'cheval-serum': 'Cheval donneur',
  'flacon-serum': 'Flacon de sérum',
  'boite-antibiogramme': 'Boîte de culture',
  'regle-zones': 'Règle à deux curseurs',
  'pilulier-semaine': 'Pilulier de la semaine',
  'thermometre-malade': 'Thermomètre médical',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
export const TEINTE = { passif: '#e0a61c', actif: '#4a9df0', temoin: '#b9c3cf', seuil: '#ffd166', S: '#7a4bb0', R: '#e2702a', virus: '#c0506e', toxine: '#c2341d', disque: { A: '#1f62d6', B: '#b0308a', C: '#1f8f52', D: '#c2560c', E: '#5b4fc0', T: '#5b6b80' } };
/** Boîte de 90 mm : disque témoin au centre, cinq antibiotiques autour, à 28 mm. */
export const RAYON_BOITE = 45;
export const PLACE = Object.fromEntries(LISTE_DISQUES.map((d, i) => { const a = Math.PI / 2 - (i / 5) * Math.PI * 2; return [d, d === 'T' ? [0, 0] : [28 * Math.cos(a), 28 * Math.sin(a)]]; }));
/** Nombre de microbes dessinés : il grandit avec le nombre de chiffres, pas avec le nombre lui-même. */
export const dessines = (n, max = 40) => (n < 1 ? 0 : Math.max(1, Math.round((max * Math.log10(1 + n)) / 8)));
