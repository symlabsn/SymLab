// Mathématiques 5e, A4 : Proportionnalité.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A4 = {
  ref: 'maths-5e:A4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître un tableau de proportionnalité et calculer son coefficient.',
    'Compléter un tableau de proportionnalité et représenter graphiquement une situation de proportionnalité.',
    'Utiliser les pourcentages, les échelles et la vitesse moyenne.',
    'Partager une quantité proportionnellement à des nombres donnés.',
  ],
  prerequis: ['Proportionnalité de 6e : tableau, coefficient, passage à l’unité.', 'Repère du plan (6e).'],
  cours: [
    {
      titre: '1. Tableau de proportionnalité et coefficient',
      texte: `Deux grandeurs sont **proportionnelles** quand on passe de l’une à l’autre en multipliant toujours par le même nombre, le **coefficient de proportionnalité**. Dans le tableau, les quotients « deuxième ligne : première ligne » sont alors tous égaux.

Exemple : 2 kg de riz coûtent 900 F, 5 kg coûtent 2 250 F. On a 900 : 2 = 450 et 2 250 : 5 = 450 : le coefficient est 450, c’est le prix d’un kilogramme.`,
    },
    {
      titre: '2. Compléter un tableau',
      texte: `Pour trouver une valeur manquante (une **quatrième proportionnelle**), on peut :
- multiplier par le **coefficient** ;
- passer par l’**unité** : si 4 cahiers coûtent 1 000 F, 1 cahier coûte 1 000 : 4 = 250 F, et 10 cahiers coûtent 10 × 250 = 2 500 F ;
- utiliser les **colonnes** : additionner deux colonnes, ou multiplier une colonne par un même nombre.`,
    },
    {
      titre: '3. Représentation graphique',
      texte: `Dans un repère, on place un point par colonne : la première grandeur en abscisse, la seconde en ordonnée. Une situation de proportionnalité est représentée par des **points alignés avec l’origine** du repère.

Si les points ne sont pas alignés, ou s’ils sont alignés sur une droite qui ne passe pas par l’origine, les grandeurs ne sont pas proportionnelles.`,
    },
    {
      titre: '4. Pourcentages, échelles, vitesse et partage',
      texte: `- **Pourcentage** : prendre $t$ % d’une quantité, c’est la multiplier par $t$ puis diviser par 100. Par exemple, 15 % de 2 000 F : 2 000 × 15 : 100 = 300, soit 300 F.
- **Échelle** d’un plan ou d’une carte : les longueurs sur le plan sont proportionnelles aux longueurs réelles. À l’échelle $\\frac{1}{500}$, 1 cm sur le plan représente 500 cm en réalité.
- **Vitesse moyenne** : quand un véhicule roule à vitesse constante, la distance parcourue est proportionnelle à la durée. Le coefficient est la vitesse (en km par heure, par exemple).
- **Partage proportionnel** : pour partager 50 000 F entre trois personnes proportionnellement à 2, 3 et 5, on compte 2 + 3 + 5 = 10 parts. Une part vaut 50 000 : 10 = 5 000 F, donc elles reçoivent 10 000 F, 15 000 F et 25 000 F.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Proportionnalité', texte: 'Deux grandeurs sont proportionnelles si l’on passe de l’une à l’autre en multipliant toujours par le même coefficient.' },
    { type: 'methode', titre: 'Quatrième proportionnelle', texte: 'Coefficient, passage à l’unité ou opérations sur les colonnes.' },
    { type: 'propriete', titre: 'Graphique', texte: 'Une situation de proportionnalité est représentée par des points alignés avec l’origine du repère.' },
    { type: 'formule', titre: 'Pourcentage, échelle', texte: '$t$ % de Q valent Q × t : 100. Échelle : longueur sur le plan divisée par la longueur réelle, dans la même unité.' },
  ],
  visualisations: [
    {
      widget: 'proportionnalite',
      titre: 'Distance et durée à vitesse constante',
      consigne: 'Vérifie que les quotients sont égaux, puis change une distance : que deviennent le quotient et le point de cette colonne ?',
      props: { grandeurs: { x: 'Durée (h)', y: 'Distance (km)' }, valeurs: [[1, 60], [2, 120], [3, 180], [4.5, 270]] },
    },
    {
      widget: 'proportionnalite',
      titre: 'Une remise de 15 %',
      consigne: 'La remise est-elle proportionnelle au prix ? Quel est le coefficient ?',
      props: { grandeurs: { x: 'Prix (F)', y: 'Remise de 15 % (F)' }, valeurs: [[1000, 150], [2000, 300], [5000, 750], [8000, 1200]] },
    },
  ],
  exemples: [
    {
      titre: 'Compléter un tableau',
      enonce: '4 cahiers coûtent 1 000 F. Combien coûtent 10 cahiers ?',
      etapes: ['Prix d’un cahier : 1 000 : 4 = 250.', 'Prix de 10 cahiers : 10 × 250 = 2 500.'],
      conclusion: '10 cahiers coûtent **2 500 F**.',
    },
    {
      titre: 'Utiliser une échelle',
      enonce: 'Sur une carte à l’échelle $\\frac{1}{200\\,000}$, deux villes sont à 7,5 cm l’une de l’autre. Quelle est la distance réelle ?',
      etapes: ['1 cm sur la carte représente 200 000 cm en réalité.', '7,5 × 200 000 = 1 500 000, soit 1 500 000 cm.', '1 500 000 cm = 15 000 m, c’est-à-dire 15 km.'],
      conclusion: 'Les deux villes sont à **15 km** l’une de l’autre.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Un car roule à vitesse constante : il parcourt 180 km en 3 h. Quelle distance parcourt-il en 5 h (en km) ?',
      reponse: { type: 'nombre', valeur: 300 },
      corrige: ['Vitesse : 180 : 3 = 60, soit 60 km par heure.', 'En 5 h : 5 × 60 = 300. Il parcourt **300 km**.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule 20 % de 3 500 F (en F).',
      reponse: { type: 'nombre', valeur: 700 },
      corrige: ['On calcule 3 500 × 20 : 100 = 700.', 'Cela fait **700 F**.'],
    },
    {
      niveau: 2,
      enonce: 'Masse (kg) : 2 ; 5 ; 8. Prix (F) : 900 ; 2 250 ; 3 700. Ce tableau est-il un tableau de proportionnalité ? Réponds par oui ou non.',
      reponse: { type: 'texte', attendu: ['non'] },
      corrige: ['900 : 2 = 450 et 2 250 : 5 = 450.', 'Mais 3 700 : 8 = 462,5.', 'Les quotients ne sont pas tous égaux : **non**.'],
    },
    {
      niveau: 2,
      enonce: 'Sur un plan à l’échelle $\\frac{1}{500}$, une cour mesure 8 cm de long. Quelle est sa longueur réelle en mètres ?',
      reponse: { type: 'nombre', valeur: 40 },
      corrige: ['Longueur réelle : 8 × 500 = 4 000, soit 4 000 cm.', '4 000 cm = 40 m. La cour mesure **40 m** de long.'],
    },
    {
      niveau: 3,
      enonce: 'Trois cultivateurs achètent ensemble un motoculteur : ils paient 120 000 F, 180 000 F et 300 000 F. La vente de la récolte rapporte 900 000 F, partagés proportionnellement à ce que chacun a payé. Combien reçoit celui qui a payé 300 000 F ?',
      reponse: { type: 'nombre', valeur: 450000 },
      indice: 'Calcule d’abord le total payé, puis le coefficient qui permet de passer de ce que chacun a payé à ce qu’il reçoit.',
      corrige: ['Total payé : 120 000 + 180 000 + 300 000 = 600 000 F.', 'Coefficient : 900 000 : 600 000 = 1,5.', '300 000 × 1,5 = 450 000. Il reçoit **450 000 F**.'],
    },
  ],
  questions: [
    { question: 'Comment voit-on sur un graphique que deux grandeurs sont proportionnelles ?', reponse: 'Les points sont alignés avec l’origine du repère.' },
    {
      question: 'Le prix d’une course de taxi, avec une somme fixe au départ et un prix par kilomètre, est-il proportionnel à la distance ?',
      reponse: 'Non : à cause de la somme fixe, le prix pour 0 km n’est pas 0. Les points sont alignés, mais pas avec l’origine.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Distance, durée et vitesse',
    objectif: 'Relier le coefficient de proportionnalité à la vitesse moyenne et à l’alignement des points.',
    consignes: [
      'Le tableau donne la distance parcourue par un car qui roule à vitesse constante. Vérifie que les quotients sont égaux.',
      'Change la distance de la dernière colonne : que deviennent son quotient et son point ?',
      'Quel est le coefficient de proportionnalité ? Que représente-t-il ?',
    ],
    visualisation: {
      widget: 'proportionnalite',
      titre: 'Ton tableau',
      props: { grandeurs: { x: 'Durée (h)', y: 'Distance (km)' }, valeurs: [[1, 60], [2, 120], [3, 180], [4.5, 270]] },
    },
    questions: [
      { question: 'Quel est le coefficient de proportionnalité ?', reponse: '60 : le car roule à 60 km par heure.' },
      { question: 'Que se passe-t-il quand une colonne ne suit plus le coefficient ?', reponse: 'Son quotient est différent des autres et son point n’est plus aligné avec l’origine et les autres points.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    { question: '15 % de 200 valent :', options: ['15', '30', '20', '185'], correct: 1, explication: 'On calcule 200 × 15 : 100 = 30.' },
    { question: 'Un tableau de proportionnalité a pour coefficient 4. Quand la première grandeur vaut 2,5, la seconde vaut :', options: ['6,5', '10', '1,6', '0,625'], correct: 1, explication: 'On calcule 2,5 × 4 = 10.' },
    { question: 'À l’échelle $\\frac{1}{100\\,000}$, 3 cm sur la carte représentent :', options: ['3 km', '30 km', '300 m', '3 m'], correct: 0, explication: 'On calcule 3 × 100 000 = 300 000. Cela fait 300 000 cm, soit 3 km.' },
    {
      question: 'Quel graphique représente une situation de proportionnalité ?',
      options: ['Des points alignés avec l’origine', 'Des points alignés sur une droite qui ne passe pas par l’origine', 'Des points non alignés', 'Une courbe'],
      correct: 0,
      explication: 'La proportionnalité se reconnaît à des points alignés avec l’origine du repère.',
    },
  ],
  references: references('Proportionnalité', 'mathematique_5e_3'),
};

export default A4;
