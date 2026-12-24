// Physique-chimie 4e, C2 : Structure de la matière.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Ordres de grandeur : diamètre d'un atome de l'ordre de 10⁻¹⁰ m ; masse d'un atome
// d'hydrogène 1,67 × 10⁻²⁷ kg, d'un atome de carbone 2,0 × 10⁻²⁶ kg (valeurs usuelles).
import { REDACTION, references, sourcesFiche } from './commun.js';

const C2 = {
  ref: 'pc-4e:C2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Citer les entités qui constituent la matière : atomes, molécules et ions.',
    'Donner l’ordre de grandeur des dimensions et des masses des atomes.',
    'Écrire et utiliser les symboles des éléments et les formules chimiques.',
    'Distinguer un corps pur simple d’un corps pur composé à partir de sa formule.',
    'Utiliser des modèles moléculaires.',
  ],
  prerequis: ['Corps purs simples et composés (chapitre C1).', 'Puissances de dix (chapitre P2).'],
  cours: [
    {
      titre: '1. La matière est faite de particules',
      texte: `Toute la matière est formée de particules extrêmement petites, en mouvement permanent. Dans un **solide**, elles sont serrées et rangées ; dans un **liquide**, serrées mais désordonnées, elles glissent les unes sur les autres ; dans un **gaz**, elles sont très éloignées les unes des autres et se déplacent dans tout l’espace offert. Ce modèle explique que les gaz se compriment et que les liquides coulent.`,
    },
    {
      titre: '2. Les atomes et les éléments chimiques',
      texte: `Les particules de base sont les **atomes**. Ils sont minuscules : leur diamètre est de l’ordre de **10⁻¹⁰ m** (un dixième de milliardième de mètre) ; la masse d’un atome d’hydrogène est d’environ 1,67 × 10⁻²⁷ kg et celle d’un atome de carbone d’environ 2,0 × 10⁻²⁶ kg.

Chaque sorte d’atome correspond à un **élément chimique**, désigné par un **symbole** : une lettre majuscule, parfois suivie d’une minuscule. Exemples : hydrogène H, carbone C, azote N, oxygène O, sodium Na, magnésium Mg, aluminium Al, soufre S, chlore Cl, calcium Ca, fer Fe, cuivre Cu, zinc Zn, argent Ag, or Au. Certains symboles viennent du nom latin : Na (natrium), Fe (ferrum), Cu (cuprum), Ag (argentum), Au (aurum).

On met en évidence des éléments par des expériences : le sucre chauffé dans un tube noircit (il reste du **carbone**) et des gouttelettes d’eau se déposent sur la paroi froide (le sucre contient aussi de l’**hydrogène** et de l’**oxygène**).`,
    },
    {
      titre: '3. Les molécules et les formules',
      texte: `Une **molécule** est un groupe d’atomes liés entre eux. Sa **formule** indique la nature et le nombre de ses atomes : un symbole par élément, suivi d’un **indice** (en bas à droite) quand il y a plusieurs atomes de cet élément. Exemples :
- H₂O (eau) : 2 atomes d’hydrogène et 1 atome d’oxygène, 3 atomes en tout (son **atomicité**) ;
- CO₂ (dioxyde de carbone) : 1 atome de carbone et 2 atomes d’oxygène ;
- O₂ (dioxygène), N₂ (diazote), CH₄ (méthane), NH₃ (ammoniac).

Un **corps pur simple** est formé d’un seul élément (O₂, H₂, N₂, O₃ l’ozone) ; un **corps pur composé** de plusieurs éléments (H₂O, CO₂, CH₄). Les métaux comme le fer ou le cuivre ne sont pas formés de molécules mais d’atomes empilés : leur formule est leur symbole, Fe ou Cu.

**Modèles moléculaires** : on représente chaque atome par une boule de couleur conventionnelle (hydrogène blanc, carbone noir, oxygène rouge, azote bleu, chlore vert, soufre jaune). Dans le modèle **compact**, les boules s’interpénètrent ; dans le modèle **éclaté**, elles sont reliées par des bâtonnets.`,
    },
    {
      titre: '4. Les ions',
      texte: `Un **ion** est un atome (ou un groupe d’atomes) qui a perdu ou gagné un ou plusieurs électrons : il porte une charge électrique.
- Ions **positifs** (cations) : Na⁺ (ion sodium), Cu²⁺ (ion cuivre II), Fe²⁺ et Fe³⁺, Al³⁺.
- Ions **négatifs** (anions) : Cl⁻ (ion chlorure), OH⁻ (ion hydroxyde).

Un solide ionique est électriquement **neutre** : il contient autant de charges positives que négatives. Le sel de cuisine, le chlorure de sodium, contient autant d’ions Na⁺ que d’ions Cl⁻ : sa formule est NaCl. Le chlorure de cuivre II contient deux ions Cl⁻ pour un ion Cu²⁺ : sa formule est CuCl₂.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Atome, molécule, ion', texte: 'Atome : particule de base (diamètre de l’ordre de 10⁻¹⁰ m). Molécule : groupe d’atomes liés. Ion : atome ou groupe d’atomes chargé.' },
    { type: 'regle', titre: 'Écrire une formule', texte: 'Symbole de chaque élément suivi en indice du nombre d’atomes (rien si 1) : H₂O, CO₂, CH₄.' },
    { type: 'propriete', titre: 'Simple ou composé', texte: 'Corps pur simple : un seul élément dans la formule (O₂, Fe). Composé : plusieurs éléments (H₂O, NaCl).' },
    { type: 'vocabulaire', titre: 'Couleurs des modèles', texte: 'H blanc, C noir, O rouge, N bleu, Cl vert, S jaune.' },
  ],
  visualisations: [
    {
      widget: 'chimie-labo',
      titre: 'Modèles moléculaires et formules',
      consigne: 'Choisis un corps pur : compte ses atomes, lis sa formule et dis s’il est simple ou composé.',
      props: { mode: 'formule' },
    },
  ],
  exemples: [
    {
      titre: 'Lire une formule',
      enonce: 'L’éthanol (l’alcool des pharmacies) a pour formule C₂H₆O. Que nous apprend cette formule ?',
      etapes: ['Éléments présents : carbone, hydrogène et oxygène ; plusieurs éléments, donc c’est un corps pur composé.', 'Nombre d’atomes dans une molécule : 2 + 6 + 1 = 9.'],
      conclusion: 'Une molécule d’éthanol contient **9 atomes** : 2 de carbone, 6 d’hydrogène et 1 d’oxygène.',
    },
    {
      titre: 'Combien d’atomes sur un millimètre ?',
      enonce: 'Un atome a un diamètre d’environ 10⁻¹⁰ m. Combien d’atomes faudrait-il aligner pour faire 1 mm ?',
      etapes: ['1 mm = 10⁻³ m.', 'Nombre d’atomes : 10⁻³ ÷ 10⁻¹⁰ = 10⁻³⁺¹⁰ = 10⁷.'],
      conclusion: 'Il faudrait environ **10 millions** d’atomes alignés.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Combien d’atomes contient une molécule de méthane CH₄ ?',
      reponse: { type: 'nombre', valeur: 5 },
      corrige: ['1 atome de carbone et 4 atomes d’hydrogène : 1 + 4 = 5.'],
    },
    {
      niveau: 1,
      enonce: 'Quel est le symbole de l’élément fer ?',
      reponse: { type: 'texte', attendu: ['Fe', 'fe'] },
      corrige: ['**Fe**, du latin ferrum : une majuscule suivie d’une minuscule.'],
    },
    {
      niveau: 2,
      enonce: 'Combien d’atomes y a-t-il en tout dans 3 molécules d’eau ?',
      reponse: { type: 'nombre', valeur: 9 },
      corrige: ['Une molécule H₂O contient 3 atomes.', 'Pour 3 molécules : 3 × 3 = 9 atomes (6 d’hydrogène et 3 d’oxygène).'],
    },
    {
      niveau: 2,
      enonce: 'Lequel de ces corps purs est un corps pur simple ?',
      reponse: { type: 'choix', options: ['CO₂', 'H₂O', 'O₃', 'NaCl'], correct: 2 },
      corrige: ['O₃ (l’ozone) ne contient qu’un élément, l’oxygène : c’est un **corps pur simple**.', 'Les autres contiennent deux éléments : ce sont des corps purs composés.'],
    },
    {
      niveau: 2,
      enonce: 'Le chlorure d’aluminium est formé d’ions aluminium Al³⁺ et d’ions chlorure Cl⁻. Écris sa formule et justifie.',
      reponse: { type: 'libre' },
      corrige: ['Le solide est neutre : il faut autant de charges négatives que positives.', 'Un ion Al³⁺ porte 3 charges positives : il faut 3 ions Cl⁻. La formule est **AlCl₃**.'],
    },
    {
      niveau: 3,
      enonce: 'On chauffe du sucre dans un tube à essai sec. Il fond, noircit, et des gouttelettes apparaissent sur la paroi froide du tube ; le sulfate de cuivre anhydre bleuit à leur contact. Quels éléments le sucre contient-il ? Justifie chacun.',
      reponse: { type: 'libre' },
      indice: 'Que reste-t-il au fond du tube ? Quelle substance forment les gouttelettes, et de quels éléments est-elle faite ?',
      corrige: ['Le résidu noir est du **carbone** : le sucre contient l’élément carbone.', 'Les gouttelettes sont de l’eau (le sulfate de cuivre anhydre bleuit) ; l’eau H₂O est formée d’hydrogène et d’oxygène, qui viennent du sucre : il contient aussi les éléments **hydrogène** et **oxygène**.'],
    },
  ],
  questions: [
    { question: 'Pourquoi le chlorure de sodium n’a-t-il pas de « molécule » ?', reponse: 'C’est un solide ionique : un empilement régulier d’ions Na⁺ et Cl⁻ en nombres égaux ; sa formule NaCl donne seulement leur proportion.' },
    { question: 'Que signifie l’indice 2 dans CO₂ ?', reponse: 'Qu’une molécule contient 2 atomes d’oxygène (et 1 atome de carbone, l’indice 1 n’étant pas écrit).' },
  ],
  activite: {
    type: 'tp',
    titre: 'Construire des modèles moléculaires',
    objectif: 'Relier la formule d’un corps pur, son modèle moléculaire et sa nature (simple ou composé).',
    consignes: [
      'Explore les modèles de la partie 6 et note, pour chaque corps pur, sa formule et le nombre d’atomes.',
      'Construis ensuite les mêmes molécules avec de la pâte à modeler et des allumettes (fiche).',
      'Classe les corps purs en simples et composés.',
    ],
    questions: [
      { question: 'Quelle différence vois-tu entre le modèle du dioxygène et celui de l’eau ?', reponse: 'Le dioxygène contient deux atomes d’un seul élément (corps pur simple) ; l’eau contient des atomes de deux éléments (corps pur composé).' },
      { question: 'Pourquoi le fer est-il représenté par un empilement et non par une molécule ?', reponse: 'Le fer, comme les autres métaux, est formé d’atomes empilés, sans molécules.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : construire des modèles moléculaires',
    duree: '45 min',
    objectifs: ['Construire le modèle d’une molécule à partir de sa formule.', 'Écrire la formule d’une molécule à partir de son modèle.'],
    prerequis: ['Symboles et formules (cours, parties 2 et 3).'],
    problematique: 'Comment représenter une molécule et retrouver sa formule ?',
    hypotheses: ['Une formule suffit pour construire le modèle de la molécule.', 'Deux molécules qui ont les mêmes atomes ont forcément la même formule.'],
    materiel: {
      virtuel: ['Modèles moléculaires et formules (chimie-labo, mode formule).'],
      reel: ['De la pâte à modeler de couleurs blanche, noire, rouge et bleue (ou une boîte de modèles moléculaires)', 'Des allumettes sans soufre ou des cure-dents'],
    },
    securite: ['Utiliser des allumettes sans tête ou des cure-dents ; attention aux pointes.', 'Se laver les mains après avoir manipulé la pâte à modeler.'],
    protocole: [
      'Faire des boules : blanches petites pour l’hydrogène, noires pour le carbone, rouges pour l’oxygène, bleues pour l’azote.',
      'Construire les molécules H₂, O₂, H₂O, CO₂, CH₄ et NH₃, en les comparant aux modèles virtuels.',
      'Compter les atomes de chaque molécule et remplir le tableau.',
      'Classer chaque corps pur en simple ou composé.',
    ],
    tableau: {
      titre: 'Molécules construites',
      colonnes: [{ nom: 'Nom' }, { nom: 'Formule' }, { nom: 'Nombre d’atomes' }, { nom: 'Simple ou composé' }],
      lignes: [
        ['Dihydrogène', '', '', ''],
        ['Eau', '', '', ''],
        ['Dioxyde de carbone', '', '', ''],
        ['Méthane', '', '', ''],
        ['Ammoniac', '', '', ''],
      ],
      attendu: [
        'Dihydrogène : H₂, 2 atomes, simple.',
        'Eau : H₂O, 3 atomes, composé.',
        'Dioxyde de carbone : CO₂, 3 atomes, composé.',
        'Méthane : CH₄, 5 atomes, composé.',
        'Ammoniac : NH₃, 4 atomes, composé.',
      ],
    },
    observations: ['Dessine chaque modèle en respectant les couleurs.', 'Note la forme de chaque molécule (linéaire, coudée, en pyramide…).'],
    questions: [
      { question: 'L’eau et le dioxyde de carbone ont 3 atomes chacun. Ont-ils la même forme ?', reponse: 'Non : la molécule d’eau est coudée, celle de dioxyde de carbone est linéaire.', indices: ['Compare les deux modèles virtuels.'] },
      { question: 'Comment reconnaît-on un corps pur simple sur sa formule ?', reponse: 'Sa formule ne contient qu’un seul symbole d’élément.' },
    ],
    conclusion: 'La formule d’une molécule indique ses éléments et le nombre d’atomes de chacun : elle permet de construire son modèle. Un corps pur simple ne contient qu’un élément ; un corps pur composé en contient plusieurs.',
    criteres: ['Les couleurs conventionnelles sont respectées.', 'Les formules sont écrites avec les indices.', 'Le classement simple ou composé est justifié.'],
    sources: sourcesFiche('Structure de la matière', 'modèles moléculaires (positions indicatives, couleurs conventionnelles)'),
  },
  quiz: [
    { question: 'Le diamètre d’un atome est de l’ordre de :', options: ['10⁻³ m', '10⁻⁶ m', '10⁻¹⁰ m', '10⁻²⁰ m'], correct: 2, explication: 'Un dixième de milliardième de mètre.' },
    { question: 'La formule H₂O signifie :', options: ['2 atomes d’oxygène et 1 d’hydrogène', '2 atomes d’hydrogène et 1 d’oxygène', '2 molécules d’eau', 'un ion'], correct: 1, explication: 'L’indice 2 concerne l’hydrogène.' },
    { question: 'Un ion Cl⁻ :', options: ['a perdu un électron', 'a gagné un électron', 'est une molécule', 'est neutre'], correct: 1, explication: 'Il porte une charge négative : il a gagné un électron.' },
  ],
  references: references('Structure de la matière', 'chimie'),
};

export default C2;
