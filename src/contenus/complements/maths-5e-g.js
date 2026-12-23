// Compléments des chapitres G1 à G9 de Maths 5e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu du chapitre (voir complements/index.js).
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_MATHS_5E_G = {
  'maths-5e:G1': {
    cours: [
      methode(5, `**Méthode au compas** pour construire le symétrique A′ de A par rapport à O :
- tracer la demi-droite [AO) et la prolonger au-delà de O ;
- pointer le compas en O, l'ouvrir jusqu'à A ;
- reporter cette ouverture de l'autre côté de O : on obtient A′ ;
- coder OA = OA′.

**Méthode sur quadrillage** : on compte le déplacement de A jusqu'à O (par exemple 3 carreaux à droite, 2 vers le bas), puis on refait **le même** déplacement à partir de O.

**Méthode pour rédiger une justification** : « A′ et B′ sont les symétriques de A et B par rapport à O. Or la symétrie centrale conserve les longueurs. Donc A′B′ = AB. »

**Erreurs fréquentes** :
- confondre avec la symétrie par rapport à une droite : ici la figure fait un demi-tour, elle n'est pas « vue dans un miroir » ;
- reporter la longueur à partir de A au lieu de O ;
- croire qu'un triangle équilatéral a un centre de symétrie parce qu'il est « régulier ».`),
    ],
    exemples: [
      {
        titre: 'Trouver le centre de symétrie',
        enonce: 'Dans un repère, A(1 ; 4) a pour symétrique A′(7 ; 2) par rapport à un point I. Quelles sont les coordonnées de I ?',
        etapes: [
          'I est le milieu de [AA′].',
          'De A à A′, on avance de 7 − 1 = 6 unités et on descend de 4 − 2 = 2 unités.',
          'I est à mi-chemin : 3 unités vers la droite et 1 unité vers le bas à partir de A.',
          'Abscisse : 1 + 3 = 4. Ordonnée : 4 − 1 = 3.',
        ],
        conclusion: 'Le centre de la symétrie est **I(4 ; 3)**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Laquelle de ces lettres majuscules a un centre de symétrie ?',
        reponse: { type: 'choix', options: ['A', 'E', 'S', 'T'], correct: 2 },
        corrige: ['On imagine chaque lettre après un demi-tour.', 'Le A, le E et le T changent d’aspect.', 'Le **S** se superpose à lui-même.'],
      },
      {
        niveau: 2,
        enonce: 'Le triangle A′B′C′ est le symétrique de ABC par rapport à O. L’aire de ABC est 13,5 cm². Quelle est l’aire de A′B′C′, en cm² ?',
        reponse: { type: 'nombre', valeur: 13.5, unite: 'cm²' },
        corrige: ['La symétrie centrale conserve les aires.', 'L’aire de A′B′C′ est aussi **13,5 cm²**.'],
      },
      {
        niveau: 2,
        enonce: 'Les droites (d) et (d′) sont symétriques par rapport à un point O qui n’est pas sur (d). Que peut-on dire de (d) et (d′) ?',
        reponse: { type: 'choix', options: ['Elles sont perpendiculaires', 'Elles sont sécantes en O', 'Elles sont parallèles', 'Elles sont confondues'], correct: 2 },
        corrige: ['Le symétrique d’une droite par rapport à un point est une droite parallèle.', 'Comme O n’est pas sur (d), les deux droites sont distinctes et **parallèles**.'],
      },
      {
        niveau: 3,
        enonce: 'O est un point du segment [AB] avec AB = 10 cm et OA = 3 cm. A′ est le symétrique de A par rapport à O. Combien mesure A′B, en cm ?',
        reponse: { type: 'nombre', valeur: 4, unite: 'cm' },
        indice: 'Fais la figure : où se trouve A′ sur le segment [AB] ?',
        corrige: ['O est le milieu de [AA′], donc AA′ = 2 × 3 = 6 cm.', 'A′ est sur [AB], à 6 cm de A.', 'A′B = 10 − 6 = **4 cm**.'],
      },
    ],
    questions: [
      { question: 'Quel est le symétrique d’une droite qui passe par le centre de la symétrie ?', reponse: 'C’est cette droite elle-même : chaque point a son symétrique sur la droite, de l’autre côté du centre.' },
      { question: 'Que se passe-t-il si l’on fait deux fois de suite la symétrie de centre O ?', reponse: 'On revient à la figure de départ : deux demi-tours font un tour complet.' },
    ],
    quiz: [
      { question: 'Le symétrique du point P(−5 ; 2) par rapport à l’origine est :', options: ['(5 ; 2)', '(−5 ; −2)', '(5 ; −2)', '(2 ; −5)'], correct: 2, explication: 'On prend les opposés des deux coordonnées.' },
      { question: 'La symétrie centrale de centre O correspond à :', options: ['un pliage', 'un demi-tour autour de O', 'un quart de tour autour de O', 'un glissement'], correct: 1, explication: 'La figure tourne de 180° autour de O.' },
    ],
  },
  'maths-5e:G2': {
    cours: [
      methode(5, `**Méthode pour calculer un angle** :
- repérer sur la figure la relation entre l'angle connu et l'angle cherché (opposés par le sommet, supplémentaires, alternes-internes, correspondants) ;
- vérifier les conditions : pour les alternes-internes et les correspondants, il faut des droites **parallèles** ;
- écrire la propriété, puis le calcul.

**Méthode pour prouver que deux droites sont parallèles** : trouver deux angles alternes-internes (ou correspondants) et montrer qu'ils ont la même mesure.

**Repérer les angles** : deux angles alternes-internes dessinent un **Z** ; deux angles correspondants dessinent un **F**.

**Erreurs fréquentes** :
- écrire que deux angles alternes-internes sont égaux sans savoir que les droites sont parallèles ;
- confondre complémentaires (90°) et supplémentaires (180°) ;
- croire que deux angles de même sommet et de même mesure sont toujours opposés par le sommet.`),
    ],
    exemples: [
      {
        titre: 'Enchaîner deux propriétés',
        enonce: 'Deux droites parallèles sont coupées par une sécante en I et J. En I, un angle mesure 115°. Calcule la mesure de l’angle aigu formé en J.',
        etapes: [
          'En I, l’angle voisin de celui de 115° est son supplémentaire : 180 − 115 = 65, soit 65°.',
          'Les droites sont parallèles : l’angle correspondant en J a la même mesure.',
          'L’angle aigu en J mesure donc 65°.',
        ],
        conclusion: 'L’angle aigu en J mesure **65°**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Deux angles adjacents forment un angle droit. L’un mesure 38°. Combien mesure l’autre, en degrés ?',
        reponse: { type: 'nombre', valeur: 52, unite: '°' },
        corrige: ['Ensemble, ils mesurent 90° : ils sont complémentaires.', '90 − 38 = **52°**.'],
      },
      {
        niveau: 2,
        enonce: 'Un angle mesure le double de son supplémentaire. Combien mesure cet angle, en degrés ?',
        reponse: { type: 'nombre', valeur: 120, unite: '°' },
        indice: 'Partage 180° en trois parts égales.',
        corrige: ['Le supplémentaire vaut une part, l’angle en vaut deux : cela fait trois parts pour 180°.', 'Une part : 180 : 3 = 60, soit 60°.', 'L’angle mesure 2 × 60 = **120°**.'],
      },
      {
        niveau: 2,
        enonce: 'Deux droites sont coupées par une sécante. Deux angles alternes-internes mesurent 83° et 83°. Que peut-on conclure ?',
        reponse: { type: 'choix', options: ['Les droites sont perpendiculaires', 'Les droites sont parallèles', 'On ne peut rien dire'], correct: 1 },
        corrige: ['Les deux angles alternes-internes ont la même mesure.', 'D’après la réciproque, les deux droites sont **parallèles**.'],
      },
      {
        niveau: 3,
        enonce: 'Deux droites sécantes en O forment quatre angles. La somme de deux angles opposés par le sommet est 146°. Combien mesure chacun des deux autres angles, en degrés ?',
        reponse: { type: 'nombre', valeur: 107, unite: '°' },
        corrige: ['Les deux angles opposés sont égaux : 146 : 2 = 73, soit 73°.', 'Un angle voisin est supplémentaire : 180 − 73 = 107.', 'Les deux autres angles mesurent **107°**.'],
      },
    ],
    questions: [
      { question: 'Deux angles supplémentaires peuvent-ils être tous les deux aigus ?', reponse: 'Non : deux angles aigus mesurent chacun moins de 90°, leur somme est inférieure à 180°.' },
      { question: 'Si la sécante est perpendiculaire à l’une de deux droites parallèles, que peut-on dire de l’autre ?', reponse: 'Elle lui est aussi perpendiculaire : les angles correspondants ont la même mesure, 90°.' },
    ],
    quiz: [
      { question: 'Le supplémentaire d’un angle droit mesure :', options: ['0°', '45°', '90°', '180°'], correct: 2, explication: '180 − 90 = 90.' },
      { question: 'Des angles alternes-internes sont situés :', options: ['du même côté de la sécante', 'entre les deux droites, de part et d’autre de la sécante', 'au même sommet', 'à l’extérieur des deux droites'], correct: 1, explication: '« Internes » : entre les deux droites ; « alternes » : de part et d’autre de la sécante.' },
    ],
  },
  'maths-5e:G3': {
    cours: [
      methode(5, `**Quelle propriété choisir pour prouver qu'un quadrilatère est un parallélogramme ?** On regarde ce que donne l'énoncé :
- des **milieux** ou une symétrie : on pense aux **diagonales** ;
- des **longueurs** : on pense aux côtés opposés ;
- des **droites parallèles** : on pense à la définition.

**Méthode au compas**, quand on connaît A, B et C : le point D est à la distance BC de A et à la distance AB de C. On trace deux arcs de cercle ; ils se coupent en D.

**Méthode pour l'aire** : on choisit un côté comme base, puis on mesure la hauteur **perpendiculairement** à ce côté.

**Erreurs fréquentes** :
- multiplier les deux côtés pour trouver l'aire : ce n'est vrai que pour un rectangle ;
- mal nommer la figure : dans ABCD, les diagonales sont [AC] et [BD] ;
- croire que les diagonales d'un parallélogramme ont toujours la même longueur.`),
    ],
    exemples: [
      {
        titre: 'Prouver avec les diagonales',
        enonce: 'I est le milieu de [MN]. Le point Q est le symétrique de P par rapport à I. Quelle est la nature du quadrilatère MPNQ ?',
        etapes: [
          'Q est le symétrique de P par rapport à I : donc I est le milieu de [PQ].',
          'I est aussi le milieu de [MN].',
          'Les diagonales [MN] et [PQ] du quadrilatère MPNQ ont le même milieu.',
          'Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme.',
        ],
        conclusion: 'MPNQ est un **parallélogramme** de centre I.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'ABCD est un parallélogramme avec AB = 9 cm et BC = 5,5 cm. Calcule son périmètre, en cm.',
        reponse: { type: 'nombre', valeur: 29, unite: 'cm' },
        corrige: ['P = 2 × (9 + 5,5) = 2 × 14,5 = 29.', 'Le périmètre est **29 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'Un parallélogramme a une aire de 42 cm² et un côté de 7 cm. Combien mesure la hauteur relative à ce côté, en cm ?',
        reponse: { type: 'nombre', valeur: 6, unite: 'cm' },
        corrige: ['Aire = base × hauteur, donc 42 = 7 × h.', 'h = 42 : 7 = **6 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'Dans un quadrilatère non croisé EFGH, (EF) est parallèle à (HG) et EF = HG = 4 cm. Quelle est sa nature ?',
        reponse: { type: 'choix', options: ['On ne peut rien dire', 'C’est un parallélogramme', 'C’est un losange', 'C’est un rectangle'], correct: 1 },
        corrige: ['Deux côtés opposés sont parallèles et de même longueur.', 'Cela suffit : EFGH est un **parallélogramme**.', 'On ne sait rien des angles ni des deux autres côtés.'],
      },
      {
        niveau: 3,
        enonce: 'ABCD est un parallélogramme. L’angle en A mesure 40° de plus que l’angle en B. Combien mesure l’angle en A, en degrés ?',
        reponse: { type: 'nombre', valeur: 110, unite: '°' },
        indice: 'Les angles en A et en B sont consécutifs.',
        corrige: ['Deux angles consécutifs sont supplémentaires : leur somme est 180°.', 'Si l’on enlève les 40° de plus, il reste deux angles égaux : 180 − 40 = 140 et 140 : 2 = 70.', 'L’angle en B mesure 70° et l’angle en A mesure 70 + 40 = **110°**.'],
      },
    ],
    questions: [
      { question: 'Un parallélogramme a-t-il des axes de symétrie ?', reponse: 'En général non : il a seulement un centre de symétrie. Il a des axes quand c’est un rectangle, un losange ou un carré.' },
      { question: 'Quand on déforme un parallélogramme articulé sans changer ses côtés, qu’est-ce qui change ?', reponse: 'Ses angles, sa hauteur et son aire changent. Son périmètre reste le même.' },
    ],
    quiz: [
      { question: 'L’aire d’un parallélogramme de base 12 cm et de hauteur 5 cm est :', options: ['17 cm²', '30 cm²', '34 cm²', '60 cm²'], correct: 3, explication: '12 × 5 = 60.' },
      { question: 'Dans un parallélogramme ABCD de centre O, BD = 9 cm. Alors OB =', options: ['9 cm', '4,5 cm', '18 cm', '3 cm'], correct: 1, explication: 'O est le milieu de [BD] : 9 : 2 = 4,5.' },
    ],
  },
  'maths-5e:G4': {
    cours: [
      methode(5, `**Peut-on construire le triangle ?** On compare le plus grand côté à la somme des deux autres. S'il est plus petit que cette somme, le triangle existe. Exemple : 5 cm, 6 cm et 12 cm ne donnent pas de triangle, car 5 + 6 = 11 et 11 < 12.

**Méthode pour les angles** : on ajoute les deux angles connus et on soustrait le total de 180°. Dans un triangle isocèle, les deux angles à la base sont égaux.

**Ne pas confondre les droites remarquables** :
- **médiatrice** : perpendiculaire à un côté en son **milieu** ; les trois se coupent au centre du cercle **circonscrit** ;
- **bissectrice** : partage un **angle** en deux angles égaux ; les trois se coupent au centre du cercle **inscrit** ;
- **hauteur** : passe par un **sommet** et est perpendiculaire au côté opposé ; elles se coupent à l'**orthocentre** ;
- **médiane** : passe par un sommet et par le milieu du côté opposé ; elles se coupent au **centre de gravité**.

**Erreurs fréquentes** :
- croire que la hauteur est toujours à l'intérieur du triangle (elle en sort quand un angle est obtus) ;
- oublier la perpendiculaire ou le milieu dans le codage de la médiatrice.`),
    ],
    exemples: [
      {
        titre: 'Un puits à égale distance de trois villages',
        enonce: 'Trois villages A, B et C forment un triangle. Où creuser un puits situé à la même distance des trois villages ?',
        etapes: [
          'Les points à égale distance de A et de B sont sur la médiatrice de [AB].',
          'Les points à égale distance de B et de C sont sur la médiatrice de [BC].',
          'Le point P où ces deux médiatrices se coupent vérifie PA = PB et PB = PC.',
          'P est donc à égale distance des trois villages.',
        ],
        conclusion: 'On creuse au point de concours des médiatrices : c’est le **centre du cercle circonscrit** au triangle ABC.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Avec lesquelles de ces longueurs peut-on construire un triangle ?',
        reponse: { type: 'choix', options: ['3 cm, 4 cm, 9 cm', '5 cm, 7 cm, 10 cm', '2 cm, 6 cm, 8,5 cm', '1 cm, 1 cm, 3 cm'], correct: 1 },
        corrige: ['On compare le plus grand côté à la somme des deux autres.', '5 + 7 = 12 et 12 > 10 : le triangle existe.', 'Dans les autres cas, le grand côté est trop long : 3 + 4 = 7 et 7 < 9, par exemple.', 'Réponse : **5 cm, 7 cm, 10 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'ABC est un triangle isocèle en A et l’angle ABC mesure 52°. Combien mesure l’angle BAC, en degrés ?',
        reponse: { type: 'nombre', valeur: 76, unite: '°' },
        corrige: ['Isocèle en A : les angles en B et en C sont égaux, 52° chacun.', '52 + 52 = 104.', '180 − 104 = **76°**.'],
      },
      {
        niveau: 2,
        enonce: 'Dans un triangle ABC, la droite qui passe par A et par le milieu de [BC] est :',
        reponse: { type: 'choix', options: ['une hauteur', 'une bissectrice', 'une médiatrice', 'une médiane'], correct: 3 },
        corrige: ['Elle passe par un sommet et par le milieu du côté opposé.', 'C’est une **médiane**.'],
      },
      {
        niveau: 3,
        enonce: 'Dans un triangle, le deuxième angle mesure le double du premier, et le troisième le triple du premier. Combien mesure le plus grand angle, en degrés ?',
        reponse: { type: 'nombre', valeur: 90, unite: '°' },
        indice: 'Compte les parts : 1 part, 2 parts et 3 parts.',
        corrige: ['Il y a 1 + 2 + 3 = 6 parts pour 180°.', 'Une part : 180 : 6 = 30, soit 30°.', 'Le plus grand angle : 3 × 30 = **90°**. Le triangle est rectangle.'],
      },
    ],
    questions: [
      { question: 'Dans quel triangle les médianes, hauteurs, médiatrices et bissectrices sont-elles confondues ?', reponse: 'Dans le triangle équilatéral : les quatre points de concours sont le même point.' },
      { question: 'Si un point M est sur le cercle de diamètre [AB], différent de A et de B, que sait-on du triangle AMB ?', reponse: 'Il est rectangle en M : le diamètre est son hypoténuse.' },
    ],
    quiz: [
      { question: 'Dans un triangle rectangle, les deux angles aigus sont :', options: ['égaux', 'supplémentaires', 'complémentaires', 'droits'], correct: 2, explication: 'Il reste 180 − 90 = 90 degrés à partager entre eux.' },
      { question: 'L’hypoténuse d’un triangle rectangle mesure 10 cm. Le rayon du cercle circonscrit est :', options: ['5 cm', '10 cm', '20 cm', '3,3 cm'], correct: 0, explication: 'L’hypoténuse est un diamètre : 10 : 2 = 5.' },
    ],
  },
  'maths-5e:G5': {
    cours: [
      methode(4, `**Méthode pour l'aire d'un trapèze** : on ajoute les deux bases, on multiplie par la hauteur, puis on divise par 2 : A = (B + b) × h : 2.

**Pourquoi cette formule ?** Deux trapèzes identiques, l'un retourné, forment un parallélogramme de base B + b et de hauteur h. Un trapèze en est la moitié.

**Méthode pour les angles** : les bases sont parallèles, donc les deux angles situés du **même côté** (sur une même jambe) sont supplémentaires.

**Méthode pour construire un trapèze isocèle** : on trace la grande base et sa médiatrice, qui sera l'axe de symétrie. On place un sommet de la petite base, puis son symétrique par rapport à l'axe.

**Erreurs fréquentes** :
- oublier de diviser par 2 ;
- prendre la longueur d'une jambe à la place de la hauteur ;
- croire que les bases sont toujours horizontales : ce sont les côtés parallèles, quelle que soit la position de la figure.`),
    ],
    exemples: [
      {
        titre: 'La section d’un canal d’irrigation',
        enonce: 'Un canal a une section en forme de trapèze isocèle : 3 m de large en haut, 1,8 m au fond et 1,5 m de profondeur. Quelle est l’aire de cette section ?',
        etapes: ['Les bases mesurent 3 m et 1,8 m, la hauteur 1,5 m.', 'Somme des bases : 3 + 1,8 = 4,8.', '4,8 × 1,5 = 7,2.', '7,2 : 2 = 3,6.'],
        conclusion: 'L’aire de la section est **3,6 m²**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Combien d’axes de symétrie a un trapèze isocèle (qui n’est pas un rectangle) ?',
        reponse: { type: 'nombre', valeur: 1 },
        corrige: ['La médiatrice commune des deux bases est son seul axe de symétrie.', 'Réponse : **1**.'],
      },
      {
        niveau: 2,
        enonce: 'Un trapèze a des bases de 9 cm et 5 cm et une hauteur de 6 cm. Calcule son aire, en cm².',
        reponse: { type: 'nombre', valeur: 42, unite: 'cm²' },
        corrige: ['9 + 5 = 14.', '14 × 6 = 84.', '84 : 2 = **42 cm²**.'],
      },
      {
        niveau: 2,
        enonce: 'ABCD est un trapèze rectangle en A et D, et l’angle ABC mesure 58°. Combien mesure l’angle BCD, en degrés ?',
        reponse: { type: 'nombre', valeur: 122, unite: '°' },
        indice: 'Les angles en B et en C sont sur la même jambe [BC].',
        corrige: ['Les bases [AB] et [DC] sont parallèles.', 'Les angles en B et en C sont supplémentaires : 180 − 58 = 122.', 'L’angle BCD mesure **122°**.'],
      },
      {
        niveau: 3,
        enonce: 'Un terrain en trapèze a une aire de 600 m² et une hauteur de 20 m. Sa grande base mesure 36 m. Combien mesure sa petite base, en mètres ?',
        reponse: { type: 'nombre', valeur: 24, unite: 'm' },
        indice: 'Double d’abord l’aire.',
        corrige: ['(B + b) × h = 2 × 600 = 1 200.', 'B + b = 1 200 : 20 = 60.', 'b = 60 − 36 = **24 m**.'],
      },
    ],
    questions: [
      { question: 'Un trapèze peut-il avoir exactement trois angles droits ?', reponse: 'Non : la somme des angles d’un quadrilatère est 360°, donc le quatrième serait droit aussi, et la figure serait un rectangle.' },
      { question: 'Que devient l’aire d’un trapèze si l’on double seulement sa hauteur ?', reponse: 'Elle double aussi : l’aire est proportionnelle à la hauteur quand les bases ne changent pas.' },
    ],
    quiz: [
      { question: 'Dans un trapèze isocèle, les angles d’une même base :', options: ['sont supplémentaires', 'ont la même mesure', 'sont droits', 'sont complémentaires'], correct: 1, explication: 'L’axe de symétrie échange ces deux angles.' },
      { question: 'Un trapèze a des bases de 7 cm et 3 cm et une hauteur de 4 cm. Son aire est :', options: ['14 cm²', '20 cm²', '40 cm²', '84 cm²'], correct: 1, explication: '7 + 3 = 10, puis 10 × 4 : 2 = 20.' },
    ],
  },
  'maths-5e:G6': {
    cours: [
      methode(4, `**Méthode pour prouver qu'une figure est un rectangle** :
- on part d'un **quadrilatère** : il faut montrer **trois angles droits** ;
- on part d'un **parallélogramme** : il suffit de montrer **un angle droit**, ou que les **diagonales ont la même longueur**.

**Sur un chantier** : pour vérifier qu'une fondation est bien rectangulaire, le maçon contrôle que les côtés opposés sont égaux, puis que les deux diagonales sont égales.

**Unités** : un périmètre s'exprime en cm ou en m, une aire en cm² ou en m². Avant de calculer, on met les deux dimensions dans la même unité. 1 m² = 10 000 cm².

**Erreurs fréquentes** :
- conclure « rectangle » parce que les diagonales sont égales, sans savoir que la figure est un parallélogramme (un trapèze isocèle a aussi des diagonales égales) ;
- dire que les diagonales d'un rectangle sont perpendiculaires : ce n'est vrai que pour un carré ;
- multiplier des mètres par des centimètres.`),
    ],
    exemples: [
      {
        titre: 'Clôturer un jardin',
        enonce: 'Un jardin rectangulaire a une aire de 180 m² et une largeur de 12 m. On le clôture en laissant un portail de 3 m. Quelle longueur de grillage faut-il ?',
        etapes: ['Longueur du jardin : 180 : 12 = 15, soit 15 m.', 'Périmètre : 2 × (15 + 12) = 54, soit 54 m.', 'On retire le portail : 54 − 3 = 51.'],
        conclusion: 'Il faut **51 m** de grillage.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'O est le centre du rectangle ABCD et OA = 6,5 cm. Combien mesure BD, en cm ?',
        reponse: { type: 'nombre', valeur: 13, unite: 'cm' },
        corrige: ['Les diagonales ont la même longueur et se coupent en leur milieu.', 'AC = 2 × 6,5 = 13 et BD = AC.', 'BD = **13 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'Combien de carreaux de 20 cm de côté faut-il pour couvrir une terrasse rectangulaire de 6 m sur 4 m ?',
        reponse: { type: 'nombre', valeur: 600 },
        indice: 'Convertis la terrasse en centimètres.',
        corrige: ['Dans la longueur : 600 : 20 = 30 carreaux.', 'Dans la largeur : 400 : 20 = 20 carreaux.', '30 × 20 = **600 carreaux**.'],
      },
      {
        niveau: 2,
        enonce: 'ABCD est un rectangle de centre O. L’angle OAB mesure 32°. Combien mesure l’angle AOB, en degrés ?',
        reponse: { type: 'nombre', valeur: 116, unite: '°' },
        indice: 'Quelle est la nature du triangle OAB ?',
        corrige: ['OA = OB : le triangle OAB est isocèle en O.', 'L’angle OBA mesure donc aussi 32°.', '180 − 2 × 32 = 180 − 64 = **116°**.'],
      },
      {
        niveau: 3,
        enonce: 'On augmente de 2 cm la longueur et la largeur d’un rectangle de 8 cm sur 5 cm. De combien de cm² son aire augmente-t-elle ?',
        reponse: { type: 'nombre', valeur: 30, unite: 'cm²' },
        corrige: ['Aire de départ : 8 × 5 = 40.', 'Nouvelle aire : 10 × 7 = 70.', '70 − 40 = **30 cm²**.'],
      },
    ],
    questions: [
      { question: 'Quels sont les axes de symétrie d’un rectangle qui n’est pas un carré ?', reponse: 'Les médiatrices de ses côtés. Il y en a deux. Les diagonales ne sont pas des axes de symétrie.' },
      { question: 'Deux rectangles de même périmètre ont-ils la même aire ?', reponse: 'Pas forcément : 6 cm sur 2 cm et 5 cm sur 3 cm ont tous les deux un périmètre de 16 cm, mais des aires de 12 cm² et 15 cm².' },
    ],
    quiz: [
      { question: 'Pour prouver qu’un parallélogramme est un rectangle, il suffit de montrer que :', options: ['ses côtés opposés sont égaux', 'il a un angle droit', 'ses diagonales se coupent en leur milieu', 'ses diagonales sont perpendiculaires'], correct: 1, explication: 'Un angle droit entraîne les trois autres dans un parallélogramme.' },
      { question: 'Un rectangle a une longueur de 1,2 m et une largeur de 50 cm. Son aire est :', options: ['60 cm²', '600 cm²', '0,6 m²', '6 m²'], correct: 2, explication: '50 cm = 0,5 m, et 1,2 × 0,5 = 0,6.' },
    ],
  },
  'maths-5e:G7': {
    cours: [
      methode(4, `**Méthode pour prouver qu'une figure est un losange** :
- on part d'un **quadrilatère** : montrer que ses **quatre côtés** ont la même longueur ;
- on part d'un **parallélogramme** : montrer que **deux côtés consécutifs** sont égaux, ou que les **diagonales sont perpendiculaires**.

**Méthode de construction au compas**, quand on connaît le côté c et la diagonale [AC] : deux arcs de rayon c, de centres A et C, se coupent en B et en D.

**Deux façons de calculer l'aire** :
- avec les diagonales : A = D × d : 2 ;
- comme pour tout parallélogramme : A = côté × hauteur.

**Erreurs fréquentes** :
- oublier de diviser par 2 avec les diagonales ;
- croire que les diagonales d'un losange ont la même longueur ;
- conclure « losange » parce que les diagonales sont perpendiculaires, sans vérifier qu'elles se coupent en leur milieu (c'est le cas du cerf-volant).`),
    ],
    exemples: [
      {
        titre: 'Un motif de tissu',
        enonce: 'Un motif de tissu est un losange de diagonales 16 cm et 9 cm. Un pagne en porte 25. Quelle aire les motifs couvrent-ils ?',
        etapes: ['Aire d’un losange : 16 × 9 : 2.', '16 × 9 = 144, puis 144 : 2 = 72, soit 72 cm².', 'Pour 25 motifs : 25 × 72 = 1 800.'],
        conclusion: 'Les motifs couvrent **1 800 cm²**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Combien d’axes de symétrie a un losange qui n’est pas un carré ?',
        reponse: { type: 'nombre', valeur: 2 },
        corrige: ['Ses deux diagonales sont des axes de symétrie.', 'Réponse : **2**.'],
      },
      {
        niveau: 2,
        enonce: 'ABCD est un losange et l’angle BAD mesure 64°. Combien mesure l’angle BAC, en degrés ?',
        reponse: { type: 'nombre', valeur: 32, unite: '°' },
        corrige: ['La diagonale [AC] est un axe de symétrie : elle partage l’angle BAD en deux angles égaux.', '64 : 2 = **32°**.'],
      },
      {
        niveau: 2,
        enonce: 'Un losange a une aire de 30 cm² et une diagonale de 12 cm. Combien mesure l’autre diagonale, en cm ?',
        reponse: { type: 'nombre', valeur: 5, unite: 'cm' },
        corrige: ['D × d = 2 × 30 = 60.', 'd = 60 : 12 = **5 cm**.'],
      },
      {
        niveau: 3,
        enonce: 'ABCD est un losange de côté 6 cm et l’angle BAD mesure 60°. Combien mesure la diagonale [BD], en cm ?',
        reponse: { type: 'nombre', valeur: 6, unite: 'cm' },
        indice: 'Étudie le triangle ABD.',
        corrige: ['AB = AD = 6 cm : le triangle ABD est isocèle en A.', 'Ses angles à la base mesurent (180 − 60) : 2 = 60 degrés.', 'Ses trois angles mesurent 60° : ABD est équilatéral.', 'BD = **6 cm**.'],
      },
    ],
    questions: [
      { question: 'Un losange est-il toujours un parallélogramme ?', reponse: 'Oui : ses côtés opposés ont la même longueur deux à deux, donc c’est un parallélogramme. Il en a toutes les propriétés.' },
      { question: 'Les quatre triangles formés par les diagonales d’un losange sont-ils superposables ?', reponse: 'Oui. Ils sont rectangles au centre, et les axes de symétrie les échangent.' },
    ],
    quiz: [
      { question: 'Deux arcs de même rayon, de centres A et C, se coupent en B et D. Le quadrilatère ABCD est :', options: ['un rectangle', 'un losange', 'un trapèze', 'on ne peut pas savoir'], correct: 1, explication: 'AB, CB, CD et AD sont tous égaux au rayon.' },
      { question: 'L’angle obtus d’un losange mesure 130°. Son angle aigu mesure :', options: ['25°', '40°', '50°', '65°'], correct: 2, explication: 'Deux angles consécutifs sont supplémentaires : 180 − 130 = 50.' },
    ],
  },
  'maths-5e:G8': {
    cours: [
      methode(4, `**Un carré est à la fois un rectangle et un losange.** Pour prouver qu'une figure est un carré, on montre donc deux choses :
- c'est un **rectangle**… et deux côtés consécutifs sont égaux (ou les diagonales sont perpendiculaires) ;
- ou c'est un **losange**… et il a un angle droit (ou des diagonales de même longueur).

**Méthode de construction avec la diagonale** : on trace [AC], sa médiatrice, et son milieu O. Sur la médiatrice, on place B et D à la distance OA de O.

**Ranger les quadrilatères** : tous les carrés sont des rectangles, tous les rectangles sont des parallélogrammes. L'inverse est faux.

**Calculs** : P = 4 × c et A = c². On peut aussi calculer l'aire avec la diagonale d, car un carré est un losange : A = d × d : 2.

**Erreurs fréquentes** :
- confondre c² avec 2 × c ;
- croire que l'aire double quand le côté double : elle est multipliée par 4 ;
- conclure « carré » avec seulement quatre côtés égaux.`),
    ],
    exemples: [
      {
        titre: 'Aire avec la diagonale',
        enonce: 'Un foulard carré a une diagonale de 80 cm. Quelle est son aire ?',
        etapes: ['Un carré est un losange dont les deux diagonales mesurent 80 cm.', 'Aire : 80 × 80 : 2.', '80 × 80 = 6 400, puis 6 400 : 2 = 3 200.'],
        conclusion: 'L’aire du foulard est **3 200 cm²**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule l’aire d’un carré de 1,5 m de côté, en m².',
        reponse: { type: 'nombre', valeur: 2.25, unite: 'm²' },
        corrige: ['A = 1,5² = 1,5 × 1,5 = 2,25.', 'L’aire est **2,25 m²**.'],
      },
      {
        niveau: 2,
        enonce: 'Laquelle de ces phrases est vraie ?',
        reponse: { type: 'choix', options: ['Tout rectangle est un carré', 'Tout losange est un carré', 'Tout carré est un losange', 'Tout parallélogramme est un carré'], correct: 2 },
        corrige: ['Un carré a quatre côtés de même longueur : c’est un losange.', 'Les autres phrases sont fausses : il manque une condition.', 'Réponse : **tout carré est un losange**.'],
      },
      {
        niveau: 2,
        enonce: 'Le côté d’un carré est multiplié par 3. Par combien son aire est-elle multipliée ?',
        reponse: { type: 'nombre', valeur: 9 },
        corrige: ['Prenons un carré de côté 2 cm : son aire est 4 cm².', 'Avec un côté de 6 cm, l’aire est 36 cm².', '36 : 4 = 9 : l’aire est multipliée par **9**, c’est-à-dire par 3².'],
      },
      {
        niveau: 3,
        enonce: 'On entoure un champ carré avec 3 rangs de fil de fer. Il faut 720 m de fil. Quelle est l’aire du champ, en m² ?',
        reponse: { type: 'nombre', valeur: 3600, unite: 'm²' },
        corrige: ['Un tour mesure 720 : 3 = 240 m.', 'Le côté mesure 240 : 4 = 60 m.', 'L’aire est 60 × 60 = **3 600 m²**.'],
      },
    ],
    questions: [
      { question: 'Un quadrilatère qui a quatre angles droits est-il un carré ?', reponse: 'C’est un rectangle. C’est un carré seulement si deux côtés consécutifs ont la même longueur.' },
      { question: 'Quels triangles obtient-on en traçant une diagonale d’un carré ?', reponse: 'Deux triangles rectangles isocèles, avec deux angles de 45° chacun.' },
    ],
    quiz: [
      { question: 'Un rectangle dont les diagonales sont perpendiculaires est :', options: ['un trapèze', 'un losange qui n’est pas un carré', 'un carré', 'un rectangle quelconque'], correct: 2, explication: 'C’est un rectangle et un losange à la fois.' },
      { question: 'Un carré a une aire de 49 cm². Son périmètre est :', options: ['7 cm', '14 cm', '28 cm', '196 cm'], correct: 2, explication: '7 × 7 = 49, donc le côté mesure 7 cm, et 4 × 7 = 28.' },
    ],
  },
  'maths-5e:G9': {
    cours: [
      methode(5, `**Reconnaître un prisme droit** : deux faces **parallèles et superposables** (les bases), et des faces latérales qui sont toutes des **rectangles**. Le prisme peut être posé sur une face latérale : les bases ne sont pas toujours en bas.

**Compter les éléments** d'un prisme dont la base a n côtés : n + 2 faces, 2 × n sommets, 3 × n arêtes.

**Méthode pour le volume** :
- trouver la forme de la **base** et calculer son **aire** ;
- mesurer la **hauteur**, c'est-à-dire la distance entre les deux bases ;
- multiplier : V = aire de la base × hauteur.

**Méthode pour l'aire totale** : aire latérale (périmètre de la base × hauteur) + les **deux** bases.

**Unités** : 1 dm³ = 1 L et 1 m³ = 1 000 L.

**Erreurs fréquentes** :
- confondre la hauteur du triangle de base et la hauteur du prisme ;
- oublier l'une des deux bases dans l'aire totale ;
- dessiner toutes les arêtes en trait plein : les arêtes cachées sont en pointillés.`),
    ],
    exemples: [
      {
        titre: 'Le volume d’un grenier',
        enonce: 'Un grenier a la forme d’un prisme droit couché. Sa base est un triangle de 4 m de base et 2,5 m de hauteur, et le grenier est long de 6 m. Quel est son volume ?',
        etapes: ['Aire du triangle : 4 × 2,5 : 2 = 5, soit 5 m².', 'La hauteur du prisme est la longueur du grenier : 6 m.', 'Volume : 5 × 6 = 30.'],
        conclusion: 'Le volume du grenier est **30 m³**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Combien de sommets a un prisme droit dont la base est un pentagone (5 côtés) ?',
        reponse: { type: 'nombre', valeur: 10 },
        corrige: ['Chaque base a 5 sommets, et il y a deux bases.', '2 × 5 = **10 sommets**.'],
      },
      {
        niveau: 2,
        enonce: 'Un prisme droit a une base triangulaire rectangle dont les côtés de l’angle droit mesurent 3 cm et 4 cm. Sa hauteur est 9 cm. Calcule son volume, en cm³.',
        reponse: { type: 'nombre', valeur: 54, unite: 'cm³' },
        corrige: ['Aire de la base : 3 × 4 : 2 = 6, soit 6 cm².', 'Volume : 6 × 9 = **54 cm³**.'],
      },
      {
        niveau: 2,
        enonce: 'Un pavé droit mesure 5 cm sur 4 cm sur 3 cm. Calcule son aire totale, en cm².',
        reponse: { type: 'nombre', valeur: 94, unite: 'cm²' },
        indice: 'Il y a trois sortes de faces, chacune deux fois.',
        corrige: ['Les trois faces différentes : 5 × 4 = 20, 5 × 3 = 15 et 4 × 3 = 12.', '20 + 15 + 12 = 47.', 'Chaque face existe deux fois : 2 × 47 = **94 cm²**.'],
      },
      {
        niveau: 3,
        enonce: 'Un abreuvoir a la forme d’un prisme droit dont la base a une aire de 0,3 m². Il est long de 2 m. Combien de litres d’eau contient-il quand il est plein ?',
        reponse: { type: 'nombre', valeur: 600, unite: 'L' },
        corrige: ['Volume : 0,3 × 2 = 0,6, soit 0,6 m³.', '1 m³ vaut 1 000 L : 0,6 × 1 000 = 600.', 'L’abreuvoir contient **600 L**.'],
      },
    ],
    questions: [
      { question: 'Deux prismes de même volume ont-ils forcément la même forme ?', reponse: 'Non : une base de 10 cm² avec une hauteur de 6 cm et une base de 20 cm² avec une hauteur de 3 cm donnent tous les deux 60 cm³.' },
      { question: 'Dans un prisme droit, que peut-on dire d’une arête latérale et d’une arête de la base qui se coupent ?', reponse: 'Elles sont perpendiculaires, car la face latérale est un rectangle.' },
    ],
    quiz: [
      { question: 'Un prisme droit a 12 arêtes. Sa base a :', options: ['3 côtés', '4 côtés', '6 côtés', '12 côtés'], correct: 1, explication: 'Le nombre d’arêtes est 3 × n, et 3 × 4 = 12.' },
      { question: 'La base d’un prisme droit a un périmètre de 14 cm et le prisme a une hauteur de 5 cm. Son aire latérale est :', options: ['19 cm²', '35 cm²', '70 cm²', '140 cm²'], correct: 2, explication: '14 × 5 = 70.' },
    ],
  },
};

export default COMPLEMENTS_MATHS_5E_G;
