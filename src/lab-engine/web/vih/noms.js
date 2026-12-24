// Matériel de l'atelier « Le VIH et nos défenses » : noms affichés, sélection, couleurs des courbes et des voies.
export const NOMS = {
  'maquette-vih': 'Maquette du VIH',
  'lymphocyte-t4': 'Lymphocyte T4',
  'cellules-temoins': 'Cellules témoins',
  'ecran-suivi': 'Écran de suivi',
  'boite-traitement': 'Traitement antirétroviral',
  'cassette-test': 'Cassette de dépistage',
  'minuteur-test': 'Minuteur',
  'presentoir-situations': 'Présentoir des situations',
  'affiche-protections': 'Affiches de prévention',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
export const TEINTE = { T4: '#6fb6ff', virus: '#ff7a5c', anticorps: '#5fd08c', voie: { sang: '#c2341d', sexe: '#7a4bb0', mere: '#c2560c', aucun: '#1f8f52' } };
