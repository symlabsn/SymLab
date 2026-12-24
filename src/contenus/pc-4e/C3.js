// Physique-chimie 4e, C3 : Mole et grandeurs molaires.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Masses molaires atomiques arrondies des tables usuelles ; Vm = 22,4 L/mol (0 °C, 1 atm),
// environ 24 L/mol à 20 °C ; M(air) ≈ 29 g/mol (src/lib/pc/chimie.js).
import { REDACTION, references, sourcesFiche } from './commun.js';

const C3 = {
  ref: 'pc-4e:C3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Distinguer les grandeurs molaires et leurs unités.',
    'Calculer la masse molaire d’un corps pur à partir de sa formule.',
    'Calculer une quantité de matière avec n = m ÷ M et, pour un gaz, n = V ÷ Vm.',
    'Calculer la densité d’un gaz par rapport à l’air et relier le volume molaire à la température et à la pression.',
    'Donner les deux significations d’une formule chimique.',
  ],
  prerequis: ['Formules chimiques (chapitre C2).', 'Notation scientifique (chapitre P2).'],
  cours: [
    {
      titre: '1. La mole, unité de quantité de matière',
      texte: `Les atomes et les molécules sont si petits qu’une goutte d’eau en contient des milliers de milliards de milliards. Pour les compter, on les regroupe par paquets, comme on compte les œufs par plateaux : le paquet des chimistes s’appelle la **mole** (symbole mol).

**Une mole contient 6,02 × 10²³ entités** (atomes, molécules ou ions) : c’est le **nombre d’Avogadro**. La **quantité de matière** n d’un échantillon est son nombre de moles.`,
    },
    {
      titre: '2. La masse molaire',
      texte: `La **masse molaire** M d’une espèce est la masse d’une mole de cette espèce ; elle s’exprime en **g/mol**.

Les **masses molaires atomiques** sont données dans les tables : H : 1 ; C : 12 ; N : 14 ; O : 16 ; Na : 23 ; Mg : 24 ; Al : 27 ; S : 32 ; Cl : 35,5 ; Ca : 40 ; Fe : 56 ; Cu : 63,5 g/mol.

La **masse molaire moléculaire** est la somme des masses molaires des atomes de la formule :
- M(H₂O) = 2 × M(H) + M(O), soit 2 × 1 + 16 = 18 g/mol ;
- M(CO₂) = M(C) + 2 × M(O), soit 12 + 2 × 16 = 44 g/mol ;
- M(NaCl) = M(Na) + M(Cl), soit 23 + 35,5 = 58,5 g/mol.`,
    },
    {
      titre: '3. Quantité de matière et masse',
      texte: `**n = m ÷ M**, avec m en g, M en g/mol et n en mol ; donc **m = n × M**.

Exemple : 36 g d’eau contiennent 36 ÷ 18 = 2 mol de molécules d’eau.`,
    },
    {
      titre: '4. Les gaz : volume molaire et densité',
      texte: `Dans les mêmes conditions de température et de pression, **une mole de n’importe quel gaz occupe le même volume** : le **volume molaire** Vm, en L/mol.
- À 0 °C et sous la pression atmosphérique normale (conditions dites normales) : **Vm = 22,4 L/mol** ;
- à 20 °C, Vm vaut environ **24 L/mol**.

Le volume molaire **augmente quand la température augmente** et **diminue quand la pression augmente** : un gaz chauffé se dilate, un gaz comprimé occupe moins de place.

Pour un gaz : **n = V ÷ Vm** et **V = n × Vm**.

La **densité d’un gaz par rapport à l’air** est **d = M ÷ 29** (29 g/mol est la masse molaire moyenne de l’air). Un gaz de densité supérieure à 1 s’accumule vers le bas : le dioxyde de carbone (d ≈ 1,52) peut remplir le fond d’un puits ou d’une cave et y étouffer. Un gaz de densité inférieure à 1 monte : le dihydrogène (d ≈ 0,07), le méthane (d ≈ 0,55).`,
    },
    {
      titre: '5. Les deux significations d’une formule',
      texte: `La formule H₂O a deux sens :
- à l’échelle **microscopique**, elle représente **une molécule** : 2 atomes d’hydrogène et 1 atome d’oxygène ;
- à l’échelle **macroscopique**, elle représente **une mole de molécules** : 2 mol d’atomes d’hydrogène et 1 mol d’atomes d’oxygène, soit 18 g d’eau.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'La mole', texte: 'Unité de quantité de matière : une mole contient 6,02 × 10²³ entités.' },
    { type: 'formule', titre: 'Masse et quantité de matière', texte: 'n = m ÷ M ; m = n × M (m en g, M en g/mol, n en mol).' },
    { type: 'formule', titre: 'Gaz', texte: 'n = V ÷ Vm ; Vm = 22,4 L/mol à 0 °C (pression normale), environ 24 L/mol à 20 °C ; densité d = M ÷ 29.' },
    { type: 'methode', titre: 'Masse molaire d’une molécule', texte: 'Additionner les masses molaires atomiques, chacune multipliée par son indice : M(CO₂) = 12 + 2 × 16 = 44 g/mol.' },
  ],
  visualisations: [
    {
      widget: 'chimie-labo',
      titre: 'Calculer avec la mole',
      consigne: 'Choisis un corps pur et une masse : observe le calcul de M, de n et, pour un gaz, de V et de d.',
      props: { mode: 'mole' },
    },
  ],
  exemples: [
    {
      titre: 'Compter les molécules d’une gorgée d’eau',
      enonce: 'Une gorgée contient environ 9 g d’eau. Quelle quantité de matière d’eau, et combien de molécules, cela représente-t-il ?',
      etapes: ['M(H₂O) = 18 g/mol.', 'n = m ÷ M, soit 9 ÷ 18 = 0,5 mol.', 'Nombre de molécules : 0,5 × 6,02 × 10²³ = 3,01 × 10²³.'],
      conclusion: '**0,5 mol**, soit environ **3 × 10²³ molécules**.',
    },
    {
      titre: 'Volume et densité d’un gaz',
      enonce: 'On recueille 11 g de dioxyde de carbone CO₂ à 20 °C (Vm = 24 L/mol). Quel volume occupe-t-il ? Est-il plus dense que l’air ?',
      etapes: ['M(CO₂) = 44 g/mol, donc n = 11 ÷ 44 = 0,25 mol.', 'V = n × Vm, soit 0,25 × 24 = 6 L.', 'Densité : 44 ÷ 29 ≈ 1,52, supérieure à 1.'],
      conclusion: 'Le gaz occupe **6 L** ; il est **plus dense que l’air**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Calcule la masse molaire du dioxyde de carbone CO₂ (en g/mol). Données : C = 12 g/mol ; O = 16 g/mol.',
      reponse: { type: 'nombre', valeur: 44 },
      corrige: ['M(CO₂) = M(C) + 2 × M(O).', 'Calcul : 12 + 2 × 16 = 44.', 'M(CO₂) = **44 g/mol**.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est l’unité de la quantité de matière ?',
      reponse: { type: 'choix', options: ['le gramme', 'la mole', 'le litre', 'le g/mol'], correct: 1 },
      corrige: ['La quantité de matière s’exprime en **moles** (mol).'],
    },
    {
      niveau: 2,
      enonce: 'Quelle quantité de matière (en mol) y a-t-il dans 36 g d’eau ? M(H₂O) = 18 g/mol.',
      reponse: { type: 'nombre', valeur: 2 },
      corrige: ['n = m ÷ M.', 'Calcul : 36 ÷ 18 = 2.', 'Il y a **2 mol** d’eau.'],
    },
    {
      niveau: 2,
      enonce: 'Quel volume (en L) occupent 0,5 mol de dioxygène à 0 °C sous la pression atmosphérique normale ?',
      reponse: { type: 'nombre', valeur: 11.2 },
      corrige: ['Dans ces conditions, Vm = 22,4 L/mol.', 'V = n × Vm, soit 0,5 × 22,4 = 11,2.', 'Le dioxygène occupe **11,2 L**.'],
    },
    {
      niveau: 2,
      enonce: 'Quelle est la masse (en g) de 0,2 mol de chlorure de sodium NaCl ? M(NaCl) = 58,5 g/mol.',
      reponse: { type: 'nombre', valeur: 11.7 },
      corrige: ['m = n × M.', 'Calcul : 0,2 × 58,5 = 11,7.', 'La masse est **11,7 g**.'],
    },
    {
      niveau: 3,
      enonce: 'Avant de descendre au fond d’un vieux puits, des puisatiers descendent d’abord une bougie allumée. Si elle s’éteint, ils ne descendent pas. Explique ce geste à l’aide de la densité du dioxyde de carbone.',
      reponse: { type: 'libre' },
      indice: 'Calcule la densité de CO₂ par rapport à l’air ; où s’accumule un gaz plus dense que l’air ?',
      corrige: ['d(CO₂) = 44 ÷ 29 ≈ 1,52 : le dioxyde de carbone est plus dense que l’air, il s’accumule au fond du puits.', 'Une bougie s’éteint quand l’air manque de dioxygène, ce qui arrive si le fond est rempli de CO₂. Si la bougie s’éteint, l’air du fond est dangereux à respirer.'],
    },
  ],
  questions: [
    { question: 'Pourquoi le volume molaire est-il le même pour tous les gaz ?', reponse: 'Parce que dans un gaz les molécules sont très éloignées les unes des autres : le volume dépend du nombre de molécules, de la température et de la pression, pas de leur nature.' },
    { question: 'Que représente la formule CO₂ à l’échelle macroscopique ?', reponse: 'Une mole de molécules de dioxyde de carbone : 1 mol d’atomes de carbone et 2 mol d’atomes d’oxygène, soit 44 g.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Peser une mole',
    objectif: 'Comparer les masses de quantités de matière égales de corps purs différents.',
    consignes: [
      'Avec la paillasse de calcul (partie 6), trouve la masse d’une mole d’eau, de sel et de cuivre.',
      'Pèse ensuite 0,1 mol de chacun avec une balance (fiche).',
      'Compare les masses et les volumes obtenus.',
    ],
    questions: [
      { question: 'Une mole de sel et une mole d’eau ont-elles la même masse ?', reponse: 'Non : 58,5 g pour le sel et 18 g pour l’eau, car leurs masses molaires sont différentes.' },
      { question: 'Que contiennent-elles de commun ?', reponse: 'Le même nombre d’entités : 6,02 × 10²³.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : peser 0,1 mol de différents corps purs',
    duree: '45 min',
    objectifs: ['Calculer une masse molaire et la masse d’une quantité de matière donnée.', 'Comparer des quantités de matière égales de corps purs différents.'],
    prerequis: ['Masse molaire et relation m = n × M (cours, parties 2 et 3).'],
    problematique: 'Des quantités de matière égales de corps purs différents ont-elles la même masse ?',
    hypotheses: ['0,1 mol de sel et 0,1 mol de sucre ont la même masse.', 'La masse de 0,1 mol dépend de la masse molaire du corps pur.'],
    materiel: {
      virtuel: ['Calculs de quantité de matière (chimie-labo, mode mole).'],
      reel: ['Une balance au dixième de gramme', 'Trois coupelles', 'De l’eau, du sel de cuisine (chlorure de sodium), du sucre (saccharose C₁₂H₂₂O₁₁)', 'Une calculatrice'],
    },
    securite: ['Ne pas goûter les produits, même le sel et le sucre, au laboratoire.', 'Essuyer l’eau renversée près de la balance.'],
    protocole: [
      'Calculer la masse molaire de l’eau, du chlorure de sodium et du saccharose (C = 12 ; H = 1 ; O = 16 ; Na = 23 ; Cl = 35,5 g/mol).',
      'Calculer la masse de 0,1 mol de chacun avec m = n × M.',
      'Tarer la balance avec une coupelle vide, puis peser cette masse de chaque corps pur.',
      'Comparer les masses et les volumes des trois tas.',
    ],
    tableau: {
      titre: 'Masses de 0,1 mol',
      colonnes: [{ nom: 'Corps pur' }, { nom: 'Formule' }, { nom: 'M (g/mol)' }, { nom: 'Masse de 0,1 mol (g)' }],
      lignes: [
        ['Eau', 'H₂O', '', ''],
        ['Chlorure de sodium', 'NaCl', '', ''],
        ['Saccharose', 'C₁₂H₂₂O₁₁', '', ''],
      ],
      attendu: [
        'Eau : M = 18 g/mol ; 0,1 mol pèse 1,8 g.',
        'Chlorure de sodium : M = 58,5 g/mol ; 0,1 mol pèse 5,85 g (5,9 g à la balance).',
        'Saccharose : M = 12 × 12 + 22 × 1 + 11 × 16, soit 342 g/mol ; 0,1 mol pèse 34,2 g.',
      ],
    },
    observations: ['Compare la taille des trois tas.', 'Note les masses pesées avec la précision de la balance.'],
    questions: [
      { question: 'Les trois tas ont-ils la même masse ? Pourquoi ?', reponse: 'Non : ils contiennent le même nombre d’entités, mais chaque entité a une masse différente ; la masse dépend de la masse molaire.', indices: ['Compare les masses molaires.'] },
      { question: 'Combien d’entités chaque tas contient-il ?', reponse: '0,1 × 6,02 × 10²³, soit 6,02 × 10²² entités chacun.' },
      { question: 'Quelle hypothèse est validée ?', reponse: 'La deuxième : la masse de 0,1 mol dépend de la masse molaire.' },
    ],
    conclusion: 'Des quantités de matière égales contiennent le même nombre d’entités, mais leurs masses sont différentes : la masse d’un échantillon se calcule par m = n × M, M étant la masse molaire du corps pur.',
    criteres: ['Les masses molaires sont calculées et justes.', 'Les pesées utilisent la tare.', 'La conclusion distingue quantité de matière et masse.'],
    sources: sourcesFiche('Mole et grandeurs molaires', 'calculs de quantité de matière (masses molaires atomiques arrondies)'),
  },
  quiz: [
    { question: 'Une mole contient :', options: ['6,02 × 10²³ entités', '1 000 entités', '22,4 entités', '18 entités'], correct: 0, explication: 'C’est le nombre d’Avogadro.' },
    { question: 'La masse molaire de l’eau H₂O vaut :', options: ['16 g/mol', '17 g/mol', '18 g/mol', '20 g/mol'], correct: 2, explication: '2 × 1 + 16 = 18 g/mol.' },
    { question: 'Un gaz de densité 1,5 par rapport à l’air :', options: ['monte', 's’accumule vers le bas', 'n’a pas de masse', 'est toujours inflammable'], correct: 1, explication: 'Il est plus dense que l’air.' },
  ],
  references: references('Mole et grandeurs molaires', 'chimie'),
};

export default C3;
