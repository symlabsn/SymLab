// Mathématiques 3e, A6 : Applications affines et applications affines par intervalles. Contenu
// original SymLab ; notions vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const A6 = {
  ref: 'maths-3e:A6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître une application affine ; nommer son coefficient et son terme constant.',
    'Calculer une image et un antécédent.',
    'Déterminer une application affine à partir de deux valeurs et la représenter par une droite.',
    'Écrire et représenter une application affine par intervalles, dont celles avec une valeur absolue.',
    'Comparer deux tarifs par le calcul et par le graphique.',
  ],
  prerequis: ['Applications linéaires et proportionnalité (4e).', 'Équations et inéquations du premier degré à une inconnue.', 'Valeur absolue ; droites dans un repère.'],
  cours: [
    {
      titre: '1. Définition',
      texte: `Une **application affine** est une application de $\\mathbb{R}$ dans $\\mathbb{R}$ qui associe à $x$ le nombre

$$f(x) = ax + b$$

où $a$ et $b$ sont deux réels fixés. $a$ est le **coefficient** ; $b$ est le **terme constant** : c’est l’image de 0.

Exemples :
- $f(x) = 4x + 10$ : le coefficient est 4 et le terme constant est 10 ;
- $g(x) = 7 - 2x$ s’écrit $-2x + 7$ : le coefficient est $-2$ et le terme constant est 7.

Deux cas particuliers :
- si $b = 0$, $f(x) = ax$ : l’application est **linéaire** ;
- si $a = 0$, $f(x) = b$ : l’application est **constante**.

$x \\mapsto 3x^2$ et $x \\mapsto \\frac{5}{x}$ ne sont **pas** des applications affines.`,
    },
    {
      titre: '2. Image et antécédent',
      texte: `Soit $f(x) = -5x + 3$.

**Calculer une image** : on remplace $x$. L’image de $-3$ est $-5 \\times (-3) + 3 = 18$.

**Calculer un antécédent** : on résout une équation. L’antécédent de $-2$ est le nombre $x$ tel que $-5x + 3 = -2$. On trouve $-5x = -5$, donc $x = 1$.

Si $a \\neq 0$, chaque nombre a **un seul** antécédent.`,
    },
    {
      titre: '3. Accroissement et sens de variation',
      texte: `Pour une application affine, l’accroissement de $f(x)$ est **proportionnel** à l’accroissement de $x$ :

$$f(x_2) - f(x_1) = a\\,(x_2 - x_1) \\qquad \\text{donc} \\qquad a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$$

Quand $x$ augmente de 1, $f(x)$ varie de $a$.
- Si $a > 0$, l’application est **croissante** : la droite monte.
- Si $a < 0$, elle est **décroissante** : la droite descend.
- Si $a = 0$, elle est constante : la droite est horizontale.`,
    },
    {
      titre: '4. Représentation graphique',
      texte: `Dans un repère, la représentation graphique de $f(x) = ax + b$ est la **droite d’équation** $y = ax + b$. Elle coupe l’axe des ordonnées au point $(0\\,;\\,b)$.

Pour la tracer, **deux points suffisent** ; un troisième sert de contrôle. Pour $f(x) = 2x - 5$ :

| $x$ | 0 | 2 | 4 |
|---|---|---|---|
| $f(x)$ | −5 | −1 | 3 |

Le graphique permet de lire une image (on part de l’axe des abscisses) ou un antécédent (on part de l’axe des ordonnées). Une lecture graphique est toujours **approchée**.`,
    },
    {
      titre: '5. Trouver une application affine',
      texte: `**À partir de deux valeurs.** Cherchons $f$ telle que $f(1) = 5$ et $f(3) = 11$.

- Coefficient : $\\frac{11 - 5}{3 - 1} = 3$, donc $f(x) = 3x + b$.
- Terme constant : $f(1) = 5$ donne $3 + b = 5$, donc $b = 2$.
- Conclusion : $f(x) = 3x + 2$. Vérification : $3 \\times 3 + 2 = 11$.

**À partir du coefficient et d’une valeur.** Si le coefficient est $-2$ et si $g(3) = -4$, alors $-6 + b = -4$, donc $b = 2$ et $g(x) = -2x + 2$.`,
    },
    {
      titre: '6. Application affine par intervalles',
      texte: `Une application est **affine par intervalles** quand on peut découper $\\mathbb{R}$ (ou son ensemble de départ) en intervalles et qu’elle coïncide sur chacun avec une application affine. Sa représentation est formée de **segments** et de **demi-droites**.

Exemple : une cuve contient 12 m³. Pendant 4 h, elle gagne 6 m³ par heure ; ensuite elle perd 5 m³ par heure jusqu’à 9 h.

- Si $0 \\le x \\le 4$, $V(x) = 6x + 12$. À 4 h : $6 \\times 4 + 12 = 36$.
- Si $4 \\le x \\le 9$, $V(x) = -5x + b$ avec $V(4) = 36$ : $-20 + b = 36$, donc $b = 56$ et $V(x) = -5x + 56$.

Pour calculer une image, on cherche **d’abord l’intervalle** qui contient $x$ : 7 est entre 4 et 9, donc $V(7) = -5 \\times 7 + 56 = 21$.`,
    },
    {
      titre: '7. Avec une valeur absolue',
      texte: `La valeur absolue d’un nombre est ce nombre s’il est positif, et son opposé s’il est négatif. Une expression comme $|3x - 6|$ définit donc une application affine par intervalles.

On cherche le signe de $3x - 6$, qui s’annule pour $x = 2$ :
- si $x \\ge 2$, $3x - 6 \\ge 0$ et $|3x - 6| = 3x - 6$ ;
- si $x \\le 2$, $3x - 6 \\le 0$ et $|3x - 6| = -3x + 6$.

La représentation graphique est formée de deux demi-droites de même origine $(2\\,;\\,0)$ : elle a la forme d’un V.

Attention aussi aux racines carrées : $\\sqrt{(2x - 3)^2} = |2x - 3|$.`,
    },
    {
      titre: '8. Comparer deux tarifs',
      texte: `Formule A : 3 000 F par mois et 200 F par m³ d’eau. Formule B : 500 F par m³, sans abonnement.

Pour $x$ mètres cubes : $A(x) = 200x + 3\\,000$ et $B(x) = 500x$.

- **Même prix** : $200x + 3\\,000 = 500x$ donne $300x = 3\\,000$, donc $x = 10$.
- **A moins chère** : $200x + 3\\,000 < 500x$ donne $x > 10$.

Sur le graphique, les deux droites se coupent au point d’abscisse 10. À droite de ce point, la droite de A est **au-dessous** de celle de B : A est plus avantageuse.`,
    },
    {
      titre: '9. Méthode et erreurs fréquentes',
      texte: `**Méthode pour modéliser une situation** :
- choisir ce que représente $x$ et dans quelle unité ;
- chercher ce qui est fixe : c’est $b$ ;
- chercher ce qui s’ajoute à chaque unité : c’est $a$ ;
- vérifier l’expression avec une valeur simple.

**Erreurs fréquentes** :
- intervertir $a$ et $b$ dans une écriture comme $7 - 2x$ ;
- confondre image et antécédent ;
- calculer $a$ avec les différences dans un ordre différent en haut et en bas ;
- utiliser la mauvaise expression d’une application affine par intervalles ;
- écrire $|3x - 6| = 3x + 6$ : la valeur absolue ne change pas seulement un signe.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Application affine', texte: 'f(x) = ax + b ; a est le coefficient, b le terme constant (image de 0).' },
    { type: 'formule', titre: 'Coefficient', texte: 'a = (f(x₂) − f(x₁)) / (x₂ − x₁).' },
    { type: 'propriete', titre: 'Représentation', texte: 'La droite d’équation y = ax + b. Elle monte si a > 0 et descend si a < 0.' },
    { type: 'methode', titre: 'Deux valeurs', texte: 'On calcule a avec les accroissements, puis b avec l’une des deux valeurs.' },
    { type: 'definition', titre: 'Affine par intervalles', texte: 'Une expression ax + b différente sur chaque intervalle ; le graphique est formé de segments et de demi-droites.' },
    { type: 'methode', titre: 'Valeur absolue', texte: 'On cherche où l’expression change de signe, puis on écrit deux expressions sans valeur absolue.' },
  ],
  visualisations: [
    {
      widget: 'droites-plan',
      titre: 'Régler a et b',
      consigne: 'Change a, puis b. Lequel fait tourner la droite ? Lequel la fait monter ou descendre sans la tourner ?',
      props: { mode: 'droites', droites: [{ a: 2, b: -1, nom: 'f' }], modifiable: true, x0: 2 },
    },
    {
      widget: 'droites-plan',
      titre: 'La valeur absolue : deux morceaux',
      consigne: 'Voici x ↦ |x − 2|. Modifie les morceaux et la borne : le graphique reste-t-il d’un seul tenant ?',
      props: { mode: 'morceaux', morceaux: [{ jusqua: 2, a: -1, b: 2 }, { a: 1, b: -2 }], modifiable: true, x0: 4 },
    },
  ],
  exemples: [
    {
      titre: 'Une bougie qui brûle',
      enonce: 'Une bougie mesure 18 cm après 2 h et 12 cm après 5 h. Sa hauteur est une application affine du temps. Trouve son expression et la hauteur au départ.',
      etapes: ['Coefficient : (12 − 18)/(5 − 2) = −2 : elle perd 2 cm par heure.', 'h(x) = −2x + b et h(2) = 18 : −4 + b = 18, donc b est égal à 22.', 'Vérification à 5 h : −2 × 5 + 22 = 12.'],
      conclusion: 'h(x) = −2x + 22 ; la bougie mesurait 22 cm au départ.',
    },
    {
      titre: 'Une somme avec valeur absolue',
      enonce: 'Écris f(x) = x + |x − 3| sans valeur absolue.',
      etapes: ['x − 3 s’annule pour x = 3.', 'Si x ≥ 3 : f(x) = x + x − 3, donc f(x) = 2x − 3.', 'Si x ≤ 3 : f(x) = x − x + 3, donc f(x) = 3.', 'Contrôle en 3 : 2 × 3 − 3 = 3, les deux expressions donnent la même valeur.'],
      conclusion: 'f est constante, égale à 3, jusqu’à 3 ; ensuite f(x) = 2x − 3.',
    },
    {
      titre: 'Trois transporteurs',
      enonce: 'Pour x km : A demande 20 000 + 400x, B demande 30 000 + 200x et C un forfait de 45 000 F. Lequel choisir pour 60 km ? pour 100 km ?',
      etapes: ['60 km : A 44 000 F, B 42 000 F, C 45 000 F.', '100 km : A 60 000 F, B 50 000 F, C 45 000 F.', 'B et C ont le même prix quand 200x = 15 000, donc pour 75 km.'],
      conclusion: 'B est le moins cher pour 60 km ; au-delà de 75 km, c’est C.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Quel est le coefficient de f(x) = 7 − 3x ?', reponse: { type: 'nombre', valeur: -3 }, corrige: ['7 − 3x = −3x + 7.', 'Le coefficient est **−3**.'] },
    { niveau: 1, enonce: 'f(x) = 4x − 9. Calcule f(5).', reponse: { type: 'nombre', valeur: 11 }, corrige: ['4 × 5 − 9 = **11**.'] },
    { niveau: 1, enonce: 'Laquelle de ces applications n’est pas affine ?', reponse: { type: 'choix', options: ['x ↦ −x', 'x ↦ 6', 'x ↦ x² + 1', 'x ↦ (x + 1)/2'], correct: 2 }, corrige: ['**x² + 1** contient un carré. Les autres s’écrivent ax + b, avec a égal à −1, 0 et 1/2.'] },
    { niveau: 2, enonce: 'f(x) = −2x + 9. Quel est l’antécédent de 1 ?', reponse: { type: 'nombre', valeur: 4 }, corrige: ['−2x + 9 = 1 donne −2x = −8, donc x = **4**.'] },
    { niveau: 2, enonce: 'f est affine, f(2) = 7 et f(6) = 19. Quel est son coefficient ?', reponse: { type: 'nombre', valeur: 3 }, corrige: ['(19 − 7)/(6 − 2) = 12/4 = **3**.'] },
    { niveau: 2, enonce: 'Avec la même application, quel est le terme constant ?', reponse: { type: 'nombre', valeur: 1 }, corrige: ['f(2) = 7 donne 3 × 2 + b = 7, donc b vaut **1**. On vérifie : 3 × 6 + 1 = 19.'] },
    { niveau: 2, enonce: 'g(x) = |x − 5|. Quelle expression est juste pour x ≤ 5 ?', reponse: { type: 'choix', options: ['x − 5', '−x + 5', '−x − 5', 'x + 5'], correct: 1 }, corrige: ['Pour x ≤ 5, x − 5 est négatif : on prend son opposé, **−x + 5**.'] },
    { niveau: 2, enonce: 'Un taxi prend 500 F à la montée puis 250 F par km. Quelle distance, en km, peut-on parcourir avec 3 000 F ?', reponse: { type: 'nombre', valeur: 10 }, corrige: ['Prix : 250x + 500.', '250x + 500 = 3 000 donne 250x = 2 500, donc x = **10** km.'] },
    { niveau: 2, enonce: 'Entre 0 et 3 h, V(x) = 5x + 4 ; ensuite la cuve perd 2 m³ par heure. Quel est le volume à 6 h, en m³ ?', reponse: { type: 'nombre', valeur: 13 }, corrige: ['À 3 h : 5 × 3 + 4 = 19.', 'Trois heures plus tard : 19 − 2 × 3 = **13** m³.'] },
    { niveau: 3, enonce: 'Dans l’exercice précédent, V(x) = −2x + b après 3 h. Combien vaut b ?', reponse: { type: 'nombre', valeur: 25 }, corrige: ['À 3 h, le volume est 19 : −6 + b = 19.', 'b vaut **25**. On contrôle à 6 h : −12 + 25 = 13.'] },
    { niveau: 3, enonce: 'Internet : formule 1, 3 000 F par mois et 150 F l’heure ; formule 2, 350 F l’heure. Au bout de combien d’heures les prix sont-ils égaux ?', reponse: { type: 'nombre', valeur: 15 }, corrige: ['150x + 3 000 = 350x.', '200x = 3 000, donc x = **15** heures. Au-delà, la formule 1 est moins chère.'] },
    { niveau: 3, enonce: 'f(x) = |x + 2| et g(x) = |1 − 2x|. Quelle est la plus grande solution de f(x) = g(x) ?', reponse: { type: 'nombre', valeur: 3 }, indice: 'Deux nombres ont la même valeur absolue s’ils sont égaux ou opposés.', corrige: ['Premier cas : x + 2 = 1 − 2x, donc 3x = −1 et x = −1/3.', 'Second cas : x + 2 = −1 + 2x, donc x = 3.', 'La plus grande solution est **3** : 3 + 2 = 5 et |1 − 2 × 3| = 5.'] },
  ],
  questions: [
    { question: 'Une application linéaire est-elle une application affine ?', reponse: 'Oui, c’est le cas particulier où le terme constant est 0.' },
    { question: 'Pourquoi deux valeurs suffisent-elles pour connaître une application affine ?', reponse: 'Parce que sa représentation est une droite, et que deux points distincts déterminent une seule droite.' },
    { question: 'Que veut dire un coefficient négatif pour le volume d’une cuve ?', reponse: 'Le volume diminue quand le temps passe : il sort plus d’eau qu’il n’en entre.' },
    { question: 'Le prix d’une course n’est pas proportionnel à la distance s’il y a une prise en charge. Qu’est-ce qui est proportionnel ?', reponse: 'L’accroissement du prix est proportionnel à l’accroissement de la distance : chaque kilomètre de plus coûte la même somme.' },
  ],
  activite: {
    type: 'investigation',
    titre: 'Un modèle affine à la maison',
    objectif: 'Trouver l’expression d’une application affine à partir de deux mesures, puis la mettre à l’épreuve.',
    consignes: ['Ouvre à peine un robinet au-dessus d’une bouteille graduée contenant déjà un peu d’eau (récupère l’eau ensuite).', 'Note le niveau après 20 s et après 60 s, puis calcule le coefficient et le terme constant.', 'Prévois le niveau après 90 s et vérifie.'],
    visualisation: { widget: 'droites-plan', titre: 'Ton modèle', props: { mode: 'droites', droites: [{ a: 0.5, b: 1, nom: 'niveau' }], modifiable: true, x0: 4 } },
    questions: [
      { question: 'Que représente le terme constant ?', reponse: 'La quantité d’eau présente dans la bouteille au départ.' },
      { question: 'Pourquoi la prévision peut-elle être un peu fausse ?', reponse: 'Le débit du robinet n’est pas parfaitement constant, et la lecture du niveau est approchée.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'Dans f(x) = 8 − x, le coefficient est :', options: ['8', '1', '−1', '0'], correct: 2, explication: '8 − x = −x + 8 : le coefficient est −1.' },
    { question: 'La droite représentant f(x) = 3x − 4 coupe l’axe des ordonnées en :', options: ['(0 ; 3)', '(0 ; −4)', '(−4 ; 0)', '(3 ; −4)'], correct: 1, explication: 'f(0) est le terme constant, −4.' },
    { question: 'f(1) = 2 et f(4) = 14. Le coefficient est :', options: ['4', '12', '3', '16'], correct: 0, explication: '(14 − 2)/(4 − 1) = 4.' },
    { question: 'Pour x ≥ 1, |x − 1| est égal à :', options: ['1 − x', 'x + 1', 'x − 1', '−x − 1'], correct: 2, explication: 'x − 1 est positif ou nul : la valeur absolue ne change rien.' },
    { question: 'Deux formules coûtent 1 000 + 50x et 100x. Pour x plus grand que 20 :', options: ['la première est moins chère', 'la seconde est moins chère', 'elles sont égales', 'on ne peut pas savoir'], correct: 0, explication: 'Égalité pour x = 20 ; ensuite, la seconde augmente plus vite.' },
  ],
  references: references('Applications affines et applications affines par intervalles'),
};

export default A6;
