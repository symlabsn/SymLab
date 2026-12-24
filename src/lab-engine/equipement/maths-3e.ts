/** Matériel des ateliers de mathématiques de 3e, une ligne par objet, regroupé par atelier. */
import { equiper, type GroupeMateriel } from '../core/atelier';

const GROUPES: GroupeMateriel[] = [
  {
    dossier: 'racine',
    modele: 'racine-carree',
    categorie: 'Racine carrée',
    lignes: [
      ['cordeau-carre', 'Cordeau et piquets', 'Cordeau', 'Corde tendue entre quatre piquets : elle trace toujours un carré.', 'Donner au carré le côté voulu, au centimètre près.', 'Côté de 1 cm à 9 m.', ['Tire le piquet orange ou utilise les boutons.', 'Choisis le pas : 1 m, 0,1 m ou 0,01 m.'], ['Dans un vrai jardin, enfonce les piquets sans les laisser dépasser sur un passage.']],
      ['mesureur-aire', 'Tablette d’arpenteur', 'Mesureur d’aire', 'Tablette posée sur un trépied, reliée au cordeau.', 'Afficher l’aire du carré tendu, en mètres carrés.', 'Quatre décimales ; l’aire affichée est exactement le carré du côté.', ['Compare l’aire affichée et l’aire voulue.', 'Note le côté : il est rangé parmi les côtés trop courts ou trop longs.']],
      ['plaques-gazon', 'Plaques de gazon', 'Gazon', 'Deux carrés de gazon de 1 m de côté, avec leur terre.', 'Fabriquer un carré de 2 m² sans rien perdre.', 'Seulement deux carrés, coupés suivant une diagonale.', ['Coupe les deux diagonales.', 'Assemble les quatre triangles, angles droits au centre.'], ['Le couteau à gazon coupe : c’est l’adulte qui le manie.']],
      ['cordeaux-partage', 'Cordeaux de partage', 'Partage', 'Cordes jaunes tendues à intervalles réguliers dans les deux sens.', 'Couper un carré en n × n petits carrés égaux.', 'De 1 à 6 parts sur chaque côté.', ['Choisis le nombre de parts.', 'Regarde si l’aire d’une part est un nombre entier.']],
    ],
  },
];

export const EQUIPEMENTS_MATHS_3E = equiper('maths', GROUPES);
