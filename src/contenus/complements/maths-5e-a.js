// Compléments des chapitres A1 à A6 de Maths 5e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu du chapitre (voir complements/index.js).
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_MATHS_5E_A = {
  'maths-5e:A1': {
    cours: [
      methode(5, `**Méthode pour calculer une expression avec des puissances** :
- on calcule d'abord l'intérieur des parenthèses ;
- on remplace chaque puissance par sa valeur ;
- on termine par × et :, puis par + et −, de gauche à droite.

**Méthode pour écrire avec une seule puissance** : on regarde ce qui est commun aux deux facteurs.
- Même base : on garde la base et on **ajoute** les exposants, 4² × 4⁵ = 4⁷.
- Même exposant : on **multiplie** les bases et on garde l'exposant, 4³ × 25³ = 100³.
- Ni l'un ni l'autre : on calcule chaque puissance, 2³ × 3² = 8 × 9 = 72.

**Le signe d'une puissance de 10 dans un tableau de numération** : multiplier par 10³, c'est donner à chaque chiffre une valeur mille fois plus grande. La virgule paraît se décaler de trois rangs vers la droite.

**Erreurs fréquentes** :
- lire 5³ comme 5 × 3 (on trouve 15 au lieu de 125) ;
- écrire 3² × 3⁴ = 9⁶ : la base ne change pas, c'est 3⁶ ;
- écrire (4 + 3)² = 4² + 3² : la règle vaut pour un produit, pas pour une somme.`),
    ],
    exemples: [
      {
        titre: 'Un volume avec une puissance',
        enonce: 'Une citerne a la forme d’un cube de 1,2 m d’arête. Quel est son volume en m³, puis en litres ?',
        etapes: ['Le volume d’un cube d’arête a est a³.', '1,2² = 1,44.', '1,2³ = 1,44 × 1,2 = 1,728.', '1 m³ vaut 10³ L : on multiplie par 1 000, donc 1,728 × 1 000 = 1 728.'],
        conclusion: 'Le volume est **1,728 m³**, c’est-à-dire **1 728 L**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule 0,56 × 10³.',
        reponse: { type: 'nombre', valeur: 560 },
        corrige: ['10³ = 1 000.', 'Multiplier par 1 000 décale la virgule de trois rangs vers la droite : 0,56 × 1 000 = **560**.'],
      },
      {
        niveau: 2,
        enonce: 'Laquelle de ces écritures est égale à 2⁵ × 50⁵ ?',
        reponse: { type: 'choix', options: ['100⁵', '100¹⁰', '52⁵', '100²⁵'], correct: 0 },
        corrige: ['Les exposants sont les mêmes : on multiplie les bases et on garde l’exposant.', '2⁵ × 50⁵ = (2 × 50)⁵ = 100⁵.', 'La réponse est **100⁵**.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule (7 − 4)³ + 2 × 5².',
        reponse: { type: 'nombre', valeur: 77 },
        indice: 'Parenthèses, puissances, multiplication, puis addition.',
        corrige: ['Parenthèses : 7 − 4 = 3.', 'Puissances : 3³ = 27 et 5² = 25.', 'Multiplication : 2 × 25 = 50.', 'Addition : 27 + 50 = **77**.'],
      },
      {
        niveau: 3,
        enonce: 'Dans un bocal, le nombre de bactéries double toutes les heures. Il y en a 500 au départ. Combien y en a-t-il après 6 heures ?',
        reponse: { type: 'nombre', valeur: 32000 },
        indice: 'Après 1 heure : 500 × 2. Après 2 heures : 500 × 2 × 2.',
        corrige: ['Après 6 heures, on a multiplié 6 fois par 2, c’est-à-dire par 2⁶.', '2⁶ = 64.', '500 × 64 = 32 000.', 'Il y a **32 000 bactéries** après 6 heures.'],
      },
    ],
    questions: [
      { question: 'Une puissance d’un nombre est-elle toujours plus grande que ce nombre ?', reponse: 'Non. Si le nombre est entre 0 et 1, ses puissances sont plus petites : 0,5² = 0,25 et 0,25 < 0,5.' },
      { question: 'Que valent 1⁸ et 0⁸ ?', reponse: '1⁸ = 1, car un produit de facteurs égaux à 1 vaut 1. 0⁸ = 0, car un produit de facteurs nuls vaut 0.' },
    ],
    quiz: [
      { question: '(2³)⁴ s’écrit :', options: ['2⁷', '2¹²', '8⁷', '6⁴'], correct: 1, explication: 'Puissance d’une puissance : on multiplie les exposants, 3 × 4 = 12.' },
      { question: '4,07 × 10² est égal à :', options: ['4,0700', '40,7', '407', '4 070'], correct: 2, explication: 'On multiplie par 100 : 4,07 × 100 = 407.' },
    ],
  },
  'maths-5e:A2': {
    cours: [
      methode(5, `**Méthode pour décomposer en facteurs premiers** : on divise par 2 tant que c'est possible, puis par 3, puis par 5, puis par 7…, jusqu'à obtenir 1. On écrit le produit de tous les diviseurs utilisés.

**Méthode pour le PGCD et le PPCM avec les décompositions** :
- **PGCD** : seulement les facteurs **communs**, avec le **plus petit** exposant ;
- **PPCM** : **tous** les facteurs, avec le **plus grand** exposant.

Exemple : 24 = 2³ × 3 et 90 = 2 × 3² × 5. PGCD : 2 × 3 = 6. PPCM : 2³ × 3² × 5 = 360.

**PGCD ou PPCM ?** On **partage** des quantités en lots identiques, les plus nombreux possible : PGCD. On cherche quand deux événements réguliers **se retrouvent** : PPCM.

**Erreurs fréquentes** :
- oublier que 1 divise tous les nombres et que tout nombre se divise lui-même ;
- croire que 1 est premier, ou que 91 l'est (91 = 7 × 13) ;
- regarder seulement le dernier chiffre pour la divisibilité par 3 : c'est la **somme** des chiffres qui compte.`),
    ],
    exemples: [
      {
        titre: 'Carreler une salle sans couper',
        enonce: 'Le sol d’une salle mesure 480 cm sur 360 cm. On veut le couvrir de carreaux carrés entiers, les plus grands possible. Quel est leur côté, et combien en faut-il ?',
        etapes: [
          'Le côté du carreau doit diviser 480 et 360, et être le plus grand possible : c’est leur PGCD.',
          '480 = 2⁵ × 3 × 5 et 360 = 2³ × 3² × 5.',
          'Facteurs communs avec le plus petit exposant : 2³ × 3 × 5 = 120.',
          'Dans la longueur : 480 : 120 = 4 carreaux. Dans la largeur : 360 : 120 = 3 carreaux.',
          'Nombre de carreaux : 4 × 3 = 12.',
        ],
        conclusion: 'Des carreaux de **120 cm** de côté, il en faut **12**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Lequel de ces nombres est divisible à la fois par 2 et par 3 ?',
        reponse: { type: 'choix', options: ['124', '135', '174', '203'], correct: 2 },
        corrige: ['Divisible par 2 : le nombre est pair. Il reste 124 et 174.', 'Divisible par 3 : la somme des chiffres est un multiple de 3. 1 + 2 + 4 = 7, non ; 1 + 7 + 4 = 12, oui.', 'C’est **174**.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule le PPCM de 12 et 15.',
        reponse: { type: 'nombre', valeur: 60 },
        corrige: ['12 = 2² × 3 et 15 = 3 × 5.', 'On prend tous les facteurs avec le plus grand exposant : 2² × 3 × 5 = 60.', 'Le PPCM de 12 et 15 est **60**.'],
      },
      {
        niveau: 2,
        enonce: 'Combien le nombre 28 a-t-il de diviseurs ?',
        reponse: { type: 'nombre', valeur: 6 },
        indice: 'Cherche-les par deux : 1 et 28, puis 2 et…',
        corrige: ['28 = 1 × 28 = 2 × 14 = 4 × 7.', 'Les diviseurs sont 1, 2, 4, 7, 14 et 28.', 'Il y en a **6**.'],
      },
      {
        niveau: 3,
        enonce: 'Une école a 126 filles et 90 garçons. On veut former le plus grand nombre d’équipes identiques, avec le même nombre de filles dans chacune et le même nombre de garçons. Combien d’équipes peut-on former ?',
        reponse: { type: 'nombre', valeur: 18 },
        indice: 'Le nombre d’équipes doit diviser 126 et 90.',
        corrige: ['126 = 2 × 3² × 7 et 90 = 2 × 3² × 5.', 'PGCD : 2 × 3² = 18.', 'On forme **18 équipes**, avec 126 : 18 = 7 filles et 90 : 18 = 5 garçons dans chacune.'],
      },
    ],
    questions: [
      { question: 'Quel est le PGCD de deux nombres premiers différents, comme 7 et 11 ?', reponse: 'C’est 1 : un nombre premier n’a que deux diviseurs, 1 et lui-même. Leur seul diviseur commun est 1.' },
      { question: 'Un nombre divisible par 2 et par 5 est-il divisible par 10 ?', reponse: 'Oui. Il est pair et se termine par 0 ou 5 : il se termine donc par 0.' },
    ],
    quiz: [
      { question: 'La décomposition de 60 en facteurs premiers est :', options: ['4 × 15', '2² × 3 × 5', '2 × 3 × 10', '6 × 10'], correct: 1, explication: '60 = 2 × 2 × 3 × 5 = 2² × 3 × 5 ; 4, 15, 6 et 10 ne sont pas premiers.' },
      { question: 'Deux lampes clignotent, l’une toutes les 6 s, l’autre toutes les 8 s. Elles clignotent ensemble toutes les :', options: ['2 s', '14 s', '24 s', '48 s'], correct: 2, explication: 'Le PPCM de 6 et 8 est 24.' },
    ],
  },
  'maths-5e:A3': {
    cours: [
      methode(5, `**Méthode pour additionner ou soustraire** :
- on cherche un dénominateur commun (le PPCM des dénominateurs est le plus petit) ;
- on transforme chaque fraction ;
- on additionne (ou on soustrait) les **numérateurs** et on **garde** le dénominateur ;
- on simplifie le résultat.

**Méthode pour multiplier** : on multiplie les numérateurs entre eux et les dénominateurs entre eux. On gagne du temps en simplifiant **avant** de multiplier : dans $\\frac{5}{6} \\times \\frac{3}{10}$, on simplifie 5 avec 10 et 3 avec 6, et il reste $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.

**Prendre une fraction d'une quantité**, c'est multiplier : les $\\frac{3}{4}$ de 60 valent 60 : 4 × 3 = 45.

**Méthode pour comparer** : on peut comparer à 1, réduire au même dénominateur, ou calculer les quotients.

**Erreurs fréquentes** :
- additionner les dénominateurs ;
- chercher un dénominateur commun pour une multiplication : ce n'est pas nécessaire ;
- croire que $\\frac{1}{5}$ est plus grand que $\\frac{1}{4}$ parce que 5 est plus grand que 4.`),
    ],
    exemples: [
      {
        titre: 'Une fraction de ce qui reste',
        enonce: 'Un maraîcher vend les $\\frac{2}{3}$ de ses 90 kg de tomates le matin, puis les $\\frac{2}{5}$ de ce qui reste l’après-midi. Quelle masse lui reste-t-il le soir ?',
        etapes: ['Vendu le matin : 90 : 3 × 2 = 60, donc 60 kg.', 'Il reste : 90 − 60 = 30, donc 30 kg.', 'Vendu l’après-midi : 30 : 5 × 2 = 12, donc 12 kg.', 'Reste le soir : 30 − 12 = 18.'],
        conclusion: 'Il lui reste **18 kg** de tomates.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule les $\\frac{3}{5}$ de 45.',
        reponse: { type: 'nombre', valeur: 27 },
        corrige: ['On divise par 5 : 45 : 5 = 9.', 'On multiplie par 3 : 9 × 3 = **27**.'],
      },
      {
        niveau: 2,
        enonce: 'Laquelle de ces fractions est la plus grande ?',
        reponse: { type: 'choix', options: ['$\\frac{2}{3}$', '$\\frac{3}{4}$', '$\\frac{7}{12}$', '$\\frac{5}{6}$'], correct: 3 },
        indice: 'Écris-les toutes avec le dénominateur 12.',
        corrige: ['Avec le dénominateur 12, on obtient 8 douzièmes, 9 douzièmes, 7 douzièmes et 10 douzièmes.', 'La plus grande est **$\\frac{5}{6}$**.'],
      },
      {
        niveau: 2,
        enonce: 'Quel est le résultat de $\\frac{7}{8} - \\frac{1}{4}$ ?',
        reponse: { type: 'choix', options: ['$\\frac{6}{4}$', '$\\frac{5}{8}$', '$\\frac{6}{8}$', '$\\frac{3}{8}$'], correct: 1 },
        corrige: ['Dénominateur commun 8 : $\\frac{1}{4} = \\frac{2}{8}$.', '$\\frac{7}{8} - \\frac{2}{8} = \\frac{5}{8}$.', 'Le résultat est **$\\frac{5}{8}$**.'],
      },
      {
        niveau: 3,
        enonce: 'Un réservoir est plein aux $\\frac{3}{4}$. On utilise 60 L et il reste la moitié du réservoir. Quelle est la contenance totale du réservoir, en litres ?',
        reponse: { type: 'nombre', valeur: 240, unite: 'L' },
        indice: 'Quelle fraction du réservoir représentent les 60 L ?',
        corrige: ['Les 60 L représentent $\\frac{3}{4} - \\frac{1}{2} = \\frac{1}{4}$ du réservoir.', 'Le réservoir entier contient 4 fois plus : 60 × 4 = 240.', 'La contenance est **240 L**.'],
      },
    ],
    questions: [
      { question: 'Quand on multiplie un nombre positif par une fraction plus petite que 1, le résultat est-il plus grand ou plus petit ?', reponse: 'Plus petit, car on ne prend qu’une partie du nombre : les $\\frac{2}{3}$ de 12 valent 8.' },
      { question: 'Comment vérifier que deux fractions sont égales sans les simplifier ?', reponse: 'On compare les produits en croix : $\\frac{6}{9}$ et $\\frac{10}{15}$ sont égales, car 6 × 15 = 9 × 10 = 90.' },
    ],
    quiz: [
      { question: '$\\frac{5}{12} + \\frac{1}{4}$ est égal à :', options: ['$\\frac{6}{16}$', '$\\frac{2}{3}$', '$\\frac{6}{12}$', '$\\frac{5}{48}$'], correct: 1, explication: '$\\frac{1}{4}$ vaut 3 douzièmes ; 5 et 3 douzièmes font 8 douzièmes, soit $\\frac{2}{3}$.' },
      { question: '$\\frac{3}{4}$ divisé par 2 est égal à :', options: ['$\\frac{3}{2}$', '$\\frac{6}{4}$', '$\\frac{3}{8}$', '$\\frac{1}{2}$'], correct: 2, explication: 'Diviser par 2, c’est multiplier le dénominateur par 2 : 3 huitièmes.' },
    ],
  },
  'maths-5e:A4': {
    cours: [
      methode(5, `**Comment savoir si un tableau est proportionnel ?** On calcule les quotients « seconde ligne : première ligne ». S'ils sont **tous** égaux, le tableau est proportionnel et ce quotient est le coefficient.

**Trois méthodes pour compléter une colonne** (5 kg coûtent 2 000 F, on cherche le prix de 7 kg) :
- par le coefficient : 2 000 : 5 = 400, puis 7 × 400 = 2 800 ;
- par le passage à l'unité : 1 kg coûte 400 F, donc 7 kg coûtent 2 800 F ;
- par addition de colonnes : 5 kg et 2 kg font 7 kg, donc 2 000 + 800 = 2 800.

**Pourcentage** : prendre 15 %, c'est multiplier par 0,15. Une baisse de 15 % laisse 85 % du prix, car 100 − 15 = 85.

**Échelle** : on met d'abord les deux longueurs dans la **même unité**. À l'échelle $\\frac{1}{500}$, 1 cm du plan représente 500 cm, soit 5 m.

**Erreurs fréquentes** :
- vérifier une seule colonne au lieu de toutes ;
- croire que deux grandeurs qui augmentent ensemble sont forcément proportionnelles (l'âge et la taille ne le sont pas) ;
- additionner deux pourcentages qui ne portent pas sur la même quantité.`),
    ],
    exemples: [
      {
        titre: 'Une remise au marché',
        enonce: 'Un sac affiché 12 500 F est soldé à −20 %. Quel est le nouveau prix ?',
        etapes: ['Montant de la remise : 20 % de 12 500 F, soit 12 500 × 0,2 = 2 500.', 'Nouveau prix : 12 500 − 2 500 = 10 000.', 'Vérification : il reste 80 % du prix, et 12 500 × 0,8 = 10 000.'],
        conclusion: 'Le sac coûte **10 000 F**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: '3 kg de riz coûtent 1 350 F. Combien coûtent 7 kg (en F) ?',
        reponse: { type: 'nombre', valeur: 3150, unite: 'F' },
        corrige: ['Prix de 1 kg : 1 350 : 3 = 450 F.', 'Prix de 7 kg : 7 × 450 = **3 150 F**.'],
      },
      {
        niveau: 2,
        enonce: 'Dans un collège de 640 élèves, 336 sont des filles. Quel est le pourcentage de filles ?',
        reponse: { type: 'nombre', valeur: 52.5, unite: '%' },
        corrige: ['On calcule la proportion : 336 : 640 = 0,525.', 'On la multiplie par 100 : 0,525 × 100 = 52,5.', 'Il y a **52,5 %** de filles.'],
      },
      {
        niveau: 2,
        enonce: 'Laquelle de ces situations est une situation de proportionnalité ?',
        reponse: { type: 'choix', options: ['L’âge d’un enfant et sa taille', 'Le nombre de tickets de car et le prix payé, à 300 F le ticket', 'Le prix d’un taxi avec 500 F au départ puis 100 F par km', 'Le côté d’un carré et son aire'], correct: 1 },
        corrige: ['Le prix payé est toujours 300 fois le nombre de tickets : c’est une situation de proportionnalité.', 'Pour le taxi, 1 km coûte 600 F et 2 km coûtent 700 F : le prix ne double pas.', 'Réponse : **les tickets de car**.'],
      },
      {
        niveau: 3,
        enonce: 'Sur une carte, 6 cm représentent 15 km. Quelle distance réelle, en km, représentent 9,2 cm ?',
        reponse: { type: 'nombre', valeur: 23, unite: 'km' },
        indice: 'Cherche d’abord ce que représente 1 cm.',
        corrige: ['1 cm représente 15 : 6 = 2,5 km.', '9,2 cm représentent 9,2 × 2,5 = 23 km.', 'La distance réelle est **23 km**.'],
      },
    ],
    questions: [
      { question: 'Un prix augmente de 10 %, puis baisse de 10 %. Revient-il à sa valeur de départ ?', reponse: 'Non. 1 000 F deviennent 1 100 F, puis on retire 10 % de 1 100 F, soit 110 F : il reste 990 F.' },
      { question: 'Quelle est l’unité du coefficient quand on passe d’une masse en kg à un prix en F ?', reponse: 'Le franc par kilogramme (F/kg) : c’est le prix d’un kilogramme.' },
    ],
    quiz: [
      { question: 'Une voiture roule à 80 km/h. En 1 h 30 min, elle parcourt :', options: ['104 km', '110 km', '120 km', '130 km'], correct: 2, explication: '1 h 30 min, c’est 1,5 h, et 80 × 1,5 = 120.' },
      { question: 'Un article de 8 000 F augmente de 5 %. Il coûte alors :', options: ['8 005 F', '8 400 F', '8 500 F', '12 000 F'], correct: 1, explication: '5 % de 8 000 F font 400 F, et 8 000 + 400 = 8 400.' },
    ],
  },
  'maths-5e:A5': {
    cours: [
      methode(5, `**Méthode pour additionner** :
- **même signe** : on garde ce signe et on ajoute les distances à zéro, (−3) + (−5) = −8 ;
- **signes contraires** : on prend le signe du nombre qui a la plus grande distance à zéro, et on soustrait les distances, (−9) + (+4) = −5.

**Méthode pour soustraire** : on remplace la soustraction par l'addition de l'**opposé**, (−2) − (+6) = (−2) + (−6) = −8.

**Méthode pour une longue somme algébrique** : on regroupe les termes positifs d'un côté, les termes négatifs de l'autre, puis on fait la dernière opération.

**Signe d'un produit de plusieurs facteurs** : on compte les facteurs négatifs. S'il y en a un nombre **pair**, le produit est positif ; un nombre **impair**, il est négatif.

**Erreurs fréquentes** :
- appliquer la règle des signes du produit à une addition : (−3) + (−4) = −7, et non +7 ;
- croire que −8 est plus grand que −3 parce que 8 est plus grand que 3 ;
- écrire deux signes à la suite sans parenthèses : on écrit 5 × (−2), pas 5 × −2.`),
    ],
    exemples: [
      {
        titre: 'Regrouper les termes',
        enonce: 'Calcule D = 7,5 − 12 + 3,5 − 6 + 4.',
        etapes: ['Termes positifs : 7,5 + 3,5 + 4 = 15.', 'Termes négatifs : −12 − 6 = −18.', 'Dernière opération : 15 − 18 = −3.'],
        conclusion: 'D = **−3**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Calcule (−8) − (−3).',
        reponse: { type: 'nombre', valeur: -5 },
        corrige: ['On ajoute l’opposé de −3 : (−8) + (+3).', 'Signes contraires : 8 − 3 = 5, et le signe est celui de −8.', 'Résultat : **−5**.'],
      },
      {
        niveau: 2,
        enonce: 'Quel est le signe du produit (−2) × 5 × (−1) × (−3) × 4 ?',
        reponse: { type: 'choix', options: ['positif', 'négatif', 'le produit est nul'], correct: 1 },
        corrige: ['Les facteurs négatifs sont −2, −1 et −3 : il y en a trois.', 'Trois est impair : le produit est **négatif**. Il vaut −120.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule (−36) : (+9) + (−2) × (−5).',
        reponse: { type: 'nombre', valeur: 6 },
        indice: 'La division et la multiplication passent avant l’addition.',
        corrige: ['(−36) : (+9) = −4.', '(−2) × (−5) = 10.', '−4 + 10 = **6**.'],
      },
      {
        niveau: 3,
        enonce: 'Un plongeur est à 18 m sous la surface de la mer. Il remonte de 7,5 m, puis redescend de 4 m. À quelle altitude se trouve-t-il, en mètres ? (la surface est à 0 m)',
        reponse: { type: 'nombre', valeur: -14.5, unite: 'm' },
        corrige: ['Départ : −18 m.', 'Il remonte : −18 + 7,5 = −10,5.', 'Il redescend : −10,5 − 4 = −14,5.', 'Son altitude est **−14,5 m**.'],
      },
    ],
    questions: [
      { question: 'Quel nombre est son propre opposé ?', reponse: 'Zéro : il est à la distance 0 de l’origine, et 0 + 0 = 0.' },
      { question: 'Comment calculer la distance entre les points d’abscisses −4 et 3 ?', reponse: 'On soustrait la plus petite abscisse de la plus grande : 3 − (−4) = 7. La distance est de 7 unités.' },
    ],
    quiz: [
      { question: '−5 − 8 est égal à :', options: ['3', '−3', '13', '−13'], correct: 3, explication: 'On ajoute deux nombres négatifs : −5 − 8 = −13.' },
      { question: 'Le nombre x tel que x + 4 = −1 est :', options: ['3', '−5', '5', '−3'], correct: 1, explication: 'x = −1 − 4 = −5.' },
    ],
  },
  'maths-5e:A6': {
    cours: [
      methode(4, `**Méthode pour représenter un tableau** :
- on trace deux axes perpendiculaires et on **nomme** chaque axe avec son unité ;
- on cherche la plus grande valeur de chaque ligne pour choisir la valeur d'un carreau ;
- chaque colonne donne un point : première ligne en **abscisse**, seconde ligne en **ordonnée** ;
- on relie les points seulement si les valeurs intermédiaires ont un sens (une température oui, un nombre d'élèves non).

**Choisir la valeur d'un carreau** : avec 10 carreaux et une valeur maximale de 460, un carreau doit valoir au moins 46. On prend un nombre pratique : 50.

**Lire un graphique** : pour trouver l'ordonnée d'un point, on part de l'abscisse, on monte jusqu'au point, puis on rejoint l'axe vertical.

**Proportionnalité** : les points sont **alignés avec l'origine**. S'ils sont alignés sans passer par l'origine, les grandeurs ne sont pas proportionnelles.

**Erreurs fréquentes** :
- inverser abscisse et ordonnée ;
- graduer un axe avec les valeurs du tableau à intervalles réguliers (0, 5, 20, 30…) : un carreau vaut toujours la même chose ;
- oublier d'écrire ce que représente chaque axe.`),
    ],
    exemples: [
      {
        titre: 'L’eau dans un fût déjà entamé',
        enonce: 'Un fût contient 10 cm d’eau. On ouvre un robinet : durée (min) : 0 ; 1 ; 2 ; 3 et hauteur (cm) : 10 ; 15 ; 20 ; 25. La hauteur est-elle proportionnelle à la durée ?',
        etapes: [
          'Les points sont (0 ; 10), (1 ; 15), (2 ; 20) et (3 ; 25).',
          'La hauteur augmente de 5 cm à chaque minute : les points sont alignés.',
          'Le premier point est (0 ; 10) : la droite ne passe pas par l’origine.',
          'Contrôle par les quotients : 15 : 1 = 15, mais 20 : 2 = 10.',
        ],
        conclusion: 'Les points sont alignés, mais pas avec l’origine : la hauteur **n’est pas proportionnelle** à la durée.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Les ordonnées d’un tableau vont de 0 à 75. L’axe vertical a 10 carreaux. Quelle valeur convient pour un carreau ?',
        reponse: { type: 'choix', options: ['1', '5', '10', '100'], correct: 2 },
        corrige: ['Avec 5 par carreau, l’axe va jusqu’à 10 × 5 = 50 : c’est trop peu.', 'Avec 10 par carreau, il va jusqu’à 10 × 10 = 100, et 75 tient bien.', 'Avec 100, tous les points seraient écrasés en bas.', 'On choisit **10**.'],
      },
      {
        niveau: 2,
        enonce: 'Les points (2 ; 7), (4 ; 14) et (10 ; a) sont alignés avec l’origine. Combien vaut a ?',
        reponse: { type: 'nombre', valeur: 35 },
        corrige: ['Points alignés avec l’origine : l’ordonnée est proportionnelle à l’abscisse.', 'Coefficient : 7 : 2 = 3,5, et l’on vérifie 14 : 4 = 3,5.', 'a = 10 × 3,5 = **35**.'],
      },
      {
        niveau: 2,
        enonce: 'À 8 h, il fait 24 °C ; à 10 h, 29 °C ; à 12 h, 34 °C. Si l’on prend l’heure en abscisse, quelle est l’ordonnée du point d’abscisse 10 ?',
        reponse: { type: 'nombre', valeur: 29, unite: '°C' },
        corrige: ['L’heure est en abscisse, la température en ordonnée.', 'À la colonne « 10 h » correspond le point (10 ; 29) : l’ordonnée est **29**.'],
      },
      {
        niveau: 3,
        enonce: 'Une plante mesure 4 cm le jour 0 et grandit de 3 cm tous les 5 jours. Sur le graphique, quelle est l’ordonnée du point d’abscisse 20 ?',
        reponse: { type: 'nombre', valeur: 16, unite: 'cm' },
        indice: 'Combien de fois 5 jours y a-t-il dans 20 jours ?',
        corrige: ['20 : 5 = 4 : la plante a grandi 4 fois de 3 cm.', '4 + 4 × 3 = 4 + 12 = 16.', 'Le point est (20 ; 16) : son ordonnée est **16**.'],
      },
    ],
    questions: [
      { question: 'Peut-on relier les points d’un graphique qui donne le nombre d’élèves présents chaque jour ?', reponse: 'Relier aide l’œil à suivre l’évolution, mais les valeurs entre deux jours n’ont pas de sens : on préfère laisser les points, ou tracer un diagramme en bâtons.' },
      { question: 'Trois points alignés suffisent-ils à prouver que deux grandeurs sont proportionnelles ?', reponse: 'Non. Il faut qu’ils soient alignés **avec l’origine**, et que cela reste vrai pour toutes les valeurs de la situation.' },
    ],
    quiz: [
      { question: 'La colonne « 3 | 12 » d’un tableau donne le point :', options: ['(12 ; 3)', '(3 ; 12)', '(3 ; 4)', '(15 ; 0)'], correct: 1, explication: 'La première ligne donne l’abscisse, la seconde l’ordonnée.' },
      { question: 'Un carreau vertical vaut 20. Le point d’ordonnée 90 est placé à :', options: ['4 carreaux', '4,5 carreaux', '9 carreaux', '5 carreaux'], correct: 1, explication: '90 : 20 = 4,5 carreaux.' },
    ],
  },
};

export default COMPLEMENTS_MATHS_5E_A;
