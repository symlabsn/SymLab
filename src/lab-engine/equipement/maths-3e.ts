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
  {
    dossier: 'signes',
    modele: 'route-solutions',
    categorie: 'Équations et inéquations',
    lignes: [
      ['moto-x', 'Moto sur la route', 'Moto x', 'Moto de livraison qui roule sur une route droite.', 'Sa position, en kilomètres, est la valeur de x.', 'De −9 à 9, par pas de 0,5.', ['Fais-la glisser, ou utilise « Avancer » et « Reculer ».', 'Arrête-toi pour lire si la phrase est vraie.'], ['Sur une vraie route : casque et vitesse adaptée.']],
      ['bornes-km', 'Bornes kilométriques', 'Bornes', 'Pierres blanches et rouges, une par kilomètre ; la borne 0 est verte.', 'Graduer la route comme une droite graduée.', 'Une borne par nombre entier.', ['Lis la position de la moto entre deux bornes.', 'Plante un drapeau quand les deux membres sont égaux.']],
      ['balance-membres', 'Balance des deux membres', 'Balance', 'Balance de Roberval ; pour un produit, une tuile colorée la remplace.', 'Comparer le membre de gauche et celui de droite pour la valeur de x choisie.', 'Elle ne pèse que des nombres positifs.', ['À l’équilibre, les deux membres sont égaux.', 'Tuile verte : produit positif ', ' tuile rouge : produit négatif.']],
      ['tableau-signes', 'Tableau de signes', 'Tableau', 'Ardoise où s’écrivent le calcul, les signes et l’ensemble S.', 'Garder une trace de chaque intervalle essayé.', 'Il se remplit quand tous les drapeaux sont plantés.', ['Essaie un nombre dans chaque intervalle.', 'Décide enfin si les bornes conviennent.']],
    ],
  },
  {
    dossier: 'systeme',
    modele: 'commandes-marche',
    categorie: 'Systèmes d’équations',
    lignes: [
      ['commandes', 'Commandes du marché', 'Commandes', 'Deux plateaux de bouteilles de bissap et de mangues.', 'Montrer chaque équation avec de vrais objets : x bouteilles, y mangues.', 'Au plus 12 objets de chaque sorte par plateau.', ['Touche un plateau pour le choisir.', 'Multiplie, retranche ou partage la commande choisie.']],
      ['ardoises-prix', 'Ardoises des commandes', 'Ardoises', 'Une ardoise par commande, avec l’équation et le total.', 'Écrire l’équation qui correspond aux objets posés.', 'x et y sont des prix en francs CFA.', ['Lis l’équation après chaque opération.', 'Une seule lettre avec le coefficient 1 : le prix est trouvé.']],
      ['monnaie', 'Pièces de 50 F', 'Pièces', 'Piles de dix pièces de 50 F.', 'Montrer le total payé pour chaque commande.', 'Les totaux dépassant 6 000 F ne sont pas tous dessinés.', ['Compte les piles : une pile vaut 500 F.']],
      ['tableau-droites', 'Tableau des droites', 'Tableau', 'Tableau quadrillé : le prix d’une bouteille en abscisse, celui d’une mangue en ordonnée.', 'Représenter chaque commande par une droite.', 'De 0 à 1 000 F, par pas de 50 F.', ['Fais glisser le point.', 'Un point sur une droite convient à la commande de cette couleur.', 'Le point commun convient aux deux.']],
    ],
  },
  {
    dossier: 'demiplans',
    modele: 'jardin-contraintes',
    categorie: 'Inéquations à deux inconnues',
    lignes: [
      ['planches', 'Planches cultivées', 'Planches', 'Buttes de terre plantées de tomates ou d’oignons.', 'Montrer le couple (x ; y) avec de vraies cultures.', 'Dix planches au plus ; celles de trop apparaissent en rouge.', ['Règle x et y, ou déplace le point du tableau.', 'Essaie la plantation pour comparer avec les contraintes.']],
      ['bassin-eau', 'Bassin d’irrigation', 'Bassin', 'Bassin rond en ciment, contenance 24 m³.', 'Montrer l’eau qui reste chaque semaine.', 'Le niveau ne tient pas compte de l’évaporation.', ['Lis le niveau après chaque changement.', 'Étiquette rouge : il manque de l’eau.'], ['Un vrai bassin se couvre ou se clôture : risque de noyade.']],
      ['tableau-zones', 'Tableau des contraintes', 'Tableau', 'Quadrillage : tomates en abscisse, oignons en ordonnée.', 'Colorier les demi-plans et repérer la partie commune.', 'Seuls les points à coordonnées entières représentent une plantation.', ['Fais glisser le point.', 'Colorie le côté du point ou l’autre côté.', 'Décide si la frontière est comprise.']],
      ['ardoise-regles', 'Ardoise des contraintes', 'Ardoise', 'Ardoise où chaque phrase devient une inéquation.', 'Afficher le calcul pour le couple choisi.', 'Deux contraintes au plus à la fois.', ['Lis l’inéquation, puis le calcul.', 'Vert : vrai ', ' rouge : faux.']],
    ],
  },
  {
    dossier: 'calibre',
    modele: 'mangues-calibre',
    categorie: 'Statistique',
    lignes: [
      ['lot-mangues', 'Lot de mangues', 'Lot', 'Cagette de 40 mangues toutes différentes.', 'La population étudiée : chaque mangue est un individu.', 'Les masses sont inventées, de 200 g à 500 g.', ['Choisis le lot dans les réglages.', 'Pèse les mangues une à une ou toutes ensemble.']],
      ['balance-tri', 'Balance électronique de tri', 'Balance', 'Balance à plateau en acier et afficheur vert.', 'Mesurer la masse de chaque mangue en grammes.', 'Lecture au gramme près.', ['Pose une mangue.', 'Lis la masse, puis cherche la classe qui la contient.']],
      ['casier-classes', 'Casier des classes', 'Casier', 'Casier en bois dont chaque colonne correspond à une classe.', 'Construire un histogramme avec de vrais fruits.', 'Colonnes de même largeur pour une même amplitude.', ['Regarde quelle colonne monte le plus haut.', 'Change l’amplitude : les colonnes se regroupent.']],
      ['tableau-stat', 'Tableau statistique', 'Tableau', 'Tableau quadrillé : masse en abscisse, effectif en ordonnée.', 'Montrer l’histogramme ou le polygone des effectifs cumulés croissants.', 'Entre deux bornes, le polygone suppose une répartition régulière.', ['Choisis le graphique.', 'Sur les effectifs cumulés, fais glisser le point pour lire médiane et quartiles.']],
    ],
  },
  {
    dossier: 'chateau',
    modele: 'chateau-eau',
    categorie: 'Applications affines',
    lignes: [
      ['chateau-cuve', 'Château d’eau à cuve ouverte', 'Cuve', 'Réservoir cylindrique en béton de 60 m³, ouvert sur le devant, avec une règle graduée.', 'Montrer le volume d’eau à chaque instant : c’est l’image V(x).', 'Au-dessus de 60 m³, l’eau déborde ; à 0, plus rien ne coule.', ['Lis le volume sur la règle graduée.', 'Avance l’heure et regarde le niveau monter ou descendre.']],
      ['pompe-solaire', 'Pompe solaire du forage', 'Pompe', 'Pompe électrique alimentée par deux panneaux photovoltaïques.', 'Faire entrer l’eau : son débit s’ajoute au coefficient a.', 'Le débit est supposé constant ; en réalité, il suit l’ensoleillement.', ['Règle le débit en m³ par heure.', 'Compare-le au débit des robinets.']],
      ['borne-fontaine', 'Borne-fontaine à trois robinets', 'Fontaine', 'Muret peint avec trois robinets en laiton et leurs seaux.', 'Faire sortir l’eau : son débit se retranche du coefficient a.', 'Débit total des habitants, supposé constant pendant une étape.', ['Règle le débit des robinets.', 'Un débit plus grand que celui de la pompe vide la cuve.']],
      ['tableau-volume', 'Tableau du volume', 'Tableau', 'Tableau quadrillé : temps en abscisse, volume en ordonnée.', 'Représenter l’application x ↦ ax + b et les relevés.', 'Dans le mode mystère, la droite est cachée : seuls les relevés sont marqués.', ['Fais glisser le point jaune pour changer l’heure.', 'Fais un relevé pour marquer un point rouge.']],
    ],
  },
  {
    dossier: 'thales',
    modele: 'thales-terrain',
    categorie: 'Mesures de terrain',
    lignes: [
      ['jalon-thales', 'Jalon de 1,50 m', 'Jalon', 'Bâton droit rayé de rouge et de blanc, planté verticalement.', 'Servir de petit objet de hauteur connue, parallèle au tronc ou au mur.', 'Il doit rester bien vertical ; ici, il l’est toujours.', ['Fais-le glisser dans l’ombre de l’objet.', 'Arrête-toi quand les deux ombres finissent au même point.']],
      ['metre-ruban', 'Mètre ruban', 'Mètre', 'Long ruban jaune gradué, posé sur le sol.', 'Mesurer les distances OM et OA.', 'Précision de 5 cm environ sur un sol plat.', ['Tends-le depuis le point O.', 'Lis la distance au pied du jalon, puis au pied de l’objet.']],
      ['piquets-visee', 'Piquets de visée', 'Piquets', 'Piquets de bois à fanion plantés sur la rive.', 'Marquer les points B, O, D et E pour viser l’arbre A sur l’autre rive.', 'La visée suppose des angles droits en B et en D.', ['Règle OB et OD.', 'Déplace E jusqu’à ce que la visée passe par O et A.'], ['Reste à plus de deux mètres du bord de l’eau.']],
      ['etal-pliant', 'Étal pliant à crans', 'Étal', 'Plateau de bois posé sur deux pieds qui se croisent en O.', 'Vérifier la réciproque : deux rapports égaux donnent un plateau parallèle au sol.', 'Les longueurs sont en centimètres ; le bois ne plie pas.', ['Choisis un cran pour OC.', 'Observe si la mangue reste au milieu du plateau.'], ['Attention aux doigts quand on déplie un étal réel.']],
    ],
  },
  {
    dossier: 'inscrits',
    modele: 'angle-inscrit',
    categorie: 'Cercle et angles',
    lignes: [
      ['arene-lutte', 'Arène de lutte', 'Arène', 'Cercle de sable de 5 m de rayon, bordé de sacs, avec des gradins.', 'Fournir un cercle de centre O sur lequel on place des points.', 'Le bord est supposé parfaitement circulaire.', ['Repère le centre O.', 'Repère l’arc jaune : c’est l’arc intercepté.']],
      ['camera-bord', 'Caméra du bord', 'Caméra M', 'Caméra de reportage à bande orange, sur trépied.', 'Montrer l’angle inscrit AMB : son sommet est sur le cercle.', 'La caméra est assimilée à un point.', ['Fais-la glisser le long du cercle.', 'Éloigne-la ou rapproche-la du centre avec le curseur.']],
      ['camera-centre', 'Caméra du centre', 'Caméra O', 'Caméra de reportage à bande bleue, posée au centre de l’arène.', 'Montrer l’angle au centre AOB.', 'Son angle de vue peut dépasser 180° quand M est sur le petit arc.', ['Compare son angle à celui de la caméra du bord.']],
      ['fanions-arc', 'Fanions A et B', 'Fanions', 'Deux mâts avec un drapeau vert (A) et un drapeau rouge (B).', 'Marquer les extrémités de l’arc à cadrer.', 'Ils restent symétriques par rapport à l’axe de l’arène.', ['Règle l’arc AB avec le curseur.']],
    ],
  },
  {
    dossier: 'trigo',
    modele: 'trigonometrie-terrain',
    categorie: 'Mesures d’angles',
    lignes: [
      ['echelle-mur', 'Échelle contre le mur', 'Échelle', 'Échelle de bois de 3, 4, 5 ou 6 m, posée contre une maison à étage.', 'Former un triangle rectangle dont l’hypoténuse est l’échelle.', 'Le mur et le sol sont supposés plans et perpendiculaires.', ['Fais glisser le pied de l’échelle.', 'Change de longueur en gardant l’angle.'], ['Une échelle simple se pose entre 65° et 75° ', ' quelqu’un tient le pied.']],
      ['planche-trigo', 'Planche au bras de 1 m', 'Planche', 'Planche graduée avec un bras de laiton de 1 m, un fil à plomb et deux règles.', 'Lire directement le cosinus et le sinus d’un angle.', 'Lecture au centième sur les règles ; les étiquettes donnent le millième.', ['Fais tourner le bras.', 'Lis le cosinus en bas et le sinus à gauche.']],
      ['clinometre', 'Clinomètre sur trépied', 'Clinomètre', 'Tube de visée mobile devant un rapporteur, à 1,50 m du sol.', 'Mesurer l’angle entre l’horizontale et la visée d’un sommet.', 'Donne l’angle au dixième de degré.', ['Place-le à une distance connue du phare.', 'Lis l’angle de visée.'], ['Ne vise jamais le soleil.']],
      ['phare-cote', 'Phare', 'Phare', 'Tour de maçonnerie à bandes rouges et blanches, avec une galerie et une lanterne.', 'Servir d’objet inaccessible à mesurer, puis de poste d’observation.', 'Sa hauteur est choisie pour l’exercice.', ['Mesure sa hauteur depuis la plage.', 'Depuis la galerie, vise la pirogue.']],
    ],
  },
  {
    dossier: 'bougies',
    modele: 'cone-pyramide',
    categorie: 'Solides',
    lignes: [
      ['moule-pointu', 'Moule pointu', 'Moule pointu', 'Moule transparent en forme de cône ou de pyramide, tenu la pointe en bas.', 'Donner sa forme à la bougie et mesurer un volume de cire.', 'Son épaisseur est négligée.', ['Choisis une forme et des dimensions.', 'Verse son contenu dans le moule droit.'], ['La cire fondue brûle : un adulte la manipule.']],
      ['moule-droit', 'Moule droit', 'Moule droit', 'Cylindre ou prisme droit de même base et de même hauteur que le moule pointu.', 'Comparer les volumes.', 'Gradué seulement au tiers et aux deux tiers.', ['Compte les moules pointus versés.']],
      ['feuille-emballage', 'Feuille d’emballage', 'Emballage', 'Feuille cartonnée dorée, ajustée à la bougie.', 'Montrer le patron du solide.', 'Sans languettes de collage.', ['Déplie-la, puis calcule l’aire latérale.']],
      ['fil-chaud', 'Fil chaud', 'Fil chaud', 'Fil métallique chauffé, tendu entre deux poignées de bois.', 'Couper la cire parallèlement à la base.', 'La coupe est supposée parfaitement plane.', ['Règle sa hauteur, puis coupe.', 'Compare la pointe et le tronc.'], ['Un vrai fil chaud brûle : ne le touche jamais.']],
    ],
  },
  {
    dossier: 'drone',
    modele: 'vecteurs-deplacements',
    categorie: 'Déplacements',
    lignes: [
      ['drone-club', 'Drone du club', 'Drone', 'Drone à quatre hélices, avec une caméra et un petit colis.', 'Exécuter un déplacement, c’est-à-dire un vecteur.', 'Il vole à hauteur constante et sans correction du vent.', ['Prépare un déplacement, puis appuie sur « Voler ».'], ['Un vrai drone vole loin des personnes, avec un adulte.']],
      ['tablette-vol', 'Tablette de vol', 'Tablette', 'Tablette tenue par un élève, reliée au drone.', 'Préparer un déplacement : cases à droite ou à gauche, vers le haut ou vers le bas.', 'Les déplacements préparés sont des nombres entiers de cases.', ['Tire la pointe de la flèche en pointillés, ou utilise les curseurs.']],
      ['balises-sol', 'Balises', 'Balises', 'Disques de couleur posés sur le quadrillage.', 'Repérer le départ A et les points à atteindre.', 'Une case mesure 1 m.', ['Compte les cases d’une balise à l’autre.']],
      ['manche-air', 'Manche à air', 'Manche à air', 'Tube de tissu orange et blanc, monté sur un mât.', 'Montrer la direction et le sens du vent.', 'Elle ne donne pas la vitesse exacte du vent.', ['Lis le vecteur du vent, dessiné près du mât.']],
    ],
  },
  {
    dossier: 'fouilles',
    modele: 'reperage-plan',
    categorie: 'Repérage',
    lignes: [
      ['carroyage', 'Carroyage du chantier', 'Carroyage', 'Cordes tendues entre des piquets, une tous les 50 cm, avec deux axes de couleur.', 'Matérialiser un repère orthonormal (O, I, J).', 'Une unité du repère mesure 0,5 m.', ['Lis d’abord l’abscisse sur l’axe rouge, puis l’ordonnée sur l’axe bleu.']],
      ['carnet-fouille', 'Carnet de fouille', 'Carnet', 'Cahier quadrillé où les archéologues notent la position de chaque objet.', 'Donner des coordonnées, un vecteur ou un milieu.', 'Certaines positions se calculent.', ['Lis les cartes de mesure en mode « Fouiller ».']],
      ['truelle', 'Truelle d’archéologue', 'Truelle', 'Petite lame pointue avec un manche en bois.', 'Ouvrir un carré de fouille de 50 cm de côté.', 'Douze carrés au plus peuvent rester ouverts.', ['Place-la avec les curseurs ou en la faisant glisser, puis fouille.'], ['On ne fouille jamais un site sans archéologue.']],
      ['laser-chantier', 'Laser de chantier', 'Laser', 'Boîtier sur trépied qui projette une ligne rouge au sol.', 'Tracer la droite d’équation y = ax + b.', 'Il ne trace pas les droites verticales.', ['Règle a et b, puis allume.'], ['Ne regarde jamais le rayon en face.']],
      ['corde-piquet', 'Piquet et corde', 'Piquet', 'Un piquet planté au centre et une corde de longueur constante.', 'Tracer un cercle et comparer des distances.', 'La corde est supposée tendue et inextensible.', ['Place le piquet, puis tends la corde.']],
    ],
  },
  {
    dossier: 'pagne',
    modele: 'transformations-plan',
    categorie: 'Transformations',
    lignes: [
      ['pochoir', 'Pochoir', 'Pochoir', 'Feuille de plastique ambré, découpée en forme d’oiseau.', 'Imprimer le même motif à un autre endroit, dans un autre sens ou retourné.', 'Il ne se déforme pas.', ['Choisis une transformation, puis déplace-le.']],
      ['toile-coton', 'Toile de coton', 'Toile', 'Pagne blanc tendu sur une table et quadrillé à la craie.', 'Recevoir le motif et servir de repère.', 'Une case mesure 15 cm.', ['Lis les coordonnées sur les axes.']],
      ['regles-axes', 'Règles de laiton', 'Règles', 'Deux longues règles métalliques plates.', 'Servir d’axes de symétrie.', 'Le pochoir se retourne autour de la règle.', ['Règle l’écart ou l’angle entre les deux règles.']],
      ['broche-centre', 'Broche', 'Broche', 'Épingle solide à tête ronde.', 'Fixer le centre d’une rotation ou d’une symétrie centrale.', 'Elle ne bouge pas pendant le mouvement.', ['Fais-la glisser sur la toile ou utilise les curseurs.']],
      ['encre-textile', 'Encres textiles', 'Encre', 'Trois pots d’encre épaisse, une éponge et un pinceau.', 'Imprimer le motif à travers le pochoir.', 'L’encre ne coule pas sous le pochoir.', ['Elle passe automatiquement après chaque mouvement.'], ['Travaille dans un lieu aéré, avec des gants.']],
    ],
  },
];

export const EQUIPEMENTS_MATHS_3E = equiper('maths', GROUPES);
