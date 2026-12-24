// Compléments des chapitres G1 à G8 de Maths 4e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu du chapitre (voir complements/index.js).
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_MATHS_4E_G = {
  'maths-4e:G1': {
    cours: [
      methode(5, `**Méthode pour savoir si un triangle est constructible** : comparer le plus **grand** côté à la somme des deux autres. S'il est strictement plus petit, le triangle existe ; s'il est égal, les trois points sont alignés ; s'il est plus grand, la construction est impossible.

**Méthode pour mesurer la distance d'un point à une droite** : poser un côté de l'angle droit de l'équerre sur la droite, la faire glisser jusqu'au point, tracer la perpendiculaire, marquer son pied H, puis mesurer MH.

**Méthode pour étudier une droite et un cercle** : on calcule la distance d du centre à la droite et on la compare au rayon r :
- d < r : la droite est sécante, elle a deux points communs avec le cercle ;
- d = r : la droite est tangente, elle a un seul point commun ;
- d > r : la droite est extérieure au cercle.

**Erreurs fréquentes** :
- comparer un petit côté à la somme des deux autres : c'est toujours le plus grand qu'il faut tester ;
- mesurer la distance en biais, sans équerre ;
- confondre le diamètre et le rayon avant de comparer ;
- confondre médiatrice (égale distance de deux **points**) et bissectrice (égale distance de deux **côtés**).`),
    ],
    exemples: [
      {
        titre: 'Le piquet de la chèvre',
        enonce: 'Une chèvre est attachée à un piquet par une corde de 6 m. Un champ de mil commence à une clôture rectiligne située à 4,5 m du piquet. La chèvre peut-elle atteindre le champ si la clôture est tombée ? De combien faut-il raccourcir la corde pour l’en empêcher ?',
        etapes: [
          'La zone atteinte est un disque de rayon r = 6 m autour du piquet.',
          'La distance du piquet à la clôture est d = 4,5 m, mesurée sur la perpendiculaire.',
          'Comme 4,5 < 6, la droite coupe le cercle : une partie du champ est accessible.',
          'Il faut une corde plus courte que 4,5 m : 6 − 4,5 = 1,5.',
        ],
        conclusion: 'La chèvre atteint le champ. Il faut raccourcir la corde **de plus de 1,5 m**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'AB = 5 cm, BC = 8 cm et AC = 13 cm. Que peut-on dire des points A, B et C ?',
        reponse: { type: 'choix', options: ['Ils forment un triangle', 'Ils sont alignés', 'Ils n’existent pas', 'Ils sont sur un même cercle de centre B'], correct: 1 },
        corrige: ['5 + 8 = 13 : le plus grand côté est égal à la somme des deux autres.', 'B est sur le segment [AC] : les points sont **alignés**.'],
      },
      {
        niveau: 2,
        enonce: 'Un triangle isocèle a deux côtés de 4 cm et 9 cm. Quel est son périmètre, en cm ?',
        reponse: { type: 'nombre', valeur: 22, unite: 'cm' },
        indice: 'Teste les deux possibilités pour le troisième côté.',
        corrige: ['Avec 4, 4 et 9 : 4 + 4 = 8, plus petit que 9. Ce triangle est impossible.', 'Avec 9, 9 et 4 : c’est possible.', 'Le périmètre est 9 + 9 + 4 = **22 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'Un cercle a un diamètre de 9 cm. À quelle distance de son centre, en cm, se trouve une droite tangente ?',
        reponse: { type: 'nombre', valeur: 4.5, unite: 'cm' },
        corrige: ['La distance du centre à une tangente est égale au rayon.', '9 : 2 = **4,5 cm**.'],
      },
      {
        niveau: 3,
        enonce: 'Dans un triangle, deux côtés mesurent 5 m et 12 m. Combien de longueurs entières, en mètres, sont possibles pour le troisième côté ?',
        reponse: { type: 'nombre', valeur: 9 },
        corrige: ['Le troisième côté est plus petit que 5 + 12 = 17 et plus grand que 12 − 5 = 7.', 'Les entiers possibles vont de 8 à 16.', '16 − 8 + 1 = **9** longueurs.'],
      },
    ],
    questions: [
      { question: 'Pourquoi le plus court chemin entre deux villages est-il la ligne droite ?', reponse: 'C’est l’inégalité triangulaire : tout détour par un troisième point donne une longueur plus grande ou égale.' },
      { question: 'Comment construire la tangente à un cercle en un point T ?', reponse: 'On trace le rayon [OT], puis la perpendiculaire à (OT) passant par T.' },
    ],
    quiz: [
      { question: 'Tous les points à égale distance de deux points A et B sont sur :', options: ['la bissectrice de l’angle A', 'la médiatrice de [AB]', 'le cercle de diamètre [AB]', 'la droite (AB)'], correct: 1, explication: 'C’est la propriété de la médiatrice.' },
      { question: 'Une droite passe à 2 cm du centre d’un cercle de rayon 3 cm. Elle a avec ce cercle :', options: ['aucun point commun', 'un point commun', 'deux points communs', 'trois points communs'], correct: 2, explication: '2 < 3 : la droite est sécante.' },
    ],
  },
  'maths-4e:G2': {
    cours: [
      methode(5, `**Quel énoncé utiliser ?**
- on connaît **deux milieux** : la propriété directe donne une parallèle et une longueur moitié ;
- on connaît **un milieu et une parallèle** : la réciproque donne le deuxième milieu.

**Méthode pour rédiger**, en trois temps :
- « Dans le triangle … , je sais que … » : les données utiles, avec le nom du triangle ;
- « Or, … » : la propriété, écrite en entier ;
- « Donc … » : la conclusion demandée.

**Méthode pour une figure compliquée** : repasser en couleur un seul triangle, celui qui contient les deux milieux. Une diagonale d'un quadrilatère crée souvent le bon triangle.

**Erreurs fréquentes** :
- oublier de nommer le triangle dans lequel on travaille ;
- prendre le milieu d'un segment qui n'est pas un côté du triangle ;
- écrire que le segment des milieux est le double du troisième côté : c'est la **moitié** ;
- utiliser la propriété directe pour prouver qu'un point est un milieu.`),
    ],
    exemples: [
      {
        titre: 'La charpente d’une case',
        enonce: 'Une charpente a la forme d’un triangle SAB avec AB = 6,4 m. Un charpentier fixe une traverse [MN], M milieu de [SA] et N milieu de [SB]. Calcule la longueur de la traverse et dis si elle est horizontale quand [AB] l’est.',
        etapes: [
          'Dans le triangle SAB, M est le milieu de [SA] et N celui de [SB].',
          'Or, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté : (MN) est parallèle à (AB).',
          'De plus, le segment des milieux mesure la moitié du troisième côté : 6,4 : 2 = 3,2.',
        ],
        conclusion: 'La traverse mesure **3,2 m** et elle est horizontale, comme [AB].',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Dans un triangle, le segment qui joint les milieux de deux côtés mesure 4,6 cm. Combien mesure le troisième côté, en cm ?',
        reponse: { type: 'nombre', valeur: 9.2, unite: 'cm' },
        corrige: ['Le troisième côté est le double du segment des milieux.', '2 × 4,6 = **9,2 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'ABCD est un rectangle de centre O, avec AB = 9 cm. I est le milieu de [BC]. Combien mesure OI, en cm ?',
        reponse: { type: 'nombre', valeur: 4.5, unite: 'cm' },
        indice: 'Place-toi dans le triangle ABC.',
        corrige: ['O est le milieu de [AC] et I celui de [BC], dans le triangle ABC.', 'OI est la moitié de AB : 9 : 2 = **4,5 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'On sait que I est le milieu de [AB] et que (IJ) est parallèle à (BC), avec J sur [AC]. Pour conclure que J est le milieu de [AC], on utilise :',
        reponse: { type: 'choix', options: ['la propriété directe de la droite des milieux', 'sa réciproque', 'le théorème de Pythagore', 'l’inégalité triangulaire'], correct: 1 },
        corrige: ['On connaît un milieu et une parallèle, et on cherche un milieu.', 'C’est **la réciproque**.'],
      },
      {
        niveau: 3,
        enonce: 'ABCD est un quadrilatère dont les diagonales mesurent AC = 10 cm et BD = 14 cm. I, J, K et L sont les milieux des côtés [AB], [BC], [CD] et [DA]. Quel est le périmètre de IJKL, en cm ?',
        reponse: { type: 'nombre', valeur: 24, unite: 'cm' },
        corrige: ['Dans ABC et ACD : IJ et KL mesurent la moitié de AC, soit 5 cm.', 'Dans BCD et ABD : JK et LI mesurent la moitié de BD, soit 7 cm.', '5 + 7 + 5 + 7 = **24 cm**.'],
      },
    ],
    questions: [
      { question: 'Que forment les trois segments qui joignent les milieux des côtés d’un triangle ?', reponse: 'Un petit triangle dont les côtés sont deux fois plus courts. Le grand triangle est partagé en quatre triangles superposables.' },
      { question: 'Comment utiliser la droite des milieux pour mesurer une distance que l’on ne peut pas atteindre ?', reponse: 'On choisit un point S d’où l’on voit les deux extrémités, on marque les milieux des deux côtés accessibles, on mesure le segment des milieux et on double.' },
    ],
    quiz: [
      { question: 'Le périmètre du triangle des milieux est égal :', options: ['au périmètre du grand triangle', 'à la moitié du périmètre du grand triangle', 'au quart', 'au double'], correct: 1, explication: 'Chaque côté est divisé par deux.' },
      { question: 'L’aire du triangle des milieux est égale :', options: ['à la moitié de l’aire du grand triangle', 'au tiers', 'au quart', 'à la même aire'], correct: 2, explication: 'Le grand triangle contient quatre petits triangles superposables.' },
    ],
  },
  'maths-4e:G3': {
    cours: [
      methode(5, `**Méthode pour choisir la bonne droite** : lire ce que l'on cherche.
- Un point à égale distance des trois **sommets** : les **médiatrices** (cercle circonscrit).
- Un point à égale distance des trois **côtés** : les **bissectrices** (cercle inscrit).
- Le point d'équilibre d'une plaque : les **médianes** (centre de gravité).
- Des angles droits issus des sommets : les **hauteurs** (orthocentre).

**Méthode de construction** : deux droites suffisent pour trouver le point ; la troisième sert à **contrôler** la précision du tracé.

**Méthode pour utiliser le centre de gravité** : G partage la médiane en trois parts égales, deux du côté du sommet et une du côté du milieu. On calcule donc avec les deux tiers et le tiers de la médiane.

**Erreurs fréquentes** :
- faire passer une médiatrice par un sommet : en général, elle n'y passe pas ;
- confondre hauteur (angle droit) et médiane (milieu) ;
- prendre AG égal au tiers de la médiane ;
- oublier de prolonger un côté pour tracer une hauteur quand un angle est obtus.`),
    ],
    exemples: [
      {
        titre: 'Le forage des trois villages',
        enonce: 'Trois villages A, B et C forment un triangle rectangle en A avec BC = 7 km. On veut un forage à égale distance des trois villages. Où le placer et à quelle distance de chacun ?',
        etapes: [
          'Un point à égale distance des trois sommets est le centre du cercle circonscrit.',
          'Le triangle est rectangle en A : ce centre est le milieu de l’hypoténuse [BC].',
          'Le rayon est la moitié de BC : 7 : 2 = 3,5.',
        ],
        conclusion: 'Le forage est au **milieu de [BC]**, à **3,5 km** de chaque village.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Une médiane d’un triangle mesure 12 cm. À quelle distance du sommet, en cm, se trouve le centre de gravité ?',
        reponse: { type: 'nombre', valeur: 8, unite: 'cm' },
        corrige: ['Le centre de gravité est aux deux tiers de la médiane à partir du sommet.', '12 : 3 = 4, puis 2 × 4 = **8 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'ABC est un triangle rectangle en A. Où se trouve son orthocentre ?',
        reponse: { type: 'choix', options: ['Au milieu de [BC]', 'Au point A', 'À l’extérieur du triangle', 'Au centre du cercle inscrit'], correct: 1 },
        corrige: ['(AB) et (AC) sont deux hauteurs : chacune est perpendiculaire à l’autre côté de l’angle droit.', 'Elles se coupent **au point A**.'],
      },
      {
        niveau: 2,
        enonce: 'ABC est isocèle en A. La médiane issue de A est aussi :',
        reponse: { type: 'choix', options: ['seulement une hauteur', 'une hauteur, une bissectrice et la médiatrice de [BC]', 'le diamètre du cercle inscrit', 'aucune autre droite remarquable'], correct: 1 },
        corrige: ['Le triangle isocèle a un axe de symétrie qui passe par A et par le milieu de [BC].', 'Cette droite est à la fois **hauteur, bissectrice et médiatrice**.'],
      },
      {
        niveau: 3,
        enonce: 'I est le centre du cercle inscrit dans un triangle de périmètre 24 cm, et le rayon de ce cercle est 2 cm. Quelle est l’aire du triangle, en cm² ?',
        reponse: { type: 'nombre', valeur: 24, unite: 'cm²' },
        indice: 'Découpe le triangle en trois triangles de sommet I : ils ont tous la même hauteur.',
        corrige: ['Les triangles IAB, IBC et ICA ont pour hauteur le rayon, 2 cm.', 'Leur aire totale est la moitié de : périmètre × 2.', '24 × 2 : 2 = **24 cm²**.'],
      },
    ],
    questions: [
      { question: 'Pourquoi une plaque triangulaire tient-elle en équilibre sur le centre de gravité ?', reponse: 'Chaque médiane partage la plaque en deux triangles de même aire, donc de même masse. Le point commun aux trois médianes est le point d’équilibre.' },
      { question: 'Le centre du cercle inscrit peut-il être à l’extérieur du triangle ?', reponse: 'Non : il est sur les trois bissectrices, qui sont à l’intérieur des angles du triangle.' },
    ],
    quiz: [
      { question: 'Pour découper le plus grand disque possible dans une chute de tissu triangulaire, on trace :', options: ['les médiatrices', 'les bissectrices', 'les médianes', 'les hauteurs'], correct: 1, explication: 'Le plus grand disque est limité par le cercle inscrit, dont le centre est sur les bissectrices.' },
      { question: 'Si le centre du cercle circonscrit est à l’extérieur du triangle, alors le triangle :', options: ['est rectangle', 'est équilatéral', 'a un angle obtus', 'est isocèle'], correct: 2, explication: 'Il est à l’intérieur si les trois angles sont aigus, sur l’hypoténuse si le triangle est rectangle.' },
    ],
  },
  'maths-4e:G4': {
    cours: [
      methode(6, `**Méthode pour calculer une longueur** :
- vérifier que le triangle est rectangle et dire **en quel sommet** ;
- repérer l'hypoténuse, en face de l'angle droit ;
- écrire l'égalité de Pythagore avec les lettres, puis avec les nombres ;
- **ajouter** les carrés si l'on cherche l'hypoténuse, **soustraire** si l'on cherche un côté de l'angle droit ;
- prendre la racine carrée, puis arrondir et mettre l'unité.

**Méthode pour savoir si un triangle est rectangle** : calculer d'un côté le carré du **plus grand** côté, de l'autre la somme des carrés des deux autres. Si les deux résultats sont égaux, le triangle est rectangle (réciproque). S'ils sont différents, il ne l'est pas.

**Contrôle rapide** : l'hypoténuse est plus longue que chacun des autres côtés, mais plus courte que leur somme.

**Erreurs fréquentes** :
- doubler au lieu de mettre au carré : 5² = 25, et non 10 ;
- oublier la racine carrée à la fin ;
- ajouter les longueurs avant de mettre au carré ;
- calculer les deux carrés dans une même égalité supposée vraie quand on teste la réciproque.`),
    ],
    exemples: [
      {
        titre: 'La diagonale d’un écran',
        enonce: 'Un tableau numérique mesure 160 cm de large et 120 cm de haut. Calcule sa diagonale.',
        etapes: [
          'Le tableau est un rectangle : la diagonale est l’hypoténuse d’un triangle rectangle de côtés 160 cm et 120 cm.',
          'D’après le théorème de Pythagore : d² = 160² + 120².',
          '25 600 + 14 400 = 40 000.',
          'La racine carrée de 40 000 est 200, car 200² = 40 000.',
        ],
        conclusion: 'La diagonale mesure **200 cm**, soit 2 m. C’est bien plus que 160 cm et moins que 280 cm.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Un triangle rectangle a une hypoténuse de 10 cm. Quel est le rayon de son cercle circonscrit, en cm ?',
        reponse: { type: 'nombre', valeur: 5, unite: 'cm' },
        corrige: ['L’hypoténuse est un diamètre du cercle circonscrit.', '10 : 2 = **5 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'Un losange a des diagonales de 16 cm et 12 cm. Combien mesure son côté, en cm ?',
        reponse: { type: 'nombre', valeur: 10, unite: 'cm' },
        indice: 'Les diagonales d’un losange sont perpendiculaires et se coupent en leur milieu.',
        corrige: ['On obtient un triangle rectangle de côtés 8 cm et 6 cm.', '8² + 6² = 64 + 36 = 100.', 'Le côté mesure **10 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'Un câble de 13 m relie le sommet d’un poteau vertical à un point du sol situé à 5 m du pied. Quelle est la hauteur du poteau, en m ?',
        reponse: { type: 'nombre', valeur: 12, unite: 'm' },
        corrige: ['Le câble est l’hypoténuse.', '13² − 5² = 169 − 25 = 144.', 'La hauteur est **12 m**, car 12² = 144.'],
      },
      {
        niveau: 3,
        enonce: 'Un triangle équilatéral a un côté de 8 cm. Calcule sa hauteur, en cm, arrondie au dixième.',
        reponse: { type: 'nombre', valeur: 6.9, unite: 'cm' },
        corrige: ['La hauteur est aussi une médiane : elle coupe la base en deux segments de 4 cm.', '8² − 4² = 64 − 16 = 48.', 'La racine carrée de 48 vaut environ 6,93, donc **6,9 cm** au dixième.'],
      },
    ],
    questions: [
      { question: 'Comment un maçon vérifie-t-il un angle droit avec une corde ?', reponse: 'Il marque 3 unités sur un mur, 4 sur l’autre et mesure la distance entre les deux marques. Si elle est de 5 unités, l’angle est droit : 9 + 16 = 25.' },
      { question: 'Le carré de l’hypoténuse peut-il être plus petit que le carré d’un autre côté ?', reponse: 'Non : il est égal à la somme des deux autres carrés, donc plus grand que chacun d’eux.' },
    ],
    quiz: [
      { question: 'Quel triangle est rectangle ?', options: ['côtés 4, 5 et 6', 'côtés 8, 15 et 17', 'côtés 5, 5 et 7', 'côtés 6, 7 et 9'], correct: 1, explication: '64 + 225 = 289, et 17² vaut aussi 289.' },
      { question: 'Un point M est sur le cercle de diamètre [AB], différent de A et de B. Le triangle AMB est :', options: ['équilatéral', 'isocèle en M', 'rectangle en M', 'quelconque'], correct: 2, explication: 'Un triangle inscrit dans un demi-cercle de diamètre un de ses côtés est rectangle.' },
    ],
  },
  'maths-4e:G5': {
    cours: [
      methode(5, `**Méthode pour construire l'image d'un point M par la translation de vecteur AB** : construire le point M′ pour que ABM′M soit un parallélogramme. Au compas : un arc de centre M et de rayon AB, un arc de centre B et de rayon AM ; ils se coupent en M′. Sur quadrillage, on recopie le déplacement : même nombre de carreaux horizontalement et verticalement.

**Méthode pour montrer que deux vecteurs sont égaux** : vérifier la direction, le sens et la longueur, ou montrer que le quadrilatère est un parallélogramme en respectant l'**ordre des lettres**.

**Méthode pour ajouter deux vecteurs** : les mettre **bout à bout**. La relation de Chasles s'applique quand la dernière lettre du premier est la première lettre du second.

**Erreurs fréquentes** :
- écrire que dans le parallélogramme ABCD, les vecteurs AB et CD sont égaux : ils sont opposés, c'est le vecteur DC qui est égal au vecteur AB ;
- confondre le vecteur AB et la longueur AB ;
- ajouter les longueurs au lieu des vecteurs ;
- construire l'image dans le mauvais sens.`),
    ],
    exemples: [
      {
        titre: 'Le trajet d’une pirogue et le courant',
        enonce: 'Sur une carte quadrillée (1 carreau pour 100 m), le piroguier avance de 4 carreaux vers l’est, et le courant l’entraîne de 3 carreaux vers le sud. Quelle est la distance réelle entre le départ et l’arrivée ?',
        etapes: [
          'On met les deux déplacements bout à bout : le résultat est la somme des deux vecteurs.',
          'Est et sud sont perpendiculaires : on obtient un triangle rectangle de côtés 4 et 3 carreaux.',
          '4² + 3² = 25 : le vecteur somme mesure 5 carreaux.',
          '5 × 100 = 500.',
        ],
        conclusion: 'La pirogue arrive à **500 m** de son départ, vers le sud-est, et non à 700 m.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Une translation transforme A en B et C en D. Quel quadrilatère est un parallélogramme ?',
        reponse: { type: 'choix', options: ['ABCD', 'ABDC', 'ACBD', 'ADBC'], correct: 1 },
        corrige: ['Les vecteurs AB et CD sont égaux.', 'En tournant autour de la figure, on lit A, B, D, C : **ABDC** est un parallélogramme.'],
      },
      {
        niveau: 2,
        enonce: 'Sur un quadrillage, une translation avance de 5 carreaux vers la droite et de 2 vers le haut. On l’applique deux fois de suite. De combien de carreaux vers la droite avance-t-on en tout ?',
        reponse: { type: 'nombre', valeur: 10 },
        corrige: ['On ajoute deux fois le même vecteur.', '5 + 5 = **10** carreaux vers la droite (et 4 vers le haut).'],
      },
      {
        niveau: 2,
        enonce: 'Un triangle a une aire de 18 cm². Quelle est l’aire, en cm², de son image par une translation ?',
        reponse: { type: 'nombre', valeur: 18, unite: 'cm²' },
        corrige: ['Une translation conserve les longueurs, les angles et les aires.', 'L’aire est toujours **18 cm²**.'],
      },
      {
        niveau: 3,
        enonce: 'ABCD est un parallélogramme de centre O. À quel vecteur est égale la somme : vecteur AB + vecteur AD ?',
        reponse: { type: 'choix', options: ['vecteur BD', 'vecteur AC', 'vecteur AO', 'vecteur CA'], correct: 1 },
        indice: 'Remplace le vecteur AD par un vecteur égal qui commence en B.',
        corrige: ['Dans le parallélogramme, les vecteurs AD et BC sont égaux.', 'Vecteur AB + vecteur BC : la relation de Chasles donne le **vecteur AC**.'],
      },
    ],
    questions: [
      { question: 'Que donnent deux translations l’une après l’autre ?', reponse: 'Une seule translation, dont le vecteur est la somme des deux vecteurs.' },
      { question: 'Quel est l’opposé du vecteur AB ?', reponse: 'Le vecteur BA : même direction, même longueur, mais sens contraire. Leur somme est le vecteur nul.' },
    ],
    quiz: [
      { question: 'Si les vecteurs AM et MB sont égaux, alors :', options: ['A et B sont confondus', 'M est le milieu de [AB]', 'AMB est équilatéral', 'M est sur la médiatrice, mais pas sur [AB]'], correct: 1, explication: 'Même direction, même sens, même longueur, bout à bout.' },
      { question: 'L’image d’un cercle de rayon 3 cm par une translation est :', options: ['un cercle de rayon 6 cm', 'un cercle de rayon 3 cm', 'un disque plus petit', 'une droite'], correct: 1, explication: 'Le centre se déplace, le rayon ne change pas.' },
    ],
  },
  'maths-4e:G6': {
    cours: [
      methode(5, `**Méthode pour projeter un point** : placer un côté de l'angle droit de l'équerre sur la droite (d), faire glisser l'équerre jusqu'au point M, tracer la perpendiculaire et marquer son intersection H avec (d). Coder l'angle droit.

**Méthode pour projeter un segment** : projeter ses deux extrémités, puis relier les deux projetés.

**Méthode pour utiliser la conservation du milieu** : repérer le milieu sur le segment de départ, écrire que son projeté est le milieu du segment projeté, puis calculer. Dans un repère, cela donne : l'abscisse du milieu est la **moyenne** des abscisses, son ordonnée la moyenne des ordonnées.

**Erreurs fréquentes** :
- projeter « à la verticale » de la feuille quand la droite (d) est penchée : il faut une perpendiculaire à (d) ;
- croire que le segment projeté a toujours la même longueur : il est plus court dès que le segment n'est pas parallèle à (d) ;
- soustraire les coordonnées pour trouver un milieu : on **ajoute** puis on divise par 2 ;
- mélanger abscisses et ordonnées.`),
    ],
    exemples: [
      {
        titre: 'Retrouver une extrémité',
        enonce: 'Dans un repère orthonormal, K(2 ; −1) est le milieu de [AB] et A a pour coordonnées (−3 ; 4). Quelles sont les coordonnées de B ?',
        etapes: [
          'La moyenne des abscisses est 2 : la somme des abscisses est donc 4.',
          'L’abscisse de B est 4 − (−3) = 7.',
          'La moyenne des ordonnées est −1 : la somme des ordonnées est donc −2.',
          'L’ordonnée de B est −2 − 4 = −6.',
        ],
        conclusion: '**B(7 ; −6)**. Contrôle : de A à K on avance de 5 et on descend de 5 ; de K à B aussi.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Le segment [AB] est perpendiculaire à la droite (d). Que devient-il par projection orthogonale sur (d) ?',
        reponse: { type: 'choix', options: ['un segment de même longueur', 'un point', 'un segment deux fois plus court', 'une droite'], correct: 1 },
        corrige: ['A et B sont sur la même perpendiculaire à (d).', 'Ils ont le même projeté : le segment devient **un point**.'],
      },
      {
        niveau: 2,
        enonce: 'Quelle est l’ordonnée du milieu de [EF], avec E(6 ; −7) et F(−2 ; 3) ?',
        reponse: { type: 'nombre', valeur: -2 },
        corrige: ['On fait la moyenne des ordonnées.', '(−7 + 3) : 2 = **−2**.'],
      },
      {
        niveau: 2,
        enonce: 'Une échelle de 5 m est appuyée contre un mur, son sommet à 4 m du sol. Quelle est, en m, la longueur de son projeté orthogonal sur le sol ?',
        reponse: { type: 'nombre', valeur: 3, unite: 'm' },
        indice: 'Le projeté va du pied du mur au pied de l’échelle.',
        corrige: ['Le mur, le sol et l’échelle forment un triangle rectangle d’hypoténuse 5 m.', '5² − 4² = 25 − 16 = 9.', 'Le projeté mesure **3 m**.'],
      },
      {
        niveau: 3,
        enonce: 'A(1 ; 2), B(7 ; 4), C(9 ; 10) et D(3 ; 8). Les milieux de [AC] et [BD] sont-ils confondus ?',
        reponse: { type: 'choix', options: ['Oui, donc ABCD est un parallélogramme', 'Non, donc ABCD n’est pas un parallélogramme', 'Oui, mais on ne peut rien conclure', 'On ne peut pas les calculer'], correct: 0 },
        corrige: ['Milieu de [AC] : (1 + 9) : 2 = 5 et (2 + 10) : 2 = 6.', 'Milieu de [BD] : (7 + 3) : 2 = 5 et (4 + 8) : 2 = 6.', 'Les diagonales ont le même milieu : **ABCD est un parallélogramme**.'],
      },
    ],
    questions: [
      { question: 'Où voit-on une projection orthogonale dans la vie courante ?', reponse: 'L’ombre d’un objet sur un sol horizontal quand le Soleil est exactement au zénith, ou la trace au sol d’un fil à plomb.' },
      { question: 'Le projeté d’un segment peut-il être plus long que le segment ?', reponse: 'Non : il est de même longueur si le segment est parallèle à la droite, sinon il est plus court.' },
    ],
    quiz: [
      { question: 'Dans un repère orthonormal, le projeté orthogonal de M(3 ; −4) sur l’axe des abscisses est :', options: ['(0 ; −4)', '(3 ; 0)', '(−4 ; 0)', '(0 ; 3)'], correct: 1, explication: 'On garde l’abscisse, l’ordonnée devient 0.' },
      { question: 'Le milieu de [AB] avec A(0 ; 0) et B(8 ; 6) est :', options: ['(8 ; 6)', '(4 ; 3)', '(7 ; 7)', '(3 ; 4)'], correct: 1, explication: 'On prend la moitié de chaque coordonnée.' },
    ],
  },
  'maths-4e:G7': {
    cours: [
      methode(5, `**Méthode pour construire l'image d'un point par une rotation** : tracer [OA), reporter l'angle au rapporteur dans le bon **sens**, puis reporter la longueur OA au compas. Le sens direct est le sens **contraire** des aiguilles d'une montre.

**Méthode pour un polygone régulier à n côtés** :
- angle au centre : 360° divisé par n ;
- on trace un cercle et on reporte n fois cet angle ;
- angle entre deux côtés : 180° moins l'angle au centre.

**Méthode pour la longueur d'un arc** : calculer le périmètre du cercle entier, puis prendre la fraction angle/360 de ce périmètre.

**Méthode pour retrouver le centre d'une rotation** : le centre est à égale distance de A et de A′, de B et de B′. Il se trouve donc au croisement des médiatrices de [AA′] et de [BB′].

**Erreurs fréquentes** :
- tourner dans le mauvais sens ;
- confondre l'angle au centre et l'angle entre deux côtés du polygone ;
- utiliser le diamètre à la place du rayon dans la formule du périmètre ;
- arrondir π trop tôt.`),
    ],
    exemples: [
      {
        titre: 'Le bout d’une pale',
        enonce: 'Une pale d’éolienne de pompage mesure 1,5 m. Quelle distance parcourt son extrémité quand elle tourne de 120° ?',
        etapes: [
          'L’extrémité décrit un arc de cercle de rayon 1,5 m.',
          'Le périmètre du cercle entier est 2 × π × 1,5, donc 3π, environ 9,42 m.',
          '120° représente un tiers de tour, car 360 : 120 = 3.',
          'La longueur de l’arc est 3π divisé par 3, donc π mètres.',
        ],
        conclusion: 'L’extrémité parcourt π mètres, soit **environ 3,14 m**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Un polygone régulier a un angle au centre de 40°. Combien a-t-il de côtés ?',
        reponse: { type: 'nombre', valeur: 9 },
        corrige: ['On divise le tour complet par l’angle au centre.', '360 : 40 = **9** côtés.'],
      },
      {
        niveau: 2,
        enonce: 'Combien mesure, en degrés, l’angle entre deux côtés consécutifs d’un pentagone régulier ?',
        reponse: { type: 'nombre', valeur: 108, unite: '°' },
        corrige: ['Angle au centre : 360 : 5 = 72.', '180 − 72 = **108°**.'],
      },
      {
        niveau: 2,
        enonce: 'De combien de degrés tourne la grande aiguille d’une horloge en 20 minutes ?',
        reponse: { type: 'nombre', valeur: 120, unite: '°' },
        corrige: ['Elle fait un tour, 360°, en 60 minutes : 6° par minute.', '20 × 6 = **120°**, dans le sens indirect.'],
      },
      {
        niveau: 3,
        enonce: 'ABCD est un carré de centre O, les sommets étant nommés dans le sens direct. Quelle est l’image du triangle OAB par la rotation de centre O et d’angle 90° dans le sens direct ?',
        reponse: { type: 'choix', options: ['OBC', 'ODA', 'OCD', 'OAB'], correct: 0 },
        corrige: ['L’angle au centre d’un carré est 90° : A va en B et B va en C.', 'L’image du triangle OAB est le triangle **OBC**.'],
      },
    ],
    questions: [
      { question: 'Un losange qui n’est pas un carré est-il un polygone régulier ?', reponse: 'Non : ses côtés sont égaux, mais ses angles ne le sont pas tous.' },
      { question: 'Quel est le point fixe d’une rotation ?', reponse: 'Le centre : c’est le seul point qui ne bouge pas, si l’angle n’est pas un nombre entier de tours.' },
    ],
    quiz: [
      { question: 'Une rotation de 270° dans le sens direct a le même résultat qu’une rotation de :', options: ['270° dans le sens indirect', '90° dans le sens indirect', '90° dans le sens direct', '180°'], correct: 1, explication: '270° et 90° forment un tour complet.' },
      { question: 'Le côté d’un hexagone régulier inscrit dans un cercle de rayon 7 cm mesure :', options: ['3,5 cm', '7 cm', '14 cm', '42 cm'], correct: 1, explication: 'Le côté est égal au rayon : les six triangles du centre sont équilatéraux.' },
    ],
  },
  'maths-4e:G8': {
    cours: [
      methode(6, `**Méthode pour étudier deux droites de l'espace** : se demander d'abord s'il existe un **plan** qui les contient toutes les deux.
- Oui : elles sont sécantes ou parallèles.
- Non : elles sont non coplanaires. Elles ne se coupent pas, et pourtant elles ne sont pas parallèles.

**Méthode pour montrer qu'une droite est perpendiculaire à un plan** : trouver **deux droites sécantes** de ce plan, et montrer que la droite est perpendiculaire à chacune.

**Méthode pour la section d'une sphère** : dessiner la coupe. Le rayon R de la sphère, la distance d du centre au plan et le rayon r du cercle de section forment un triangle rectangle d'hypoténuse R. On utilise alors le théorème de Pythagore.

**Lire un dessin en perspective** : les parallèles restent parallèles, les milieux restent des milieux, mais les longueurs et les angles droits ne sont pas tous respectés.

**Erreurs fréquentes** :
- juger sur le dessin : deux traits qui se croisent sur la feuille ne se coupent pas toujours dans l'espace ;
- se contenter d'une seule droite du plan pour affirmer qu'une droite lui est perpendiculaire ;
- prendre r pour hypoténuse : c'est toujours R, le rayon de la sphère.`),
    ],
    exemples: [
      {
        titre: 'Le mât bien vertical',
        enonce: 'Un mât [MP] a son pied P sur un sol horizontal. A et B sont deux points du sol, non alignés avec P. On mesure MP = 4 m, PA = 3 m, MA = 5 m, PB = 3 m et MB = 5 m. Le mât est-il vertical ?',
        etapes: [
          'Dans le triangle MPA : 4² + 3² = 25, et le carré de MA vaut aussi 25. Le triangle est rectangle en P, donc (MP) est perpendiculaire à (PA).',
          'De même dans le triangle MPB : (MP) est perpendiculaire à (PB).',
          '(PA) et (PB) sont deux droites sécantes du sol.',
          'Or, une droite perpendiculaire à deux droites sécantes d’un plan est perpendiculaire à ce plan.',
        ],
        conclusion: 'Le mât est perpendiculaire au sol : il est bien **vertical**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Un plan passe à 9 cm du centre d’une sphère de rayon 9 cm. Quelle est l’intersection ?',
        reponse: { type: 'choix', options: ['Un cercle de rayon 9 cm', 'Un seul point', 'Rien', 'Un disque de rayon 4,5 cm'], correct: 1 },
        corrige: ['La distance au plan est égale au rayon.', 'Le plan est tangent à la sphère : il la touche en **un seul point**.'],
      },
      {
        niveau: 2,
        enonce: 'ABCDEFGH est un cube. Quelles droites sont non coplanaires ?',
        reponse: { type: 'choix', options: ['(AB) et (EF)', '(AB) et (BC)', '(AB) et (CG)', '(AB) et (HG)'], correct: 2 },
        corrige: ['(EF) et (HG) sont parallèles à (AB) ; (BC) la coupe en B.', '**(AB) et (CG)** ne sont dans aucun plan commun.'],
      },
      {
        niveau: 2,
        enonce: 'Une boule de bois est sciée à 12 cm de son centre. Le disque obtenu a un rayon de 9 cm. Quel est le rayon de la boule, en cm ?',
        reponse: { type: 'nombre', valeur: 15, unite: 'cm' },
        corrige: ['Le rayon de la boule est l’hypoténuse.', '12² + 9² = 144 + 81 = 225.', '15² = 225 : le rayon est **15 cm**.'],
      },
      {
        niveau: 3,
        enonce: 'Une boîte en forme de pavé droit mesure 12 cm sur 4 cm sur 3 cm. Quelle est la longueur, en cm, de la plus longue baguette qui y entre ?',
        reponse: { type: 'nombre', valeur: 13, unite: 'cm' },
        indice: 'Calcule d’abord la diagonale de la face de 4 cm sur 3 cm.',
        corrige: ['Diagonale de la petite face : 4² + 3² = 25, donc 5 cm.', 'L’arête de 12 cm est perpendiculaire à cette face, donc à sa diagonale.', '12² + 5² = 169 : la baguette mesure **13 cm**.'],
      },
    ],
    questions: [
      { question: 'Deux plans perpendiculaires à une même droite peuvent-ils se couper ?', reponse: 'Non : ils sont parallèles, comme les étages d’un immeuble traversés par une même colonne verticale.' },
      { question: 'Comment un plombier vérifie-t-il qu’un tuyau est vertical ?', reponse: 'Il pose le niveau ou l’équerre dans deux directions différentes. Une seule direction ne suffit pas.' },
    ],
    quiz: [
      { question: 'Quand un plan passe par le centre d’une sphère, le cercle de section :', options: ['est un point', 'a le même rayon que la sphère', 'a un rayon deux fois plus petit', 'n’existe pas'], correct: 1, explication: 'C’est un grand cercle : la distance d vaut 0.' },
      { question: 'Deux droites de l’espace perpendiculaires à un même plan sont :', options: ['sécantes', 'non coplanaires', 'parallèles', 'perpendiculaires'], correct: 2, explication: 'Comme deux poteaux verticaux sur un sol horizontal.' },
    ],
  },
};

export default COMPLEMENTS_MATHS_4E_G;
