// Mathématiques 4e, A5 : Applications linéaires.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A5 = {
  ref: 'maths-4e:A5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître une application linéaire x ↦ ax et son coefficient.',
    'Calculer une image et un antécédent ; déterminer une application linéaire à partir d’un nombre et de son image.',
    'Faire le lien avec la proportionnalité et utiliser les propriétés de linéarité.',
    'Représenter graphiquement une application linéaire dans un repère.',
  ],
  prerequis: ['Proportionnalité et coefficient (5e).', 'Repère du plan et coordonnées (5e).', 'Résolution d’équations (A3).'],
  cours: [
    {
      titre: '1. Définition',
      texte: `Soit $a$ un nombre rationnel. L’**application linéaire** de coefficient $a$ est l’application $f$ qui, à tout nombre $x$, associe le nombre $ax$. On écrit $f : x \\mapsto ax$ ou $f(x) = ax$.

- $f(x)$ est l’**image** de $x$ par $f$ ; $x$ est un **antécédent** de $f(x)$.
- Exemple : pour $f(x) = -2x$, l’image de 3 est $f(3) = -6$ ; l’antécédent de 10 est le nombre $x$ tel que $-2x = 10$, soit $x = -5$.

Ne sont pas linéaires : $x \\mapsto 3x + 1$ (il y a un terme constant), $x \\mapsto x^2$ (ce n’est pas « coefficient fois $x$ »).`,
    },
    {
      titre: '2. Déterminer une application linéaire',
      texte: `Si l’on connaît un nombre non nul $x_0$ et son image $y_0$, le coefficient est $a = \\frac{y_0}{x_0}$.

Exemple : $g$ est linéaire et $g(4) = 10$. Alors $a = \\frac{10}{4} = 2{,}5$ et $g(x) = 2{,}5x$.

Lien avec la proportionnalité : les nombres $x$ et leurs images $f(x)$ forment un **tableau de proportionnalité** dont le coefficient est $a$. Inversement, toute situation de proportionnalité se décrit par une application linéaire.`,
    },
    {
      titre: '3. Propriétés de linéarité',
      texte: `Pour une application linéaire $f$ et des nombres $x$, $y$, $k$ :
- $f(x + y) = f(x) + f(y)$ ;
- $f(kx) = k \\times f(x)$.

Elles permettent de calculer des images sans connaître le coefficient. Si $h(3) = 7{,}5$ et $h(5) = 12{,}5$, alors $h(8) = h(3) + h(5) = 20$ et $h(15) = 3 \\times h(5) = 37{,}5$.

Les pourcentages sont des applications linéaires : augmenter de 10 %, c’est appliquer $x \\mapsto 1{,}1x$ ; diminuer de 20 %, c’est appliquer $x \\mapsto 0{,}8x$.`,
    },
    {
      titre: '4. Représentation graphique',
      texte: `Dans un repère, la représentation graphique de $f : x \\mapsto ax$ est la **droite qui passe par l’origine** O et par le point de coordonnées $(1\\,;\\,a)$.

- Si $a > 0$, la droite « monte » ; si $a < 0$, elle « descend » ; si $a = 0$, c’est l’axe des abscisses.
- Pour la tracer, il suffit d’un point autre que O : pour $f(x) = -2x$, on place le point $(2\\,;\\,-4)$ et on trace la droite qui passe par O et par ce point.

Inversement, une droite qui passe par l’origine (et qui n’est pas l’axe des ordonnées) représente une application linéaire.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Application linéaire', texte: 'f : x ↦ ax, où a est le coefficient. f(x) est l’image de x ; x est un antécédent de f(x).' },
    { type: 'formule', titre: 'Coefficient', texte: 'Si f(x₀) = y₀ avec x₀ ≠ 0, alors a = y₀ ÷ x₀.' },
    { type: 'propriete', titre: 'Linéarité', texte: 'f(x + y) = f(x) + f(y) et f(kx) = k × f(x).' },
    { type: 'propriete', titre: 'Graphique', texte: 'La représentation graphique de x ↦ ax est une droite qui passe par l’origine du repère.' },
  ],
  visualisations: [
    {
      widget: 'proportionnalite',
      titre: 'Prix et masse : l’application x ↦ 650x',
      consigne: 'Le riz coûte 650 F le kilogramme. Vérifie que le quotient vaut toujours 650 et que les points sont alignés avec l’origine. Modifie une masse.',
      props: { grandeurs: { x: 'Masse (kg)', y: 'Prix (F CFA)' }, valeurs: [[1, 650], [2, 1300], [5, 3250], [10, 6500]] },
    },
    {
      widget: 'repere-plan',
      titre: 'Les points de f(x) = −2x',
      consigne: 'Les points A, B et C ont pour coordonnées (x ; −2x). Vérifie qu’ils sont alignés avec l’origine, puis déplace C sur un autre point de la droite.',
      props: { xmin: -4, xmax: 4, ymin: -6, ymax: 6, points: [{ nom: 'A', x: -2, y: 4 }, { nom: 'B', x: 1, y: -2 }, { nom: 'C', x: 3, y: -6 }] },
    },
  ],
  exemples: [
    {
      titre: 'Image, antécédent, coefficient',
      enonce: 'f est l’application linéaire telle que f(6) = −9. Détermine son coefficient, l’image de 4 et l’antécédent de 12.',
      etapes: [
        'Coefficient : $a = \\frac{-9}{6} = -1{,}5$, donc $f(x) = -1{,}5x$.',
        'Image de 4 : $f(4) = -1{,}5 \\times 4 = -6$.',
        'Antécédent de 12 : on résout $-1{,}5x = 12$, donc $x = \\frac{12}{-1{,}5} = -8$.',
      ],
      conclusion: 'f(x) = −1,5x ; f(4) = −6 ; l’antécédent de 12 est −8.',
    },
    {
      titre: 'Utiliser la linéarité',
      enonce: 'h est linéaire, h(2) = 7 et h(9) = 31,5. Calcule h(11), h(18) et h(7) sans chercher le coefficient.',
      etapes: [
        '$h(11) = h(2 + 9) = h(2) + h(9) = 7 + 31{,}5 = 38{,}5$.',
        '$h(18) = h(2 \\times 9) = 2 \\times h(9) = 63$.',
        '$h(7) = h(9 - 2) = h(9) - h(2) = 31{,}5 - 7 = 24{,}5$.',
      ],
      conclusion: 'h(11) = 38,5 ; h(18) = 63 ; h(7) = 24,5 (et le coefficient est 3,5).',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Laquelle de ces applications est linéaire ?',
      reponse: { type: 'choix', options: ['x ↦ 3x + 2', 'x ↦ x²', 'x ↦ −x/4', 'x ↦ 5'], correct: 2 },
      corrige: ['−x/4 = −0,25x : c’est de la forme ax avec **a = −0,25**.', 'Les autres ont un terme constant, un carré, ou ne dépendent pas de x.'],
    },
    {
      niveau: 1,
      enonce: 'g(x) = 0,4x. Calcule l’image de 35.',
      reponse: { type: 'nombre', valeur: 14 },
      corrige: ['g(35) = 0,4 × 35 = **14**.'],
    },
    {
      niveau: 2,
      enonce: 'k est l’application linéaire de coefficient 3/4. Quel est l’antécédent de 15 ?',
      reponse: { type: 'nombre', valeur: 20 },
      corrige: ['On cherche x tel que 3x/4 = 15.', 'x = 15 × 4 : 3 = **20**. Vérification : 3 × 20 : 4 = 15.'],
    },
    {
      niveau: 2,
      enonce: 'Le prix d’un article augmente de 15 %. Par quel nombre multiplie-t-on l’ancien prix ?',
      reponse: { type: 'nombre', valeur: 1.15 },
      corrige: ['Nouveau prix = ancien prix + 15 % de l’ancien prix = ancien prix × (1 + 0,15).', 'On multiplie par **1,15** : c’est l’application linéaire x ↦ 1,15x.'],
    },
    {
      niveau: 3,
      enonce: 'La droite qui représente une application linéaire f passe par le point (−4 ; 6). Quelle est l’image de 10 par f ?',
      reponse: { type: 'nombre', valeur: -15 },
      indice: 'Le point donne un nombre et son image.',
      corrige: ['f(−4) = 6, donc le coefficient vaut 6 : (−4) = −1,5.', 'f(10) = −1,5 × 10 = **−15**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi la droite d’une application linéaire passe-t-elle toujours par l’origine ?',
      reponse: 'Parce que f(0) = a × 0 = 0 : l’image de 0 est toujours 0, donc le point (0 ; 0) est sur la droite.',
    },
    {
      question: 'Une baisse de 20 % suivie d’une hausse de 20 % ramène-t-elle au prix de départ ?',
      reponse: 'Non : on multiplie par 0,8 puis par 1,2, donc par 0,96. Le prix final est 4 % plus bas que le prix de départ.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Une droite par l’origine',
    objectif: 'Relier tableau de proportionnalité, application linéaire et graphique.',
    consignes: [
      'Place A, B et C sur des points de coordonnées (x ; −2x).',
      'Déplace C sur le point (2 ; −3) : est-il encore aligné avec O, A et B ?',
      'Écris l’application linéaire dont la droite passe par (2 ; −3).',
    ],
    visualisation: { widget: 'repere-plan', titre: 'Ton repère', props: { xmin: -4, xmax: 4, ymin: -6, ymax: 6, points: [{ nom: 'A', x: -2, y: 4 }, { nom: 'B', x: 1, y: -2 }, { nom: 'C', x: 2, y: -3 }] } },
    questions: [
      { question: 'Le point (2 ; −3) est-il sur la droite de f(x) = −2x ?', reponse: 'Non, car f(2) = −4 et non −3.' },
      { question: 'Quelle application linéaire a une droite qui passe par (2 ; −3) ?', reponse: 'x ↦ −1,5x, car −3 : 2 = −1,5.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'f(x) = 5x. L’image de −3 est :',
      options: ['−15', '15', '2', '−8'],
      correct: 0,
      explication: 'f(−3) = 5 × (−3) = −15.',
    },
    {
      question: 'g est linéaire et g(2) = 9. Alors g(6) vaut :',
      options: ['13', '27', '18', '54'],
      correct: 1,
      explication: '6 = 3 × 2, donc g(6) = 3 × g(2) = 27.',
    },
    {
      question: 'La représentation graphique de x ↦ −3x :',
      options: ['passe par (1 ; 3)', 'passe par (−1 ; 3)', 'ne passe pas par l’origine', 'est l’axe des ordonnées'],
      correct: 1,
      explication: 'L’image de −1 est (−3) × (−1) = 3 : le point (−1 ; 3) est sur la droite.',
    },
  ],
  references: references('Applications linéaires', 'A5'),
};

export default A5;
