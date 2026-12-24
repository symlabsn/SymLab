// Physique-chimie 4e, P2 : Grandeurs physiques et mesures.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const P2 = {
  ref: 'pc-4e:P2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Choisir l’instrument de mesure qui convient à une grandeur.',
    'Utiliser les puissances de dix pour convertir et calculer.',
    'Critiquer une mesure et présenter un résultat avec le bon nombre de chiffres.',
    'Écrire un résultat de mesure en notation scientifique.',
  ],
  prerequis: ['Puissances de dix et conversions d’unités (mathématiques).', 'Lire une graduation.'],
  cours: [
    {
      titre: '1. Grandeur, unité et instrument',
      texte: `Une **grandeur physique** est ce que l’on peut mesurer : une longueur, une masse, une durée. La mesurer, c’est la comparer à une **unité**. Le **Système international (SI)** fixe les unités de référence.

| Grandeur | Symbole | Unité SI | Instrument |
|---|---|---|---|
| Longueur | ℓ | mètre (m) | règle, mètre ruban, pied à coulisse |
| Masse | m | kilogramme (kg) | balance |
| Durée | t | seconde (s) | chronomètre |
| Température | θ | kelvin (K) ; usuelle : degré Celsius (°C) | thermomètre |
| Volume | V | mètre cube (m³) ; usuel : litre (L) | éprouvette graduée |
| Intensité du courant | I | ampère (A) | ampèremètre |
| Tension électrique | U | volt (V) | voltmètre |

Un résultat de mesure s’écrit toujours avec **un nombre et une unité** : « 12,5 cm », jamais « 12,5 » seul.`,
    },
    {
      titre: '2. Puissances de dix, préfixes et notation scientifique',
      texte: `Les **préfixes** indiquent une puissance de dix de l’unité :

| Préfixe | giga (G) | méga (M) | kilo (k) | hecto (h) | déca (da) | déci (d) | centi (c) | milli (m) | micro (µ) | nano (n) |
|---|---|---|---|---|---|---|---|---|---|---|
| Facteur | 10⁹ | 10⁶ | 10³ | 10² | 10 | 10⁻¹ | 10⁻² | 10⁻³ | 10⁻⁶ | 10⁻⁹ |

Ainsi 1 km = 10³ m, 1 mm = 10⁻³ m, 1 µm = 10⁻⁶ m. Pour les volumes : 1 m³ = 1 000 dm³, 1 dm³ = 1 L et 1 cm³ = 1 mL.

En **notation scientifique**, un nombre s’écrit a × 10ⁿ, avec a compris entre 1 (inclus) et 10 (exclu) et n entier. Exemples : la distance de la Terre à la Lune, environ 384 000 km, s’écrit 3,84 × 10⁵ km ; l’épaisseur d’un cheveu, environ 0,07 mm, s’écrit 7 × 10⁻² mm.

Pour calculer, on utilise les règles des puissances : 10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ et 10ᵃ ÷ 10ᵇ = 10ᵃ⁻ᵇ.`,
    },
    {
      titre: '3. Critiquer une mesure',
      texte: `Aucune mesure n’est parfaite. Pour qu’elle soit fiable :
- choisir un instrument **adapté** : on ne mesure pas l’épaisseur d’une pièce avec un mètre ruban ;
- connaître sa **précision** : c’est sa plus petite graduation (1 mm pour un double décimètre) ;
- bien **lire** : l’œil en face de la graduation ; pour une éprouvette posée sur une table horizontale, on lit au **bas du ménisque** (la surface courbe du liquide) ;
- **répéter** la mesure, écarter une valeur nettement différente des autres (erreur de lecture), puis calculer la **moyenne**.

Les **chiffres significatifs** d’un résultat sont les chiffres connus avec certitude, plus le dernier, estimé. Les zéros placés à gauche ne comptent pas : 0,050 m a deux chiffres significatifs (le 5 et le dernier 0). Écrire « 12,0 cm » dit que la mesure est précise au millimètre, ce que « 12 cm » ne dit pas. Un résultat calculé ne doit pas avoir plus de chiffres significatifs que la donnée la moins précise.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Grandeur physique', texte: 'Ce qui se mesure en le comparant à une unité ; un résultat s’écrit avec un nombre et une unité.' },
    { type: 'vocabulaire', titre: 'Préfixes', texte: 'k = 10³ ; m = 10⁻³ ; µ = 10⁻⁶ ; M = 10⁶ ; 1 dm³ = 1 L ; 1 cm³ = 1 mL.' },
    { type: 'regle', titre: 'Notation scientifique', texte: 'a × 10ⁿ avec 1 ≤ a < 10 et n entier.' },
    { type: 'methode', titre: 'Bien mesurer', texte: 'Instrument adapté, lecture en face de la graduation (bas du ménisque), mesures répétées et moyenne.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Quel instrument ?',
      consigne: 'Choisis l’instrument qui convient à chaque mesure.',
      props: {
        categories: [
          { id: 'regle', nom: 'Règle ou mètre ruban' },
          { id: 'balance', nom: 'Balance' },
          { id: 'chrono', nom: 'Chronomètre' },
          { id: 'thermo', nom: 'Thermomètre' },
          { id: 'eprouvette', nom: 'Éprouvette graduée' },
        ],
        elements: [
          { id: 'cahier', nom: 'La largeur d’un cahier', categorie: 'regle', explication: 'Une longueur : règle graduée.' },
          { id: 'farine', nom: 'La masse d’un sachet de farine', categorie: 'balance', explication: 'Une masse se mesure avec une balance.' },
          { id: 'course', nom: 'La durée d’une course de 100 m', categorie: 'chrono', explication: 'Une durée : chronomètre.' },
          { id: 'fievre', nom: 'La température d’un enfant fiévreux', categorie: 'thermo', explication: 'Une température : thermomètre médical.' },
          { id: 'huile', nom: 'Le volume d’huile d’une recette', categorie: 'eprouvette', explication: 'Un volume de liquide : éprouvette graduée (ou verre doseur).' },
          { id: 'terrain', nom: 'La longueur d’un terrain de football', categorie: 'regle', explication: 'Une grande longueur : mètre ruban (ou décamètre).' },
        ],
      },
    },
    {
      widget: 'ordre-etapes',
      titre: 'Du plus petit au plus grand',
      consigne: 'Range ces longueurs de la plus petite à la plus grande en comparant les puissances de dix.',
      props: {
        etapes: [
          'Diamètre d’un atome : 1 × 10⁻¹⁰ m',
          'Épaisseur d’un cheveu : 7 × 10⁻⁵ m',
          'Épaisseur d’une pièce de monnaie : 1,5 × 10⁻³ m',
          'Taille d’un élève : 1,5 m',
          'Hauteur d’un grand baobab : 2 × 10¹ m',
          'Dakar–Thiès par la route : environ 7 × 10⁴ m',
          'Distance Terre–Lune : 3,84 × 10⁸ m',
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Convertir et écrire en notation scientifique',
      enonce: 'Une piste d’athlétisme mesure 400 m. Exprime cette longueur en kilomètres, puis en centimètres en notation scientifique.',
      etapes: ['1 km = 1 000 m, donc 400 m = 0,4 km.', '1 m = 100 cm, soit 400 × 100 = 40 000 cm.', 'En notation scientifique : 40 000 cm = 4 × 10⁴ cm.'],
      conclusion: 'La piste mesure **0,4 km**, soit **4 × 10⁴ cm**.',
    },
    {
      titre: 'Présenter le résultat d’une mesure répétée',
      enonce: 'Cinq élèves mesurent la longueur d’un banc avec un mètre ruban gradué en centimètres : 152 cm ; 151 cm ; 152 cm ; 162 cm ; 153 cm. Quel résultat retenir ?',
      etapes: ['La valeur 162 cm est très différente des autres : c’est sans doute une erreur de lecture, on l’écarte.', 'Moyenne des quatre autres : (152 + 151 + 152 + 153) ÷ 4 = 152.', 'Le mètre ruban est gradué en centimètres : on garde le centimètre.'],
      conclusion: 'Le banc mesure **152 cm**, soit **1,52 m**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Convertis 0,045 kg en grammes.',
      reponse: { type: 'nombre', valeur: 45 },
      corrige: ['1 kg = 1 000 g, soit 0,045 × 1 000 = 45.', '0,045 kg = **45 g**.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est l’unité de masse du Système international ?',
      reponse: { type: 'texte', attendu: ['kilogramme', 'le kilogramme', 'kg'] },
      corrige: ['C’est le **kilogramme** (kg).'],
    },
    {
      niveau: 2,
      enonce: 'Quelle est l’écriture scientifique de 0,00072 m ?',
      reponse: { type: 'choix', options: ['72 × 10⁻⁵ m', '7,2 × 10⁻⁴ m', '0,72 × 10⁻³ m', '7,2 × 10⁴ m'], correct: 1 },
      corrige: ['Le nombre a doit être compris entre 1 et 10 : a = 7,2.', 'On a déplacé la virgule de 4 rangs vers la droite : 0,00072 m = **7,2 × 10⁻⁴ m**.'],
    },
    {
      niveau: 2,
      enonce: 'Un flacon contient 250 mL de sirop. Exprime ce volume en litres.',
      reponse: { type: 'nombre', valeur: 0.25 },
      corrige: ['1 L = 1 000 mL, soit 250 ÷ 1 000 = 0,25.', '250 mL = **0,25 L**.'],
    },
    {
      niveau: 3,
      enonce: 'Moussa mesure l’épaisseur d’une feuille de cahier avec une règle graduée en millimètres et annonce « 0 mm ». Critique sa mesure et propose une meilleure méthode avec la même règle.',
      reponse: { type: 'libre' },
      indice: 'Que se passe-t-il si l’on mesure l’épaisseur de 100 feuilles empilées ?',
      corrige: ['L’épaisseur d’une feuille est bien plus petite que la précision de la règle (1 mm) : la règle ne peut pas la mesurer directement.', 'On mesure l’épaisseur d’une pile de 100 feuilles bien serrées (par exemple 9 mm), puis on divise par 100 : chaque feuille mesure environ 0,09 mm.'],
    },
  ],
  questions: [
    { question: 'Pourquoi lit-on le volume au bas du ménisque, l’œil à la même hauteur ?', reponse: 'Parce que la surface du liquide est courbe ; par convention, on lit au bas de la courbe. En regardant d’au-dessus ou d’en dessous, on décale la lecture (erreur de parallaxe).' },
    { question: 'Quelle différence entre « 3 m » et « 3,00 m » ?', reponse: '« 3,00 m » indique une mesure précise au centimètre (trois chiffres significatifs) ; « 3 m » ne donne qu’une précision au mètre.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Mesurer, répéter et écrire un résultat',
    objectif: 'Choisir un instrument, mesurer plusieurs fois et écrire un résultat avec son unité et le bon nombre de chiffres.',
    consignes: [
      'Fais d’abord les deux activités de la partie 6.',
      'Réalise les mesures de la fiche en notant chaque valeur avec son unité.',
      'Compare tes résultats avec ceux de tes camarades et calcule une moyenne.',
    ],
    questions: [
      { question: 'Pourquoi les élèves ne trouvent-ils pas tous exactement la même valeur ?', reponse: 'À cause de la précision de l’instrument et des petites erreurs de lecture ; la moyenne de plusieurs mesures est plus fiable.' },
      { question: 'Quel instrument permet la mesure la plus précise de la longueur de la feuille ?', reponse: 'La règle graduée en millimètres, plus précise que le mètre ruban gradué en centimètres.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : mesurer une longueur et un volume',
    duree: '50 min',
    objectifs: ['Choisir et utiliser un instrument de mesure.', 'Écrire un résultat avec son unité et le bon nombre de chiffres significatifs.'],
    prerequis: ['Grandeurs, unités et instruments (cours, parties 1 et 3).'],
    problematique: 'Comment obtenir et écrire une mesure fiable d’une longueur et d’un volume ?',
    hypotheses: ['Un instrument mieux gradué donne une mesure plus précise.', 'La moyenne de plusieurs mesures est plus fiable qu’une seule mesure.'],
    materiel: {
      virtuel: ['Tri des instruments et rangement des longueurs (partie 6).'],
      reel: ['Une feuille de format A4', 'Une règle graduée en millimètres et un mètre ruban gradué en centimètres', 'Une éprouvette graduée de 100 mL et un bécher d’eau', 'Une calculatrice'],
    },
    securite: ['Essuyer l’eau renversée pour éviter de glisser.', 'Manipuler l’éprouvette en verre avec soin et la poser à plat.'],
    protocole: [
      'Mesurer la longueur et la largeur de la feuille A4 avec la règle, puis avec le mètre ruban.',
      'Verser de l’eau dans l’éprouvette posée sur la table et lire le volume au bas du ménisque, l’œil à la même hauteur.',
      'Recommencer chaque mesure trois fois (ou recueillir les mesures de trois camarades).',
      'Calculer les moyennes et écrire les résultats avec l’unité et les chiffres qui conviennent.',
    ],
    tableau: {
      titre: 'Résultats des mesures',
      colonnes: [{ nom: 'Mesure' }, { nom: 'Instrument et précision' }, { nom: 'Valeurs trouvées' }, { nom: 'Résultat retenu' }],
      lignes: [
        ['Longueur de la feuille', 'Règle, 1 mm', '', ''],
        ['Longueur de la feuille', 'Mètre ruban, 1 cm', '', ''],
        ['Largeur de la feuille', 'Règle, 1 mm', '', ''],
        ['Volume d’eau', 'Éprouvette, 1 mL', '', ''],
      ],
      attendu: [
        'Une feuille A4 mesure 29,7 cm sur 21,0 cm : la règle donne 29,7 cm et 21,0 cm.',
        'Avec le mètre ruban, on lit environ 30 cm : le résultat est moins précis.',
        'Le volume d’eau se lit au millilitre près, au bas du ménisque.',
      ],
    },
    observations: ['Note toutes les valeurs, même celles qui te semblent fausses, puis entoure celles que tu écartes.', 'Indique la précision de chaque instrument.'],
    questions: [
      { question: 'Quel instrument donne la mesure la plus précise de la longueur ? Pourquoi ?', reponse: 'La règle graduée en millimètres : sa plus petite graduation (1 mm) est plus fine que celle du mètre ruban (1 cm).', indices: ['Compare les plus petites graduations.'] },
      { question: 'Pourquoi faut-il écrire 21,0 cm et non 21 cm ?', reponse: 'Le zéro indique que la mesure est précise au millimètre ; 21 cm laisserait croire à une précision au centimètre.' },
      { question: 'Pourquoi lit-on au bas du ménisque ?', reponse: 'C’est la convention de lecture pour l’eau ; la lire ailleurs donnerait une valeur trop grande ou variable.' },
    ],
    conclusion: 'Une mesure fiable demande un instrument adapté, une lecture correcte (œil en face de la graduation, bas du ménisque) et des mesures répétées dont on fait la moyenne. Le résultat s’écrit avec son unité et autant de chiffres que la précision de l’instrument le permet.',
    criteres: ['Chaque valeur est notée avec son unité.', 'La précision de chaque instrument est indiquée.', 'Les résultats retenus ont le bon nombre de chiffres significatifs.'],
    sources: sourcesFiche('Grandeurs physiques et mesures', null),
  },
  quiz: [
    { question: 'Avec quel instrument mesure-t-on une durée ?', options: ['une balance', 'un chronomètre', 'un thermomètre', 'une éprouvette'], correct: 1, explication: 'Le chronomètre mesure des durées en secondes.' },
    { question: '1 cm³ est égal à :', options: ['1 L', '1 dL', '1 mL', '1 cL'], correct: 2, explication: '1 dm³ = 1 L, donc 1 cm³ = 1 mL.' },
    { question: 'Combien de chiffres significatifs a 0,050 m ?', options: ['un', 'deux', 'trois', 'quatre'], correct: 1, explication: 'Les zéros de gauche ne comptent pas : 5 et 0, soit deux chiffres.' },
  ],
  references: references('Grandeurs physiques et mesures', 'physique'),
};

export default P2;
