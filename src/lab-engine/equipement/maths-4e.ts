/** Matériel des ateliers de mathématiques de 4e, une ligne par objet, regroupé par atelier. */
import { equiper, type GroupeMateriel } from '../core/atelier';

const GROUPES: GroupeMateriel[] = [
  {
    dossier: 'rationnels',
    modele: 'echelle-rationnels',
    categorie: 'Nombres rationnels',
    lignes: [
      ['echelle-crue', 'Échelle de crue', 'Échelle de crue', 'Longue règle émaillée fixée au quai, graduée de −3 m à 3 m : bleue au-dessus du repère 0, rouge en dessous.', 'Lire le niveau du fleuve.', 'Chaque mètre est coupé en parts égales : 1, 2, 3, 4, 5, 6, 8, 10, 12 ou 24.', ['Choisis en combien de parts couper le mètre.', 'Compte les parts à partir de 0, vers le haut ou vers le bas.']],
      ['pince-prevision', 'Pince de prévision', 'Prévision', 'Petite pince rouge que l’on fixe sur le bord de l’échelle.', 'Marquer le niveau que l’on a calculé, avant que l’eau ne bouge.', 'Une seule prévision à la fois, entre −3 m et 3 m.', ['Écris la fraction prévue.', 'Laisse venir l’eau et compare.']],
      ['station-crue', 'Station de mesure du fleuve', 'Station', 'Coffret alimenté par un panneau solaire, qui affiche la vitesse de la crue.', 'Donner la variation du niveau par jour.', 'La vitesse est supposée constante pendant toute la durée choisie.', ['Règle la vitesse et la durée.', 'La variation est le produit vitesse × durée.']],
      ['barrage-vanne', 'Petit barrage et sa vanne', 'Barrage', 'Mur de béton qui coupe le fleuve : l’amont est à gauche, l’aval à droite.', 'Comparer deux niveaux d’eau et calculer leur différence.', 'La vanne reste fermée : les deux niveaux ne se mélangent pas.', ['Cherche des parts qui conviennent aux deux niveaux.', 'Le dénivelé est le niveau amont moins le niveau aval.']],
    ],
  },
];

export const EQUIPEMENTS_MATHS_4E = equiper('maths', GROUPES);
