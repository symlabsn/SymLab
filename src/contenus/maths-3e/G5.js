// Mathématiques 3e, G5 : Vecteurs (somme, différence, multiplication par un réel, colinéarité). Contenu
// original SymLab ; notions vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const G5 = {
  ref: 'maths-3e:G5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Construire la somme de deux vecteurs et utiliser la relation de Chasles.',
    'Reconnaître le vecteur nul et l’opposé d’un vecteur, soustraire deux vecteurs.',
    'Construire le produit d’un vecteur par un nombre et réduire une expression vectorielle.',
    'Utiliser la colinéarité pour prouver un alignement ou un parallélisme.',
  ],
  prerequis: ['Vecteur, translation, égalité de vecteurs (4e).', 'Parallélogramme et milieu.', 'Calculs avec les relatifs et les fractions.'],
  cours: [
    {
      titre: '1. Rappels sur les vecteurs',
      texte: `La translation qui amène $A$ en $B$ définit un **vecteur**, noté $\\overrightarrow{AB}$. Il est caractérisé par :
- sa **direction** : celle de la droite $(AB)$ ;
- son **sens** : de $A$ vers $B$ ;
- sa **longueur** (ou norme) : la distance $AB$.

Deux vecteurs sont **égaux** quand ils ont même direction, même sens et même longueur :

$$\\overrightarrow{AB} = \\overrightarrow{DC} \\iff ABCD \\text{ est un parallélogramme}$$

$I$ est le **milieu** de $[AB]$ si et seulement si $\\overrightarrow{AI} = \\overrightarrow{IB}$.

On note aussi un vecteur avec une seule lettre, $\\vec{u}$ : on peut alors le dessiner où l’on veut sur la feuille.`,
    },
    {
      titre: '2. La somme : relation de Chasles',
      texte: `Faire le déplacement $\\overrightarrow{AB}$, puis le déplacement $\\overrightarrow{BC}$, revient à aller directement de $A$ à $C$.

**Relation de Chasles.** Pour tous points $A$, $B$ et $C$ :

$$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$$

Le deuxième vecteur commence là où le premier s’arrête : on dit qu’ils sont placés **bout à bout**.

Pour construire $\\vec{u} + \\vec{v}$, on choisit un point $A$, on trace $\\overrightarrow{AB} = \\vec{u}$, puis $\\overrightarrow{BC} = \\vec{v}$. La somme est $\\overrightarrow{AC}$.

L’ordre ne change pas le résultat : $\\vec{u} + \\vec{v} = \\vec{v} + \\vec{u}$. On peut aussi regrouper : $(\\vec{u} + \\vec{v}) + \\vec{w} = \\vec{u} + (\\vec{v} + \\vec{w})$.`,
    },
    {
      titre: '3. La règle du parallélogramme',
      texte: `Quand les deux vecteurs partent du **même point**, on construit le parallélogramme :

$$\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{AD} \\iff ABDC \\text{ est un parallélogramme}$$

La somme est portée par la **diagonale** qui part du point commun.

**Attention à la longueur.** En général, la longueur de la somme est **plus petite** que la somme des longueurs. Elle ne lui est égale que si les vecteurs ont la même direction et le même sens.

Exemple : 3 cm vers la droite, puis 4 cm vers le haut. Le trajet mesure 7 cm, mais la somme mesure 5 cm (Pythagore : $3^2 + 4^2 = 25$).`,
    },
    {
      titre: '4. Vecteur nul, opposé, différence',
      texte: `**Vecteur nul.** Quand on revient au point de départ, le déplacement total est le **vecteur nul**, noté $\\vec{0}$ :

$$\\overrightarrow{AB} + \\overrightarrow{BA} = \\overrightarrow{AA} = \\vec{0}$$

**Opposé.** Le vecteur $\\overrightarrow{BA}$ est l’**opposé** de $\\overrightarrow{AB}$. On écrit $\\overrightarrow{BA} = -\\overrightarrow{AB}$. Il a la même direction et la même longueur, mais le sens contraire.

**Différence.** Soustraire un vecteur, c’est **ajouter son opposé** :

$$\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{CA} = \\overrightarrow{CA} + \\overrightarrow{AB} = \\overrightarrow{CB}$$

Exemple : un drone veut parcourir $\\vec{d}$ alors que le vent le pousse de $\\vec{w}$. La commande à donner est $\\vec{d} - \\vec{w}$.`,
    },
    {
      titre: '5. Multiplier un vecteur par un nombre',
      texte: `Soit $\\vec{u}$ un vecteur non nul et $k$ un nombre non nul. Le vecteur $k\\vec{u}$ a :
- la **même direction** que $\\vec{u}$ ;
- le **même sens** si $k > 0$, le **sens contraire** si $k < 0$ ;
- une longueur égale à celle de $\\vec{u}$ multipliée par la **distance à zéro** de $k$.

Si $k = 0$ ou si $\\vec{u} = \\vec{0}$, alors $k\\vec{u} = \\vec{0}$.

**Règles de calcul** :

$$k(\\vec{u} + \\vec{v}) = k\\vec{u} + k\\vec{v} \\qquad (k + k')\\vec{u} = k\\vec{u} + k'\\vec{u} \\qquad k(k'\\vec{u}) = (kk')\\vec{u}$$

Exemple : $3\\vec{u} - 5\\vec{u} + 4\\vec{u} = 2\\vec{u}$.

**Milieu.** $I$ est le milieu de $[AB]$ si et seulement si $\\overrightarrow{AI} = \\frac{1}{2}\\overrightarrow{AB}$, ou encore $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.`,
    },
    {
      titre: '6. Vecteurs colinéaires',
      texte: `Deux vecteurs non nuls sont **colinéaires** quand ils ont la **même direction**. C’est le cas exactement quand l’un est le produit de l’autre par un nombre :

$$\\vec{u} \\text{ et } \\vec{v} \\text{ colinéaires} \\iff \\vec{v} = k\\vec{u}$$

Deux utilisations très importantes :
- **Parallélisme** : si $\\overrightarrow{AB}$ et $\\overrightarrow{CD}$ sont colinéaires, alors $(AB) \\parallel (CD)$ ;
- **Alignement** : si $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires, alors $A$, $B$ et $C$ sont **alignés**, car les deux droites parallèles ont le point $A$ en commun.`,
    },
    {
      titre: '7. Démontrer avec des vecteurs',
      texte: `Reprenons la propriété de la **droite des milieux**. $I$ est le milieu de $[AB]$ et $J$ celui de $[AC]$. Avec Chasles :

$$\\overrightarrow{IJ} = \\overrightarrow{IA} + \\overrightarrow{AJ} = \\frac{1}{2}\\overrightarrow{BA} + \\frac{1}{2}\\overrightarrow{AC} = \\frac{1}{2}(\\overrightarrow{BA} + \\overrightarrow{AC}) = \\frac{1}{2}\\overrightarrow{BC}$$

Une seule ligne donne deux résultats : $(IJ)$ est **parallèle** à $(BC)$, et $IJ$ est la **moitié** de $BC$.

Le même calcul marche avec un autre nombre $k$ : si $\\overrightarrow{AM} = k\\overrightarrow{AB}$ et $\\overrightarrow{AN} = k\\overrightarrow{AC}$, alors $\\overrightarrow{MN} = k\\overrightarrow{BC}$. On retrouve le théorème de Thalès.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Pour réduire une somme de vecteurs** :
1. remplace chaque soustraction par l’addition de l’opposé : $-\\overrightarrow{EC}$ devient $\\overrightarrow{CE}$ ;
2. change l’ordre pour que chaque vecteur commence où le précédent finit ;
3. applique la relation de Chasles.

**Pour prouver que trois points sont alignés** : exprime deux vecteurs partant du même point en fonction des mêmes vecteurs, puis montre que l’un est $k$ fois l’autre.

**Erreurs fréquentes** :
- écrire $\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{BC}$ : les vecteurs ne sont pas bout à bout ;
- confondre $\\overrightarrow{AB}$ (un vecteur) et $AB$ (une longueur, un nombre) ;
- additionner les longueurs au lieu des vecteurs ;
- écrire « $= 0$ » au lieu du vecteur nul $\\vec{0}$ ;
- oublier que $\\overrightarrow{AB} = \\overrightarrow{CD}$ donne le parallélogramme $ABDC$, et non $ABCD$.`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Relation de Chasles', texte: 'Vecteur AB + vecteur BC = vecteur AC : on va directement du départ à l’arrivée.' },
    { type: 'regle', titre: 'Règle du parallélogramme', texte: 'Deux vecteurs de même origine : la somme est la diagonale du parallélogramme issue de cette origine.' },
    { type: 'regle', titre: 'Différence', texte: 'Soustraire un vecteur, c’est ajouter son opposé.' },
    { type: 'definition', titre: 'Produit par un nombre', texte: 'k × u garde la direction de u ; le signe de k donne le sens, sa distance à zéro multiplie la longueur.' },
    { type: 'propriete', titre: 'Colinéarité', texte: 'AB et CD colinéaires : droites parallèles. AB et AC colinéaires : points A, B, C alignés.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Additionner et soustraire',
      consigne: 'Déplace A, B et C, puis change d’opération. Où se trouve la somme dans le parallélogramme ? Où lit-on la différence ?',
      props: { scene: 'vecteurs', options: { operation: 'somme' } },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Multiplier un vecteur',
      consigne: 'Compare la direction, le sens et la longueur du vecteur bleu et de son produit par un nombre positif, puis négatif.',
      props: { scene: 'vecteurs', options: { operation: 'oppose' } },
    },
  ],
  exemples: [
    {
      titre: 'Réduire une somme',
      enonce: 'Réduis $\\vec{s} = \\overrightarrow{MN} - \\overrightarrow{PN} + \\overrightarrow{PM}$.',
      etapes: ['On remplace la soustraction : $-\\overrightarrow{PN} = \\overrightarrow{NP}$.', 'Chasles : $\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$.', 'Puis $\\overrightarrow{MP} + \\overrightarrow{PM} = \\overrightarrow{MM}$.'],
      conclusion: '$\\vec{s} = \\vec{0}$ : on est revenu au point de départ.',
    },
    {
      titre: 'Traverser le fleuve',
      enonce: 'Une pirogue avance de 40 m vers la rive d’en face pendant que le courant la pousse de 30 m sur le côté, perpendiculairement. À quelle distance de son départ arrive-t-elle ?',
      etapes: ['Les deux déplacements s’ajoutent : la somme est la diagonale d’un rectangle de 40 m sur 30 m.', 'Pythagore : 40² + 30² = 2500.', 'Or 50² = 2500.'],
      conclusion: 'La pirogue est à 50 m de son point de départ, et non à 70 m.',
    },
    {
      titre: 'Prouver un alignement',
      enonce: 'ABC est un triangle. D et E vérifient $\\overrightarrow{AD} = \\overrightarrow{AB} + 2\\overrightarrow{AC}$ et $\\overrightarrow{AE} = 3\\overrightarrow{AB} + 6\\overrightarrow{AC}$. Montre que A, D et E sont alignés.',
      etapes: ['On met 3 en facteur : $\\overrightarrow{AE} = 3(\\overrightarrow{AB} + 2\\overrightarrow{AC})$.', 'Donc $\\overrightarrow{AE} = 3\\overrightarrow{AD}$ : les vecteurs sont colinéaires.'],
      conclusion: 'Les droites (AD) et (AE) sont parallèles et passent par A : les points A, D et E sont alignés.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Complète avec deux lettres (en vecteurs) : KL + LM = …', reponse: { type: 'texte', attendu: ['KM'] }, corrige: ['Relation de Chasles : on part de K et on arrive en M, donc **KM**.'] },
    { niveau: 1, enonce: 'Quelle égalité vectorielle est toujours vraie ?', reponse: { type: 'choix', options: ['AB + AC = BC', 'AB + BC = AC', 'AB + CB = AC', 'AB + BC = CA'], correct: 1 }, corrige: ['Le second vecteur commence où finit le premier : **AB + BC = AC**.'] },
    { niveau: 1, enonce: 'I est le milieu de [AB]. À quel vecteur la somme IA + IB est-elle égale ?', reponse: { type: 'choix', options: ['AB', 'le vecteur nul', '2 × IA', 'BA'], correct: 1 }, corrige: ['IA et IB sont opposés : leur somme est **le vecteur nul**.'] },
    { niveau: 1, enonce: 'Le vecteur u mesure 4 cm. Combien mesure le vecteur −2,5 u, en cm ?', reponse: { type: 'nombre', valeur: 10 }, corrige: ['La longueur est multipliée par 2,5 : 2,5 × 4 = **10** cm. Le signe change seulement le sens.'] },
    { niveau: 2, enonce: 'Réduis (en vecteurs) : AH + NA + HP. Réponds avec deux lettres.', reponse: { type: 'texte', attendu: ['NP'] }, indice: 'Change l’ordre des vecteurs.', corrige: ['NA + AH + HP : on part de N et on arrive en P, donc **NP**.'] },
    { niveau: 2, enonce: 'Réduis (en vecteurs) : OE − CE − OC. Que trouves-tu ?', reponse: { type: 'choix', options: ['OC', 'EC', 'le vecteur nul', '2 × OE'], correct: 2 }, corrige: ['OE + EC + CO = OO : c’est **le vecteur nul**.'] },
    { niveau: 2, enonce: 'ABCD est un parallélogramme. À quel vecteur la somme DA + DC est-elle égale ?', reponse: { type: 'choix', options: ['AC', 'DB', 'BD', 'CA'], correct: 1 }, corrige: ['La diagonale qui part de D arrive en B : **DB**.'] },
    { niveau: 2, enonce: 'On fait 5 cases à droite et 3 vers le haut, puis 1 case à gauche et 6 vers le bas. À combien de cases, à vol d’oiseau, est-on du départ ?', reponse: { type: 'nombre', valeur: 5 }, corrige: ['Horizontalement : 5 − 1 = 4 cases à droite. Verticalement : 3 − 6 = −3, donc 3 cases vers le bas.', '4² + 3² = 25 : on est à **5** cases.'] },
    { niveau: 2, enonce: 'AB = −4 × AC (en vecteurs). Quel nombre k vérifie BC = k × AC ?', reponse: { type: 'nombre', valeur: 5 }, indice: 'Chasles : BC = BA + AC.', corrige: ['BA = 4 × AC, donc BC = 4 × AC + AC.', 'k = **5**.'] },
    { niveau: 3, enonce: 'Dans un triangle ABC, AM = 2/3 AB et AN = 2/3 AC (en vecteurs), et BC = 9 cm. Calcule MN, en cm.', reponse: { type: 'nombre', valeur: 6 }, corrige: ['MN = MA + AN = 2/3 (BA + AC) = 2/3 BC (en vecteurs).', 'La longueur MN mesure 2/3 de 9 cm, soit **6** cm.'] },
    { niveau: 3, enonce: 'Avec les mêmes points M et N, que peut-on dire des droites (MN) et (BC) ? Rédige la preuve.', reponse: { type: 'libre' }, corrige: ['MN = MA + AN (Chasles, en vecteurs).', 'MN = −2/3 AB + 2/3 AC = 2/3 (BA + AC) = 2/3 BC.', 'Les vecteurs MN et BC sont colinéaires, donc les droites **(MN) et (BC) sont parallèles**.'] },
    { niveau: 3, enonce: 'ABCD est un parallélogramme. E vérifie DE = 1/2 DC et F vérifie AF = 2 AE (en vecteurs). Exprime BF en fonction de AD : BF = k × AD. Quel est k ?', reponse: { type: 'nombre', valeur: 2 }, indice: 'Écris AE = AD + DE, avec DC = AB.', corrige: ['AE = AD + 1/2 AB, donc AF = 2 AD + AB.', 'BF = BA + AF = −AB + 2 AD + AB = 2 AD.', 'k vaut **2** : (BF) est parallèle à (AD).'] },
  ],
  questions: [
    { question: 'Pourquoi la longueur d’une somme n’est-elle pas toujours la somme des longueurs ?', reponse: 'Les deux déplacements forment en général deux côtés d’un triangle ; le troisième côté est plus court que le trajet par les deux autres (inégalité triangulaire).' },
    { question: 'Quelle est la différence entre AB et le vecteur AB ?', reponse: 'AB sans flèche est une longueur, donc un nombre positif. Le vecteur AB a aussi une direction et un sens.' },
    { question: 'Comment prouver avec des vecteurs qu’un quadrilatère ABCD est un parallélogramme ?', reponse: 'On montre que les vecteurs AB et DC sont égaux, ou que la somme AB + AD est égale à AC.' },
    { question: 'Deux vecteurs colinéaires ont-ils toujours le même sens ?', reponse: 'Non. Ils ont la même direction ; leur sens est contraire quand le nombre k est négatif.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Le parallélogramme caché',
    objectif: 'Vérifier sur une figure que les deux constructions de la somme donnent le même vecteur.',
    consignes: ['Choisis l’opération AB + AC et note la longueur AD.', 'Passe à AB + BC sans bouger les points : quel vecteur obtiens-tu ?', 'Déplace C pour que AD soit le plus long possible, puis le plus court possible, sans changer la distance AC.'],
    visualisation: { widget: 'planche-geometrie', titre: 'Somme de deux vecteurs', props: { scene: 'vecteurs', options: { operation: 'somme' } } },
    questions: [
      { question: 'Dans quelle position AD est-il le plus long ?', reponse: 'Quand les vecteurs AB et AC ont la même direction et le même sens : AD est alors la somme des longueurs.' },
      { question: 'Dans quelle position AD est-il le plus court ?', reponse: 'Quand les vecteurs AB et AC ont la même direction et des sens contraires : AD est la différence des longueurs.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'La somme des vecteurs AB et BC est :', options: ['CA', 'AC', 'BA', 'CB'], correct: 1, explication: 'Relation de Chasles : du premier point au dernier.' },
    { question: 'L’opposé du vecteur AB est :', options: ['AB', 'BA', '−BA', '2 AB'], correct: 1, explication: 'BA a la même direction et la même longueur, avec le sens contraire.' },
    { question: 'La différence des vecteurs AB et AC est :', options: ['BC', 'CB', 'AD', 'le vecteur nul'], correct: 1, explication: 'AB − AC = AB + CA = CA + AB = CB.' },
    { question: 'Si CD = −3 AB (en vecteurs), alors les droites (AB) et (CD) sont :', options: ['perpendiculaires', 'sécantes', 'parallèles', 'on ne sait pas'], correct: 2, explication: 'Les vecteurs sont colinéaires : ils ont la même direction.' },
    { question: 'Le vecteur −1/2 u a une longueur :', options: ['négative', 'deux fois plus petite que celle de u', 'deux fois plus grande que celle de u', 'égale à celle de u'], correct: 1, explication: 'Une longueur est positive ; le signe donne seulement le sens.' },
  ],
  references: references('Vecteurs'),
};

export default G5;
