import { document } from './outils.js';

/** Programme fourni par le porteur du projet : il donne la liste des leçons, pas de cours. */
export const programme = (niveau, lecon) =>
  document(`Programme complet de SVT du Sénégal, ${niveau}`, 'Synthèse du programme national de SVT du second cycle (2015)', 'Programme_complet_SVT_Senegal_Seconde_Premiere_Terminale_S.docx', lecon);

/** Légendes d'un schéma : [x de l'objet, y, x du texte, y, texte, 'start' | 'end'], avec un trait de rappel. */
export const legende = (lignes, s = 12) =>
  lignes.flatMap(([a, b, c, d, t, p = 'start']) => [
    ['seg', a, b, c, d, { c: 'g' }],
    ['txt', c + (p === 'end' ? -0.15 : 0.15), d, t, { a: p, s }],
  ]);

/** Contour simplifié du Sénégal (longitude, latitude), tracé à la main pour les schémas. */
export const CONTOUR_SENEGAL = [[-16.5, 16.05], [-16.9, 15.4], [-17.2, 14.95], [-17.5, 14.75], [-17.25, 14.65], [-16.95, 14.4], [-16.8, 14], [-16.6, 13.6], [-15.4, 13.6], [-15.1, 13.8], [-14.5, 13.65], [-13.85, 13.5], [-14.5, 13.35], [-15.1, 13.5], [-15.6, 13.25], [-16.7, 13.15], [-16.75, 12.35], [-15.7, 12.43], [-15.2, 12.68], [-13.7, 12.67], [-13.05, 12.48], [-12.3, 12.3], [-11.4, 12.4], [-11.4, 12.9], [-11.6, 13.35], [-11.95, 13.5], [-12.05, 13.9], [-12.25, 14.75], [-12.9, 15.2], [-13.3, 15.6], [-13.9, 16.1], [-14.4, 16.6], [-15, 16.65], [-15.6, 16.55], [-16.3, 16.5]];

/** Partie du contour située à l'est de la limite du socle (Bakel, est de Tambacounda, Kédougou). */
export const SOCLE_SENEGAL = [[-12.38, 14.84], [-12.7, 14.2], [-13.1, 13.6], [-13.25, 13], [-13.1, 12.5], [-13.05, 12.48], [-12.3, 12.3], [-11.4, 12.4], [-11.4, 12.9], [-11.6, 13.35], [-11.95, 13.5], [-12.05, 13.9], [-12.25, 14.75]];
