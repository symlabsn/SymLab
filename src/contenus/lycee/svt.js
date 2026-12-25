import { document } from './outils.js';

/** Programme fourni par le porteur du projet : il donne la liste des leçons, pas de cours. */
export const programme = (niveau, lecon) =>
  document(`Programme complet de SVT du Sénégal, ${niveau}`, 'Synthèse du programme national de SVT du second cycle (2015)', 'Programme_complet_SVT_Senegal_Seconde_Premiere_Terminale_S.docx', lecon);
