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
