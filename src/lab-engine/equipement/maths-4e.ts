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
  {
    dossier: 'tuiles',
    modele: 'carreaux-algebriques',
    categorie: 'Calcul algébrique',
    lignes: [
      ['carreau-x', 'Grand carreau de côté x', 'Carreau x²', 'Dalle de ciment décorée, carrée, dont le côté est la longueur x.', 'Représenter le terme x² et développer un produit.', 'x se règle de 3 à 7 par pas de 0,5.', ['Choisis la longueur et la largeur de la terrasse.', 'Compte les grands carreaux, les bandes et les petits carreaux.']],
      ['lot-carreaux', 'Lot de bandes et de petits carreaux', 'Lot', 'Un grand carreau, des bandes de x sur 1 et des petits carreaux de 1 sur 1.', 'Retrouver un produit à partir d’une somme : factoriser.', 'Six lots, à termes positifs.', ['Range les bandes à droite ou en bas.', 'Le rectangle est complet quand il ne manque rien et qu’il ne reste rien.']],
      ['scie-carrelage', 'Scie à carrelage', 'Scie', 'Table d’acier et disque diamanté.', 'Couper un coin carré, puis déplacer la bande restante.', 'Le côté du coin est un nombre entier, plus petit que x.', ['Règle le côté du coin.', '« Couper et tourner » réarrange les morceaux sans changer l’aire.'], ['Dans la réalité, seul un adulte équipé utilise une scie.']],
      ['lattes-cotes', 'Lattes de bois', 'Lattes', 'Lattes posées au bord de la terrasse, coupées aux longueurs x et 1.', 'Lire la longueur et la largeur de la terrasse.', 'Une partie hachurée en rouge est retirée.', ['Lis la longueur au-dessus et la largeur à gauche.']],
    ],
  },
  {
    dossier: 'balance',
    modele: 'balance-equations',
    categorie: 'Équations',
    lignes: [
      ['balance-roberval', 'Balance de Roberval', 'Balance', 'Balance à deux plateaux de laiton, posée sur un socle de fonte, avec une aiguille.', 'Comparer deux masses, donc les deux membres d’une équation.', 'Elle dit de quel côté c’est plus lourd, sans donner de nombre.', ['Enlève des sacs ou des poids, d’un côté puis de l’autre.', 'Si l’aiguille est au milieu, les deux membres sont égaux.']],
      ['sacs-inconnus', 'Sacs identiques', 'Sacs x', 'Sacs de riz fermés qui ont tous la même masse x.', 'Représenter l’inconnue x.', 'Au plus 6 sacs par plateau.', ['Touche un sac pour l’enlever.', 'Tous les sacs ont la même masse : trouver un sac, c’est les connaître tous.']],
      ['poids-laiton', 'Poids de laiton de 1 kg', 'Poids', 'Petits cylindres de laiton marqués 1 kg.', 'Représenter les nombres connus de l’équation.', 'Au plus 20 poids par plateau.', ['Touche un poids pour l’enlever.']],
      ['ardoise-equation', 'Ardoise des équations', 'Ardoise', 'Ardoise accrochée derrière le comptoir.', 'Garder la trace des étapes en équilibre.', 'Une étape où la balance penche n’est pas écrite.', ['Lis les étapes de haut en bas.', 'Compare la dernière ligne avec l’équation de départ.']],
    ],
  },
  {
    dossier: 'inequations',
    modele: 'inequations-chargement',
    categorie: 'Inéquations',
    lignes: [
      ['pirogue-chargee', 'Pirogue et ligne de charge', 'Pirogue', 'Pirogue de transport avec une marque rouge peinte sur la coque.', 'Montrer une limite à ne pas dépasser.', 'Charge maximale de 650 kg dans cet atelier, piroguier et moteur compris.', ['Ajoute des sacs et surveille la marque rouge.', 'Si la marque est sous l’eau, la charge est trop grande.']],
      ['planche-graduee', 'Planche graduée', 'Planche', 'Longue planche peinte comme une droite graduée.', 'Représenter les nombres et les solutions.', 'Graduée de −7 à 7 ou de 0 à 14 selon la situation.', ['Repère d’abord le 0, puis la borne.']],
      ['rubans-solutions', 'Rubans et taquets', 'Rubans', 'Rubans de tissu rouge et bleu, tenus par un taquet en forme de crochet.', 'Représenter les solutions de chaque inéquation.', 'Le taquet se glisse par demi-unités.', ['Glisse le taquet sur la borne.', 'Touche-le pour tourner le crochet : vers les solutions si la borne est comprise.']],
      ['bouee-test', 'Bouée d’essai', 'Bouée', 'Petite bouée posée sur la planche graduée.', 'Essayer un nombre dans l’inéquation.', 'Elle essaie un nombre à la fois ; elle ne prouve pas pour tous les autres.', ['Essaie un nombre de chaque côté de la borne, puis la borne.']],
    ],
  },
  {
    dossier: 'lineaire',
    modele: 'application-lineaire',
    categorie: 'Fonctions',
    lignes: [
      ['pompe-volume', 'Pompe et bidon gradué', 'Pompe', 'Pompe de station-service avec un bidon transparent de 10 L.', 'Donner le prix en fonction du volume.', 'Le prix du litre est un exemple ; le bidon s’arrête à 10 L.', ['Règle le volume, puis lis le prix.', 'Deux fois plus de litres coûtent deux fois plus cher.']],
      ['treuil-puits', 'Treuil du puits', 'Treuil', 'Puits vu en coupe, avec tambour, corde, seau et règle de profondeur.', 'Donner l’altitude du seau en fonction du nombre de tours.', 'De 0 à 12 tours ; l’altitude est négative sous la margelle.', ['Tourne la manivelle et lis l’altitude sur la règle.']],
      ['tableau-graphique', 'Tableau graphique', 'Tableau', 'Grand tableau quadrillé avec deux axes gradués.', 'Placer les points (x ; f(x)).', 'Il garde les 7 derniers points.', ['Lis x en bas (ou en haut), puis f(x) sur l’axe vertical.', 'Les points bleus sont lus, les violets sont calculés.']],
      ['cordon-droite', 'Cordon tendu', 'Cordon', 'Cordon fixé à l’origine du repère, avec une poignée.', 'Représenter toutes les images d’un seul trait.', 'Il part toujours de l’origine.', ['Fais glisser la poignée jusqu’à passer par tous les points.']],
    ],
  },
  {
    dossier: 'enquete',
    modele: 'enquete-statistique',
    categorie: 'Statistique',
    lignes: [
      ['eleves-enquete', 'Élèves interrogés', 'Élèves', 'Vingt-quatre élèves d’une classe fictive, chacun avec une ardoise.', 'Former la population de l’enquête.', 'Une seule réponse par élève.', ['Touche un élève pour connaître sa réponse.', 'Interroge tout le monde avant de conclure.']],
      ['tableau-depouillement', 'Tableau de dépouillement', 'Tableau', 'Grand tableau où l’on trace un bâton par réponse.', 'Compter les réponses sans se tromper.', 'Les effectifs s’affichent quand toutes les réponses sont recueillies.', ['Trace le cinquième bâton en travers des quatre premiers.', 'Contrôle que la somme est égale au nombre d’élèves.']],
      ['craie-sol', 'Colonnes à la craie', 'Colonnes', 'Colonnes graduées tracées dans la cour.', 'Former un diagramme en bâtons.', 'Toutes les places ont la même taille.', ['Range les élèves par réponse et lis la hauteur de chaque colonne.']],
      ['corde-secteurs', 'Cordes du cercle', 'Cercle', 'Cordes tendues du centre au bord d’un grand cercle.', 'Former un diagramme circulaire.', 'Le tour complet mesure 360° pour toute la population.', ['Forme le cercle, puis calcule l’angle de chaque secteur.']],
    ],
  },
  {
    dossier: 'distance',
    modele: 'distances-terrain',
    categorie: 'Géométrie sur le terrain',
    lignes: [
      ['corde-arpenteur', 'Corde d’arpenteur', 'Corde', 'Corde de couleur que l’on tend entre deux piquets.', 'Mesurer une distance en ligne droite.', 'Elle doit être bien tendue ; longueurs affichées au centimètre.', ['Tends la corde, lis sa longueur, puis compare.']],
      ['piquet-terrain', 'Piquet de terrain', 'Piquet', 'Piquet de bois à tête colorée planté dans le sol.', 'Marquer un point.', 'Un seul piquet se déplace dans chaque situation : celui qui est entouré d’orange.', ['Fais glisser le piquet entouré d’orange.', 'En 2D, tu peux aussi le déplacer avec les flèches du clavier.']],
      ['arroseur-rotatif', 'Arroseur rotatif', 'Arroseur', 'Arroseur sur trépied dont la tête tourne.', 'Représenter un cercle et son rayon.', 'Portée de 1,5 m à 5,5 m, sans vent.', ['Allonge ou raccourcis le jet et regarde s’il touche le sentier.']],
      ['borne-distance', 'Fontaine et lampadaire', 'Fontaine', 'Équipement du quartier à placer au bon endroit.', 'Chercher des points à égale distance.', 'Le sol est supposé plat.', ['Déplace l’équipement jusqu’à ce que les deux cordes aient la même longueur.', 'Note la position, puis cherches-en une autre.']],
    ],
  },
  {
    dossier: 'milieux',
    modele: 'droites-milieux',
    categorie: 'Géométrie sur le terrain',
    lignes: [
      ['niveau-bulle', 'Niveau à bulle', 'Niveau', 'Règle jaune avec une petite fiole de liquide et une bulle d’air.', 'Vérifier qu’une pièce est horizontale.', 'La bulle est grossie pour être lisible.', ['Déplace le bout de la pièce jusqu’à ce que la bulle soit entre les deux traits.', 'Lis aussi la pente en degrés.']],
      ['toile-ombrage', 'Voile d’ombrage', 'Voile', 'Grand triangle de tissu imprimé, coupé en quatre pièces.', 'Comparer des triangles en les superposant.', 'Le tissu est supposé plat, sans plis.', ['Fais pivoter chaque coin d’un demi-tour.', 'Déplace les sommets pour changer la forme.']],
    ],
  },
  {
    dossier: 'remarquables',
    modele: 'droites-remarquables',
    categorie: 'Géométrie sur le terrain',
    lignes: [
      ['cordeau-traceur', 'Cordeau à tracer', 'Cordeau', 'Ficelle enduite de poudre de couleur, tendue puis claquée sur le sol.', 'Tracer une droite bien visible.', 'Un seul coup de cordeau par droite.', ['Trace deux droites d’une même famille.', 'Trace la troisième pour vérifier qu’elles sont concourantes.']],
      ['plaque-triangle', 'Plaque triangulaire', 'Plaque', 'Plaque de contreplaqué posée sur une pointe de laiton.', 'Trouver le centre de gravité.', 'Bois supposé homogène ; inclinaison agrandie.', ['Fais glisser la pointe sous la plaque jusqu’à l’équilibre.']],
      ['bassin-jardin', 'Bassin rond', 'Bassin', 'Bassin en ciment dont le bord touche le côté le plus proche.', 'Chercher le plus grand cercle contenu dans un triangle.', 'Bord supposé parfaitement circulaire.', ['Déplace son centre et regarde quels côtés il touche.']],
    ],
  },
  {
    dossier: 'rectangle',
    modele: 'triangle-rectangle',
    categorie: 'Géométrie sur le terrain',
    lignes: [
      ['cuves-pythagore', 'Cuves de Pythagore', 'Cuves', 'Roue transparente qui porte trois cuves carrées, une sur chaque côté d’un triangle.', 'Comparer les aires des trois carrés avec de l’eau.', 'Cuves de 1 dm d’épaisseur ; écoulement accéléré.', ['Règle l’angle A.', 'Retourne la machine et regarde si les petites cuves sont pleines.']],
      ['echelle-chantier', 'Échelle de chantier', 'Échelle', 'Échelle à barreaux posée contre une façade.', 'Représenter l’hypoténuse d’un triangle rectangle.', 'Mur vertical, sol horizontal ; l’échelle ne plie pas.', ['Fais glisser son pied.', 'Lis la distance au mur et la hauteur atteinte.'], ['Dans la réalité, ne monte jamais sur une échelle sans un adulte.']],
      ['corde-noeuds', 'Corde à nœuds', 'Corde', 'Boucle de corde avec un nœud tous les mètres, douze intervalles en tout.', 'Construire un triangle de côtés entiers.', 'Corde bien tendue ; longueurs entières seulement.', ['Répartis les douze intervalles entre les trois côtés.', 'Compare les carrés des longueurs.']],
    ],
  },
  {
    dossier: 'translation',
    modele: 'translations-vecteurs',
    categorie: 'Géométrie sur le terrain',
    lignes: [
      ['portique-port', 'Portique à conteneurs', 'Portique', 'Grande grue sur pneus qui enjambe la zone de travail.', 'Appliquer une translation à un conteneur.', 'Mouvement accéléré ; aucune rotation.', ['Règle la flèche AB, puis lance le portique.']],
      ['conteneur-port', 'Conteneur de 20 pieds', 'Conteneur', 'Boîte d’acier ondulé de 6,06 m sur 2,44 m.', 'Représenter une figure qui glisse sans se déformer.', 'Seule sa position au sol compte ici.', ['Observe ses coins : ils se déplacent tous de la même façon.']],
      ['fleche-vecteur', 'Flèche peinte', 'Flèche', 'Flèche tracée sur le sol, de A vers B.', 'Représenter un vecteur.', 'Direction, sens et longueur comptent ; pas l’endroit où elle est dessinée.', ['Fais glisser le bout B de la flèche.', 'Lis sa longueur et son sens.']],
      ['chariot-elevateur', 'Chariot élévateur', 'Chariot', 'Petit engin à fourches qui transporte une caisse.', 'Enchaîner deux déplacements.', 'Il suit les deux flèches l’une après l’autre.', ['Déplace le point de passage B et compare avec le trajet direct.']],
    ],
  },
  {
    dossier: 'projection',
    modele: 'projection-orthogonale',
    categorie: 'Géométrie sur le terrain',
    lignes: [
      ['echelle-suspendue', 'Échelle suspendue à deux palans', 'Échelle', 'Échelle d’aluminium tenue à plat par deux chaînes verticales sous un rail.', 'Observer le projeté orthogonal d’un segment sur le sol.', 'L’ombre du rail n’est pas dessinée.', ['Tire sur A pour déplacer l’échelle.', 'Tire sur B pour la faire tourner.']],
      ['rampe-chargement', 'Rampe de chargement', 'Rampe', 'Plan incliné en béton ; son bord avant est la droite (d).', 'Construire le pied d’une perpendiculaire à une droite inclinée.', 'Pente de 5 m pour 12 m, plus forte qu’une vraie rampe d’accès.', ['Fais glisser l’anneau H le long de la rampe.']],
      ['fil-plomb', 'Fil à plomb', 'Fil à plomb', 'Masse de laiton pendue à un fil.', 'Donner la verticale.', 'La verticale n’est perpendiculaire qu’aux droites horizontales.', ['Compare le fil à plomb et la corde [MH].']],
      ['mur-quadrille', 'Mur quadrillé', 'Mur quadrillé', 'Mur peint avec un repère gradué en mètres.', 'Lire et calculer des coordonnées.', 'Seules les ordonnées positives sont visibles.', ['Projette A et B sur les deux axes, puis calcule le milieu.']],
    ],
  },
  {
    dossier: 'rotation',
    modele: 'rotations-polygones',
    categorie: 'Géométrie sur le terrain',
    lignes: [
      ['place-ronde', 'Place ronde du quartier', 'Place ronde', 'Dalle de ciment de 4 m de rayon, bordée de briques.', 'Servir de cercle de centre O.', 'Le sol est parfaitement plat.', ['Repère le centre O et le bord.']],
      ['bras-pochoir', 'Bras tournant à pochoir', 'Bras à pochoir', 'Barre de bois qui pivote autour d’un axe et porte un pochoir en tôle.', 'Appliquer une rotation de centre O à un motif.', 'La peinture sèche tout de suite.', ['Règle l’angle et le sens.', 'Peins, puis compare les distances à O.']],
      ['corde-tendue', 'Corde tendue', 'Corde', 'Corde tendue entre deux points du bord.', 'Tracer un côté de polygone ou reporter une longueur.', 'Son épaisseur est négligée.', ['Règle sa longueur, puis reporte-la sur le bord.']],
    ],
  },
  {
    dossier: 'espace',
    modele: 'geometrie-espace',
    categorie: 'Géométrie dans l’espace',
    lignes: [
      ['abri-marche', 'Abri de marché en bois', 'Abri', 'Ossature en pavé droit de 6 m sur 3 m sur 2 m, avec deux barres de renfort.', 'Observer des droites et des plans de l’espace.', 'Les poutres sont vues comme des droites.', ['Touche deux poutres pour les choisir.', 'Tourne autour de l’abri avant de répondre.']],
      ['mat-drapeau', 'Mât à haubans', 'Mât', 'Tube de 5 m tenu par quatre câbles réglables.', 'Obtenir une droite perpendiculaire au plan du sol.', 'Il pivote autour de son pied, de 10° au plus.', ['Règle les deux paires de haubans.']],
      ['equerre-chantier', 'Grande équerre de maçon', 'Équerre', 'Équerre de bois de 1,50 m sur 1,90 m.', 'Mesurer l’angle entre le mât et une droite du sol.', 'Elle affiche le dixième de degré.', ['Tourne-la autour du mât.', 'Mesure dans deux directions différentes.']],
      ['pasteque', 'Pastèque ronde', 'Pastèque', 'Fruit de 15 cm de rayon, à l’écorce rayée.', 'Représenter une boule que l’on coupe.', 'Forme supposée parfaitement ronde.', ['Calcule le rayon de la tranche avant de couper.']],
      ['couteau-plan', 'Grand couteau', 'Couteau', 'Lame droite et plane.', 'Matérialiser le plan de coupe.', 'Objet coupant : dans la réalité, un adulte coupe.', ['Règle sa distance au centre, puis coupe.']],
    ],
  },
];

export const EQUIPEMENTS_MATHS_4E = equiper('maths', GROUPES);
