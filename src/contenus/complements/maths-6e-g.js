// Compléments des chapitres G1 à G9 de Maths 6e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu du chapitre (voir complements/index.js).
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_MATHS_6E_G = {
  'maths-6e:G1': {
    cours: [
      methode(5, `**Notations à ne pas confondre** :
- (AB) : la **droite** qui passe par A et B, illimitée des deux côtés ;
- [AB) : la **demi-droite** d'origine A qui passe par B ;
- [AB] : le **segment** d'extrémités A et B ;
- AB (sans crochets) : la **longueur** du segment [AB], un nombre.

**Méthode pour prouver un alignement avec des longueurs** : si M est sur [AB], alors AM + MB = AB. Si AM + MB est plus grand que AB, M n'est pas sur le segment.

**Méthode pour placer le milieu** : on mesure le segment, on divise par 2, et on reporte cette longueur depuis une extrémité. On code les deux moitiés par le même signe.

**Erreurs fréquentes** : écrire AB = [AB] ; prolonger un segment comme s'il était une droite ; oublier le codage du milieu.`),
    ],
    exemples: [
      {
        titre: 'Utiliser AM + MB = AB',
        enonce: 'A, M et B sont alignés dans cet ordre, AB = 11 cm et AM = 4,3 cm. Calcule MB.',
        etapes: [
          'M est entre A et B, donc AM + MB = AB.',
          'On remplace : 4,3 + MB = 11.',
          'MB = 11 − 4,3 = 6,7 cm.',
          'Contrôle : 4,3 + 6,7 = 11.',
        ],
        conclusion: 'MB = 6,7 cm.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Combien de points peut-on placer sur un segment ?',
        reponse: { type: 'choix', options: ['2', '100', 'une infinité'], correct: 2 },
        corrige: ['Entre deux points d’un segment, on peut toujours en placer un autre.', 'Il y en a donc **une infinité**.'],
      },
      {
        niveau: 2,
        enonce: 'I est le milieu de [CD] et CI = 3,8 cm. Combien mesure CD, en cm ?',
        reponse: { type: 'nombre', valeur: 7.6, unite: 'cm' },
        corrige: ['Le milieu partage le segment en deux longueurs égales : ID = CI = 3,8 cm.', 'CD = 2 × 3,8 = **7,6 cm**.'],
      },
      {
        niveau: 3,
        enonce: 'Sur une route droite, le village P est à 4,5 km du puits W, et le marché M est à 7 km de W, de l’autre côté de W. Quelle distance sépare P de M, en km ?',
        reponse: { type: 'nombre', valeur: 11.5, unite: 'km' },
        indice: 'Fais un schéma : P, W et M sont alignés dans cet ordre.',
        corrige: ['P, W et M sont alignés dans cet ordre, donc PM = PW + WM.', 'PM = 4,5 + 7 = **11,5 km**.'],
      },
      {
        niveau: 3,
        enonce: 'On a AB = 6 cm, AC = 4 cm et CB = 3 cm. Les points A, C et B sont-ils alignés ?',
        reponse: { type: 'choix', options: ['oui, C est sur [AB]', 'non'], correct: 1 },
        corrige: ['Si C était sur [AB], on aurait AC + CB = AB.', 'Or AC + CB = 4 + 3 = 7, et AB = 6.', '7 ≠ 6 : C n’est pas sur [AB], et l’on vérifie aussi que A n’est pas sur [CB] (6 + 4 ≠ 3) ni B sur [AC] (6 + 3 ≠ 4). Les points **ne sont pas alignés**.'],
      },
    ],
    questions: [
      { question: 'Une demi-droite a-t-elle un milieu ?', reponse: 'Non : elle est illimitée d’un côté, elle n’a pas de longueur. Seul un segment a un milieu.' },
      { question: 'Par un seul point, combien de droites passent ?', reponse: 'Une infinité.' },
    ],
    quiz: [
      { question: 'Que désigne [EF) ?', options: ['le segment EF', 'la droite EF', 'la demi-droite d’origine E passant par F', 'la longueur EF'], correct: 2, explication: 'Le crochet est du côté de l’origine E ; la parenthèse indique que la ligne continue après F.' },
      { question: 'Si M est le milieu de [AB] et AB = 9 cm, alors AM =', options: ['9 cm', '4,5 cm', '18 cm', '3 cm'], correct: 1, explication: '9 : 2 = 4,5 cm.' },
    ],
  },
  'maths-6e:G2': {
    cours: [
      methode(5, `**Rayon ou diamètre ?** Le diamètre est le double du rayon : d = 2 × r, et r = d : 2. Avant de calculer, on repère toujours si l'énoncé donne le rayon ou le diamètre.

**Méthode pour le périmètre** : P = 2 × π × r (ou P = π × d), avec π ≈ 3,14. Le résultat est une longueur (cm, m…).

**Méthode pour l'aire** : A = π × r × r. Le résultat est une aire (cm², m²…).

**Erreurs fréquentes** :
- utiliser le diamètre à la place du rayon dans la formule de l'aire (l'aire est alors 4 fois trop grande) ;
- confondre périmètre et aire ;
- écrire « = » au lieu de « ≈ » : avec 3,14 on obtient une valeur approchée.`),
    ],
    exemples: [
      {
        titre: 'Le tour d’un rond-point',
        enonce: 'Un rond-point circulaire a un diamètre de 20 m. Quelle distance parcourt un vélo qui en fait le tour une fois (au plus près du bord) ?',
        etapes: [
          'On connaît le diamètre : d = 20 m.',
          'Périmètre : P = π × d ≈ 3,14 × 20.',
          '3,14 × 20 = 62,8.',
          'Le vélo parcourt environ 62,8 m.',
        ],
        conclusion: 'P ≈ 62,8 m.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Le diamètre d’un cercle mesure 13 cm. Combien mesure son rayon, en cm ?',
        reponse: { type: 'nombre', valeur: 6.5, unite: 'cm' },
        corrige: ['r = d : 2.', 'r = 13 : 2 = **6,5 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule une valeur approchée de l’aire d’un disque de diamètre 10 cm (π ≈ 3,14), en cm².',
        reponse: { type: 'nombre', valeur: 78.5, unite: 'cm²' },
        indice: 'Attention : la formule utilise le rayon.',
        corrige: ['Rayon : 10 : 2 = 5 cm.', 'A ≈ 3,14 × 5 × 5 = 3,14 × 25.', 'A ≈ **78,5 cm²**.'],
      },
      {
        niveau: 3,
        enonce: 'Une roue de charrette a un rayon de 50 cm. Combien de tours complets fait-elle au minimum pour parcourir 100 m (π ≈ 3,14) ?',
        reponse: { type: 'nombre', valeur: 32 },
        corrige: ['Un tour : P ≈ 2 × 3,14 × 50 = 314 cm = 3,14 m.', 'Nombre de tours : 100 : 3,14 ≈ 31,8.', '31 tours ne suffisent pas (31 × 3,14 = 97,34 m) : il faut **32 tours**.'],
      },
      {
        niveau: 3,
        enonce: 'Un bassin circulaire de rayon 3 m est entouré d’une allée de 1 m de large. Calcule l’aire de l’allée en m² (π ≈ 3,14).',
        reponse: { type: 'nombre', valeur: 21.98, unite: 'm²', tolerance: 0.01 },
        indice: 'Aire de l’allée = aire du grand disque − aire du bassin.',
        corrige: ['Grand disque : rayon 3 + 1 = 4 m, aire ≈ 3,14 × 4 × 4 = 50,24 m².', 'Bassin : aire ≈ 3,14 × 3 × 3 = 28,26 m².', 'Allée : 50,24 − 28,26 = **21,98 m²**.'],
      },
    ],
    questions: [
      { question: 'Si on double le rayon d’un cercle, que devient son périmètre ?', reponse: 'Il double aussi : P = 2 × π × r est proportionnel au rayon.' },
      { question: 'Un diamètre est-il une corde ?', reponse: 'Oui : c’est la corde qui passe par le centre, la plus longue de toutes.' },
    ],
    quiz: [
      { question: 'Un cercle a un rayon de 7 cm. Son diamètre mesure…', options: ['3,5 cm', '14 cm', '21,98 cm', '49 cm'], correct: 1, explication: 'd = 2 × r = 14 cm.' },
      { question: 'L’aire d’un disque s’exprime en…', options: ['cm', 'cm²', 'cm³', 'degrés'], correct: 1, explication: 'Une aire s’exprime en unités d’aire, par exemple cm².' },
    ],
  },
  'maths-6e:G3': {
    cours: [
      methode(5, `**Les trois propriétés à connaître** :
1. Si deux droites sont **parallèles à une même droite**, elles sont parallèles entre elles.
2. Si deux droites sont **perpendiculaires à une même droite**, elles sont parallèles entre elles.
3. Si deux droites sont parallèles, **toute perpendiculaire à l'une est perpendiculaire à l'autre**.

**Rédiger une démonstration** en trois temps : « On sait que… (les données). Or… (la propriété). Donc… (la conclusion). »

**Méthode pour tracer la médiatrice de [AB]** : on place le milieu I de [AB], puis on trace la perpendiculaire à (AB) passant par I avec l'équerre. Tout point de la médiatrice est à la même distance de A et de B.

**Erreurs fréquentes** : croire que deux droites qui ne se coupent pas « sur la feuille » sont parallèles ; tracer une perpendiculaire « à l'œil » sans équerre ; oublier le codage de l'angle droit.`),
    ],
    exemples: [
      {
        titre: 'Rédiger une démonstration',
        enonce: 'On sait que (d) ⊥ (Δ) et (d′) ⊥ (Δ). Que peut-on dire de (d) et (d′) ?',
        etapes: [
          'On sait que : (d) ⊥ (Δ) et (d′) ⊥ (Δ).',
          'Or : si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles.',
          'Donc : (d) // (d′).',
        ],
        conclusion: '(d) et (d′) sont parallèles.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Quel instrument utilise-t-on pour tracer une perpendiculaire à une droite ?',
        reponse: { type: 'choix', options: ['le compas', 'l’équerre', 'le rapporteur seul'], correct: 1 },
        corrige: ['L’équerre possède un angle droit : on place un côté de l’angle droit le long de la droite.', 'Réponse : **l’équerre**.'],
      },
      {
        niveau: 2,
        enonce: 'On sait que (a) // (b) et (b) // (c). Que peut-on dire de (a) et (c) ?',
        reponse: { type: 'choix', options: ['(a) // (c)', '(a) ⊥ (c)', 'on ne peut rien dire'], correct: 0 },
        corrige: ['On sait que (a) // (b) et (c) // (b).', 'Or deux droites parallèles à une même droite sont parallèles entre elles.', 'Donc **(a) // (c)**.'],
      },
      {
        niveau: 3,
        enonce: 'Deux maisons A et B sont à 80 m l’une de l’autre. On veut creuser un puits P à égale distance des deux maisons, sur la ligne droite qui passe par le milieu de [AB] et qui est perpendiculaire à [AB], à 30 m de ce milieu. Quelle est la distance du milieu I de [AB] à la maison A, en m ?',
        reponse: { type: 'nombre', valeur: 40, unite: 'm' },
        corrige: ['P est sur la médiatrice de [AB] : il est bien à égale distance de A et de B.', 'I est le milieu de [AB] : IA = 80 : 2 = **40 m**.', 'Remarque : PA se calculera en 4e avec le théorème de Pythagore.'],
      },
      {
        niveau: 3,
        enonce: 'On sait que (d₁) // (d₂), (d₂) // (d₃) et (Δ) ⊥ (d₁). Que peut-on dire de (Δ) et (d₃) ?',
        reponse: { type: 'choix', options: ['(Δ) // (d₃)', '(Δ) ⊥ (d₃)', 'on ne peut rien dire'], correct: 1 },
        corrige: ['(d₁) // (d₂) et (d₂) // (d₃), donc (d₁) // (d₃) (parallèles à une même droite).', '(Δ) ⊥ (d₁) et (d₁) // (d₃) : une perpendiculaire à l’une est perpendiculaire à l’autre.', 'Donc **(Δ) ⊥ (d₃)**.'],
      },
    ],
    questions: [
      { question: 'Par un point M, combien de parallèles à une droite (d) peut-on tracer ?', reponse: 'Une seule.' },
      { question: 'Le point K est à 5 cm de A et à 5 cm de B. Où se trouve-t-il ?', reponse: 'Sur la médiatrice du segment [AB].' },
    ],
    quiz: [
      { question: 'Le symbole ⊥ signifie…', options: ['parallèle', 'perpendiculaire', 'égal', 'appartient à'], correct: 1, explication: '⊥ se lit « est perpendiculaire à ».' },
      { question: 'La médiatrice d’un segment passe par…', options: ['une extrémité', 'son milieu', 'aucun point du segment'], correct: 1, explication: 'Elle est perpendiculaire au segment en son milieu.' },
    ],
  },
  'maths-6e:G4': {
    cours: [
      methode(5, `**Méthode pour construire le symétrique M′ d'un point M par rapport à une droite (Δ)** :
1. avec l'équerre, on trace la perpendiculaire à (Δ) passant par M ; elle coupe (Δ) en H ;
2. on reporte au compas la longueur MH de l'autre côté de (Δ) : M′ est tel que HM′ = HM ;
3. on code : angle droit en H et deux segments égaux.

Autre méthode au compas seul : on prend deux points A et B de (Δ) ; M′ est l'autre point d'intersection du cercle de centre A passant par M et du cercle de centre B passant par M.

**Pour une figure** : on construit le symétrique de chaque sommet, puis on relie dans le même ordre.

**Erreurs fréquentes** : reporter la distance en biais (pas perpendiculairement à l'axe) ; croire qu'un point de l'axe « bouge » (il est son propre symétrique) ; oublier qu'un parallélogramme quelconque n'a **aucun** axe de symétrie.`),
    ],
    exemples: [
      {
        titre: 'Utiliser la conservation des mesures',
        enonce: 'Le triangle A′B′C′ est le symétrique de ABC par rapport à (Δ). AB = 5 cm, BC = 4 cm, AC = 6 cm et l’angle B mesure 83°. Que valent le périmètre de A′B′C′ et l’angle B′ ?',
        etapes: [
          'La symétrie axiale conserve les longueurs : A′B′ = 5 cm, B′C′ = 4 cm, A′C′ = 6 cm.',
          'Périmètre de A′B′C′ : 5 + 4 + 6 = 15 cm.',
          'Elle conserve aussi les angles : l’angle B′ mesure 83°.',
        ],
        conclusion: 'Périmètre 15 cm et angle B′ = 83°, sans rien mesurer.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Combien d’axes de symétrie possède un rectangle qui n’est pas un carré ?',
        reponse: { type: 'nombre', valeur: 2 },
        corrige: ['Les deux médiatrices des côtés sont des axes.', 'Les diagonales ne sont pas des axes (sauf pour le carré).', 'Réponse : **2 axes**.'],
      },
      {
        niveau: 2,
        enonce: 'Un cercle de rayon 3 cm a pour symétrique un cercle C′. Quel est le rayon de C′, en cm ?',
        reponse: { type: 'nombre', valeur: 3, unite: 'cm' },
        corrige: ['Le symétrique d’un cercle est un cercle de même rayon.', 'Son centre est le symétrique du centre.', 'Rayon : **3 cm**.'],
      },
      {
        niveau: 3,
        enonce: 'Combien d’axes de symétrie possède un triangle équilatéral ?',
        reponse: { type: 'nombre', valeur: 3 },
        corrige: ['Chaque médiatrice d’un côté passe par le sommet opposé et partage le triangle en deux moitiés superposables.', 'Il y a trois côtés, donc **3 axes**.'],
      },
      {
        niveau: 3,
        enonce: 'A est à 2,7 cm de l’axe (Δ). A′ est son symétrique. Quelle est la longueur AA′, en cm ?',
        reponse: { type: 'nombre', valeur: 5.4, unite: 'cm' },
        corrige: ['(Δ) est la médiatrice de [AA′] : A et A′ sont à la même distance de l’axe, 2,7 cm.', 'AA′ = 2,7 + 2,7 = **5,4 cm**.'],
      },
    ],
    questions: [
      { question: 'Le symétrique d’une droite parallèle à l’axe est-il parallèle à l’axe ?', reponse: 'Oui : c’est une droite parallèle à l’axe, à la même distance de l’axe, de l’autre côté.' },
      { question: 'Quel point est son propre symétrique ?', reponse: 'Tout point situé sur l’axe de symétrie.' },
    ],
    quiz: [
      { question: 'La symétrie axiale conserve…', options: ['les longueurs seulement', 'les angles seulement', 'les longueurs, les angles et les aires', 'rien'], correct: 2, explication: 'La figure symétrique est superposable : longueurs, angles, périmètres et aires sont conservés.' },
      { question: 'Combien d’axes de symétrie a un cercle ?', options: ['1', '2', '4', 'une infinité'], correct: 3, explication: 'Toute droite passant par le centre est un axe.' },
    ],
  },
  'maths-6e:G5': {
    cours: [
      methode(5, `**Méthode pour mesurer un angle au rapporteur** :
1. on place le **centre** du rapporteur sur le **sommet** de l'angle ;
2. on aligne le **zéro** d'une graduation sur un côté ;
3. on lit la mesure sur **la même graduation** (celle qui part de 0) à l'endroit où passe l'autre côté.

**Contrôle de vraisemblance** : un angle aigu mesure moins de 90°, un angle obtus entre 90° et 180°. Si l'on lit 130° pour un angle visiblement aigu, on a lu la mauvaise graduation : c'est 50°.

**Bissectrice** : elle partage l'angle en deux angles de même mesure (la moitié).

**Erreurs fréquentes** : lire sur la mauvaise graduation ; placer le bord du rapporteur au lieu de son centre sur le sommet ; nommer un angle sans mettre le sommet au milieu (dans $\\widehat{ABC}$ le sommet est B).`),
    ],
    exemples: [
      {
        titre: 'Angles adjacents et bissectrice',
        enonce: 'Les angles $\\widehat{xOy}$ = 48° et $\\widehat{yOz}$ = 72° sont adjacents. On trace la bissectrice [Ot) de $\\widehat{xOz}$. Calcule $\\widehat{xOt}$.',
        etapes: [
          'Angles adjacents : $\\widehat{xOz}$ = 48° + 72° = 120°.',
          'La bissectrice partage $\\widehat{xOz}$ en deux angles égaux.',
          '$\\widehat{xOt}$ = 120° : 2 = 60°.',
        ],
        conclusion: '$\\widehat{xOt}$ = 60°.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Un angle plat mesure combien de degrés ?',
        reponse: { type: 'nombre', valeur: 180, unite: '°' },
        corrige: ['Ses deux côtés sont deux demi-droites opposées.', 'Il mesure **180°**.'],
      },
      {
        niveau: 2,
        enonce: 'On lit 35° et 145° sur les deux graduations d’un rapporteur pour un angle obtus. Quelle est sa mesure ?',
        reponse: { type: 'nombre', valeur: 145, unite: '°' },
        corrige: ['Un angle obtus mesure plus de 90°.', '35° est aigu : c’est la mauvaise graduation.', 'L’angle mesure **145°**.'],
      },
      {
        niveau: 3,
        enonce: 'Les aiguilles d’une horloge forment un angle à 3 h pile. Combien mesure cet angle ?',
        reponse: { type: 'nombre', valeur: 90, unite: '°' },
        indice: 'Un tour complet fait 360° et le cadran est partagé en 12 heures.',
        corrige: ['Entre deux nombres du cadran : 360° : 12 = 30°.', 'À 3 h, il y a 3 intervalles entre les aiguilles : 3 × 30° = **90°** (angle droit).'],
      },
      {
        niveau: 3,
        enonce: 'Deux angles adjacents forment ensemble un angle plat. L’un mesure 57°. Combien mesure l’autre ?',
        reponse: { type: 'nombre', valeur: 123, unite: '°' },
        corrige: ['Ensemble ils font 180°.', '180 − 57 = **123°**.'],
      },
    ],
    questions: [
      { question: 'La mesure d’un angle dépend-elle de la longueur de ses côtés dessinés ?', reponse: 'Non : on peut prolonger les côtés, l’ouverture (et donc la mesure) reste la même.' },
      { question: 'Quelle est la nature d’un angle de 90° ?', reponse: 'C’est un angle droit.' },
    ],
    quiz: [
      { question: 'Un angle de 95° est…', options: ['aigu', 'droit', 'obtus', 'plat'], correct: 2, explication: 'Entre 90° et 180° : obtus.' },
      { question: 'La bissectrice d’un angle de 70° forme deux angles de…', options: ['35°', '70°', '140°', '20°'], correct: 0, explication: '70 : 2 = 35°.' },
    ],
  },
  'maths-6e:G6': {
    cours: [
      methode(5, `**Méthode pour construire un triangle connaissant ses trois côtés** (par exemple 6 cm, 5 cm, 4 cm) :
1. on trace le plus grand côté [AB] = 6 cm à la règle ;
2. au compas, on trace un arc de centre A et de rayon 5 cm ;
3. on trace un arc de centre B et de rayon 4 cm ;
4. le point d'intersection des arcs est C ; on relie.

**Reconnaître un quadrilatère** : on regarde les côtés (longueurs égales ? parallèles ?) et les angles (droits ?). Un carré est à la fois un rectangle et un losange.

**Erreurs fréquentes** :
- vouloir construire un triangle avec des côtés de 2 cm, 3 cm et 7 cm : impossible, car 2 + 3 < 7 (les arcs ne se coupent pas) ;
- confondre périmètre (somme des côtés) et aire ;
- croire qu'un losange a forcément des angles droits.`),
    ],
    exemples: [
      {
        titre: 'Le périmètre d’un terrain',
        enonce: 'Un terrain a la forme d’un triangle isocèle de base 24 m et de côtés égaux 15 m. Quelle longueur de grillage faut-il pour le clôturer ?',
        etapes: [
          'Triangle isocèle : les deux côtés égaux mesurent 15 m.',
          'Périmètre = 24 + 15 + 15.',
          '24 + 30 = 54.',
        ],
        conclusion: 'Il faut 54 m de grillage.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Combien mesure chaque côté d’un carré de périmètre 36 cm, en cm ?',
        reponse: { type: 'nombre', valeur: 9, unite: 'cm' },
        corrige: ['Un carré a 4 côtés égaux.', '36 : 4 = **9 cm**.'],
      },
      {
        niveau: 2,
        enonce: 'Peut-on construire un triangle dont les côtés mesurent 3 cm, 4 cm et 8 cm ?',
        reponse: { type: 'choix', options: ['oui', 'non'], correct: 1 },
        corrige: ['Les deux petits côtés ensemble mesurent 3 + 4 = 7 cm.', '7 cm < 8 cm : les arcs de cercle ne se coupent pas.', '**Non**, ce triangle n’existe pas.'],
      },
      {
        niveau: 3,
        enonce: 'Un enclos rectangulaire a une longueur de 18 m et un périmètre de 58 m. Quelle est sa largeur, en m ?',
        reponse: { type: 'nombre', valeur: 11, unite: 'm' },
        corrige: ['Périmètre = 2 × (longueur + largeur), donc longueur + largeur = 58 : 2 = 29 m.', 'Largeur = 29 − 18 = **11 m**.', 'Vérification : 2 × (18 + 11) = 58.'],
      },
      {
        niveau: 3,
        enonce: 'ABCD est un losange de périmètre 26 cm. Combien mesure le côté AB, en cm ?',
        reponse: { type: 'nombre', valeur: 6.5, unite: 'cm' },
        corrige: ['Un losange a 4 côtés de même longueur.', 'AB = 26 : 4 = **6,5 cm**.'],
      },
    ],
    questions: [
      { question: 'Un carré est-il un losange ?', reponse: 'Oui : il a quatre côtés égaux. C’est un losange qui a en plus des angles droits.' },
      { question: 'Où se coupent les diagonales d’un rectangle ?', reponse: 'En leur milieu ; elles ont la même longueur.' },
    ],
    quiz: [
      { question: 'Un triangle qui a un angle droit est…', options: ['isocèle', 'équilatéral', 'rectangle', 'obtus'], correct: 2, explication: 'On l’appelle triangle rectangle.' },
      { question: 'Le périmètre d’un triangle équilatéral de côté 7 cm est…', options: ['14 cm', '21 cm', '49 cm', '7 cm'], correct: 1, explication: '3 × 7 = 21 cm.' },
    ],
  },
  'maths-6e:G7': {
    cours: [
      methode(5, `**Méthode** :
1. on repère la figure et sa formule (rectangle L × l ; carré c × c ; triangle b × h : 2 ; losange D × d : 2 ; trapèze (B + b) × h : 2 ; disque π × r × r) ;
2. on vérifie que toutes les longueurs sont dans la **même unité** ;
3. on calcule et on écrit l'unité d'aire (cm², m²…).

**Conversions** : 1 m² = 100 dm² = 10 000 cm². 1 ha = 10 000 m². 1 a (are) = 100 m². Dans le tableau des unités d'aire, chaque unité occupe **deux colonnes**.

**Figure composée** : on la découpe en figures simples, puis on ajoute (ou on soustrait) leurs aires.

**Erreurs fréquentes** : oublier de diviser par 2 pour le triangle ; multiplier des longueurs d'unités différentes ; convertir les aires comme des longueurs (1 m² ≠ 100 cm²).`),
    ],
    exemples: [
      {
        titre: 'Une figure composée',
        enonce: 'Le pignon d’une case est formé d’un rectangle de 6 m sur 3 m surmonté d’un triangle de base 6 m et de hauteur 2 m. Calcule l’aire du pignon.',
        etapes: [
          'Rectangle : 6 × 3 = 18 m².',
          'Triangle : 6 × 2 : 2 = 6 m².',
          'Aire totale : 18 + 6 = 24 m².',
        ],
        conclusion: 'Le pignon a une aire de 24 m².',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Combien de cm² y a-t-il dans 1 dm² ?',
        reponse: { type: 'nombre', valeur: 100, unite: 'cm²' },
        corrige: ['1 dm = 10 cm.', '1 dm² est un carré de 10 cm sur 10 cm : 10 × 10 = **100 cm²**.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule l’aire d’un trapèze de bases 9 cm et 5 cm et de hauteur 4 cm, en cm².',
        reponse: { type: 'nombre', valeur: 28, unite: 'cm²' },
        corrige: ['A = (B + b) × h : 2.', '(9 + 5) × 4 : 2 = 14 × 4 : 2 = 56 : 2.', 'A = **28 cm²**.'],
      },
      {
        niveau: 3,
        enonce: 'Un champ rectangulaire mesure 250 m sur 160 m. Quelle est son aire en hectares ?',
        reponse: { type: 'nombre', valeur: 4, unite: 'ha' },
        corrige: ['Aire : 250 × 160 = 40 000 m².', '1 ha = 10 000 m².', '40 000 : 10 000 = **4 ha**.'],
      },
      {
        niveau: 3,
        enonce: 'On carrelle une pièce de 4 m sur 3 m avec des carreaux carrés de 50 cm de côté. Combien faut-il de carreaux ?',
        reponse: { type: 'nombre', valeur: 48 },
        indice: 'Combien de carreaux tiennent sur la longueur ? sur la largeur ?',
        corrige: ['Sur 4 m = 400 cm : 400 : 50 = 8 carreaux. Sur 3 m = 300 cm : 300 : 50 = 6 carreaux.', '8 × 6 = **48 carreaux**.', 'Autre méthode : 12 m² : 0,25 m² = 48.'],
      },
    ],
    questions: [
      { question: 'Deux figures de même périmètre ont-elles forcément la même aire ?', reponse: 'Non : un rectangle de 1 cm sur 5 cm et un carré de 3 cm de côté ont le même périmètre (12 cm) mais des aires de 5 cm² et 9 cm².' },
      { question: 'Pourquoi l’aire d’un triangle est-elle b × h : 2 ?', reponse: 'Le triangle est la moitié d’un rectangle (ou d’un parallélogramme) de même base et de même hauteur.' },
    ],
    quiz: [
      { question: '1 m² = ? cm²', options: ['100', '1 000', '10 000', '100 000'], correct: 2, explication: '1 m = 100 cm, donc 1 m² = 100 × 100 = 10 000 cm².' },
      { question: 'Aire d’un losange de diagonales 8 cm et 6 cm ?', options: ['48 cm²', '24 cm²', '14 cm²', '28 cm²'], correct: 1, explication: '8 × 6 : 2 = 24 cm².' },
    ],
  },
  'maths-6e:G8': {
    cours: [
      methode(5, `**Méthode pour le volume** : on vérifie que les trois dimensions sont dans la même unité, puis V = L × l × h (cube : V = a × a × a). Le résultat est en unités de volume (cm³, m³…).

**Volumes et contenances** : 1 dm³ = 1 L ; 1 cm³ = 1 mL ; 1 m³ = 1 000 L. Chaque unité de volume occupe **trois colonnes** dans le tableau.

**Patron d'un pavé droit** : 6 rectangles, égaux deux à deux ; dans le patron, les faces qui se touchent ont des arêtes de même longueur. Un cube a 11 patrons différents.

**Erreurs fréquentes** :
- additionner les dimensions au lieu de les multiplier ;
- convertir comme des longueurs (1 m³ ≠ 100 dm³, mais 1 000 dm³) ;
- dessiner en perspective cavalière des arêtes cachées en trait plein (elles sont en **pointillés**).`),
    ],
    exemples: [
      {
        titre: 'Remplir une citerne',
        enonce: 'Une citerne a la forme d’un pavé droit de 2 m sur 1,5 m sur 1 m. Combien de litres d’eau contient-elle quand elle est pleine ?',
        etapes: [
          'Volume : V = 2 × 1,5 × 1 = 3 m³.',
          '1 m³ = 1 000 L.',
          '3 m³ = 3 000 L.',
        ],
        conclusion: 'La citerne contient 3 000 L.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Combien de faces possède un cube ?',
        reponse: { type: 'nombre', valeur: 6 },
        corrige: ['Un cube a 6 faces carrées, 12 arêtes et 8 sommets.', 'Réponse : **6**.'],
      },
      {
        niveau: 2,
        enonce: 'Une boîte de jus en forme de pavé droit mesure 10 cm × 6 cm × 4 cm. Quel volume de jus contient-elle, en mL ?',
        reponse: { type: 'nombre', valeur: 240, unite: 'mL' },
        corrige: ['V = 10 × 6 × 4 = 240 cm³.', '1 cm³ = 1 mL.', 'La boîte contient **240 mL**.'],
      },
      {
        niveau: 3,
        enonce: 'Un carton de 60 cm × 40 cm × 30 cm est rempli de cubes de 10 cm d’arête. Combien de cubes contient-il ?',
        reponse: { type: 'nombre', valeur: 72 },
        corrige: ['Sur la longueur : 60 : 10 = 6 cubes ; sur la largeur : 40 : 10 = 4 ; sur la hauteur : 30 : 10 = 3.', '6 × 4 × 3 = **72 cubes**.', 'Vérification : 72 × 1 000 cm³ = 72 000 cm³ = 60 × 40 × 30.'],
      },
      {
        niveau: 3,
        enonce: 'Un bassin en pavé droit mesure 5 m sur 2 m et contient 8 m³ d’eau. Quelle est la hauteur d’eau, en m ?',
        reponse: { type: 'nombre', valeur: 0.8, unite: 'm' },
        corrige: ['V = L × l × h, donc 8 = 5 × 2 × h = 10 × h.', 'h = 8 : 10 = **0,8 m**.'],
      },
    ],
    questions: [
      { question: 'Combien de sommets a un pavé droit ?', reponse: '8 sommets (et 12 arêtes, 6 faces).' },
      { question: 'Si on double l’arête d’un cube, son volume double-t-il ?', reponse: 'Non : il est multiplié par 2 × 2 × 2 = 8.' },
    ],
    quiz: [
      { question: '1 L = ?', options: ['1 cm³', '1 dm³', '1 m³', '10 cm³'], correct: 1, explication: '1 L = 1 dm³ = 1 000 cm³.' },
      { question: 'Volume d’un cube de 3 cm d’arête ?', options: ['9 cm³', '27 cm³', '18 cm³', '12 cm³'], correct: 1, explication: '3 × 3 × 3 = 27 cm³.' },
    ],
  },
  'maths-6e:G9': {
    cours: [
      methode(5, `**Lire les coordonnées géographiques d'un point** :
1. la **latitude** se lit sur le **méridien** du point : c'est l'angle entre l'équateur et le point, de 0° à 90°, suivi de **N** (hémisphère Nord) ou **S** (hémisphère Sud) ;
2. la **longitude** se lit sur le **parallèle** du point : c'est l'angle entre le méridien de Greenwich et le méridien du point, de 0° à 180°, suivi de **E** ou **O** (ouest) ;
3. on écrit (latitude ; longitude), par exemple (20° N ; 15° O).

**Sphère ou boule ?** La sphère est la **surface** (comme un ballon) ; la boule est le **solide plein** (comme une bille).

**Erreurs fréquentes** : inverser latitude et longitude ; oublier N/S ou E/O (20° N et 20° S sont deux parallèles différents) ; croire que les méridiens sont parallèles entre eux (ils se rejoignent aux pôles).`),
    ],
    exemples: [
      {
        titre: 'Écart de latitude sur un même méridien',
        enonce: 'Les points A (12° N ; 10° O) et B (30° S ; 10° O) sont sur le même méridien. Quel est l’écart de latitude entre A et B ?',
        etapes: [
          'A est au nord de l’équateur, B au sud : il faut passer par l’équateur.',
          'De A à l’équateur : 12°. De l’équateur à B : 30°.',
          'Écart : 12° + 30° = 42°.',
        ],
        conclusion: 'L’écart de latitude est de 42°.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Quelle est la latitude d’un point situé sur l’équateur, en degrés ?',
        reponse: { type: 'nombre', valeur: 0, unite: '°' },
        corrige: ['L’équateur est le parallèle de référence.', 'Sa latitude est **0°**.'],
      },
      {
        niveau: 2,
        enonce: 'Un point est sur le méridien de Greenwich. Quelle est sa longitude, en degrés ?',
        reponse: { type: 'nombre', valeur: 0, unite: '°' },
        corrige: ['Le méridien de Greenwich est le méridien de référence.', 'Sa longitude est **0°**.'],
      },
      {
        niveau: 3,
        enonce: 'Deux points P (5° N ; 25° O) et Q (5° N ; 40° E) sont sur le même parallèle. Quel est l’écart de longitude entre eux, en degrés ?',
        reponse: { type: 'nombre', valeur: 65, unite: '°' },
        corrige: ['P est à l’ouest de Greenwich, Q à l’est : on passe par le méridien 0°.', '25° + 40° = **65°**.'],
      },
      {
        niveau: 3,
        enonce: 'Un bateau part du point (10° S ; 30° O) et navigue vers le nord en restant sur le même méridien jusqu’à la latitude 15° N. De combien de degrés de latitude a-t-il changé ?',
        reponse: { type: 'nombre', valeur: 25, unite: '°' },
        corrige: ['De 10° S jusqu’à l’équateur : 10°.', 'De l’équateur à 15° N : 15°.', 'Total : **25°** ; sa longitude reste 30° O.'],
      },
    ],
    questions: [
      { question: 'Quelle est la latitude du pôle Sud ?', reponse: '90° S.' },
      { question: 'Une orange est-elle une sphère ou une boule ?', reponse: 'Une orange pleine ressemble à une boule ; sa peau ressemble à une sphère.' },
    ],
    quiz: [
      { question: 'Les méridiens relient…', options: ['les deux pôles', 'deux points de l’équateur', 'les tropiques'], correct: 0, explication: 'Chaque méridien est un demi-cercle qui va du pôle Nord au pôle Sud.' },
      { question: 'La longitude se compte à partir…', options: ['de l’équateur', 'du méridien de Greenwich', 'du pôle Nord'], correct: 1, explication: 'Le méridien de Greenwich a pour longitude 0°.' },
    ],
  },
};

export default COMPLEMENTS_MATHS_6E_G;
