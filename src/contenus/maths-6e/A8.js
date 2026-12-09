// Mathématiques 6e, A8 : Proportionnalité.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. Les prix et les distances sont
// inventés pour les exercices. À relire par un enseignant.
const A8 = {
  ref: 'maths-6e:A8',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Reconnaître une situation et un tableau de proportionnalité, et trouver le coefficient.',
    'Calculer une quatrième proportionnelle (passage à l’unité, multiplication des colonnes).',
    'Appliquer et calculer un pourcentage.',
    'Utiliser une échelle et une vitesse moyenne.',
    'Reconnaître la représentation graphique d’une situation de proportionnalité.',
  ],
  prerequis: [
    'Savoir multiplier et diviser des nombres décimaux (chapitres A5 et A6).',
    'Savoir placer des points dans un repère (chapitre A10, ou le quadrillage).',
  ],
  cours: [
    {
      titre: '1. Situations de proportionnalité',
      texte: `Un cahier coûte 150 F. Le prix payé dépend du nombre de cahiers :

| Nombre de cahiers | 1 | 2 | 5 | 8 |
|:---|:---:|:---:|:---:|:---:|
| Prix (F) | 150 | 300 | 750 | 1 200 |

On passe de la première ligne à la deuxième en **multipliant toujours par le même nombre**, 150 : c’est un **tableau de proportionnalité** et 150 est le **coefficient de proportionnalité**. On le vérifie avec les quotients : 300 : 2 = 150, 750 : 5 = 150, 1 200 : 8 = 150.

Contre-exemple : un taxi demande 500 F au départ puis 200 F par kilomètre. Pour 1 km on paie 700 F, pour 2 km 900 F : 900 n’est pas le double de 700. Le prix n’est **pas proportionnel** à la distance.`,
    },
    {
      titre: '2. Calculer une quatrième proportionnelle',
      texte: `3 kg de riz coûtent 1 350 F. Combien coûtent 7 kg (même prix au kilogramme) ?

- **Passage à l’unité** : 1 kg coûte 1 350 : 3 = 450 F ; 7 kg coûtent 7 × 450 = 3 150 F.
- **Avec les colonnes** : 6 kg, c’est 2 fois 3 kg, donc 2 × 1 350 = 2 700 F. On peut aussi additionner deux colonnes : 3 kg + 4 kg = 7 kg.`,
    },
    {
      titre: '3. Pourcentages',
      texte: `« 20 % » se lit « 20 pour cent » et signifie 20 sur 100. Prendre 20 % d’une quantité, c’est la multiplier par 20 puis la diviser par 100 : pour 2 500 F, on calcule 2 500 × 20 : 100 = 500. Donc 20 % de 2 500 F, c’est 500 F.

Une réduction de 15 % sur un article à 2 000 F : on calcule 2 000 × 15 : 100 = 300, la réduction est de 300 F et on paie 2 000 − 300 = 1 700 F.

Pour **calculer** un pourcentage : dans une classe de 40 élèves, 14 sont des filles. On calcule 14 : 40 = 0,35, soit 35 sur 100 : il y a 35 % de filles.`,
    },
    {
      titre: '4. Échelles et vitesses',
      texte: `Sur une carte à l’**échelle** $\\frac{1}{100\\,000}$, les longueurs réelles sont 100 000 fois plus grandes que sur la carte : 1 cm représente 100 000 cm, c’est-à-dire 1 km. Une route de 4,5 cm sur la carte mesure 4,5 km en réalité.

Un car qui parcourt 180 km en 3 h roule à la **vitesse moyenne** de 180 : 3 = 60 km/h : il parcourt 60 km en 1 h. À la même vitesse, la distance est proportionnelle à la durée : en 5 h, il parcourrait 5 × 60 = 300 km.

Conversion : 72 km/h, c’est 72 000 m en 3 600 s, soit 72 000 : 3 600 = 20 m/s.`,
    },
    {
      titre: '5. Représentation graphique',
      texte: `On place les couples (nombre de cahiers ; prix) dans un repère : (1 ; 150), (2 ; 300), (5 ; 750), (8 ; 1 200). Les points sont **alignés avec l’origine** du repère.

C’est vrai pour toute situation de proportionnalité. Pour le taxi, les points sont alignés, mais la droite ne passe pas par l’origine : ce n’est pas une situation de proportionnalité.`,
    },
  ],
  essentiel: [
    {
      type: 'definition',
      titre: 'Tableau de proportionnalité',
      texte: 'Un tableau est de proportionnalité quand on passe de la première ligne à la deuxième en multipliant toujours par le même nombre, le **coefficient de proportionnalité** : tous les quotients (deuxième ligne : première ligne) sont égaux.',
    },
    {
      type: 'methode',
      titre: 'Quatrième proportionnelle',
      texte: 'Passage à l’unité : on calcule la valeur pour 1, puis on multiplie. Ou : on multiplie (ou on additionne) les colonnes connues.',
    },
    {
      type: 'formule',
      titre: 'Pourcentage',
      texte: 'Prendre $t$ % d’une quantité $Q$ : $Q \\times t : 100$.',
    },
    {
      type: 'regle',
      titre: 'Graphique',
      texte: 'Une situation de proportionnalité est représentée par des points alignés avec l’origine du repère.',
    },
  ],
  visualisations: [
    {
      widget: 'proportionnalite',
      titre: 'Le prix des cahiers',
      consigne: 'Change les nombres de cahiers ou les prix : les quotients restent-ils égaux ? Les points restent-ils alignés avec l’origine ?',
      props: { grandeurs: { x: 'Nombre de cahiers', y: 'Prix (F)' }, valeurs: [[1, 150], [2, 300], [5, 750], [8, 1200]] },
    },
    {
      widget: 'proportionnalite',
      titre: 'Le prix d’une course en taxi',
      consigne: '500 F au départ, puis 200 F par kilomètre : compare les quotients et regarde le graphique.',
      props: { grandeurs: { x: 'Distance (km)', y: 'Prix du taxi (F)' }, valeurs: [[1, 700], [2, 900], [4, 1300], [5, 1500]] },
    },
  ],
  exemples: [
    {
      titre: 'Reconnaître un tableau de proportionnalité',
      enonce: 'Le tableau 2 → 5 ; 4 → 10 ; 7 → 17,5 est-il un tableau de proportionnalité ?',
      etapes: ['On calcule les quotients : 5 : 2 = 2,5 ; 10 : 4 = 2,5 ; 17,5 : 7 = 2,5.', 'Ils sont tous égaux.'],
      conclusion: 'Oui, c’est un tableau de proportionnalité de coefficient **2,5**.',
    },
    {
      titre: 'Quatrième proportionnelle',
      enonce: '3 kg de riz coûtent 1 350 F. Combien coûtent 7 kg ?',
      etapes: ['Prix d’un kilogramme : 1 350 : 3 = 450 F.', 'Prix de 7 kg : 7 × 450 = 3 150 F.'],
      conclusion: '7 kg de riz coûtent **3 150 F**.',
    },
    {
      titre: 'Appliquer un pourcentage',
      enonce: 'Un sac à 2 000 F est soldé avec une réduction de 15 %. Quel est son nouveau prix ?',
      etapes: ['Réduction : on calcule 2 000 × 15 : 100 = 300, soit 300 F.', 'Nouveau prix : 2 000 − 300 = 1 700 F.'],
      conclusion: 'Le sac coûte **1 700 F**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Un stylo coûte 125 F. Combien coûtent 6 stylos (en F) ?',
      reponse: { type: 'nombre', valeur: 750 },
      corrige: ['Le prix est proportionnel au nombre de stylos, de coefficient 125.', '6 × 125 = **750 F**.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule 10 % de 4 500 F (en F).',
      reponse: { type: 'nombre', valeur: 450 },
      corrige: ['On calcule 4 500 × 10 : 100 = 450.', '10 % de 4 500 F, c’est **450 F** (prendre 10 %, c’est diviser par 10).'],
    },
    {
      niveau: 2,
      enonce: '5 L de carburant coûtent 4 125 F. Combien coûtent 8 L au même prix (en F) ?',
      reponse: { type: 'nombre', valeur: 6600 },
      corrige: ['Prix d’un litre : 4 125 : 5 = 825 F.', 'Prix de 8 L : 8 × 825 = **6 600 F**.'],
    },
    {
      niveau: 2,
      enonce: 'Le tableau 3 → 12 ; 5 → 20 ; 8 → 30 est-il un tableau de proportionnalité ?',
      reponse: { type: 'choix', options: ['Oui', 'Non'], correct: 1 },
      corrige: ['Quotients : 12 : 3 = 4 ; 20 : 5 = 4 ; 30 : 8 = 3,75.', 'Les quotients ne sont pas tous égaux : **ce n’est pas** un tableau de proportionnalité (il faudrait 32 pour 8).'],
    },
    {
      niveau: 3,
      enonce: 'Sur une carte à l’échelle 1/50 000, deux villages sont à 6 cm l’un de l’autre. Quelle est la distance réelle en km ?',
      reponse: { type: 'nombre', valeur: 3 },
      corrige: ['Distance réelle : 6 × 50 000 = 300 000 cm.', '300 000 cm = 3 000 m = **3 km**.'],
    },
    {
      niveau: 3,
      enonce: 'Un cycliste roule à la vitesse moyenne de 18 km/h. Quelle distance parcourt-il en 2 h 30 min (en km) ?',
      reponse: { type: 'nombre', valeur: 45 },
      corrige: ['2 h 30 min = 2,5 h (une demi-heure vaut 0,5 h).', 'Distance : 18 × 2,5 = **45 km**.'],
    },
  ],
  questions: [
    {
      question: 'Le prix d’une course de taxi (500 F au départ puis 200 F par kilomètre) est-il proportionnel à la distance ?',
      reponse: 'Non. Pour 1 km on paie 700 F et pour 2 km 900 F ; si c’était proportionnel, 2 km coûteraient 2 × 700 = 1 400 F. Sur le graphique, les points sont alignés mais pas avec l’origine.',
    },
    {
      question: 'Comment trouve-t-on le coefficient de proportionnalité d’un tableau ?',
      reponse: 'On divise un nombre de la deuxième ligne par le nombre correspondant de la première ligne (si celui-ci n’est pas 0). Dans un tableau de proportionnalité, on trouve toujours le même quotient.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Proportionnel ou pas ?',
    objectif: 'Relier tableau, quotients et graphique, et rendre un tableau proportionnel.',
    consignes: [
      'Observe le tableau du taxi : quels quotients diffèrent ? Où sont les points par rapport à l’origine ?',
      'Remplace les prix par ceux d’un taxi sans prise en charge, à 300 F le kilomètre.',
      'Vérifie que les quotients deviennent tous égaux et que la droite passe par l’origine.',
      'Ajoute une colonne de ton choix qui garde le tableau proportionnel.',
    ],
    visualisation: {
      widget: 'proportionnalite',
      titre: 'Ton tableau',
      props: { grandeurs: { x: 'Distance (km)', y: 'Prix du taxi (F)' }, valeurs: [[1, 700], [2, 900], [4, 1300], [5, 1500]] },
    },
    questions: [
      {
        question: 'Avec 300 F par kilomètre sans prise en charge, quels prix écris-tu ?',
        reponse: '1 km : 300 F ; 2 km : 600 F ; 4 km : 1 200 F ; 5 km : 1 500 F. Tous les quotients valent 300 : le tableau est proportionnel.',
      },
      {
        question: 'Que devient le graphique ?',
        reponse: 'Les points sont alignés avec l’origine du repère : c’est la marque d’une situation de proportionnalité.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec le tableau et le graphique de la partie 6 : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Lequel de ces tableaux est un tableau de proportionnalité ?',
      options: ['1 → 3 ; 2 → 6 ; 4 → 12', '1 → 3 ; 2 → 5 ; 4 → 9', '1 → 2 ; 3 → 5 ; 5 → 8', '2 → 4 ; 3 → 9 ; 4 → 16'],
      correct: 0,
      explication: 'On multiplie toujours par 3 : 1 × 3 = 3, 2 × 3 = 6, 4 × 3 = 12.',
    },
    {
      question: 'Combien vaut 25 % de 800 ?',
      options: ['20', '200', '250', '32'],
      correct: 1,
      explication: '800 × 25 : 100 = 200 (25 %, c’est le quart).',
    },
    {
      question: 'Un car roule à 60 km/h pendant 3 h. Quelle distance parcourt-il ?',
      options: ['20 km', '63 km', '180 km', '120 km'],
      correct: 2,
      explication: 'En 1 h il parcourt 60 km ; en 3 h, 3 × 60 = 180 km.',
    },
    {
      question: 'Sur un graphique, une situation de proportionnalité est représentée par…',
      options: ['des points alignés avec l’origine du repère', 'des points placés sur une courbe', 'des points alignés sur une droite qui ne passe pas par l’origine', 'des points placés au hasard'],
      correct: 0,
      explication: 'Les points d’une situation de proportionnalité sont toujours alignés avec l’origine.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Proportionnalité »',
      auteur: 'Projet ADEM Dakar (Inspection d’académie de Dakar, financement AFD), 2017',
      droits: 'lien seulement',
      note: 'Référence du programme, diffusée gratuitement sur le portail SENPROF ; SymLab n’en reprend ni les textes ni les exercices.',
    },
    {
      titre: 'Cours, exemples, exercices et quiz de cette page',
      auteur: 'SymLab',
      droits: 'contenu original SymLab',
      note: 'Brouillon du 9 décembre 2026, à relire par un enseignant. Les prix et les distances sont inventés.',
    },
  ],
};

export default A8;
