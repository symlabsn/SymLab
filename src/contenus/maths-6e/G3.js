// Mathématiques 6e, G3 : Droites perpendiculaires et droites parallèles.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const G3 = {
  ref: 'maths-6e:G3',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Reconnaître et tracer, à la règle et à l’équerre, des droites perpendiculaires et des droites parallèles ; utiliser les symboles ⊥ et //.',
    'Utiliser les deux propriétés qui relient perpendiculaires et parallèles.',
    'Définir et construire la médiatrice d’un segment, et utiliser l’égalité des distances.',
  ],
  prerequis: ['Droite, segment et milieu d’un segment (chapitre G1).', 'Savoir utiliser une équerre et un compas.'],
  cours: [
    {
      titre: '1. Droites perpendiculaires',
      texte: `Deux droites **sécantes** ont un seul point commun. Deux droites **perpendiculaires** sont deux droites sécantes qui forment un **angle droit**. On écrit (d) ⊥ (d′) et on code l’angle droit par un petit carré.

On vérifie et on trace un angle droit avec l’**équerre**. Par un point donné, on ne peut tracer qu’**une seule** perpendiculaire à une droite donnée.

Si la perpendiculaire à (d) passant par M coupe (d) en H, la longueur MH est la **distance** du point M à la droite (d).`,
    },
    {
      titre: '2. Droites parallèles',
      texte: `Deux droites distinctes qui ne se coupent pas sont **parallèles**. On écrit (d) // (d′).

Par un point donné, on ne peut tracer qu’**une seule** parallèle à une droite donnée. Pour la tracer, on fait glisser l’équerre le long de la règle, ou on trace deux perpendiculaires successives.

Attention : deux droites qui ne se coupent pas sur la feuille peuvent se couper plus loin. Il faut une raison (une propriété) pour affirmer qu’elles sont parallèles.`,
    },
    {
      titre: '3. Deux propriétés',
      texte: `**Propriété 1.** Si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles entre elles.

**Propriété 2.** Si deux droites sont parallèles, alors toute droite perpendiculaire à l’une est perpendiculaire à l’autre.

Pour rédiger : « On sait que … ; or (propriété) … ; donc … ».`,
    },
    {
      titre: '4. Médiatrice d’un segment',
      texte: `La **médiatrice** d’un segment [AB] est la droite perpendiculaire à [AB] qui passe par son milieu.

Tout point de la médiatrice de [AB] est à **égale distance** de A et de B. Inversement, un point situé à égale distance de A et de B est sur la médiatrice de [AB].

Construction au compas : avec un même écartement, plus grand que la moitié de AB, on trace deux arcs de centre A et deux arcs de centre B. Ils se coupent en deux points ; la droite qui passe par ces deux points est la médiatrice.`,
    },
  ],
  essentiel: [
    {
      type: 'vocabulaire',
      titre: 'Notations',
      texte: '(d) ⊥ (d′) : les droites (d) et (d′) sont perpendiculaires. (d) // (d′) : elles sont parallèles.',
    },
    {
      type: 'propriete',
      titre: 'Deux perpendiculaires à une même droite',
      texte: 'Si (d₁) ⊥ (Δ) et (d₂) ⊥ (Δ), alors (d₁) // (d₂).',
    },
    {
      type: 'propriete',
      titre: 'Perpendiculaire à l’une de deux parallèles',
      texte: 'Si (d₁) // (d₂) et (Δ) ⊥ (d₁), alors (Δ) ⊥ (d₂).',
    },
    {
      type: 'definition',
      titre: 'Médiatrice',
      texte: 'La médiatrice de [AB] est la droite perpendiculaire à [AB] passant par son milieu. Ses points sont à égale distance de A et de B.',
    },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Perpendiculaire et parallèle passant par un point',
      consigne: 'Déplace M : observe la perpendiculaire (p) et la parallèle (d′) à (d) passant par M. Les boutons les affichent ou les cachent.',
      props: { scene: 'perpendiculaires' },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Deux droites : sécantes, perpendiculaires ou parallèles ?',
      consigne: 'Déplace C ou D pour rendre (d₂) parallèle à (d₁), puis perpendiculaire.',
      props: { scene: 'paralleles' },
    },
    {
      widget: 'planche-geometrie',
      titre: 'La médiatrice d’un segment',
      consigne: 'Déplace M jusqu’à ce que MA = MB : où se trouve-t-il ?',
      props: { scene: 'mediatrice' },
    },
  ],
  exemples: [
    {
      titre: 'Utiliser la propriété 1',
      enonce: 'On sait que (d₁) ⊥ (Δ) et (d₂) ⊥ (Δ). Que peut-on dire des droites (d₁) et (d₂) ?',
      etapes: ['On sait que (d₁) et (d₂) sont perpendiculaires à la même droite (Δ).', 'Or, si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles.'],
      conclusion: 'Donc **(d₁) // (d₂)**.',
    },
    {
      titre: 'Utiliser la médiatrice',
      enonce: 'Le point M est sur la médiatrice du segment [AB] et MA = 4,5 cm. Combien mesure MB ?',
      etapes: ['Tout point de la médiatrice de [AB] est à égale distance de A et de B.', 'Donc MB = MA.'],
      conclusion: '**MB = 4,5 cm**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Comment écrit-on « les droites (d) et (d′) sont perpendiculaires » ?',
      reponse: { type: 'choix', options: ['(d) // (d′)', '(d) ⊥ (d′)', '(d) = (d′)', '(d) ∈ (d′)'], correct: 1 },
      corrige: ['Le symbole ⊥ signifie « est perpendiculaire à » ; // signifie « est parallèle à ».'],
    },
    {
      niveau: 1,
      enonce: 'Le point M n’est pas sur la droite (d). Combien de droites parallèles à (d) passent par M ?',
      reponse: { type: 'nombre', valeur: 1 },
      corrige: ['Par un point donné, on ne peut tracer qu’**une seule** parallèle à une droite donnée.'],
    },
    {
      niveau: 2,
      enonce: 'On sait que (d₁) // (d₂) et (Δ) ⊥ (d₁). Que peut-on dire de (Δ) et (d₂) ?',
      reponse: { type: 'choix', options: ['(Δ) // (d₂)', '(Δ) ⊥ (d₂)', 'On ne peut rien dire', '(Δ) et (d₂) sont la même droite'], correct: 1 },
      corrige: ['Si deux droites sont parallèles, toute perpendiculaire à l’une est perpendiculaire à l’autre.', 'Donc **(Δ) ⊥ (d₂)**.'],
    },
    {
      niveau: 2,
      enonce: 'Le segment [AB] mesure 9 cm ; sa médiatrice le coupe en I. Combien mesure AI (en cm) ?',
      reponse: { type: 'nombre', valeur: 4.5 },
      corrige: ['La médiatrice passe par le milieu de [AB] : I est ce milieu.', 'AI = 9 : 2 = **4,5 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'On sait que (a) ⊥ (b), (c) ⊥ (b) et (e) ⊥ (c). Que peut-on dire des droites (a) et (e) ?',
      reponse: { type: 'choix', options: ['(a) // (e)', '(a) ⊥ (e)', 'On ne peut rien dire'], correct: 1 },
      indice: 'Commence par comparer (a) et (c).',
      corrige: [
        '(a) et (c) sont perpendiculaires à la même droite (b) : d’après la propriété 1, (a) // (c).',
        '(e) est perpendiculaire à (c), qui est parallèle à (a) : d’après la propriété 2, (e) ⊥ (a).',
        'Donc **(a) ⊥ (e)**.',
      ],
    },
    {
      niveau: 3,
      enonce: 'Le point M est sur la médiatrice du segment [AB] et MA = 5 cm. Le triangle MAB a pour périmètre 16 cm. Combien mesure AB (en cm) ?',
      reponse: { type: 'nombre', valeur: 6 },
      corrige: ['M est sur la médiatrice de [AB] : MB = MA = 5 cm.', 'AB = 16 − 5 − 5 = **6 cm**.'],
    },
  ],
  questions: [
    {
      question: 'Deux droites qui ne se coupent pas sur ta feuille sont-elles forcément parallèles ?',
      reponse: 'Non : elles peuvent se couper plus loin, en dehors de la feuille. Pour l’affirmer, il faut une propriété, par exemple qu’elles soient perpendiculaires à une même droite.',
    },
    {
      question: 'Pourquoi les points où se coupent les arcs tracés depuis A et depuis B, avec le même écartement, sont-ils sur la médiatrice de [AB] ?',
      reponse: 'Chacun de ces points est à la même distance de A et de B (l’écartement du compas). Or les points à égale distance de A et de B sont sur la médiatrice.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Les points à égale distance',
    objectif: 'Découvrir que les points à égale distance de A et de B forment la médiatrice de [AB].',
    consignes: [
      'Déplace M jusqu’à ce que MA = MB.',
      'Recommence plusieurs fois en partant d’endroits différents : où se trouvent tous les points obtenus ?',
      'Place M sur le segment [AB] avec MA = MB : quel point obtiens-tu ?',
    ],
    visualisation: {
      widget: 'planche-geometrie',
      titre: 'Ta planche',
      props: { scene: 'mediatrice' },
    },
    questions: [
      {
        question: 'Où sont tous les points M tels que MA = MB ?',
        reponse: 'Sur la médiatrice (Δ) du segment [AB].',
      },
      {
        question: 'Quel point du segment [AB] est sur la médiatrice ?',
        reponse: 'Son milieu I.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la planche de géométrie de la partie 6 et les instruments réels (règle, équerre, compas) : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Combien de droites perpendiculaires à (d) passent par un point M ?',
      options: ['Aucune', 'Une seule', 'Deux', 'Une infinité'],
      correct: 1,
      explication: 'Par un point donné passe une seule perpendiculaire à une droite donnée.',
    },
    {
      question: 'On sait que (d) ⊥ (Δ) et (d′) ⊥ (Δ). Alors :',
      options: ['(d) ⊥ (d′)', '(d) // (d′)', '(d) // (Δ)', 'On ne peut rien dire'],
      correct: 1,
      explication: 'Deux droites perpendiculaires à une même droite sont parallèles.',
    },
    {
      question: 'La médiatrice du segment [AB] est :',
      options: ['la droite (AB)', 'la droite perpendiculaire à [AB] qui passe par son milieu', 'n’importe quelle droite qui passe par le milieu de [AB]', 'le cercle de diamètre [AB]'],
      correct: 1,
      explication: 'Il faut les deux conditions : perpendiculaire à [AB] et passant par son milieu.',
    },
    {
      question: 'M est sur la médiatrice de [EF] et ME = 3 cm. Alors MF mesure :',
      options: ['1,5 cm', '3 cm', '6 cm', 'On ne peut pas savoir'],
      correct: 1,
      explication: 'Un point de la médiatrice de [EF] est à égale distance de E et de F.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Droites perpendiculaires et droites parallèles »',
      auteur: 'Projet ADEM Dakar (Inspection d’académie de Dakar, financement AFD), 2017',
      droits: 'lien seulement',
      note: 'Référence du programme, diffusée gratuitement sur le portail SENPROF ; SymLab n’en reprend ni les textes ni les exercices.',
    },
    {
      titre: 'Cours, exemples, exercices et quiz de cette page',
      auteur: 'SymLab',
      droits: 'contenu original SymLab',
      note: 'Brouillon du 9 décembre 2026, à relire par un enseignant.',
    },
  ],
};

export default G3;
