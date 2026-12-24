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
  {
    dossier: 'massevol',
    modele: 'masse-volumique',
    categorie: 'Masse volumique et densité',
    lignes: [
      ['objets-solides', 'Huit objets à identifier', 'Objets', 'Cylindre, écrou, barreau, olive de pêche, bille, bouchon, bracelet et couronne.', 'Fournir des matières différentes à reconnaître.', 'Tous les objets sont pleins, sans bulle d’air.', ['Touche un objet pour le prendre ', 'Pèse-le avant de le mouiller']],
      ['balance-tare', 'Balance de précision à touche tare', 'Balance', 'Balance électronique au dixième de gramme.', 'Mesurer une masse, avec ou sans le récipient.', 'La tare doit être faite avec le récipient vide.', ['Pose l’objet au centre du plateau ', 'Appuie sur Tare avant de verser un liquide']],
      ['eprouvette-deplacement', 'Éprouvette pour déplacement d’eau', 'Éprouvette', 'Éprouvette de 100 mL remplie de 50 mL d’eau.', 'Mesurer le volume d’un solide de forme quelconque.', 'L’objet doit entrer dans l’éprouvette et être entièrement sous l’eau.', ['Lis le niveau avant, puis après ', 'Fais la différence : 1 mL vaut 1 cm³'], ['Descendre l’objet avec un fil']],
      ['aiguille-fine', 'Aiguille fine', 'Aiguille', 'Tige d’acier très fine.', 'Maintenir sous l’eau un objet qui flotte.', 'Son propre volume est négligé.', ['Plonge l’objet ', 'Enfonce-le juste sous la surface'], ['Piquante : la tenir par le haut']],
      ['table-rho', 'Table des masses volumiques', 'Table ρ', 'Tableau de valeurs usuelles, en g/cm³.', 'Identifier une matière pure.', 'Valeurs arrondies ; un mélange de métaux n’y figure pas toujours.', ['Compare ta valeur à toute la colonne ', 'Garde la plus proche si l’écart est petit']],
      ['liquides-a-peser', 'Flacons de liquides', 'Liquides', 'Huile d’arachide, alcool, eau, eau de mer et liquide X.', 'Mesurer la masse volumique d’un liquide.', 'Volume versé : toujours 50 mL.', ['Choisis un flacon ', 'Bécher vide, tare, puis verse'], ['L’alcool est inflammable']],
      ['colonne-liquides', 'Colonne à liquides', 'Colonne', 'Grand cylindre de verre où l’on verse quatre liquides colorés.', 'Montrer l’ordre des liquides selon leur densité.', 'Sirop et eau finiraient par se mélanger si l’on attendait longtemps.', ['Verse doucement, dans un ordre qui sépare l’eau et l’alcool ', 'Observe la place de chaque liquide']],
      ['objets-a-lacher', 'Cinq objets à lâcher', 'Objets à lâcher', 'Vis, grain de raisin, bille de polyéthylène, morceau de bougie, rondelle de liège.', 'Vérifier une prévision de flottaison.', 'Masses volumiques approchées pour le raisin et la bougie.', ['Prévois d’abord la place de l’objet ', 'Lâche-le et compare']],
    ],
  },
  {
    dossier: 'poids',
    modele: 'poids-masse',
    categorie: 'Poids et masse',
    lignes: [
      ['dynamo-ressort', 'Dynamomètre à ressort', 'Dynamomètre', 'Ressort dans un tube transparent, avec un index rouge devant une graduation en newtons.', 'Mesurer la valeur d’un poids.', 'Chaque appareil a un calibre à ne pas dépasser.', ['Choisis le plus petit calibre qui convient ', 'Attends que l’index s’arrête, puis lis'], ['Dépasser le calibre déforme le ressort']],
      ['masses-marquees', 'Masses marquées à crochet', 'Masses', 'Cylindres de laiton de 50 g, 100 g, 200 g, 500 g et 1 kg.', 'Fournir des masses connues.', 'Elles sont supposées exactes.', ['Touche une masse pour l’accrocher ou l’enlever ', 'Tu peux en accrocher plusieurs']],
      ['support-inclinable', 'Support et fil à plomb', 'Support', 'Tige d’acier sur un socle, avec une cale pour le pencher.', 'Montrer la direction du poids.', 'Inclinaison fixe d’environ 7°.', ['Incline le support ', 'Compare le dynamomètre et le fil à plomb']],
      ['pierre-mystere', 'Pierre à peser', 'Pierre', 'Bloc de basalte de masse inconnue.', 'Servir d’objet à mesurer.', 'Sa masse est la même partout.', ['Équilibre-la sur la balance ', 'Ou accroche-la au dynamomètre']],
      ['balance-plateaux', 'Balance à plateaux', 'Balance', 'Balance de Roberval : deux plateaux reliés par un fléau.', 'Comparer deux masses.', 'Précise ici à 50 g près, la plus petite masse marquée.', ['Pose des masses à droite ', 'Cherche l’équilibre']],
      ['ecran-poids', 'Écran du graphique', 'Graphique', 'Écran qui place le poids en fonction de la masse.', 'Montrer la proportionnalité.', 'Seules les lectures justes servent à tracer la droite.', ['Note tes lectures ', 'Compare les droites des différents lieux']],
      ['carte-lieux', 'Lieux de mesure', 'Lieux', 'Panneau du lieu : Dakar, pôle Nord, Lune, Mars ou Jupiter.', 'Changer l’intensité de la pesanteur.', 'Valeurs moyennes de g, à la surface.', ['Choisis un lieu dans les réglages ', 'Note g quand tu l’as calculé']],
    ],
  },
  {
    dossier: 'electricite',
    modele: 'circuit-simple',
    categorie: 'Circuits électriques de 4e',
    lignes: [
      ['pile-plate', 'Pile plate', 'Pile 4,5 V', 'Pile de 4,5 V à deux languettes de laiton : la courte est la borne +, la longue la borne −.', 'Faire circuler le courant.', 'Supposée parfaite : sa tension ne baisse pas quand elle débite.', ['Repère les bornes ', 'Retourne-la pour inverser le courant'], ['Ne jamais relier directement les deux languettes']],
      ['inter-couteau', 'Interrupteur à couteau', 'Interrupteur', 'Lame de cuivre qui s’abaisse entre deux mâchoires.', 'Ouvrir ou fermer le circuit.', 'Réservé aux très basses tensions : ses contacts sont nus.', ['Touche-le pour l’ouvrir ou le fermer ', 'Ouvre-le avant de changer un fil']],
      ['fils-croco', 'Fils de connexion', 'Fils', 'Fils de cuivre gainés de plastique.', 'Relier deux bornes.', 'Leur résistance est négligée.', ['Touche une borne, puis une autre ', 'Avec la pince, touche un fil pour le retirer']],
      ['lampe-douille', 'Lampe sur douille', 'Lampe', 'Ampoule à filament vissée sur un socle, marquée 4,5 V.', 'Montrer le passage du courant.', 'Résistance supposée constante.', ['Compare l’éclat des lampes ', 'Dévisse-la pour couper sa branche'], ['Le verre chauffe : attends avant de la dévisser']],
      ['objets-pinces', 'Pinces et objets à tester', 'Objets à tester', 'Clou, cuivre, aluminium, mine de crayon, eau salée, règle, verre, bois et gomme.', 'Reconnaître un conducteur ou un isolant.', 'Valeurs typiques ; le bois humide, lui, conduit un peu.', ['Touche un objet pour le serrer entre les pinces ', 'Ferme l’interrupteur et regarde la lampe']],
      ['moteur-helice', 'Petit moteur à hélice', 'Moteur', 'Moteur à courant continu qui entraîne une hélice à trois pales.', 'Montrer le sens du courant.', 'Représenté par une simple résistance.', ['Repère le sens de rotation ', 'Retourne la pile et compare'], ['Ne pas toucher l’hélice en marche']],
      ['del-protegee', 'DEL et sa résistance', 'DEL', 'Diode électroluminescente rouge, protégée par une résistance.', 'Montrer que le courant a un sens.', 'Elle s’allume à partir d’environ 1,9 V.', ['La patte longue va du côté de la borne + ', 'Retourne la pile : elle s’éteint'], ['Sans résistance, une DEL grille']],
      ['boussole-fil', 'Boussole sous un fil', 'Boussole', 'Boussole posée sous le fil qui relie le moteur à la DEL.', 'Montrer l’effet magnétique du courant.', 'Fil placé à 4 mm de l’aiguille.', ['Regarde l’aiguille quand tu fermes l’interrupteur ', 'Retourne la pile : elle dévie de l’autre côté']],
      ['ampere-serie', 'Ampèremètre', 'Ampèremètre', 'Multimètre réglé en ampèremètre, calibres 10 A, 2 A et 200 mA.', 'Mesurer l’intensité du courant dans un fil.', 'Sa résistance est négligée.', ['Touche un fil pour l’y insérer ', 'Commence par le plus grand calibre'], ['Ne jamais le brancher aux bornes de la pile']],
      ['volt-derivation', 'Voltmètre', 'Voltmètre', 'Multimètre réglé en voltmètre, calibre 20 V.', 'Mesurer la tension aux bornes d’un dipôle.', 'Le courant qui le traverse est négligé.', ['Branche-le sans ouvrir le circuit ', 'Borne V du côté de la borne +']],
      ['carnet-elec', 'Carnet de mesures à l’écran', 'Carnet', 'Écran qui garde les intensités et les tensions notées, série d’un côté, dérivation de l’autre.', 'Comparer des mesures.', 'Une mesure refaite au même endroit remplace l’ancienne.', ['Appuie sur « Noter la mesure » ', 'Compare les colonnes']],
    ],
  },
];

export const EQUIPEMENTS_PC_4E = equiper('physique', GROUPES);
