// Matériel de l'atelier « L'énergie pendant l'effort » : noms affichés, sélection, couleurs des gaz et des courbes.
export const NOMS = {
  'tapis-roulant': 'Tapis roulant',
  'masque-mesure': 'Masque et analyseur de gaz',
  'ecran-effort': 'Écran de l’épreuve',
  'bras-muscle': 'Bras anatomique',
  'seringues-sang': 'Prélèvements de sang',
  'analyseur-sang': 'Analyseur de sang',
  'fibre-musculaire': 'Fibre musculaire',
  'flacons-isolants': 'Flacons isolants',
  'eau-chaux-graines': 'Eau de chaux',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
export const TEINTE = { O2: '#ff9a8c', coeur: '#ff7a5c', glucose: '#f2c14a', CO2: '#c9d3df', mouvement: '#2f9e5b', chaleur: '#e2621b', alt: { 0: '#6fb6ff', 3000: '#f5b942', 4500: '#e88bff' } };
