// Matériel de l'atelier « De l'écharde aux anticorps » : noms affichés, sélection, couleurs, trajets des globules blancs.
import { DUREE_PLAIE, PAS_PLAIE, evolution } from '@/lab-engine/models/immunite/modele';

export const NOMS = {
  'peau-coupee': 'Bloc de peau',
  'antiseptique-plaie': 'Savon et antiseptique',
  'polynucleaire-geant': 'Globule blanc : un polynucléaire',
  'staphylocoque-geant': 'Microbes : des staphylocoques',
  'plaque-serums': 'Plaque à huit puits',
  'serums-souris': 'Flacons de sérum',
  'anticorps-geant': 'Anticorps et antigènes',
  'souris-immunisee': 'Souris de laboratoire',
  'seringues-antigenes': 'Antigènes X et Y',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
export const COULEUR = { microbe: '#f2b01e', alerte: '#ff7a1a', plasma: '#f4d683', globule: '#6a37a8', X: '#1f5fd0', Y: '#e2702a', antiX: '#58a6f0', antiY: '#f2a25a' };
/** Couleur du capuchon et de l'étiquette de chaque sérum. */
export const TEINTE_SERUM = { temoin: '#7b8794', antiX: '#1f5fd0', antiY: '#e2702a', inconnu: '#7a4bb0' };
export const COURT_SERUM = { temoin: 'témoin', antiX: 'anti-X', antiY: 'anti-Y', inconnu: 'mystère' };

export const N_GLOBULES = 13;
const memo = new Map();
/** Heure d'arrivée et de départ de chaque globule blanc montré : leur nombre suit la courbe du modèle. */
export function passages(defenses, lave) {
  const cle = `${defenses}|${lave}`;
  if (memo.has(cle)) return memo.get(cle);
  const l = evolution(defenses, lave); const max = Math.max(...l.map((p) => p.globules)); const fort = l.findIndex((p) => p.globules === max);
  const r = Array.from({ length: N_GLOBULES }, (_, i) => {
    const seuil = ((i + 0.6) / N_GLOBULES) * 0.68;
    if (seuil > max) return null;
    const a = l.findIndex((p) => p.globules >= seuil); let b = l.findIndex((p, k) => k > fort && p.globules < seuil * 0.8); if (b < 0) b = Math.round((DUREE_PLAIE + 9) / PAS_PLAIE);
    return [a * PAS_PLAIE, b * PAS_PLAIE];
  });
  memo.set(cle, r);
  return r;
}

export const ORDRE_AFFICHE = ['dilatation', 'phagocytose', 'entree', 'sortie', 'alerte'];
export const ORDRE_PHASES = ['digestion', 'adhesion', 'rejet', 'ingestion'];
/** Forme et couleurs des anticorps de chaque sérum ; ceux du sérum mystère n'ont pas de couleur connue. */
export const ANTICORPS = { temoin: ['autre', '#8f9aa7', '#c3ccd6'], antiX: ['X', '#2f7fd8', '#8cc4f7'], antiY: ['Y', '#d97726', '#f9c08a'], inconnu: ['Y', '#7a4bb0', '#c5a5e6'] };
export const echelleCourbe = (m) => (m.jour2 === null || m.rappel === 'Y' ? { max: 20, pas: 5 } : { max: 140, pas: 20 });
