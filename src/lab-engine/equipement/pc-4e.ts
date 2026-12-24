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
  {
    dossier: 'metrologie',
    modele: 'metrologie',
    categorie: 'Mesures et instruments',
    lignes: [
      ['ruban-cm', 'Mètre ruban', 'Ruban', 'Ruban de couturière ou de menuisier, ici gradué en centimètres seulement.', 'Mesurer une longueur au centimètre près.', 'Simplifié : un ruban réel porte aussi des millimètres.', ['Le crochet marque le zéro ', 'Lis la graduation la plus proche du bout de la tige']],
      ['regle-mm', 'Règle graduée', 'Règle', 'Règle transparente de 12 cm graduée en millimètres.', 'Mesurer une longueur au millimètre près.', 'Il faut poser le zéro exactement au bord de l’objet.', ['Compte les petits traits après le nombre entier ', 'Un petit trait vaut 0,1 cm']],
      ['pied-coulisse', 'Pied à coulisse numérique', 'Coulisse', 'Deux mâchoires d’acier serrent l’objet ; un afficheur donne l’écart.', 'Mesurer une longueur au dixième de millimètre.', 'L’affichage est en millimètres.', ['Lis l’écran ', 'Convertis en centimètres avant de noter']],
      ['balance-menage', 'Balance de cuisine', 'Balance cuisine', 'Balance à bol, qui affiche de 5 g en 5 g.', 'Peser rapidement des aliments.', 'Trop peu précise pour quelques grammes.', ['Pose l’objet dans le bol ', 'Lis la masse en grammes']],
      ['balance-precision', 'Balance de précision', 'Balance fine', 'Balance de laboratoire protégée des courants d’air.', 'Peser au dixième de gramme.', 'Masse maximale plus faible que celle d’une balance de cuisine.', ['Recopie toutes les décimales ', 'Attends que l’affichage se stabilise']],
      ['becher-gradue', 'Bécher gradué', 'Bécher', 'Bécher de 250 mL avec un trait tous les 25 mL.', 'Contenir et verser un liquide.', 'Ses graduations donnent seulement un ordre de grandeur.', ['Repère les deux traits qui encadrent le niveau ', 'Pour mesurer, choisis plutôt l’éprouvette']],
      ['eprouvette-graduee', 'Éprouvette graduée', 'Éprouvette', 'Éprouvette de 100 mL avec un trait par millilitre.', 'Mesurer le volume d’un liquide.', 'La surface du liquide est courbe : on lit le bas du ménisque.', ['Pose-la sur la table ', 'Place l’œil en face du niveau']],
      ['thermo-cadran', 'Thermomètre à cadran', 'Cadran', 'Aiguille sur un cadran gradué tous les 5 °C.', 'Lire vite une température.', 'Peu précis.', ['Repère la graduation la plus proche de l’aiguille']],
      ['thermo-verre', 'Thermomètre en verre', 'Thermomètre', 'Thermomètre à alcool gradué de 0 à 100 °C, un trait par degré.', 'Mesurer une température au degré près.', 'Il faut attendre que la colonne ne bouge plus.', ['Lis le haut de la colonne rouge'], ['Fragile : ne jamais remuer avec']],
      ['pendule-simple', 'Pendule', 'Pendule', 'Bille d’acier suspendue à un fil, avec un repère rouge au passage le plus bas.', 'Donner un phénomène qui se répète régulièrement.', 'Une oscillation est un aller-retour complet.', ['Compte un aller et un retour ', 'Déclenche au passage devant le repère']],
      ['chrono-main', 'Chronomètre', 'Chronomètre', 'Chronomètre à main, au centième de seconde.', 'Mesurer une durée.', 'Le doigt appuie toujours un peu trop tôt ou trop tard.', ['Choisis une ou dix oscillations ', 'Recommence plusieurs fois']],
      ['carnet-mesures', 'Carnet de mesures', 'Carnet', 'Tableau de toutes les durées relevées.', 'Garder les résultats, même douteux.', 'Huit mesures au plus par série.', ['Cherche la valeur éloignée des autres ', 'Barre-la dans les réglages']],
    ],
  },
];

export const EQUIPEMENTS_PC_4E = equiper('physique', GROUPES);
