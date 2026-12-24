// Mathématiques 3e, G6 : Repérage dans le plan (coordonnées, distance, orthogonalité, équations de droites).
// Contenu original SymLab ; notions vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const G6 = {
  ref: 'maths-3e:G6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Calculer les coordonnées d’un vecteur, d’une somme de vecteurs, d’un milieu.',
    'Calculer une distance dans un repère orthonormal.',
    'Reconnaître des vecteurs colinéaires ou orthogonaux avec leurs coordonnées.',
    'Écrire et utiliser l’équation d’une droite, d’une parallèle et d’une perpendiculaire.',
  ],
  prerequis: ['Repère du plan, abscisse et ordonnée (4e).', 'Vecteurs (G5) et théorème de Pythagore.', 'Racines carrées, fonctions affines (A6), systèmes d’équations.'],
  cours: [
    {
      titre: '1. Repère orthonormal et coordonnées',
      texte: `Un repère $(O, I, J)$ est **orthonormal** quand ses axes sont **perpendiculaires** et que $OI = OJ = 1$ (même unité sur les deux axes).

Tout point $M$ est repéré par son **abscisse** $x$ et son **ordonnée** $y$ :

$$M(x\\ ;\\ y) \\iff \\overrightarrow{OM} = x\\,\\overrightarrow{OI} + y\\,\\overrightarrow{OJ}$$

On lit l’abscisse sur l’axe horizontal, puis l’ordonnée sur l’axe vertical. Un point de l’axe des abscisses a une ordonnée nulle.`,
    },
    {
      titre: '2. Coordonnées d’un vecteur',
      texte: `Pour $A(x_A\\ ;\\ y_A)$ et $B(x_B\\ ;\\ y_B)$, on calcule « **arrivée moins départ** » :

$$\\overrightarrow{AB}\\ (x_B - x_A\\ ;\\ y_B - y_A)$$

Exemple : $A(-2\\ ;\\ 3)$ et $C(4\\ ;\\ -5)$ donnent $\\overrightarrow{AC}\\ (6\\ ;\\ -8)$ : 6 unités vers la droite, 8 vers le bas.

**Opérations.** Pour $\\vec{u}\\,(x\\ ;\\ y)$, $\\vec{v}\\,(x'\\ ;\\ y')$ et un nombre $k$ :
- $\\vec{u} = \\vec{v}$ si et seulement si $x = x'$ et $y = y'$ ;
- $\\vec{u} + \\vec{v}$ a pour coordonnées $(x + x'\\ ;\\ y + y')$ ;
- $k\\vec{u}$ a pour coordonnées $(kx\\ ;\\ ky)$.`,
    },
    {
      titre: '3. Milieu d’un segment',
      texte: `Le milieu $K$ de $[AB]$ a pour coordonnées la **moyenne** des coordonnées de $A$ et de $B$ :

$$K\\left(\\frac{x_A + x_B}{2}\\ ;\\ \\frac{y_A + y_B}{2}\\right)$$

Exemple : pour $A(-2\\ ;\\ 3)$ et $C(4\\ ;\\ -5)$, le milieu est $K(1\\ ;\\ -1)$.

**Symétrique.** Si $A'$ est le symétrique de $A$ par rapport à $K$, alors $K$ est le milieu de $[AA']$, donc $x_{A'} = 2x_K - x_A$ et $y_{A'} = 2y_K - y_A$.

**Parallélogramme.** $ABCD$ est un parallélogramme si $\\overrightarrow{AB} = \\overrightarrow{DC}$, ou si $[AC]$ et $[BD]$ ont le même milieu.`,
    },
    {
      titre: '4. Distance entre deux points',
      texte: `Dans un repère **orthonormal**, le vecteur $\\overrightarrow{AB}$ de coordonnées $(x\\ ;\\ y)$ est l’hypoténuse d’un triangle rectangle de côtés $|x|$ et $|y|$. Avec Pythagore :

$$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$

Exemple : $\\overrightarrow{AC}\\ (6\\ ;\\ -8)$ donne $AC^2 = 6^2 + (-8)^2 = 100$, donc $AC = 10$.

**Cercle.** Un point $M$ est sur le cercle de centre $K$ et de rayon $r$ si et seulement si $KM = r$. On peut comparer $KM^2$ et $r^2$ pour éviter les racines carrées.`,
    },
    {
      titre: '5. Vecteurs colinéaires, vecteurs orthogonaux',
      texte: `Soient $\\vec{u}\\,(x\\ ;\\ y)$ et $\\vec{v}\\,(x'\\ ;\\ y')$ dans un repère orthonormal.

**Colinéaires** (même direction) :

$$xy' - x'y = 0$$

**Orthogonaux** (directions perpendiculaires) :

$$xx' + yy' = 0$$

Exemple : $\\overrightarrow{BA}\\ (-7\\ ;\\ 1)$ et $\\overrightarrow{BC}\\ (-1\\ ;\\ -7)$. On calcule $(-7) \\times (-1) + 1 \\times (-7) = 0$ : les vecteurs sont orthogonaux, donc l’angle $\\widehat{ABC}$ est droit.

La première condition sert à prouver un **alignement** ou un **parallélisme**, la seconde une **perpendicularité**.`,
    },
    {
      titre: '6. Équation d’une droite',
      texte: `**Équation générale.** Toute droite a une équation de la forme $ax + by + c = 0$, avec $a$ et $b$ non nuls tous les deux. Le vecteur $(-b\\ ;\\ a)$ est un **vecteur directeur**.

**Équation réduite.** Si la droite n’est pas parallèle à l’axe des ordonnées, on peut écrire

$$y = mx + p$$

- $m$ est le **coefficient directeur** : $m = \\frac{y_B - y_A}{x_B - x_A}$ pour deux points $A$ et $B$ de la droite ;
- $p$ est l’**ordonnée à l’origine** : la droite passe par $(0\\ ;\\ p)$.

Une droite parallèle à l’axe des ordonnées a pour équation $x = c$ ; elle n’a pas de coefficient directeur.

**Exemple.** $E(-4\\ ;\\ -3)$ et $F(4\\ ;\\ 1)$ : $m = \\frac{1 + 3}{4 + 4} = 0{,}5$. Comme $F$ est sur la droite, $1 = 0{,}5 \\times 4 + p$, donc $p = -1$. L’équation est $y = 0{,}5x - 1$.`,
    },
    {
      titre: '7. Droites parallèles, droites perpendiculaires',
      texte: `Soient les droites $(D) : y = mx + p$ et $(D') : y = m'x + p'$, dans un repère orthonormal.

- $(D) \\parallel (D')$ si et seulement si $m = m'$ ;
- $(D) \\perp (D')$ si et seulement si $m \\times m' = -1$.

Exemple : la perpendiculaire à $y = 0{,}5x - 1$ a pour coefficient directeur $-2$, car $0{,}5 \\times (-2) = -1$. Si elle passe par $G(1\\ ;\\ 2)$, alors $2 = -2 \\times 1 + p$ donne $p = 4$ : son équation est $y = -2x + 4$.

**Médiatrice.** Un point $M(x\\ ;\\ y)$ est sur la médiatrice de $[AB]$ quand $MA^2 = MB^2$. En développant, on trouve l’équation de la médiatrice. Le centre du cercle circonscrit à un triangle est l’intersection de deux médiatrices.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Pour trouver la nature d’un triangle** : calcule les carrés des trois longueurs, compare-les, puis utilise la réciproque de Pythagore. Ou bien calcule $xx' + yy'$ pour deux côtés.

**Pour trouver l’équation d’une droite passant par deux points** : calcule $m$, puis remplace $x$ et $y$ par les coordonnées d’un point pour trouver $p$. Vérifie avec l’autre point.

**Erreurs fréquentes** :
- calculer « départ moins arrivée » : on obtient l’opposé du vecteur ;
- oublier que $(-8)^2 = 64$ est positif ;
- écrire $\\sqrt{6^2 + 8^2} = 6 + 8$ : la racine carrée d’une somme n’est pas la somme des racines ;
- confondre les deux conditions : **différence** des produits en croix pour colinéaires, **somme** des produits pour orthogonaux ;
- utiliser la formule de la distance dans un repère qui n’est pas orthonormal.`,
    },
  ],
  essentiel: [
    { type: 'formule', titre: 'Vecteur AB', texte: 'Coordonnées : (xB − xA ; yB − yA), arrivée moins départ.' },
    { type: 'formule', titre: 'Milieu', texte: 'Moyenne des abscisses, moyenne des ordonnées.' },
    { type: 'formule', titre: 'Distance', texte: 'Dans un repère orthonormal, AB² est la somme des carrés des coordonnées du vecteur AB.' },
    { type: 'propriete', titre: 'Colinéaires ou orthogonaux', texte: 'Colinéaires : xy’ − x’y = 0. Orthogonaux : xx’ + yy’ = 0.' },
    { type: 'propriete', titre: 'Droites y = mx + p', texte: 'Parallèles : même m. Perpendiculaires : le produit des deux coefficients directeurs vaut −1.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Coordonnées, milieu, distance',
      consigne: 'Déplace les points. Vérifie chaque calcul, puis cherche deux vecteurs orthogonaux avec le mode « Deux vecteurs ».',
      props: { scene: 'repere-vecteurs', options: { mode: 'vecteur' } },
    },
    {
      widget: 'droites-plan',
      titre: 'Équations de droites',
      consigne: 'Règle deux droites perpendiculaires. Que vaut le produit de leurs coefficients directeurs ?',
      props: { mode: 'droites', droites: [{ a: 0.5, b: -1, nom: 'D' }, { a: -2, b: 4, nom: 'D’' }], cadre: [-6, 6, -6, 6], pasX: 0.5, x0: 2 },
    },
  ],
  exemples: [
    {
      titre: 'Nature d’un triangle',
      enonce: 'R(−2 ; 0), S(2 ; 3) et T(5 ; −1). Quelle est la nature du triangle RST ?',
      etapes: ['SR (−4 ; −3) : SR² = 16 + 9 = 25.', 'ST (3 ; −4) : ST² = 9 + 16 = 25.', 'Produit : (−4) × 3 + (−3) × (−4) = 0 : l’angle en S est droit.'],
      conclusion: 'RST est rectangle et isocèle en S.',
    },
    {
      titre: 'Quatrième sommet d’un parallélogramme',
      enonce: 'A(−1 ; 4), B(3 ; 5) et C(4 ; 1). Trouve D pour que ABCD soit un parallélogramme.',
      etapes: ['On veut $\\overrightarrow{AD} = \\overrightarrow{BC}$.', 'BC a pour coordonnées (1 ; −4).', 'x : −1 + 1 = 0 et y : 4 − 4 = 0.'],
      conclusion: 'D est l’origine du repère, (0 ; 0).',
    },
    {
      titre: 'Médiatrice d’un segment',
      enonce: 'A(1 ; 2) et B(5 ; 4). Trouve l’équation réduite de la médiatrice de [AB].',
      etapes: ['Milieu : (3 ; 3).', 'Coefficient directeur de (AB) : (4 − 2) ÷ (5 − 1) = 0,5.', 'La médiatrice est perpendiculaire : son coefficient directeur est −2.', 'Elle passe par (3 ; 3) : 3 = −2 × 3 + p donne p = 9.'],
      conclusion: 'La médiatrice a pour équation y = −2x + 9.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'A(3 ; −1) et B(−2 ; 4). Quelles sont les coordonnées du vecteur AB ?', reponse: { type: 'choix', options: ['(5 ; −5)', '(−5 ; 5)', '(1 ; 3)', '(−5 ; 3)'], correct: 1 }, corrige: ['−2 − 3 = −5 et 4 − (−1) = 5.', 'Le vecteur AB a pour coordonnées **(−5 ; 5)**.'] },
    { niveau: 1, enonce: 'M(−3 ; 7) et N(9 ; 1). Quelle est l’ordonnée du milieu de [MN] ?', reponse: { type: 'nombre', valeur: 4 }, corrige: ['(7 + 1) ÷ 2 = **4**.'] },
    { niveau: 1, enonce: 'E(1 ; 1) et F(6 ; 13). Calcule la distance EF.', reponse: { type: 'nombre', valeur: 13 }, corrige: ['Le vecteur EF a pour coordonnées (5 ; 12).', '5² + 12² = 169 et 13² = 169 : EF mesure **13** unités.'] },
    { niveau: 1, enonce: 'Quel est le coefficient directeur de la droite 3x − y + 5 = 0 ?', reponse: { type: 'nombre', valeur: 3 }, corrige: ['On isole y : y = 3x + 5.', 'Le coefficient directeur est **3**.'] },
    { niveau: 2, enonce: 'Les vecteurs u (6 ; −4) et v (k ; 9) sont orthogonaux. Calcule k.', reponse: { type: 'nombre', valeur: 6 }, corrige: ['6k + (−4) × 9 = 0 donne 6k = 36.', 'k vaut **6**.'] },
    { niveau: 2, enonce: 'Les vecteurs u (2 ; −3) et v (−8 ; k) sont colinéaires. Calcule k.', reponse: { type: 'nombre', valeur: 12 }, corrige: ['2 × k − (−8) × (−3) = 0 donne 2k = 24.', 'k vaut **12**.'] },
    { niveau: 2, enonce: 'La droite (D) passe par A(0 ; 5) et B(3 ; −1). Quel est son coefficient directeur ?', reponse: { type: 'nombre', valeur: -2 }, corrige: ['(−1 − 5) ÷ (3 − 0) = **−2**.'] },
    { niveau: 2, enonce: 'Une droite parallèle à y = −3x + 1 passe par P(2 ; 4). Quelle est son ordonnée à l’origine ?', reponse: { type: 'nombre', valeur: 10 }, corrige: ['Même coefficient directeur : 4 = −3 × 2 + p.', '4 + 6 = 10 : l’ordonnée à l’origine est **10**.'] },
    { niveau: 2, enonce: 'Le symétrique de A(−1 ; 6) par rapport à K(2 ; 1) est A’. Quelle est l’abscisse de A’ ?', reponse: { type: 'nombre', valeur: 5 }, corrige: ['2 × 2 − (−1) = **5**.'] },
    { niveau: 3, enonce: 'A(−1 ; −2), B(3 ; 4) et C(5 ; k) sont alignés. Calcule k.', reponse: { type: 'nombre', valeur: 7 }, indice: 'Utilise les vecteurs AB et AC.', corrige: ['AB (4 ; 6) et AC (6 ; k + 2) : 4(k + 2) = 36.', 'k + 2 = 9, donc k vaut **7**.'] },
    { niveau: 3, enonce: 'A(1 ; 1), B(7 ; 3) et C(5 ; 9). Quelle est la nature du triangle ABC ?', reponse: { type: 'choix', options: ['équilatéral', 'rectangle non isocèle', 'rectangle isocèle en B', 'isocèle non rectangle'], correct: 2 }, corrige: ['BA (−6 ; −2) : BA² = 36 + 4 = 40. BC (−2 ; 6) : BC² = 4 + 36 = 40.', '(−6) × (−2) + (−2) × 6 = 0.', 'ABC est **rectangle isocèle en B**.'] },
    { niveau: 3, enonce: 'Avec le même triangle, quel est le carré du rayon du cercle circonscrit ?', reponse: { type: 'nombre', valeur: 20 }, indice: 'Le centre est le milieu de l’hypoténuse.', corrige: ['Le centre est le milieu de [AC] : (3 ; 5).', 'Le vecteur du centre vers A est (−2 ; −4) : 4 + 16 = **20**.'] },
  ],
  questions: [
    { question: 'Pourquoi faut-il un repère orthonormal pour calculer une distance avec la formule ?', reponse: 'La formule vient du théorème de Pythagore : il faut un angle droit entre les axes et la même unité sur les deux axes.' },
    { question: 'Comment vérifier qu’un point est sur une droite dont on connaît l’équation ?', reponse: 'On remplace x et y par les coordonnées du point : l’égalité doit être vraie.' },
    { question: 'Deux droites ont pour coefficients directeurs 2 et −2. Sont-elles perpendiculaires ?', reponse: 'Non : le produit vaut −4 et non −1. La perpendiculaire à une droite de coefficient 2 a pour coefficient −1/2.' },
    { question: 'Quelle droite n’a pas de coefficient directeur ?', reponse: 'Une droite parallèle à l’axe des ordonnées, d’équation x = c.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'À la recherche de l’angle droit',
    objectif: 'Comprendre la condition xx’ + yy’ = 0 en déplaçant deux vecteurs.',
    consignes: ['Choisis le mode « Deux vecteurs ».', 'Garde le premier vecteur et déplace l’extrémité du second jusqu’à obtenir la somme zéro.', 'Trouve trois positions différentes, puis compare-les.'],
    visualisation: { widget: 'planche-geometrie', titre: 'Deux vecteurs dans le repère', props: { scene: 'repere-vecteurs', options: { mode: 'deux' } } },
    questions: [
      { question: 'Que remarques-tu sur les trois positions trouvées ?', reponse: 'Les vecteurs obtenus sont colinéaires entre eux : ils ont tous la direction perpendiculaire au premier vecteur.' },
      { question: 'Si u (a ; b), donne un vecteur orthogonal à u.', reponse: 'Le vecteur (−b ; a), car a × (−b) + b × a est nul.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'A(2 ; 5) et B(6 ; 2). La distance AB est :', options: ['7', '5', '25', '1'], correct: 1, explication: 'Le vecteur AB est (4 ; −3) et 16 + 9 = 25, dont la racine carrée est 5.' },
    { question: 'Le milieu de [AB] avec A(−4 ; 0) et B(2 ; 6) est :', options: ['(−1 ; 3)', '(3 ; 3)', '(−2 ; 6)', '(−3 ; 3)'], correct: 0, explication: '(−4 + 2) ÷ 2 = −1 et (0 + 6) ÷ 2 = 3.' },
    { question: 'Deux vecteurs sont orthogonaux quand :', options: ['xy’ − x’y = 0', 'xx’ + yy’ = 0', 'x = x’ et y = y’', 'xx’ − yy’ = 0'], correct: 1, explication: 'C’est la condition d’orthogonalité dans un repère orthonormal.' },
    { question: 'La droite perpendiculaire à y = 4x − 3 a pour coefficient directeur :', options: ['4', '−4', '0,25', '−0,25'], correct: 3, explication: '4 × (−0,25) = −1.' },
    { question: 'Le point (0 ; −2) est sur la droite :', options: ['y = 2x', 'y = x + 2', 'y = 5x − 2', 'x = −2'], correct: 2, explication: 'Pour x = 0, on trouve y = −2 : c’est l’ordonnée à l’origine.' },
  ],
  references: references('Repérage dans le plan'),
};

export default G6;
