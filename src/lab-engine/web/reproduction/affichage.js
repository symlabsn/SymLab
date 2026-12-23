// Mise en mots des grandeurs de l'atelier reproduction.
import { BILAN, COUPLES, ESPECES, PHASES, dureeCycle } from '@/lab-engine/models/reproduction/modele';

export const NOM = { poule: 'Poule', vache: 'Vache', criquet: 'Criquet' };
export const AVEC = { poule: 'la poule', vache: 'la vache', criquet: 'le criquet' };
export const NOM_POSTE = { couples: 'Mâle ou femelle', fecondation: 'Fécondation', developpement: 'Développement', frise: 'Lignes du temps' };
export const NOM_SEXE = { male: 'Mâle', femelle: 'Femelle' };
export const NOM_MODE = { ovipare: 'Ovipare', vivipare: 'Vivipare' };
export const NOM_DEV = { direct: 'Direct', indirect: 'Indirect' };
export const COULEUR = { mere: '#d6537a', oeuf: '#e9a93a', jeune: '#3f9b57', male: '#2f6fd0', femelle: '#c23b7a' };
export const NOM_PHASE = { mere: 'dans le corps de la mère', oeuf: 'dans l’œuf pondu', jeune: 'jeune, jusqu’à l’adulte' };
export const fr = (x, n = 1) => Number(x.toFixed(n)).toLocaleString('fr-FR');
/** Âge lisible : jours, puis mois au-delà de deux mois. */
export function dureeTexte(j) {
  if (j < 60) return `${j} jour${j > 1 ? 's' : ''}`;
  const m = Math.round(j / 30.4);
  return m < 24 ? `environ ${m} mois` : `environ ${fr(j / 365, 1)} ans`;
}
export const jourTexte = (e, j) => (j < 60 || e !== 'vache' ? `jour ${j}` : `jour ${j} (${fr(j / 30.4, 0)} mois)`);
export const nomsDe = (e) => COUPLES[e].noms;
export { BILAN, ESPECES, PHASES, dureeCycle };
