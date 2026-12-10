// Compléments des chapitres A6 à A10 de Maths 6e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu du chapitre (voir complements/index.js).
const COMPLEMENTS_MATHS_6E_B = {
  'maths-6e:A6': {
    cours: [
      {
        titre: '6. Méthode et erreurs fréquentes',
        texte: `**Méthode pour diviser un décimal par un entier** :
1. on divise la partie entière comme une division euclidienne ;
2. au moment de « descendre » le chiffre des dixièmes, on **place la virgule au quotient** ;
3. on continue en ajoutant des 0 au dividende jusqu'à ce que le reste soit nul (ou jusqu'à la précision demandée).

**Méthode pour diviser par un nombre décimal** : on multiplie le dividende et le diviseur par 10, 100 ou 1 000 pour que le diviseur devienne entier ; le quotient ne change pas. Exemple : 7,2 : 0,45 = 720 : 45 = 16.

**Contrôle** : quotient × diviseur = dividende (pour un quotient exact).

**Erreurs fréquentes** :
- oublier de placer la virgule au quotient au bon moment ;
- croire qu'une division « rend toujours plus petit » : 6 : 0,5 = 12 ;
- dans la division euclidienne, écrire un reste plus grand que le diviseur.`,
      },
    ],
    exemples: [
      {
        titre: 'Un quotient décimal exact',
        enonce: 'Calcule 17 : 4 et vérifie.',
        etapes: [
          'Division euclidienne : 17 = 4 × 4 + 1. Le quotient entier est 4, il reste 1.',
          'On écrit 17 sous la forme 17,00 et on place la virgule au quotient : 4,…',
          'Il reste 1 unité, soit 10 dixièmes. En 10 dixièmes, il y a 2 fois 4 dixièmes (4 × 2 = 8) : on écrit 2 et il reste 2 dixièmes, soit 20 centièmes. 20 : 4 = 5, il ne reste rien.',
          'Quotient : 4,25. Vérification : 4,25 × 4 = 17.',
        ],
        conclusion: '17 : 4 = 4,25.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Quel est le reste de la division euclidienne de 100 par 8 ?',
        reponse: { type: 'nombre', valeur: 4 },
        corrige: ['8 × 12 = 96 et 8 × 13 = 104 > 100 : le quotient est 12.', '100 − 96 = 4, et 4 < 8.', 'Le reste est **4** : 100 = 8 × 12 + 4.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule 6 : 0,25.',
        reponse: { type: 'nombre', valeur: 24 },
        indice: 'Multiplie les deux nombres par 100.',
        corrige: ['6 : 0,25 = 600 : 25.', '600 : 25 = 24 (car 25 × 24 = 600).', '**6 : 0,25 = 24** : il y a 24 quarts dans 6.'],
      },
      {
        niveau: 3,
        enonce: 'Un car de 60 places transporte les 347 élèves d’un collège en excursion. Combien de voyages faut-il au minimum ?',
        reponse: { type: 'nombre', valeur: 6 },
        indice: 'Fais la division euclidienne de 347 par 60, puis réfléchis au reste.',
        corrige: ['347 = 60 × 5 + 47. Donc 5 voyages transportent 300 élèves.', 'Il reste 47 élèves : il faut un voyage de plus.', 'Il faut **6 voyages** au minimum.'],
      },
      {
        niveau: 3,
        enonce: 'Un commerçant achète 12 cahiers pour 2 850 F. Quel est le prix d’un cahier, en F ?',
        reponse: { type: 'nombre', valeur: 237.5, unite: 'F' },
        corrige: ['Prix d’un cahier = 2 850 : 12.', '2 850 = 12 × 237 + 6 ; 6 unités = 60 dixièmes et 60 : 12 = 5.', 'Prix : **237,5 F**. Vérification : 237,5 × 12 = 2 850.'],
      },
    ],
    questions: [
      { question: 'Pourquoi 8,4 : 0,2 = 84 : 2 ?', reponse: 'On a multiplié le dividende et le diviseur par 10 : le quotient ne change pas. 84 : 2 = 42.' },
      { question: 'Le quotient de 10 par 3 est-il un nombre décimal ?', reponse: 'Non : la division ne s’arrête jamais (3,333…). On donne une valeur approchée, par exemple 3,33 au centième.' },
    ],
    quiz: [
      { question: '4,8 : 4 = ?', options: ['1,2', '12', '0,12', '1,02'], correct: 0, explication: '4 : 4 = 1 et 8 dixièmes : 4 = 2 dixièmes, donc 1,2.' },
      { question: 'Dans 59 = 7 × 8 + 3, quel est le reste ?', options: ['7', '8', '3', '59'], correct: 2, explication: 'Le reste est 3, plus petit que le diviseur 7.' },
    ],
  },
  'maths-6e:A7': {
    cours: [
      {
        titre: '5. Méthode et erreurs fréquentes',
        texte: `**Méthode pour calculer une expression** :
1. on calcule d'abord ce qui est **entre parenthèses** (les plus intérieures d'abord) ;
2. puis les **multiplications et divisions**, de gauche à droite ;
3. enfin les **additions et soustractions**, de gauche à droite.

On recopie l'expression à chaque étape en remplaçant seulement ce qu'on vient de calculer.

**Erreurs fréquentes** :
- calculer de gauche à droite sans tenir compte des priorités : 7 + 3 × 6 vaut 25, pas 60 ;
- dans une suite de soustractions, regrouper à tort : 20 − 8 − 2 = 10, et non 20 − 6 = 14 ;
- oublier les parenthèses en traduisant une phrase : « le double de la somme de 4 et 5 » s'écrit 2 × (4 + 5).`,
      },
    ],
    exemples: [
      {
        titre: 'Calculer pas à pas',
        enonce: 'Calcule A = 50 − 4 × (3 + 2 × 2).',
        etapes: [
          'Dans la parenthèse, la multiplication d’abord : 3 + 2 × 2 = 3 + 4 = 7.',
          'A = 50 − 4 × 7.',
          'Multiplication avant soustraction : 4 × 7 = 28.',
          'A = 50 − 28 = 22.',
        ],
        conclusion: 'A = 22.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule 36 : 4 + 5.',
        reponse: { type: 'nombre', valeur: 14 },
        corrige: ['La division est prioritaire : 36 : 4 = 9.', '9 + 5 = **14**.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule 3 × (12 − 5) − 8 : 2.',
        reponse: { type: 'nombre', valeur: 17 },
        corrige: ['Parenthèse : 12 − 5 = 7.', '3 × 7 − 8 : 2 : multiplication et division d’abord, 21 − 4.', 'Résultat : **17**.'],
      },
      {
        niveau: 3,
        enonce: 'Une salle de classe a 8 rangées de 6 tables ; 5 tables sont cassées. Chaque table en bon état reçoit 2 élèves. Combien d’élèves peut-on asseoir ? Écris un seul calcul, puis effectue-le.',
        reponse: { type: 'nombre', valeur: 86 },
        corrige: ['Tables en bon état : 8 × 6 − 5.', 'Élèves : (8 × 6 − 5) × 2 — les parenthèses sont nécessaires.', '8 × 6 = 48 ; 48 − 5 = 43 ; 43 × 2 = **86 élèves**.'],
      },
      {
        niveau: 3,
        enonce: 'Place des parenthèses pour que 6 + 4 × 5 − 2 soit égal à 48. Donne alors la valeur de 6 + 4 × 5 − 2 sans parenthèses.',
        reponse: { type: 'nombre', valeur: 24 },
        indice: 'Essaie de mettre une addition entre parenthèses.',
        corrige: ['Avec (6 + 4) × 5 − 2 = 50 − 2 = 48 : c’est la bonne place.', 'Sans parenthèses : 6 + 4 × 5 − 2 = 6 + 20 − 2.', 'Résultat : **24**. Les parenthèses changent donc la valeur.'],
      },
    ],
    questions: [
      { question: 'Dans 18 − 6 : 3, quelle opération fait-on en premier ?', reponse: 'La division : 6 : 3 = 2, puis 18 − 2 = 16.' },
      { question: 'Comment s’appelle l’expression 5 × (2 + 7) ?', reponse: 'C’est un **produit** : la dernière opération effectuée est la multiplication (5 par la somme 2 + 7).' },
    ],
    quiz: [
      { question: '2 + 3 × 4 = ?', options: ['20', '14', '24', '9'], correct: 1, explication: '3 × 4 = 12 d’abord, puis 2 + 12 = 14.' },
      { question: '(2 + 3) × 4 = ?', options: ['20', '14', '24', '9'], correct: 0, explication: 'Parenthèse d’abord : 5 × 4 = 20.' },
    ],
  },
  'maths-6e:A8': {
    cours: [
      {
        titre: '6. Méthode et erreurs fréquentes',
        texte: `**Reconnaître la proportionnalité** : dans un tableau, on divise chaque nombre de la deuxième ligne par celui de la première. Si on trouve **toujours le même quotient** (le coefficient de proportionnalité), c'est un tableau de proportionnalité.

**Trois méthodes pour calculer une quatrième proportionnelle** :
- le **passage à l'unité** : prix de 1, puis prix de n ;
- le **coefficient** : on multiplie par le coefficient ;
- les **propriétés de linéarité** : si on double une quantité, on double l'autre ; on peut additionner deux colonnes.

**Erreurs fréquentes** :
- croire que tout tableau est proportionnel : l'âge et la taille d'un enfant ne le sont pas ;
- ajouter le même nombre au lieu de multiplier (« 3 → 12, donc 5 → 14 » est faux) ;
- pour un pourcentage, oublier que 25 % de x, c'est x × 25 : 100.`,
      },
    ],
    exemples: [
      {
        titre: 'Trois façons de résoudre le même problème',
        enonce: '4 kg de riz coûtent 2 200 F. Combien coûtent 10 kg ?',
        etapes: [
          'Passage à l’unité : 1 kg coûte 2 200 : 4 = 550 F ; 10 kg coûtent 550 × 10 = 5 500 F.',
          'Coefficient : on multiplie les masses par 550 pour obtenir les prix ; 10 × 550 = 5 500 F.',
          'Linéarité : 10 kg = 4 kg + 4 kg + 2 kg, donc 2 200 + 2 200 + 1 100 = 5 500 F.',
          'Les trois méthodes donnent le même résultat.',
        ],
        conclusion: '10 kg de riz coûtent 5 500 F.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule 25 % de 800.',
        reponse: { type: 'nombre', valeur: 200 },
        corrige: ['25 % de 800, c’est 800 × 25 : 100.', '800 : 100 = 8 et 8 × 25 = **200**.', 'Remarque : 25 %, c’est le quart.'],
      },
      {
        niveau: 2,
        enonce: 'Pour 3 gâteaux, il faut 450 g de farine. Combien de grammes faut-il pour 7 gâteaux ?',
        reponse: { type: 'nombre', valeur: 1050, unite: 'g' },
        corrige: ['Pour 1 gâteau : 450 : 3 = 150 g.', 'Pour 7 gâteaux : 150 × 7 = **1 050 g**.'],
      },
      {
        niveau: 3,
        enonce: 'Un pagne coûte 6 000 F. Le vendeur accorde une réduction de 15 %. Quel est le nouveau prix, en F ?',
        reponse: { type: 'nombre', valeur: 5100, unite: 'F' },
        corrige: ['Réduction : 6 000 × 15 : 100 = 900 F.', 'Nouveau prix : 6 000 − 900 = **5 100 F**.'],
      },
      {
        niveau: 3,
        enonce: 'Sur un plan à l’échelle 1/200, une salle mesure 4,5 cm de long. Quelle est sa longueur réelle, en mètres ?',
        reponse: { type: 'nombre', valeur: 9, unite: 'm' },
        indice: '1 cm sur le plan représente 200 cm en réalité.',
        corrige: ['Longueur réelle = 4,5 × 200 = 900 cm.', '900 cm = 9 m.', 'La salle mesure **9 m** de long.'],
      },
    ],
    questions: [
      { question: 'Le prix d’un taxi qui compte 500 F de prise en charge plus 200 F par km est-il proportionnel à la distance ?', reponse: 'Non : pour 0 km on paie déjà 500 F. 1 km coûte 700 F et 2 km 900 F ; le double de la distance ne donne pas le double du prix.' },
      { question: 'Que signifie une échelle de 1/50 000 ?', reponse: '1 cm sur la carte représente 50 000 cm, soit 500 m, en réalité.' },
    ],
    quiz: [
      { question: 'Le tableau 2 → 6 ; 5 → 15 ; 7 → 21 est-il proportionnel ?', options: ['Oui, coefficient 3', 'Oui, coefficient 4', 'Non'], correct: 0, explication: '6 : 2 = 15 : 5 = 21 : 7 = 3.' },
      { question: '10 % de 3 500 F = ?', options: ['35 F', '350 F', '3 150 F', '3 510 F'], correct: 1, explication: '3 500 : 10 = 350.' },
    ],
  },
  'maths-6e:A9': {
    cours: [
      {
        titre: '6. Méthode et erreurs fréquentes',
        texte: `**Additionner deux relatifs** :
- **même signe** : on garde le signe et on additionne les distances à zéro : (−4) + (−3) = −7 ;
- **signes contraires** : on prend le signe de celui qui a la plus grande distance à zéro et on soustrait les distances : (−9) + (+5) = −4.

**Soustraire un relatif**, c'est **ajouter son opposé** : (+3) − (−5) = (+3) + (+5) = +8.

**Comparer** : un nombre négatif est plus petit qu'un nombre positif ; entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro (−8 < −2).

**Erreurs fréquentes** :
- croire que −8 > −2 parce que 8 > 2 ;
- dans (−9) + (+5), additionner les distances (14) au lieu de les soustraire ;
- oublier de changer le signe du nombre soustrait.`,
      },
    ],
    exemples: [
      {
        titre: 'Une suite de variations de température',
        enonce: 'À Kédougou il fait 22 °C. La température baisse de 5 °C, puis monte de 8 °C, puis baisse de 12 °C. Quelle est la température finale ?',
        etapes: [
          'On traduit chaque variation par un relatif : (+22) + (−5) + (+8) + (−12).',
          'On regroupe les positifs : 22 + 8 = 30. On regroupe les négatifs : (−5) + (−12) = −17.',
          '(+30) + (−17) : signes contraires, distances 30 et 17, signe de 30.',
          '30 − 17 = 13, le résultat est +13.',
        ],
        conclusion: 'La température finale est 13 °C.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule (−8) + (+3).',
        reponse: { type: 'nombre', valeur: -5 },
        corrige: ['Signes contraires : distances 8 et 3.', 'Le signe est celui de −8 (la plus grande distance) ; 8 − 3 = 5.', 'Résultat : **−5**.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule (+2,5) − (+7).',
        reponse: { type: 'nombre', valeur: -4.5 },
        corrige: ['Soustraire +7, c’est ajouter −7 : (+2,5) + (−7).', 'Signes contraires, distances 2,5 et 7 : 7 − 2,5 = 4,5, signe −.', 'Résultat : **−4,5**.'],
      },
      {
        niveau: 3,
        enonce: 'Un plongeur est à −12 m (sous la surface). Il remonte de 5 m puis redescend de 9 m. À quelle altitude se trouve-t-il, en mètres ?',
        reponse: { type: 'nombre', valeur: -16, unite: 'm' },
        corrige: ['Calcul : (−12) + (+5) + (−9).', '(−12) + (+5) = −7.', '(−7) + (−9) = **−16 m** : il est à 16 m sous la surface.'],
      },
      {
        niveau: 3,
        enonce: 'Le matin il fait −4 °C au sommet d’une montagne, l’après-midi 9 °C. De combien de degrés la température a-t-elle monté ?',
        reponse: { type: 'nombre', valeur: 13, unite: '°C' },
        corrige: ['Écart = température finale − température initiale = (+9) − (−4).', 'Soustraire −4, c’est ajouter +4 : 9 + 4.', 'La température a monté de **13 °C**.'],
      },
    ],
    questions: [
      { question: 'Quelle est la somme d’un nombre et de son opposé ?', reponse: 'Zéro : par exemple (−6) + (+6) = 0.' },
      { question: 'Entre −1 et −10, lequel est le plus grand ?', reponse: '−1 : il est plus proche de zéro, donc plus à droite sur la droite graduée.' },
    ],
    quiz: [
      { question: '(−3) + (−4) = ?', options: ['+7', '−7', '−1', '+1'], correct: 1, explication: 'Même signe : on garde − et on additionne 3 + 4.' },
      { question: '(−2) − (−6) = ?', options: ['−8', '+4', '−4', '+8'], correct: 1, explication: 'On ajoute l’opposé : (−2) + (+6) = +4.' },
    ],
  },
  'maths-6e:A10': {
    cours: [
      {
        titre: '5. Méthode et erreurs fréquentes',
        texte: `**Lire les coordonnées d'un point M** :
1. depuis M, on descend (ou monte) verticalement jusqu'à l'axe horizontal : on lit l'**abscisse** ;
2. depuis M, on va horizontalement jusqu'à l'axe vertical : on lit l'**ordonnée** ;
3. on écrit M(abscisse ; ordonnée), **toujours l'abscisse en premier**.

**Placer un point A(3 ; −2)** : on part de l'origine O, on avance de 3 unités vers la droite, puis on descend de 2 unités.

**Erreurs fréquentes** :
- inverser abscisse et ordonnée : A(2 ; 5) et B(5 ; 2) sont deux points différents ;
- compter les traits au lieu des intervalles sur un axe ;
- oublier qu'un point de l'axe des abscisses a une ordonnée nulle, et un point de l'axe des ordonnées une abscisse nulle.`,
      },
    ],
    exemples: [
      {
        titre: 'Trouver le quatrième sommet d’un rectangle',
        enonce: 'A(−1 ; 2), B(4 ; 2) et C(4 ; −1) sont trois sommets du rectangle ABCD. Quelles sont les coordonnées de D ?',
        etapes: [
          'A et B ont la même ordonnée 2 : le côté [AB] est horizontal.',
          'B et C ont la même abscisse 4 : le côté [BC] est vertical.',
          'D est sous A (même abscisse −1) et à la hauteur de C (même ordonnée −1).',
          'Donc D(−1 ; −1).',
        ],
        conclusion: 'D(−1 ; −1).',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Quelle est l’abscisse du point E(−5 ; 3) ?',
        reponse: { type: 'nombre', valeur: -5 },
        corrige: ['Dans E(−5 ; 3), le premier nombre est l’abscisse.', 'L’abscisse de E est **−5**.'],
      },
      {
        niveau: 2,
        enonce: 'Le point M est sur l’axe des abscisses, à 4 unités à gauche de l’origine. Quelle est son abscisse ?',
        reponse: { type: 'nombre', valeur: -4 },
        corrige: ['À gauche de l’origine, les abscisses sont négatives.', 'M est à 4 unités : son abscisse est **−4**, et son ordonnée est 0. M(−4 ; 0).'],
      },
      {
        niveau: 3,
        enonce: 'Dans le plan d’un quartier, l’école est en E(2 ; 3) et la boutique en B(2 ; −4), une unité représentant 100 m. Quelle distance sépare l’école de la boutique, en mètres, en allant tout droit ?',
        reponse: { type: 'nombre', valeur: 700, unite: 'm' },
        corrige: ['E et B ont la même abscisse 2 : ils sont sur une même verticale.', 'Écart des ordonnées : de −4 à 3, il y a 7 unités.', '7 × 100 m = **700 m**.'],
      },
      {
        niveau: 3,
        enonce: 'On donne A(1 ; 1), B(5 ; 1) et C(5 ; 5). Quelle est l’aire du carré ABCD, en unités d’aire ?',
        reponse: { type: 'nombre', valeur: 16 },
        corrige: ['AB : même ordonnée, 5 − 1 = 4 unités. BC : même abscisse, 5 − 1 = 4 unités.', 'Le carré a pour côté 4 ; D(1 ; 5).', 'Aire : 4 × 4 = **16 unités d’aire**.'],
      },
    ],
    questions: [
      { question: 'Dans quelle région du plan sont les points dont les deux coordonnées sont négatives ?', reponse: 'En bas à gauche de l’origine.' },
      { question: 'Que valent les coordonnées de l’origine O ?', reponse: 'O(0 ; 0).' },
    ],
    quiz: [
      { question: 'Le point P(0 ; −3) est situé…', options: ['sur l’axe des abscisses', 'sur l’axe des ordonnées', 'à l’origine'], correct: 1, explication: 'Son abscisse est 0 : il est sur l’axe vertical, 3 unités sous l’origine.' },
      { question: 'Quel point est à droite de l’axe des ordonnées ?', options: ['(−2 ; 5)', '(3 ; −1)', '(0 ; 4)', '(−1 ; −1)'], correct: 1, explication: 'Une abscisse positive place le point à droite : (3 ; −1).' },
    ],
  },
};

export default COMPLEMENTS_MATHS_6E_B;
