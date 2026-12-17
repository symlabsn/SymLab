// Place des êtres vivants sur le plan (vue 2D) : les producteurs devant, puis les consommateurs
// de plus en plus loin dans la chaîne ; les décomposeurs tout en bas, sous les végétaux.
export const PLACES = {
  herbe: [-1.6, 1.9],
  mil: [1.6, 1.9],
  criquet: [-2.4, 0.6],
  souris: [2.4, 0.6],
  poule: [0.1, 0.6],
  margouillat: [-2.4, -0.8],
  serpent: [0.4, -1.2],
  epervier: [0, -2.6],
  decomposeurs: [0, 3.05],
};
export const COULEURS = { producteur: '#3f9a4a', herbivore: '#e0a400', omnivore: '#d9772b', carnivore: '#c0392b', decomposeur: '#8b5a2b' };
