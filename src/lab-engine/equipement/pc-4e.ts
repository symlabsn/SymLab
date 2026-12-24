/** Matériel des ateliers de physique-chimie de 4e, une ligne par objet, regroupé par atelier. */
import { equiper, type GroupeMateriel } from '../core/atelier';

const GROUPES: GroupeMateriel[] = [
  {
    dossier: 'etats',
    modele: 'changements-etat',
    categorie: 'Changements d’état',
    lignes: [
      ['plaque-chauffante', 'Plaque chauffante', 'Plaque', 'Plaque électrique à dessus en céramique, sur laquelle est posé un bécher de 250 mL.', 'Chauffer le contenu du bécher à puissance constante.', 'Puissance utile fixe de 200 W ; arrêt automatique à 110 °C ou quand il reste peu d’eau.', ['« Chauffer » allume ou éteint la plaque ', 'Laisse filer le temps ou avance minute par minute'], ['Ne jamais toucher la plaque ni le bécher à mains nues']],
      ['bain-froid', 'Bain froid', 'Bain froid', 'Récipient de verre rempli de glace pilée et de sel.', 'Refroidir le bécher jusqu’à −20 °C.', 'Le refroidissement est supposé régulier.', ['« Refroidir » plonge le bécher dans le bain ', 'Observe la solidification']],
      ['thermometre-labo', 'Thermomètre de laboratoire', 'Thermomètre', 'Thermomètre à alcool gradué de −20 °C à 110 °C, plongé dans le bécher.', 'Mesurer la température du contenu.', 'Une division vaut 1 °C.', ['Lis le haut de la colonne rouge ', 'La valeur est aussi écrite à côté du bécher'], ['Ne jamais remuer avec un thermomètre']],
      ['couvercle-froid', 'Couvercle froid', 'Couvercle', 'Verre de montre rempli de glaçons, tenu par un statif, et tube qui conduit les gouttes.', 'Refroidir la vapeur pour qu’elle redevienne liquide.', 'Toute la vapeur est supposée recueillie quand le couvercle est en place.', ['Pose-le avant l’ébullition ', 'L’eau recueillie est pesée par la balance']],
      ['balance-labo', 'Balance électronique', 'Balance', 'Balance de table à afficheur ; elle a été tarée avec son bécher vide.', 'Peser l’eau recueillie.', 'Affiche le dixième de gramme.', ['Lis la masse en grammes ', 'Compare-la à la masse partie en vapeur']],
      ['ecran-mesure', 'Écran de mesure', 'Courbe', 'Écran relié au thermomètre, qui trace la température en fonction du temps.', 'Repérer les paliers.', 'Un point toutes les 15 secondes.', ['Cherche les parties horizontales ', 'Un palier trouvé s’affiche en pointillés']],
      ['table-fusion', 'Table des températures de fusion', 'Table', 'Tableau de quatre corps purs et de leur température de fusion.', 'Identifier un corps pur.', 'Températures arrondies au degré, sous la pression atmosphérique normale.', ['Trouve le palier de fusion ', 'Cherche la même valeur dans la table']],
      ['table-phenomenes', 'Table des huit phénomènes', 'Phénomènes', 'Glaçon, sucre, fil de cuivre, naphtaline, charbon, clou, lait et craie.', 'Observer des transformations physiques et chimiques.', 'Les longues durées sont accélérées.', ['Touche un objet, puis déclenche le phénomène ', 'Classe-le après l’essai de contrôle'], ['La naphtaline est toxique : on ne la touche pas']],
      ['essai-controle', 'Essais de contrôle', 'Contrôle', 'Congélateur, évaporation, vitre froide, eau de chaux ou filtre, selon le phénomène.', 'Savoir si l’on retrouve la substance de départ.', 'Un seul essai par phénomène.', ['Déclenche d’abord le phénomène ', 'Lis le résultat avant de classer']],
    ],
  },
];

export const EQUIPEMENTS_PC_4E = equiper('physique', GROUPES);
