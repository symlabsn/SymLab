// Mathématiques 3e, G1 : Théorème de Thalès. Contenu original SymLab ; notions vérifiées dans le
// fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const G1 = {
  ref: 'maths-3e:G1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître une configuration de Thalès : triangles emboîtés ou croisés.',
    'Énoncer et utiliser le théorème de Thalès pour calculer une longueur.',
    'Énoncer et utiliser la réciproque pour démontrer que deux droites sont parallèles.',
    'Partager un segment dans un rapport donné et comparer des aires.',
  ],
  prerequis: ['Droite des milieux dans un triangle (4e).', 'Proportionnalité, quatrième proportionnelle.', 'Propriétés des droites parallèles et perpendiculaires.'],
  cours: [
    {
      titre: '1. Les configurations de Thalès',
      texte: `Deux droites $(d)$ et $(d')$ sont sécantes en $A$. Une première droite les coupe en $M$ et $N$, une seconde en $B$ et $C$, avec $M$ et $B$ sur $(d)$, $N$ et $C$ sur $(d')$.

Les triangles $AMN$ et $ABC$ sont **en position de Thalès** quand $(MN)$ et $(BC)$ sont **parallèles**. Deux dessins sont possibles :
- **triangles emboîtés** : $M$ et $B$ sont du même côté de $A$ ;
- **triangles croisés**, ou « papillon » : $A$ est entre $M$ et $B$, et entre $N$ et $C$.`,
    },
    {
      titre: '2. Le théorème',
      texte: `**Théorème de Thalès.** Soient $(d)$ et $(d')$ deux droites sécantes en $A$, $B$ et $M$ deux points de $(d)$ distincts de $A$, $C$ et $N$ deux points de $(d')$ distincts de $A$.

Si les droites $(BC)$ et $(MN)$ sont **parallèles**, alors

$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$

Les longueurs des côtés du triangle $AMN$ sont **proportionnelles** à celles du triangle $ABC$. Le coefficient $k = \\frac{AM}{AB}$ est le rapport de réduction s’il est inférieur à 1, d’agrandissement s’il est supérieur à 1.

La droite des milieux est un cas particulier : si $M$ est le milieu de $[AB]$, le rapport est $\\frac{1}{2}$.`,
    },
    {
      titre: '3. Calculer une longueur',
      texte: `$M$ est sur $[AB]$, $N$ est sur $[AC]$ et $(MN) \\parallel (BC)$. On donne $AM = 3$ cm, $AB = 7{,}5$ cm, $AC = 10$ cm et $MN = 4$ cm.

D’après le théorème de Thalès, $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$, donc $\\frac{3}{7{,}5} = \\frac{AN}{10} = \\frac{4}{BC}$.

- $AN = \\frac{3 \\times 10}{7{,}5} = 4$ cm ;
- $BC = \\frac{4 \\times 7{,}5}{3} = 10$ cm.

On peut aussi en déduire $NC$ : $N$ est sur $[AC]$, donc $NC = 10 - 4 = 6$ cm.`,
    },
    {
      titre: '4. La réciproque',
      texte: `**Réciproque du théorème de Thalès.** Si les points $A$, $M$, $B$ d’une part et $A$, $N$, $C$ d’autre part sont alignés **dans le même ordre**, et si

$$\\frac{AM}{AB} = \\frac{AN}{AC}$$

alors les droites $(MN)$ et $(BC)$ sont **parallèles**.

La condition d’ordre est indispensable : avec $M$ et $N$ de part et d’autre de $A$, les rapports peuvent être égaux sans que les droites soient parallèles.

**Et si les rapports sont différents ?** Alors les droites ne sont **pas** parallèles, car si elles l’étaient, le théorème donnerait des rapports égaux.`,
    },
    {
      titre: '5. Mesurer l’inaccessible',
      texte: `**Une hauteur.** À une heure donnée, un bâton vertical de 1,5 m a une ombre de 1,8 m et un rônier a une ombre de 10,8 m. On place le bâton pour que les deux ombres finissent au même point $O$. Le bâton et le tronc sont perpendiculaires au sol, donc parallèles.

$$\\frac{1{,}8}{10{,}8} = \\frac{1{,}5}{AB} \\qquad \\text{donc} \\qquad AB = \\frac{1{,}5 \\times 10{,}8}{1{,}8} = 9$$

Le rônier mesure 9 m.

**Une largeur.** Au bord d’un fleuve, on réalise une configuration croisée avec des piquets : on mesure trois longueurs sur la même rive et on calcule la quatrième.`,
    },
    {
      titre: '6. Partager un segment',
      texte: `Pour partager un segment $[AB]$ en 3 parties égales **sans mesurer** :
- on trace une demi-droite $[Ax)$ qui n’est pas sur $(AB)$ ;
- au compas, on reporte trois fois la même ouverture : points $P$, $Q$ et $R$ ;
- on trace $(RB)$, puis les parallèles à $(RB)$ passant par $Q$ et par $P$.

Ces parallèles coupent $[AB]$ aux points cherchés, car $\\frac{AP}{AR} = \\frac{1}{3}$ et $\\frac{AQ}{AR} = \\frac{2}{3}$.`,
    },
    {
      titre: '7. Longueurs et aires',
      texte: `Si les longueurs d’un triangle sont multipliées par $k$ pour obtenir l’autre, son **aire est multipliée par** $k^2$.

En effet, la base et la hauteur sont multipliées toutes les deux par $k$ : $\\frac{(k \\times b) \\times (k \\times h)}{2} = k^2 \\times \\frac{b \\times h}{2}$.

Exemple : si $AM = \\frac{1}{3} AB$, l’aire de $AMN$ est $\\frac{1}{9}$ de l’aire de $ABC$. Le trapèze $MNCB$ représente alors les $\\frac{8}{9}$ de l’aire du grand triangle.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour rédiger** :
- dire quelles droites sont sécantes et en quel point ;
- dire où sont les autres points ;
- dire quelles droites sont parallèles, et pourquoi ;
- écrire « d’après le théorème de Thalès » puis l’égalité des trois rapports ;
- garder deux rapports, faire le produit en croix.

**Erreurs fréquentes** :
- écrire $\\frac{AM}{MB}$ à la place de $\\frac{AM}{AB}$ : tous les rapports partent du point commun $A$ ;
- mélanger petit triangle et grand triangle dans un même numérateur ;
- utiliser le théorème pour prouver que des droites sont parallèles : c’est la **réciproque** ;
- comparer les rapports avec des valeurs arrondies : 0,67 n’est pas $\\frac{2}{3}$. On compare les produits en croix.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Position de Thalès', texte: 'Deux droites sécantes en A coupées par deux droites parallèles : triangles emboîtés ou croisés.' },
    { type: 'propriete', titre: 'Théorème de Thalès', texte: 'Si (MN) // (BC), alors AM/AB = AN/AC = MN/BC.' },
    { type: 'propriete', titre: 'Réciproque', texte: 'Si A, M, B et A, N, C sont alignés dans le même ordre et si AM/AB = AN/AC, alors (MN) // (BC).' },
    { type: 'regle', titre: 'Rapports différents', texte: 'Si AM/AB ≠ AN/AC, les droites (MN) et (BC) ne sont pas parallèles.' },
    { type: 'propriete', titre: 'Aires', texte: 'Longueurs multipliées par k : aires multipliées par k².' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Triangles emboîtés ou croisés',
      consigne: 'Déplace M sur la droite (AB), même de l’autre côté de A. Les trois rapports restent-ils égaux ?',
      props: { scene: 'thales' },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Quand (MN) n’est plus parallèle à (BC)',
      consigne: 'Désactive le parallélisme, puis cherche à retrouver des rapports égaux en déplaçant N.',
      props: { scene: 'thales', options: { parallele: false } },
    },
  ],
  exemples: [
    {
      titre: 'Configuration croisée',
      enonce: 'Les droites (AC) et (BD) se coupent en O. On sait que (AB) // (CD), OA = 4 cm, OC = 10 cm, OB = 5 cm et CD = 12 cm. Calcule OD et AB.',
      etapes: ['(AC) et (BD) sont sécantes en O et (AB) // (CD) : d’après le théorème de Thalès, OA/OC = OB/OD = AB/CD.', 'Le produit en croix OA × OD = OC × OB donne OD = 5 × 10 ÷ 4 = 12,5 cm.', 'De même, AB × OC = OA × CD, donc AB = 4 × 12 ÷ 10 = 4,8 cm.'],
      conclusion: 'OD mesure 12,5 cm et AB mesure 4,8 cm.',
    },
    {
      titre: 'Parallèles ou non ?',
      enonce: 'B est sur [AD] et C sur [AE]. Étudie les deux cas : a) AB = 6, AD = 15, AC = 7, AE = 14 ; b) AB = 6, AD = 15, AC = 8, AE = 20.',
      etapes: ['Cas a : 6/15 = 0,4 et 7/14 = 0,5. Les rapports sont différents : (BC) et (DE) ne sont pas parallèles.', 'Cas b : 6/15 = 0,4 et 8/20 = 0,4. Les rapports sont égaux.', 'Dans le cas b, A, B, D et A, C, E sont alignés dans le même ordre : d’après la réciproque, (BC) // (DE).'],
      conclusion: 'Les droites sont parallèles seulement dans le cas b.',
    },
    {
      titre: 'Une aire par réduction',
      enonce: 'ABC a une aire de 54 cm². M est sur [AB] avec AM = 2 cm et AB = 6 cm ; la parallèle à (BC) passant par M coupe (AC) en N. Calcule l’aire de AMN.',
      etapes: ['Rapport de réduction : 2/6 = 1/3.', 'L’aire est multipliée par le carré du rapport, 1/9.', '54 ÷ 9 = 6.'],
      conclusion: 'L’aire de AMN est 6 cm².',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'M est sur [AB], N sur [AC], (MN) // (BC). AM = 2, AB = 5, AC = 15. Calcule AN.', reponse: { type: 'nombre', valeur: 6 }, corrige: ['AM/AB = AN/AC, donc AN = 2 × 15 ÷ 5 = **6**.'] },
    { niveau: 1, enonce: 'Avec les mêmes points, BC = 20. Calcule MN.', reponse: { type: 'nombre', valeur: 8 }, corrige: ['MN/BC = 2/5, donc MN = 20 × 2 ÷ 5 = **8**.'] },
    { niveau: 1, enonce: 'Pour démontrer que deux droites sont parallèles avec des rapports, on utilise :', reponse: { type: 'choix', options: ['le théorème de Thalès', 'la réciproque du théorème de Thalès', 'le théorème de Pythagore', 'la droite des milieux seulement'], correct: 1 }, corrige: ['La **réciproque** conclut au parallélisme ; le théorème, lui, en a besoin au départ.'] },
    { niveau: 2, enonce: '(AC) et (BD) se coupent en O, (AB) // (CD), OA = 3, OC = 7,5 et AB = 4. Calcule CD.', reponse: { type: 'nombre', valeur: 10 }, corrige: ['OA/OC = AB/CD, donc CD = 4 × 7,5 ÷ 3 = **10**.'] },
    { niveau: 2, enonce: 'AB = 4, AD = 12, AC = 8, AE = 24, avec B sur [AD] et C sur [AE]. Les droites (BC) et (DE) sont :', reponse: { type: 'choix', options: ['parallèles', 'sécantes', 'perpendiculaires', 'on ne peut pas savoir'], correct: 0 }, corrige: ['4/12 = 8/24 : les deux rapports valent 1/3.', 'Les points sont dans le même ordre : les droites sont **parallèles**.'] },
    { niveau: 2, enonce: 'Un poteau a une ombre de 8 m. Au même moment, un bâton vertical de 1,2 m a une ombre de 1,5 m. Quelle est la hauteur du poteau, en m ?', reponse: { type: 'nombre', valeur: 6.4 }, corrige: ['Hauteur/1,2 = 8/1,5.', '1,2 × 8 ÷ 1,5 = **6,4** m.'] },
    { niveau: 2, enonce: 'ABC est rectangle en A, AB = 2,1 et AC = 2,8. I est sur [BC] avec CI = 2. La parallèle à (AB) passant par I coupe (AC) en J. Calcule CJ.', reponse: { type: 'nombre', valeur: 1.6 }, indice: 'Calcule d’abord BC avec le théorème de Pythagore.', corrige: ['BC² = 2,1² + 2,8² = 12,25, donc BC = 3,5.', 'CJ/CA = CI/CB, donc CJ = 2 × 2,8 ÷ 3,5 = **1,6**.'] },
    { niveau: 2, enonce: 'Sur un segment [AB] de 12 cm, on place M tel que AM/AB = 3/4. Combien mesure MB, en cm ?', reponse: { type: 'nombre', valeur: 3 }, corrige: ['AM = 12 × 3/4 = 9.', 'MB = 12 − 9 = **3** cm.'] },
    { niveau: 2, enonce: 'Les longueurs d’un triangle sont multipliées par 2,5. Par combien l’aire est-elle multipliée ?', reponse: { type: 'nombre', valeur: 6.25 }, corrige: ['2,5² = **6,25**.'] },
    { niveau: 3, enonce: 'Une table pliante a deux pieds croisés en O : OA = 60, OB = 72, OE = 60 (en cm). Quelle longueur OC rend le plateau (AC) parallèle au sol (EB) ?', reponse: { type: 'nombre', valeur: 50 }, corrige: ['Il faut OA/OB = OC/OE.', '60 × 60 ÷ 72 = **50** cm.'] },
    { niveau: 3, enonce: 'Dans ABC, E est sur [AB] avec AE/AB = 2/3. La parallèle à (BC) passant par E coupe (AC) en F. L’aire de ABC est 45 cm². Quelle est l’aire du trapèze EFCB, en cm² ?', reponse: { type: 'nombre', valeur: 25 }, corrige: ['L’aire de AEF est 45 × 4/9 = 20 cm².', '45 − 20 = **25** cm².'] },
    { niveau: 3, enonce: 'IJK est rectangle en I, IJ = 4,5 et IK = 6. P est sur [IJ] avec JP = 3. La parallèle à (IK) passant par P coupe (JK) en L. Calcule JL.', reponse: { type: 'nombre', valeur: 5 }, corrige: ['JK² = 4,5² + 6² = 56,25, donc JK = 7,5.', 'JP/JI = JL/JK, donc JL = 3 × 7,5 ÷ 4,5 = **5**.'] },
  ],
  questions: [
    { question: 'Quelle est la différence entre le théorème de Thalès et sa réciproque ?', reponse: 'Le théorème part de droites parallèles et donne des rapports égaux. La réciproque part de rapports égaux, avec des points dans le même ordre, et donne des droites parallèles.' },
    { question: 'Pourquoi deux arbres verticaux et leurs ombres donnent-ils une configuration de Thalès ?', reponse: 'Les troncs sont parallèles, car perpendiculaires au même sol horizontal, et les rayons du soleil sont pratiquement parallèles.' },
    { question: 'Peut-on utiliser le théorème de Thalès si les droites (MN) et (BC) semblent parallèles sur le dessin ?', reponse: 'Non. Le parallélisme doit être donné ou démontré ; un dessin ne prouve rien.' },
    { question: 'Une photo est agrandie : ses longueurs doublent. Faut-il deux fois plus d’encre ?', reponse: 'Non, environ quatre fois plus : l’aire est multipliée par 2² = 4.' },
  ],
  activite: {
    type: 'investigation',
    titre: 'La hauteur d’un arbre de l’école',
    objectif: 'Mesurer une hauteur inaccessible avec un bâton et un mètre.',
    consignes: ['Par temps clair, plante un bâton vertical de 1 m sur un sol plat ; ne regarde jamais le soleil.', 'Mesure au même moment l’ombre du bâton et celle de l’arbre, à partir du pied du tronc.', 'Calcule la hauteur, puis recommence une heure plus tard et compare.'],
    visualisation: { widget: 'planche-geometrie', titre: 'Le schéma de la mesure', props: { scene: 'thales' } },
    questions: [
      { question: 'Pourquoi faut-il mesurer les deux ombres au même moment ?', reponse: 'Parce que la direction des rayons change au cours de la journée : les triangles ne seraient plus en position de Thalès.' },
      { question: 'Quelles sont les sources d’erreur ?', reponse: 'Le bâton penché, le sol en pente, le bout de l’ombre flou et la mesure du rayon du tronc.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'M ∈ [AB], N ∈ [AC] et (MN) // (BC). Quelle égalité est juste ?', options: ['AM/MB = AN/AC', 'AM/AB = AN/AC', 'AM/AB = AC/AN', 'AB/MN = AC/BC'], correct: 1, explication: 'Les rapports partent tous du point A : petit triangle sur grand triangle.' },
    { question: 'AM/AB = 2/3 et BC = 9 cm. Si (MN) // (BC), alors MN mesure :', options: ['6 cm', '13,5 cm', '3 cm', '7 cm'], correct: 0, explication: '9 × 2/3 = 6.' },
    { question: 'OA/OC = 0,5 et OB/OD = 0,6. Alors (AB) et (CD) :', options: ['sont parallèles', 'ne sont pas parallèles', 'sont confondues', 'sont perpendiculaires'], correct: 1, explication: 'Des droites parallèles donneraient des rapports égaux.' },
    { question: 'Une réduction de rapport 1/4 divise les aires par :', options: ['4', '8', '16', '2'], correct: 2, explication: '(1/4)² = 1/16.' },
    { question: 'La droite des milieux correspond au rapport de Thalès :', options: ['2', '1/2', '1/4', '1'], correct: 1, explication: 'M milieu de [AB] : AM est la moitié de AB.' },
  ],
  references: references('Théorème de Thalès'),
};

export default G1;
