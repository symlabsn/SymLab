// Mathématiques 3e, G3 : Relations trigonométriques dans un triangle rectangle. Contenu original
// SymLab ; notions vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const G3 = {
  ref: 'maths-3e:G3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître le sinus, le cosinus et la tangente d’un angle aigu.',
    'Calculer une longueur ou un angle dans un triangle rectangle.',
    'Utiliser la relation cos² x + sin² x = 1 et celle entre tangente, sinus et cosinus.',
    'Connaître les relations entre angles complémentaires et les valeurs exactes pour 30°, 45° et 60°.',
  ],
  prerequis: ['Triangle rectangle, hypoténuse, théorème de Pythagore (4e).', 'Cosinus d’un angle aigu (4e).', 'Racines carrées et théorème de Thalès (3e).'],
  cours: [
    {
      titre: '1. Côté opposé, côté adjacent, hypoténuse',
      texte: `Le triangle $ABC$ est **rectangle en** $A$. L’**hypoténuse** $[BC]$ est le côté opposé à l’angle droit : c’est le plus long.

Pour l’angle aigu $\\widehat{ABC}$ :
- le côté **adjacent** est $[AB]$ : il va du sommet $B$ à l’angle droit ;
- le côté **opposé** est $[AC]$ : il est en face de $B$.

Pour l’autre angle aigu, $\\widehat{ACB}$, les rôles sont échangés : le côté adjacent est $[AC]$ et le côté opposé est $[AB]$.`,
    },
    {
      titre: '2. Sinus, cosinus, tangente',
      texte: `Dans un triangle $ABC$ rectangle en $A$ :

$$\\cos \\widehat{B} = \\frac{AB}{BC} \\qquad \\sin \\widehat{B} = \\frac{AC}{BC} \\qquad \\tan \\widehat{B} = \\frac{AC}{AB}$$

- cosinus : côté **adjacent** sur **hypoténuse** ;
- sinus : côté **opposé** sur **hypoténuse** ;
- tangente : côté **opposé** sur côté **adjacent**.

Ces rapports **ne dépendent que de l’angle**, pas de la taille du triangle : deux triangles rectangles qui ont le même angle aigu sont dans une configuration de Thalès, leurs côtés sont proportionnels.

Ce sont des nombres **sans unité**. Comme l’hypoténuse est le plus long côté, le sinus et le cosinus d’un angle aigu sont compris entre 0 et 1. La tangente, elle, peut dépasser 1.`,
    },
    {
      titre: '3. Calculer une longueur',
      texte: `$ABC$ est rectangle en $A$, $BC = 8$ cm et $\\widehat{B} = 35°$.

- On connaît l’hypoténuse, on cherche $AB$, côté **adjacent** : on utilise le **cosinus**. $AB = BC \\times \\cos 35°$. La calculatrice donne $\\cos 35° \\approx 0{,}819$, donc $AB \\approx 6{,}55$ cm.
- On cherche $AC$, côté **opposé** : on utilise le **sinus**. $AC = BC \\times \\sin 35° \\approx 8 \\times 0{,}574 \\approx 4{,}59$ cm.

Si c’est l’hypoténuse qui est inconnue, on **divise** : de $\\sin \\widehat{B} = \\frac{AC}{BC}$ on tire $BC = \\frac{AC}{\\sin \\widehat{B}}$.`,
    },
    {
      titre: '4. Calculer un angle',
      texte: `$ABC$ est rectangle en $A$, $AB = 5$ cm et $AC = 3$ cm. On cherche $\\widehat{B}$.

On connaît le côté adjacent et le côté opposé : $\\tan \\widehat{B} = \\frac{3}{5} = 0{,}6$.

La touche $\\tan^{-1}$ de la calculatrice (ou une table) donne l’angle dont la tangente est 0,6 : $\\widehat{B} \\approx 31°$.

L’autre angle aigu mesure donc environ $90° - 31° = 59°$.`,
    },
    {
      titre: '5. Deux relations à connaître',
      texte: `Pour tout angle aigu $x$ :

$$(\\cos x)^2 + (\\sin x)^2 = 1 \\qquad \\tan x = \\frac{\\sin x}{\\cos x}$$

**Pourquoi ?** Dans $ABC$ rectangle en $A$, avec $x = \\widehat{B}$, le théorème de Pythagore donne $AB^2 + AC^2 = BC^2$. On divise tout par $BC^2$ : $\\left(\\frac{AB}{BC}\\right)^2 + \\left(\\frac{AC}{BC}\\right)^2 = 1$.

Et $\\frac{\\sin x}{\\cos x}$ est le quotient de $\\frac{AC}{BC}$ par $\\frac{AB}{BC}$, c’est-à-dire $\\frac{AC}{AB}$.

**Application.** Si $\\sin x = \\frac{3}{5}$ et $x$ est aigu, alors $(\\cos x)^2 = 1 - \\frac{9}{25} = \\frac{16}{25}$, donc $\\cos x = \\frac{4}{5}$. Et $\\tan x$, quotient des deux, vaut $\\frac{3}{4}$.`,
    },
    {
      titre: '6. Angles complémentaires et valeurs exactes',
      texte: `Les deux angles aigus d’un triangle rectangle sont **complémentaires**. Le côté opposé à l’un est adjacent à l’autre, donc :

$$\\sin(90° - x) = \\cos x \\qquad \\cos(90° - x) = \\sin x$$

**Valeurs exactes à retenir** :

| $x$ | 30° | 45° | 60° |
| --- | --- | --- | --- |
| $\\sin x$ | $\\frac{1}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{\\sqrt{3}}{2}$ |
| $\\cos x$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{1}{2}$ |
| $\\tan x$ | $\\frac{\\sqrt{3}}{3}$ | 1 | $\\sqrt{3}$ |

On les retrouve avec un demi-carré (45°) et un demi-triangle équilatéral (30° et 60°).`,
    },
    {
      titre: '7. Mesurer ce qu’on ne peut pas atteindre',
      texte: `Un élève est à 30 m d’un phare. Son œil est à 1,5 m du sol. Son clinomètre indique un angle de 31,7° entre l’horizontale et le sommet.

- On connaît le côté adjacent (30 m), on cherche le côté opposé : la **tangente** convient.
- $30 \\times \\tan 31{,}7° \\approx 18{,}5$ : c’est la hauteur au-dessus de l’œil.
- On ajoute la hauteur de l’œil : le phare mesure environ 20 m.

Depuis le haut, un gardien mesure l’angle entre l’horizontale et une pirogue. Cet angle est égal à celui que fait la visée avec la surface de l’eau : ce sont des angles **alternes-internes**.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode** :
- vérifier que le triangle est **rectangle** et repérer l’hypoténuse ;
- repérer l’angle, puis nommer les côtés adjacent et opposé ;
- choisir le rapport qui contient la longueur connue **et** la longueur cherchée ;
- écrire l’égalité, puis faire le produit en croix ;
- contrôler : l’hypoténuse doit rester le plus long côté.

**Erreurs fréquentes** :
- utiliser ces rapports dans un triangle **non rectangle** ;
- laisser la calculatrice en radians ou en grades : $\\sin 30°$ doit afficher 0,5 ;
- écrire $\\sin = 0{,}5$ sans angle : le sinus est toujours le sinus **d’un angle** ;
- oublier d’ajouter la hauteur de l’œil dans une mesure de terrain ;
- arrondir trop tôt.`,
    },
  ],
  essentiel: [
    { type: 'formule', titre: 'Cosinus', texte: 'cos x = côté adjacent ÷ hypoténuse.' },
    { type: 'formule', titre: 'Sinus', texte: 'sin x = côté opposé ÷ hypoténuse.' },
    { type: 'formule', titre: 'Tangente', texte: 'tan x = côté opposé ÷ côté adjacent ; c’est aussi sin x ÷ cos x.' },
    { type: 'propriete', titre: 'Somme des carrés', texte: 'Pour tout angle aigu x, le carré du cosinus et le carré du sinus ont pour somme 1.' },
    { type: 'propriete', titre: 'Angles complémentaires', texte: 'Le sinus d’un angle est le cosinus de son complémentaire.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Les trois rapports dans un triangle rectangle',
      consigne: 'Déplace B et C. Que deviennent les rapports quand l’angle grandit ?',
      props: { scene: 'trigonometrie', options: { angle: 'B' } },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Un triangle deux fois plus petit',
      consigne: 'Compare les rapports du grand triangle et du petit triangle qui a le même angle.',
      props: { scene: 'trigonometrie', options: { angle: 'B', emboite: true } },
    },
  ],
  exemples: [
    {
      titre: 'Une échelle contre un mur',
      enonce: 'Une échelle de 5 m est posée contre un mur vertical. Elle fait un angle de 70° avec le sol. À quelle hauteur arrive-t-elle, et à quelle distance du mur est son pied ? (sin 70° ≈ 0,940 ; cos 70° ≈ 0,342)',
      etapes: ['Le mur est perpendiculaire au sol : le triangle est rectangle et l’échelle est l’hypoténuse.', 'La hauteur est le côté opposé à l’angle de 70° : 5 × 0,940 = 4,7.', 'La distance au mur est le côté adjacent : 5 × 0,342 = 1,71.'],
      conclusion: 'L’échelle arrive à 4,70 m environ et son pied est à 1,71 m environ du mur.',
    },
    {
      titre: 'Sans mesurer l’angle',
      enonce: 'x est un angle aigu et cos x = 5/13. Calcule sin x, puis tan x.',
      etapes: ['Le carré de sin x est 1 − 25/169 = 144/169.', 'x est aigu, donc sin x est positif : sin x vaut 12/13.', 'tan x est le quotient de 12/13 par 5/13, soit 12/5 = 2,4.'],
      conclusion: 'sin x vaut 12/13 et tan x vaut 2,4.',
    },
    {
      titre: 'Avec des valeurs exactes',
      enonce: 'ABC est rectangle en A, l’angle B mesure 60° et AB = 4 cm. Calcule les valeurs exactes de BC et de AC.',
      etapes: ['cos B = AB/BC et cos 60° vaut 1/2 : BC est donc le double de AB, soit 8 cm.', 'tan B = AC/AB et tan 60° vaut √3 : AC = 4√3 cm.', 'Vérification : 4² + (4√3)² = 16 + 48 = 64, et 8² = 64.'],
      conclusion: 'BC mesure 8 cm et AC mesure 4√3 cm, environ 6,93 cm.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'EFG est rectangle en E. Le côté opposé à l’angle F est :', reponse: { type: 'choix', options: ['[EF]', '[EG]', '[FG]', 'aucun'], correct: 1 }, corrige: ['[FG] est l’hypoténuse, [EF] est adjacent à F ; le côté opposé est **[EG]**.'] },
    { niveau: 1, enonce: 'ABC est rectangle en A, AB = 6, AC = 8 et BC = 10. Calcule sin B (écriture décimale).', reponse: { type: 'nombre', valeur: 0.8 }, corrige: ['sin B = AC/BC = 8/10 = **0,8**.'] },
    { niveau: 1, enonce: 'Avec le même triangle, calcule tan C (écriture décimale).', reponse: { type: 'nombre', valeur: 0.75 }, corrige: ['Le côté opposé à C est [AB], le côté adjacent est [AC].', 'tan C = 6/8 = **0,75**.'] },
    { niveau: 2, enonce: 'Une rampe de 9 m fait un angle de 30° avec l’horizontale. Quelle hauteur permet-elle de monter, en m ?', reponse: { type: 'nombre', valeur: 4.5 }, corrige: ['sin 30° vaut 0,5, donc la hauteur est 9 × 0,5 = **4,5** m.'] },
    { niveau: 2, enonce: 'sin 37° ≈ 0,60. Que vaut environ cos 53° ?', reponse: { type: 'nombre', valeur: 0.6 }, corrige: ['37 + 53 = 90 : les angles sont complémentaires, donc cos 53° ≈ **0,60**.'] },
    { niveau: 2, enonce: 'x est aigu et sin x = 0,28. Calcule cos x.', reponse: { type: 'nombre', valeur: 0.96 }, corrige: ['1 − 0,28² = 1 − 0,0784 = 0,9216.', 'La racine carrée de 0,9216 est **0,96**.'] },
    { niveau: 2, enonce: 'ABC est rectangle en A, l’angle B mesure 45° et AB = 7 cm. Calcule AC, en cm.', reponse: { type: 'nombre', valeur: 7 }, corrige: ['tan 45° vaut 1, donc AC et AB sont égaux : **7** cm.'] },
    { niveau: 2, enonce: 'À 20 m d’une antenne, on voit son sommet sous un angle de 50°, l’œil étant à 1,6 m du sol. Quelle est la hauteur de l’antenne, en m, au dixième ? (tan 50° ≈ 1,192)', reponse: { type: 'nombre', valeur: 25.4, tolerance: 0.06 }, corrige: ['20 × 1,192 = 23,84.', '23,84 + 1,6 = 25,44, soit **25,4** m environ.'] },
    { niveau: 2, enonce: 'ABC est rectangle en B, sin A = 5/8 et AC = 16 cm. Calcule BC, en cm.', reponse: { type: 'nombre', valeur: 10 }, corrige: ['sin A = BC/AC, donc BC = 16 × 5 ÷ 8 = **10** cm.'] },
    { niveau: 3, enonce: 'Un parallélogramme OARM a pour côtés OA = 6 cm et OM = 5 cm, et l’angle AOM mesure 30°. Calcule son aire, en cm².', reponse: { type: 'nombre', valeur: 15 }, indice: 'Projette M sur (OA) pour obtenir la hauteur.', corrige: ['La hauteur est le produit de 5 par sin 30°, qui vaut 0,5 : 5 × 0,5 = 2,5 cm.', '6 × 2,5 = **15** cm².'] },
    { niveau: 3, enonce: 'Du haut d’une falaise de 45 m, on voit un bateau sous un angle de 45° avec l’horizontale. À quelle distance du pied de la falaise est-il, en m ?', reponse: { type: 'nombre', valeur: 45 }, corrige: ['L’angle entre la visée et l’eau mesure aussi 45°.', 'tan 45° vaut 1 : la distance est égale à la hauteur, **45** m.'] },
    { niveau: 3, enonce: 'ABC est rectangle en A, AB = 9 cm et AC = 12 cm. H est le pied de la hauteur issue de A. Calcule BH, en cm.', reponse: { type: 'nombre', valeur: 5.4 }, indice: 'Écris cos B dans ABC, puis dans ABH.', corrige: ['BC² = 81 + 144 = 225, donc BC = 15.', 'cos B = 9/15 = 0,6.', 'Dans ABH rectangle en H, BH = 9 × 0,6 = **5,4** cm.'] },
  ],
  questions: [
    { question: 'Pourquoi le sinus d’un angle aigu est-il toujours plus petit que 1 ?', reponse: 'Parce que c’est le quotient d’un côté par l’hypoténuse, qui est le plus long côté du triangle rectangle.' },
    { question: 'On double toutes les longueurs d’un triangle rectangle. Que deviennent les sinus et les cosinus ?', reponse: 'Ils ne changent pas : le numérateur et le dénominateur sont multipliés par le même nombre.' },
    { question: 'Quand utilise-t-on la tangente plutôt que le sinus ?', reponse: 'Quand l’hypoténuse n’est ni connue ni cherchée : on relie alors les deux côtés de l’angle droit.' },
    { question: 'Comment vérifier que la calculatrice est en degrés ?', reponse: 'On calcule sin 30° : elle doit afficher 0,5.' },
  ],
  activite: {
    type: 'investigation',
    titre: 'Fabriquer un clinomètre',
    objectif: 'Mesurer une hauteur avec un rapporteur, une paille et un fil.',
    consignes: ['Colle une paille le long du bord droit d’un rapporteur et attache au centre un fil lesté d’un écrou.', 'Vise le sommet d’un arbre ou d’un bâtiment, jamais le soleil. Un camarade lit l’angle entre le fil et la graduation 90° : c’est l’angle avec l’horizontale.', 'Mesure ta distance au pied, calcule la hauteur avec la tangente et ajoute la hauteur de ton œil.'],
    visualisation: { widget: 'planche-geometrie', titre: 'Le triangle de la mesure', props: { scene: 'trigonometrie', options: { angle: 'B' } } },
    questions: [
      { question: 'Pourquoi le fil donne-t-il l’angle avec l’horizontale ?', reponse: 'Le fil est vertical. Quand la paille est horizontale il indique 90° ; quand on la lève d’un angle x, il se décale de x.' },
      { question: 'À quelle distance vaut-il mieux se placer ?', reponse: 'Assez loin pour que l’angle soit proche de 45°. Trop près, une petite erreur sur l’angle change beaucoup la hauteur.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'Le cosinus d’un angle aigu est le quotient :', options: ['opposé ÷ hypoténuse', 'adjacent ÷ hypoténuse', 'opposé ÷ adjacent', 'hypoténuse ÷ adjacent'], correct: 1, explication: 'C’est la définition du cosinus.' },
    { question: 'sin 30° vaut :', options: ['1/2', '√2/2', '√3/2', '1'], correct: 0, explication: 'On le retrouve avec un demi-triangle équilatéral.' },
    { question: 'Pour un angle aigu x, cos² x + sin² x vaut :', options: ['0', '1', '2', 'cela dépend de x'], correct: 1, explication: 'C’est le théorème de Pythagore dans un triangle d’hypoténuse 1.' },
    { question: 'On connaît le côté adjacent et on cherche le côté opposé. On utilise :', options: ['le sinus', 'le cosinus', 'la tangente', 'aucun des trois'], correct: 2, explication: 'La tangente relie ces deux côtés.' },
    { question: 'cos 25° est égal à :', options: ['sin 25°', 'sin 65°', 'cos 65°', 'tan 25°'], correct: 1, explication: '25° et 65° sont complémentaires.' },
  ],
  references: references('Relations trigonométriques dans un triangle rectangle'),
};

export default G3;
