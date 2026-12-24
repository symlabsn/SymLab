// Noms affichés sur la verrerie de l'atelier.
export const NOMS = {
  'balance-solutions': 'Balance électronique',
  'flacons-solutes': 'Flacons de solutés',
  'spatule-coupelle': 'Spatule et coupelle',
  'entonnoir-solutions': 'Entonnoir',
  'fiole-jaugee': 'Fiole jaugée',
  'pissette-eau': 'Pissette d’eau distillée',
  'pipette-jaugee': 'Pipette et poire',
  'echelle-teintes': 'Échelle de teintes',
  'becher-agitateur': 'Bécher et agitateur',
};
export const prises = (actions, sel) => (id, props) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...props });
