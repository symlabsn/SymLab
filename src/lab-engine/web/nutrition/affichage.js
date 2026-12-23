// Textes et couleurs communs aux vues 3D et 2D de l'atelier « besoins de l'organisme ».
import { INFO_ECHANTILLON, INFO_JAUGE, positif } from '@/lab-engine/models/nutrition/modele';

export const NOM_REACTIF = { 'eau-iodee': 'Eau iodée', fehling: 'Liqueur de Fehling', biuret: 'Réactif du biuret', 'nitrate-argent': 'Nitrate d’argent', papier: 'Papier et séchage' };
export const COURT_REACTIF = { 'eau-iodee': 'Eau iodée', fehling: 'Fehling', biuret: 'Biuret', 'nitrate-argent': 'Nitrate d’argent', papier: 'Papier' };
export const COURT_ECHANTILLON = { eau: 'Eau', lait: 'Lait', huile: 'Huile', glucose: 'Glucose', amidon: 'Amidon', sel: 'Sel', riz: 'Riz', niebe: 'Niébé', arachide: 'Arachide' };
export const COULEUR_FAMILLE = { energetique: '#e0a21c', batisseur: '#c4432f', protecteur: '#3c8f3a', eau: '#2f86c9' };
export const COULEUR_NIVEAU = { manque: '#d9822b', juste: '#2f9e55', trop: '#c2372b' };
export const NOM_NIVEAU = { manque: 'pas assez', juste: 'convient', trop: 'trop' };

/** Couleur du réactif seul, puis du mélange positif ou négatif. */
export const TEINTE_REACTIF = { 'eau-iodee': '#b5651d', fehling: '#1f5fc4', biuret: '#6fa3dc', 'nitrate-argent': '#e4eef2', papier: '#f7f1df' };
export function teinteReaction(e, r) {
  const plus = positif(e, r);
  return {
    'eau-iodee': plus ? '#1c1a45' : '#d8952c',
    fehling: plus ? '#b4452a' : '#2b67cc',
    biuret: plus ? '#7b3fa3' : '#86b4e4',
    'nitrate-argent': plus ? '#f1f2f4' : '#dcebf1',
    papier: plus ? '#d9cc9c' : '#f7f1df',
  }[r];
}
export const OBSERVATION = {
  'eau-iodee': ['Le mélange devient bleu-noir.', 'Le mélange reste brun-jaune.'],
  fehling: ['Après chauffage, un dépôt rouge brique apparaît.', 'Après chauffage, le mélange reste bleu.'],
  biuret: ['Le mélange devient violet.', 'Le mélange reste bleu.'],
  'nitrate-argent': ['Un dépôt blanc apparaît ; il noircit à la lumière.', 'Pas de dépôt blanc.'],
  papier: ['Après séchage, la tache laisse encore passer la lumière.', 'Après séchage, la tache a disparu.'],
};
export const observation = (e, r) => OBSERVATION[r][positif(e, r) ? 0 : 1];
export const couleurEchantillon = (e) => INFO_ECHANTILLON[e].couleur;

const fr = (v) => v.toLocaleString('fr-FR', { maximumFractionDigits: 1 }).replace(/[\u202f\u00a0]/g, ' ');
export const texteJauge = (j, v) => `${fr(v)} ${INFO_JAUGE[j].unite}`;
export { fr as nombre };
