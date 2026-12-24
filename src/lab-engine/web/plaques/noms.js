// Matériel de l'atelier « La Terre en mouvement » : nom affiché et sélection.
export const NOMS = {
  'globe-actif': 'Globe terrestre',
  'calques-globe': 'Calques du globe',
  'curseur-temps': 'Curseur du temps',
  'indices-wegener': 'Fossiles et roches de Wegener',
  'bloc-plaques': 'Tranche de Terre',
  'tableau-plaques': 'Écran de mesure',
  'cuve-convection': 'Cuve chauffée',
  'plaquettes-liege': 'Plaquettes de liège',
  'boite-couches': 'Boîte à couches',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
/** Couleurs des trois sortes de limites, les mêmes en 2D et en 3D. */
export const COULEURS_LIMITES = { ecartement: '#ff7a2e', rapprochement: '#c23bd6', coulissage: '#35c48b' };
