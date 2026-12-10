// Compléments des chapitres A1 à A5 de Maths 6e (demande du 10 décembre 2026 : cours et exercices
// plus détaillés). Contenu original SymLab ; s'ajoute au contenu du chapitre (src/contenus/index.js).
const COMPLEMENTS_MATHS_6E_A = {
  'maths-6e:A1': {
    cours: [
      {
        titre: '6. Méthode et erreurs fréquentes',
        texte: `**Méthode pour lire un nombre décimal** : on lit d'abord la partie entière, puis on dit « virgule », puis la partie décimale avec le nom du dernier rang. Par exemple 3,07 se lit « 3 unités et 7 centièmes » ou « 3 virgule zéro sept ».

**Méthode pour placer un chiffre au bon rang** : on écrit le nombre dans un tableau de numération (milliers, centaines, dizaines, unités, virgule, dixièmes, centièmes, millièmes). Un rang vide reçoit un **0** s'il est entre deux chiffres ou entre la virgule et un chiffre.

**Erreurs fréquentes** :
- croire que 2,15 est plus grand que 2,8 parce que 15 est plus grand que 8 : il faut comparer rang par rang (8 dixièmes, c'est plus que 1 dixième) ;
- oublier le 0 : 5 unités et 4 centièmes s'écrit 5,04 et non 5,4 ;
- confondre « chiffre des dixièmes » (un seul chiffre) et « nombre de dixièmes » (tout ce que contient le nombre, compté en dixièmes).`,
      },
    ],
    exemples: [
      {
        titre: 'Décomposer un nombre de plusieurs façons',
        enonce: 'Décompose 30,408 à l’aide des rangs, puis écris-le comme une fraction décimale.',
        etapes: [
          'On range chaque chiffre : 3 dizaines, 0 unité, 4 dixièmes, 0 centième, 8 millièmes.',
          'Décomposition : $30{,}408 = 3 \\times 10 + \\frac{4}{10} + \\frac{8}{1000}$.',
          'Le dernier chiffre est au rang des millièmes : on compte tout en millièmes, 30 408 millièmes.',
          'Fraction décimale : $30{,}408 = \\frac{30\\,408}{1000}$.',
        ],
        conclusion: 'Un même nombre a plusieurs écritures : avec une virgule, décomposée, ou en fraction décimale.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Écris en chiffres : douze unités et quatre millièmes.',
        reponse: { type: 'nombre', valeur: 12.004 },
        indice: 'Les millièmes sont au troisième rang après la virgule.',
        corrige: ['12 unités : 12 avant la virgule.', 'Ni dixièmes ni centièmes : on écrit 0 et 0.', 'Puis 4 millièmes : le nombre est **12,004**.'],
      },
      {
        niveau: 2,
        enonce: 'Combien y a-t-il de centièmes dans 7,4 ?',
        reponse: { type: 'nombre', valeur: 740 },
        indice: '1 unité = 100 centièmes et 1 dixième = 10 centièmes.',
        corrige: ['7 unités font 7 × 100 = 700 centièmes.', '4 dixièmes font 4 × 10 = 40 centièmes.', 'Au total : 700 + 40 = **740 centièmes**.'],
      },
      {
        niveau: 3,
        enonce: 'Un maraîcher pèse un sac d’oignons : 3 kg et 75 g. Écris cette masse en kilogrammes.',
        reponse: { type: 'nombre', valeur: 3.075, unite: 'kg' },
        indice: '1 kg = 1 000 g : 1 g est un millième de kilogramme.',
        corrige: ['1 g = 0,001 kg, donc 75 g = 75 millièmes de kilogramme = 0,075 kg.', 'Attention au 0 des dixièmes : 75 millièmes s’écrit 0,075.', 'Masse : 3 + 0,075 = **3,075 kg**.'],
      },
      {
        niveau: 3,
        enonce: 'Avec les chiffres 0, 3, 5 et 8, utilisés une seule fois chacun, écris le plus grand nombre décimal qui a un seul chiffre avant la virgule.',
        reponse: { type: 'nombre', valeur: 8.53 },
        indice: 'Place le plus grand chiffre au rang qui compte le plus. Un 0 à la fin de la partie décimale ne sert à rien.',
        corrige: [
          'Le rang qui compte le plus est celui des unités : on y met 8.',
          'Puis, dans l’ordre des rangs, 5 (dixièmes), 3 (centièmes), 0 (millièmes) : 8,530.',
          'Le 0 final ne change pas le nombre : la réponse est **8,53** (on peut aussi l’écrire 8,530).',
        ],
      },
    ],
    questions: [
      { question: 'Le nombre 0,7 est-il plus proche de 0 ou de 1 ?', reponse: '0,7 = 7 dixièmes : il est à 3 dixièmes de 1 et à 7 dixièmes de 0, donc plus proche de **1**.' },
      { question: 'Pourquoi ne peut-on pas supprimer le 0 de 4,05 ?', reponse: 'Ce 0 tient le rang des dixièmes. Sans lui, le 5 passerait au rang des dixièmes et on obtiendrait 4,5, un autre nombre.' },
    ],
    quiz: [
      { question: 'Quelle est l’écriture décimale de $\\frac{47}{1000}$ ?', options: ['0,47', '0,047', '4,7', '0,0047'], correct: 1, explication: '47 millièmes : le 7 doit être au troisième rang après la virgule, donc 0,047.' },
      { question: 'Combien de dixièmes y a-t-il dans 5,3 ?', options: ['3', '53', '530', '5'], correct: 1, explication: '5 unités = 50 dixièmes, plus 3 dixièmes : 53 dixièmes.' },
    ],
  },
  'maths-6e:A2': {
    cours: [
      {
        titre: '6. Méthode et erreurs fréquentes',
        texte: `**Méthode pour poser une addition** :
1. on écrit les nombres en colonnes, **virgule sous virgule** (donc unités sous unités, dixièmes sous dixièmes…) ;
2. on complète si besoin par des 0 pour que les parties décimales aient le même nombre de chiffres ;
3. on additionne de droite à gauche en n'oubliant pas les **retenues** ;
4. on place la virgule du résultat sous les autres virgules ;
5. on contrôle avec un **ordre de grandeur**.

**Erreurs fréquentes** :
- aligner les nombres à droite (comme pour les entiers) au lieu d'aligner les virgules : 12,5 + 3,25 n'est pas 12,75 + … mais 15,75 ;
- oublier une retenue qui passe des dixièmes aux unités ;
- oublier la virgule dans le résultat.`,
      },
    ],
    exemples: [
      {
        titre: 'Additionner trois nombres astucieusement',
        enonce: 'Calcule 7,6 + 12,85 + 2,4 de la façon la plus simple.',
        etapes: [
          'On cherche des termes qui donnent un nombre entier : 7,6 + 2,4 = 10.',
          'L’addition est commutative et associative : on peut changer l’ordre et regrouper, 7,6 + 2,4 + 12,85.',
          'On calcule 10 + 12,85 = 22,85.',
          'Contrôle : ordre de grandeur 8 + 13 + 2 = 23, proche de 22,85.',
        ],
        conclusion: '7,6 + 12,85 + 2,4 = 22,85.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule 4,7 + 0,35.',
        reponse: { type: 'nombre', valeur: 5.05 },
        indice: 'Écris 4,7 sous la forme 4,70 avant de poser l’addition.',
        corrige: ['On aligne les virgules : 4,70 + 0,35.', 'Centièmes : 0 + 5 = 5. Dixièmes : 7 + 3 = 10, on écrit 0 et on retient 1.', 'Unités : 4 + 0 + 1 = 5. Résultat : **5,05**.'],
      },
      {
        niveau: 2,
        enonce: 'Quel nombre faut-il ajouter à 6,25 pour obtenir 10 ?',
        reponse: { type: 'nombre', valeur: 3.75 },
        indice: 'Cherche d’abord ce qu’il faut pour aller à 7, puis de 7 à 10.',
        corrige: ['De 6,25 à 7, il manque 0,75.', 'De 7 à 10, il manque 3.', 'Au total : 0,75 + 3 = **3,75**. Vérification : 6,25 + 3,75 = 10.'],
      },
      {
        niveau: 3,
        enonce: 'Awa achète au marché du riz à 2 750 F, du poisson à 1 500 F et des légumes à 875 F. Combien paie-t-elle en tout, en F ?',
        reponse: { type: 'nombre', valeur: 5125, unite: 'F' },
        indice: 'Regroupe d’abord deux prix faciles à ajouter.',
        corrige: ['2 750 + 1 500 = 4 250.', '4 250 + 875 = **5 125 F**.', 'Contrôle : 2 800 + 1 500 + 900 = 5 200, proche de 5 125.'],
      },
      {
        niveau: 3,
        enonce: 'Le périmètre d’un triangle est la somme de ses trois côtés. Les côtés mesurent 4,8 cm, 3,65 cm et 5,07 cm. Calcule le périmètre en cm.',
        reponse: { type: 'nombre', valeur: 13.52, unite: 'cm' },
        corrige: ['On pose 4,80 + 3,65 + 5,07, virgules alignées.', 'Centièmes : 0 + 5 + 7 = 12, on écrit 2 et on retient 1. Dixièmes : 8 + 6 + 0 + 1 = 15, on écrit 5 et on retient 1.', 'Unités : 4 + 3 + 5 + 1 = 13. Périmètre : **13,52 cm**.', 'Contrôle : 5 + 4 + 5 = 14, proche de 13,52.'],
      },
    ],
    questions: [
      { question: 'Pourquoi aligne-t-on les virgules et non les derniers chiffres ?', reponse: 'Pour additionner des chiffres de même rang : unités avec unités, dixièmes avec dixièmes, centièmes avec centièmes.' },
      { question: 'À quoi sert l’ordre de grandeur ?', reponse: 'À repérer une erreur grossière (virgule mal placée, retenue oubliée) : le résultat exact doit être proche du résultat approché.' },
    ],
    quiz: [
      { question: '3,9 + 0,2 = ?', options: ['3,11', '4,1', '3,92', '4,01'], correct: 1, explication: '9 dixièmes + 2 dixièmes = 11 dixièmes = 1 unité et 1 dixième : 3,9 + 0,2 = 4,1.' },
      { question: 'Un ordre de grandeur de 19,8 + 31,2 est…', options: ['5', '50', '500', '0,5'], correct: 1, explication: '20 + 30 = 50.' },
    ],
  },
  'maths-6e:A3': {
    cours: [
      {
        titre: '6. Méthode et erreurs fréquentes',
        texte: `**Méthode pour poser une soustraction** :
1. on écrit le plus grand nombre en haut, **virgule sous virgule** ;
2. on complète la partie décimale du premier nombre par des 0 si elle est plus courte ;
3. on soustrait de droite à gauche ; quand le chiffre du haut est trop petit, on ajoute 10 en haut et 1 en bas au rang suivant (retenue) ;
4. on vérifie par une **addition** : différence + terme soustrait = premier terme.

**Erreurs fréquentes** :
- soustraire « le petit chiffre du grand » dans chaque colonne, sans retenue : 5,2 − 1,7 ne donne pas 4,5 mais 3,5 ;
- oublier de compléter par des 0 : 8 − 2,35 se pose 8,00 − 2,35 ;
- inverser les termes : la soustraction n'est pas commutative.`,
      },
    ],
    exemples: [
      {
        titre: 'Soustraire avec des 0 à compléter',
        enonce: 'Calcule 15 − 6,48 et vérifie le résultat.',
        etapes: [
          'On écrit 15 sous la forme 15,00 pour avoir des centièmes.',
          'Centièmes : 0 − 8 impossible, on fait 10 − 8 = 2 et on retient 1 au rang des dixièmes du bas (4 + 1 = 5).',
          'Dixièmes : 0 − 5 impossible, 10 − 5 = 5, retenue 1 aux unités du bas (6 + 1 = 7). Unités : 5 − 7 impossible, 15 − 7 = 8, retenue aux dizaines (0 + 1 = 1). Dizaines : 1 − 1 = 0.',
          'Résultat 8,52. Vérification : 8,52 + 6,48 = 15.',
        ],
        conclusion: '15 − 6,48 = 8,52.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule 9,6 − 4,3.',
        reponse: { type: 'nombre', valeur: 5.3 },
        corrige: ['Dixièmes : 6 − 3 = 3.', 'Unités : 9 − 4 = 5.', 'Résultat : **5,3**. Vérification : 5,3 + 4,3 = 9,6.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule 20 − 7,25.',
        reponse: { type: 'nombre', valeur: 12.75 },
        indice: 'Écris 20 sous la forme 20,00.',
        corrige: ['20,00 − 7,25, virgules alignées.', 'Centièmes : 10 − 5 = 5 (retenue). Dixièmes : 10 − (2 + 1) = 7 (retenue). Unités : 10 − (7 + 1) = 2 (retenue). Dizaines : 2 − 1 = 1.', 'Résultat : **12,75**. Vérification : 12,75 + 7,25 = 20.'],
      },
      {
        niveau: 3,
        enonce: 'Moussa mesurait 1,38 m l’an dernier ; il mesure aujourd’hui 1,45 m. De combien de centimètres a-t-il grandi ?',
        reponse: { type: 'nombre', valeur: 7, unite: 'cm' },
        corrige: ['On calcule l’écart : 1,45 − 1,38 = 0,07 m.', '1 m = 100 cm, donc 0,07 m = 7 cm.', 'Moussa a grandi de **7 cm**.'],
      },
      {
        niveau: 3,
        enonce: 'Awa a acheté pour 5 125 F de provisions et a donné 5 250 F. Combien le vendeur doit-il lui rendre, en F ?',
        reponse: { type: 'nombre', valeur: 125, unite: 'F' },
        corrige: ['Monnaie rendue = somme donnée − prix payé.', '5 250 − 5 125 = **125 F**.', 'Vérification : 5 125 + 125 = 5 250.'],
      },
    ],
    questions: [
      { question: 'Comment vérifier une soustraction sans la refaire ?', reponse: 'On additionne la différence et le terme soustrait : on doit retrouver le premier terme.' },
      { question: '7,4 − 2,9 et 2,9 − 7,4 donnent-ils le même résultat ?', reponse: 'Non : la soustraction n’est pas commutative. En 6e, on ne calcule que 7,4 − 2,9 = 4,5 ; l’autre sera un nombre négatif (chapitre des relatifs).' },
    ],
    quiz: [
      { question: '10 − 0,1 = ?', options: ['0', '9,9', '9,1', '10,1'], correct: 1, explication: '10 = 9 + 1 = 9 + 10 dixièmes ; on enlève 1 dixième : 9,9.' },
      { question: 'Quelle addition vérifie 8,3 − 2,6 = 5,7 ?', options: ['8,3 + 2,6', '5,7 + 2,6', '5,7 + 8,3', '2,6 + 2,6'], correct: 1, explication: 'Différence + terme soustrait = premier terme : 5,7 + 2,6 = 8,3.' },
    ],
  },
  'maths-6e:A4': {
    cours: [
      {
        titre: '7. Méthode et erreurs fréquentes',
        texte: `**Méthode pour comparer deux nombres décimaux** :
1. on compare les **parties entières** : la plus grande donne le plus grand nombre ;
2. si elles sont égales, on compare les **dixièmes**, puis les **centièmes**, puis les **millièmes**… jusqu'au premier rang où les chiffres diffèrent ;
3. on peut aussi écrire les deux nombres avec le même nombre de chiffres après la virgule (en ajoutant des 0) et comparer comme des entiers.

**Ranger** des nombres dans l'ordre **croissant**, c'est les écrire du plus petit au plus grand ; dans l'ordre **décroissant**, du plus grand au plus petit.

**Erreurs fréquentes** :
- « 3,12 est plus grand que 3,4 car 12 > 4 » : faux, 3,12 = 3,12 et 3,4 = 3,40, or 12 centièmes < 40 centièmes ;
- confondre les signes : la pointe de < ou > est tournée vers le plus petit nombre.`,
      },
    ],
    exemples: [
      {
        titre: 'Ranger cinq nombres',
        enonce: 'Range dans l’ordre croissant : 4,3 ; 4,03 ; 4,33 ; 3,99 ; 4,303.',
        etapes: [
          'Parties entières : 3,99 est le seul à avoir 3, c’est le plus petit.',
          'Les autres ont 4 : on les écrit avec trois chiffres après la virgule, 4,300 ; 4,030 ; 4,330 ; 4,303.',
          'On compare comme des entiers les parties décimales : 030 < 300 < 303 < 330.',
          'Ordre croissant : 3,99 < 4,03 < 4,3 < 4,303 < 4,33.',
        ],
        conclusion: '3,99 < 4,03 < 4,3 < 4,303 < 4,33.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Quel est le plus grand : 6,7 ou 6,68 ?',
        reponse: { type: 'choix', options: ['6,7', '6,68', 'ils sont égaux'], correct: 0 },
        corrige: ['Mêmes unités (6). On compare les dixièmes : 7 contre 6.', '7 > 6, donc **6,7 > 6,68**.'],
      },
      {
        niveau: 2,
        enonce: 'Écris un nombre décimal compris entre 2,5 et 2,6 qui a deux chiffres après la virgule et dont le chiffre des centièmes est 3.',
        reponse: { type: 'nombre', valeur: 2.53 },
        indice: '2,5 = 2,50 et 2,6 = 2,60.',
        corrige: ['2,5 = 2,50 et 2,6 = 2,60 : les nombres cherchés sont 2,51 ; 2,52 ; … ; 2,59.', 'Le chiffre des centièmes doit être 3 : c’est **2,53**.'],
      },
      {
        niveau: 3,
        enonce: 'Quatre élèves ont couru le 50 m : Fatou en 8,7 s, Ibrahima en 8,07 s, Aminata en 8,71 s et Cheikh en 8,17 s. Combien de secondes a mis le plus rapide ?',
        reponse: { type: 'nombre', valeur: 8.07, unite: 's' },
        indice: 'Le plus rapide est celui qui met le moins de temps.',
        corrige: ['On cherche le plus petit temps. On écrit tout avec deux décimales : 8,70 ; 8,07 ; 8,71 ; 8,17.', 'Mêmes unités : on compare les dixièmes, 0 est le plus petit (8,07).', 'Le plus rapide est Ibrahima, en **8,07 s**.'],
      },
      {
        niveau: 3,
        enonce: 'Encadre 17,846 entre deux nombres consécutifs ayant un seul chiffre après la virgule. Donne le plus petit des deux.',
        reponse: { type: 'nombre', valeur: 17.8 },
        corrige: ['Avec un chiffre après la virgule, on compte en dixièmes : 17,846 contient 178 dixièmes et un peu plus.', 'Donc 17,8 < 17,846 < 17,9.', 'Le plus petit est **17,8**.'],
      },
    ],
    questions: [
      { question: 'Existe-t-il un nombre décimal entre 1,4 et 1,5 ?', reponse: 'Oui, et même une infinité : 1,41 ; 1,45 ; 1,499… Entre deux décimaux différents, on peut toujours en intercaler un autre.' },
      { question: 'Sur une droite graduée, où se trouve le plus grand de deux nombres ?', reponse: 'Le plus à droite, si la droite est orientée de gauche à droite.' },
    ],
    quiz: [
      { question: 'Quel signe convient : 0,09 … 0,1 ?', options: ['<', '>', '='], correct: 0, explication: '0,09 = 9 centièmes et 0,1 = 10 centièmes : 0,09 < 0,1.' },
      { question: 'Dans l’ordre décroissant, quel nombre vient en premier : 5,5 ; 5,55 ; 5,505 ?', options: ['5,5', '5,55', '5,505'], correct: 1, explication: '5,550 > 5,505 > 5,500 : le plus grand est 5,55.' },
    ],
  },
  'maths-6e:A5': {
    cours: [
      {
        titre: '6. Méthode et erreurs fréquentes',
        texte: `**Méthode pour multiplier deux nombres décimaux** :
1. on effectue la multiplication **sans tenir compte des virgules** ;
2. on compte le **nombre total de chiffres après la virgule** dans les deux facteurs ;
3. on place la virgule dans le produit pour qu'il ait autant de chiffres après la virgule ;
4. on contrôle avec un **ordre de grandeur**.

Exemple : 2,5 × 1,3 → 25 × 13 = 325 ; il y a 1 + 1 = 2 chiffres après les virgules, donc 2,5 × 1,3 = 3,25. Contrôle : 3 × 1 = 3.

**Erreurs fréquentes** :
- aligner les virgules comme pour l'addition : inutile pour la multiplication ;
- oublier un chiffre après la virgule quand le produit se termine par 0 : 0,5 × 0,4 → 5 × 4 = 20, deux chiffres après la virgule, 0,20 = 0,2 ;
- croire qu'une multiplication « agrandit » toujours : multiplier par un nombre plus petit que 1 rend plus petit (8 × 0,5 = 4).`,
      },
    ],
    exemples: [
      {
        titre: 'Multiplier deux décimaux',
        enonce: 'Calcule 3,6 × 0,25.',
        etapes: [
          'Sans les virgules : 36 × 25 = 900.',
          'Chiffres après la virgule : 1 (dans 3,6) + 2 (dans 0,25) = 3.',
          'On place la virgule pour avoir 3 chiffres après : 0,900 = 0,9.',
          'Contrôle : 3,6 × 0,25 revient à prendre le quart de 3,6, soit 0,9.',
        ],
        conclusion: '3,6 × 0,25 = 0,9.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule 4,2 × 100.',
        reponse: { type: 'nombre', valeur: 420 },
        corrige: ['Multiplier par 100 décale chaque chiffre de deux rangs vers la gauche (la virgule se déplace de deux rangs vers la droite).', '4,2 → 420 (on complète par un 0).', '**4,2 × 100 = 420**.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule 1,5 × 1,5.',
        reponse: { type: 'nombre', valeur: 2.25 },
        corrige: ['15 × 15 = 225.', '1 + 1 = 2 chiffres après la virgule : 2,25.', '**1,5 × 1,5 = 2,25** (c’est le carré de 1,5).'],
      },
      {
        niveau: 3,
        enonce: 'Le litre de gasoil coûte 755 F. Combien paie-t-on pour 12,5 L, en F ?',
        reponse: { type: 'nombre', valeur: 9437.5, unite: 'F' },
        indice: '12,5 L = 12 L + 0,5 L.',
        corrige: ['Prix = 755 × 12,5.', '755 × 12 = 9 060 et 755 × 0,5 = 377,5.', '9 060 + 377,5 = **9 437,5 F**.', 'Contrôle : 750 × 12 ≈ 9 000.'],
      },
      {
        niveau: 3,
        enonce: 'Un terrain rectangulaire mesure 24,5 m sur 12,4 m. Calcule son aire en m².',
        reponse: { type: 'nombre', valeur: 303.8, unite: 'm²' },
        corrige: ['Aire du rectangle = longueur × largeur = 24,5 × 12,4.', 'Sans virgules : 245 × 124 = 30 380 ; 1 + 1 = 2 chiffres après la virgule : 303,80.', 'Aire : **303,8 m²**. Contrôle : 25 × 12 = 300.'],
      },
    ],
    questions: [
      { question: 'Pourquoi 6 × 0,5 est-il plus petit que 6 ?', reponse: 'Multiplier par 0,5, c’est prendre la moitié : 6 × 0,5 = 3. Multiplier par un nombre plus petit que 1 donne un résultat plus petit.' },
      { question: 'Combien de chiffres après la virgule aura 0,3 × 0,07 ?', reponse: '1 + 2 = 3 chiffres : 3 × 7 = 21, donc 0,3 × 0,07 = 0,021.' },
    ],
    quiz: [
      { question: '0,4 × 0,2 = ?', options: ['0,8', '0,08', '8', '0,008'], correct: 1, explication: '4 × 2 = 8 et 2 chiffres après la virgule : 0,08.' },
      { question: 'Un ordre de grandeur de 9,8 × 5,1 est…', options: ['5', '50', '500', '15'], correct: 1, explication: '10 × 5 = 50.' },
    ],
  },
};

export default COMPLEMENTS_MATHS_6E_A;
