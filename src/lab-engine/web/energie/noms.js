// Noms affichés sur les pièces de l'atelier, et raccourci pour les rendre sélectionnables.
export const NOMS = {
  'objet-chute': 'Objet lâché',
  'mat-gradue': 'Mât gradué en mètres',
  'colonnes-energie': 'Colonnes d’énergie',
  'sources-energie': 'Source d’énergie',
  'recepteurs-energie': 'Récepteur',
  joulemetre: 'Joulemètre',
  'flux-energie': 'Rubans d’énergie',
  'appareils-maison': 'Appareils de la maison',
  'compteur-energie': 'Compteur électrique',
};
export const prises = (actions, sel) => (id, props) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...props });
