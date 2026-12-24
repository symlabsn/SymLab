// Physique-chimie 4e, P3 : Masse, masse volumique et densité.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Masses volumiques : valeurs usuelles arrondies (src/lib/pc/matiere.js).
import { REDACTION, references, sourcesFiche } from './commun.js';

const P3 = {
  ref: 'pc-4e:P3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître différents types de balances et mesurer une masse.',
    'Déterminer la masse volumique d’une substance et utiliser la relation m = ρ × V.',
    'Vérifier la pureté d’un corps à partir de sa masse volumique.',
    'Déterminer une densité et prévoir la disposition des liquides d’un mélange hétérogène.',
  ],
  prerequis: ['Mesurer un volume avec une éprouvette graduée et convertir des unités (chapitre P2).'],
  cours: [
    {
      titre: '1. La masse et les balances',
      texte: `La **masse** m d’un objet mesure la quantité de matière qu’il contient. Son unité SI est le **kilogramme** (kg) ; on utilise aussi la tonne (1 t = 1 000 kg), le gramme (1 g = 10⁻³ kg) et le milligramme.

On la mesure avec une **balance** :
- la **balance électronique**, qui affiche directement la masse ; la touche **tare** remet l’affichage à zéro avec un récipient vide sur le plateau ;
- la **balance de Roberval**, à deux plateaux : on équilibre l’objet avec des **masses marquées** ;
- la **balance romaine** et le peson du marché, où l’on lit la masse sur une tige graduée.

La masse d’un objet est la même partout : sur la Terre, sur la Lune ou dans l’espace.`,
    },
    {
      titre: '2. La masse volumique',
      texte: `Un cube d’aluminium et un cube de fer de même volume n’ont pas la même masse : le fer est plus « lourd pour son volume ». La **masse volumique** ρ (lettre grecque « rhô ») d’une substance est la masse d’une unité de volume de cette substance :

**ρ = m ÷ V**, donc **m = ρ × V** et **V = m ÷ ρ**.

Unités : g/cm³, kg/m³ ou g/L ; 1 g/cm³ = 1 000 kg/m³ = 1 000 g/L. Valeurs usuelles arrondies, en g/cm³ : eau 1,0 ; huile d’arachide 0,92 ; alcool 0,79 ; aluminium 2,7 ; fer 7,87 ; cuivre 8,96 ; plomb 11,35 ; or 19,3 ; liège 0,24.

Pour un **solide** de forme quelconque, on mesure sa masse avec une balance et son volume par **déplacement d’eau** : volume final moins volume initial dans l’éprouvette. Pour un **liquide**, on pèse un volume connu (en tarant le récipient vide).

La masse volumique **caractérise une substance pure** : si la valeur mesurée ne correspond pas à celle de la substance annoncée, l’objet n’est pas fait de cette substance pure.`,
    },
    {
      titre: '3. La densité',
      texte: `La **densité** d d’un solide ou d’un liquide est le rapport de sa masse volumique à celle de l’eau, exprimées dans la même unité :

**d = ρ ÷ ρ(eau)** ; la densité n’a **pas d’unité**. Avec ρ en g/cm³, elle a la même valeur : l’aluminium a une densité de 2,7.

- Un solide de densité inférieure à 1 **flotte** sur l’eau (le bois sec, le liège, la glace de densité 0,92) ; supérieure à 1, il **coule**.
- Deux liquides qui ne se mélangent pas se superposent : le **moins dense au-dessus**. L’huile (d = 0,92) flotte sur l’eau ; l’eau flotte sur une eau très salée, plus dense.`,
    },
  ],
  essentiel: [
    { type: 'formule', titre: 'Masse volumique', texte: 'ρ = m ÷ V ; m = ρ × V ; V = m ÷ ρ. Unités : g/cm³, kg/m³ ; 1 g/cm³ = 1 000 kg/m³.' },
    { type: 'formule', titre: 'Densité', texte: 'd = ρ ÷ ρ(eau), sans unité. d < 1 : flotte sur l’eau ; d > 1 : coule.' },
    { type: 'methode', titre: 'Volume d’un solide', texte: 'Déplacement d’eau : V(solide) = V(final) − V(initial) dans l’éprouvette ; 1 mL = 1 cm³.' },
    { type: 'propriete', titre: 'Pureté', texte: 'La masse volumique caractérise une substance pure : elle permet de vérifier la nature d’un objet.' },
  ],
  visualisations: [
    {
      widget: 'masse-volumique',
      titre: 'Peser, plonger, calculer',
      consigne: 'Pour chaque objet : pèse-le, plonge-le dans l’éprouvette, calcule ρ et compare au tableau.',
      props: { mode: 'solide' },
    },
    {
      widget: 'masse-volumique',
      titre: 'La masse volumique d’un liquide',
      consigne: 'Tare la balance avec le bécher vide, verse 50 mL du liquide, puis calcule ρ et la densité.',
      props: { mode: 'liquide' },
    },
  ],
  exemples: [
    {
      titre: 'Identifier un métal',
      enonce: 'Un bloc métallique a une masse de 54 g. Plongé dans une éprouvette contenant 50 mL d’eau, il fait monter le niveau à 70 mL. De quel métal s’agit-il ?',
      etapes: ['Volume du bloc : 70 − 50 = 20 mL, soit 20 cm³.', 'Masse volumique : 54 ÷ 20 = 2,7 g/cm³.', 'Dans le tableau, 2,7 g/cm³ est la masse volumique de l’aluminium.'],
      conclusion: 'Le bloc est en **aluminium** (si c’est une substance pure).',
    },
    {
      titre: 'Calculer une masse',
      enonce: 'Quelle est la masse de 2 L d’huile d’arachide (ρ = 0,92 g/cm³) ?',
      etapes: ['2 L = 2 000 cm³.', 'm = ρ × V, soit 0,92 × 2000 = 1840 g.'],
      conclusion: 'Les 2 L d’huile ont une masse de **1 840 g**, soit **1,84 kg**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Une pierre a une masse de 26 g et un volume de 10 cm³. Calcule sa masse volumique en g/cm³.',
      reponse: { type: 'nombre', valeur: 2.6 },
      corrige: ['ρ = m ÷ V, soit 26 ÷ 10 = 2,6.', 'La masse volumique de la pierre est **2,6 g/cm³**.'],
    },
    {
      niveau: 1,
      enonce: 'On verse doucement un liquide de densité 0,8 sur de l’eau, sans mélanger. Les deux liquides ne se mélangent pas. Où se place ce liquide ?',
      reponse: { type: 'choix', options: ['au fond, sous l’eau', 'au-dessus de l’eau', 'il se mélange à l’eau', 'au milieu de l’eau'], correct: 1 },
      corrige: ['Sa densité est inférieure à 1 : il est moins dense que l’eau.', 'Il forme la couche **au-dessus de l’eau**.'],
    },
    {
      niveau: 2,
      enonce: 'Quelle est la masse (en g) d’une pièce de fer de volume 50 cm³ ? Donnée : ρ(fer) = 7,87 g/cm³.',
      reponse: { type: 'nombre', valeur: 393.5, tolerance: 0.5 },
      corrige: ['m = ρ × V, soit 7,87 × 50 = 393,5.', 'La pièce a une masse de **393,5 g**.'],
    },
    {
      niveau: 2,
      enonce: 'L’eau de mer a une masse volumique d’environ 1,03 g/cm³. Quelle est sa densité ?',
      reponse: { type: 'nombre', valeur: 1.03 },
      corrige: ['d = ρ ÷ ρ(eau), soit 1,03 ÷ 1 = 1,03.', 'La densité de l’eau de mer est **1,03** (sans unité) : elle est un peu plus dense que l’eau douce.'],
    },
    {
      niveau: 3,
      enonce: 'Selon un récit très ancien, le roi Hiéron de Syracuse soupçonnait son orfèvre d’avoir mélangé de l’argent à l’or de sa couronne, et demanda à Archimède de le vérifier sans abîmer la couronne. Explique comment le faire avec une balance et un récipient d’eau gradué.',
      reponse: { type: 'libre' },
      indice: 'Que faut-il connaître, en plus de la masse, pour calculer une masse volumique ?',
      corrige: ['Peser la couronne : on obtient sa masse m.', 'La plonger entièrement dans un récipient d’eau gradué : la montée du niveau donne son volume V.', 'Calculer ρ = m ÷ V et comparer à la masse volumique de l’or pur (19,3 g/cm³). Si la valeur est nettement plus faible, la couronne contient un métal moins dense : elle n’est pas en or pur.'],
    },
  ],
  questions: [
    { question: 'Pourquoi tare-t-on la balance avec le récipient vide avant de peser un liquide ?', reponse: 'Pour que la balance affiche directement la masse du liquide seul, sans celle du récipient.' },
    { question: 'Un glaçon flotte dans un verre d’eau. Que peut-on dire de sa densité ?', reponse: 'Elle est inférieure à 1 (environ 0,92) : la glace est moins dense que l’eau liquide.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Identifier des objets par leur masse volumique',
    objectif: 'Mesurer la masse et le volume d’objets, calculer leur masse volumique et reconnaître leur matière.',
    consignes: [
      'Mesure chaque objet de la paillasse virtuelle (partie 6) et remplis le tableau.',
      'Vérifie si le « bracelet en or » est vraiment en or.',
      'Mesure ensuite la masse volumique de l’huile et de l’alcool et compare leur densité à 1.',
    ],
    questions: [
      { question: 'Le « bracelet en or » est-il en or pur ?', reponse: 'Non : sa masse volumique mesurée (8,5 g/cm³) est celle du laiton, bien plus faible que celle de l’or (19,3 g/cm³).' },
      { question: 'Pourquoi le bouchon flotte-t-il ?', reponse: 'Le liège a une masse volumique de 0,24 g/cm³ : sa densité est inférieure à 1.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : masse volumique d’un solide et d’un liquide',
    duree: '55 min',
    objectifs: ['Mesurer une masse et un volume.', 'Calculer une masse volumique et une densité, puis identifier une matière.'],
    prerequis: ['La relation ρ = m ÷ V (cours, partie 2).', 'Lire une éprouvette graduée (chapitre P2).'],
    problematique: 'Comment reconnaître la matière d’un objet à partir de mesures de masse et de volume ?',
    hypotheses: ['Des objets de même matière ont la même masse volumique, quelle que soit leur taille.', 'Un objet qui flotte a une masse volumique inférieure à celle de l’eau.'],
    materiel: {
      virtuel: ['Balance et éprouvette graduée (masse-volumique), six objets et quatre liquides.'],
      reel: ['Une balance électronique au dixième de gramme', 'Une éprouvette graduée de 100 mL', 'De petits objets : un écrou en fer, un morceau de fil de cuivre, des billes en verre, un bouchon', 'Un bécher, de l’eau et de l’huile', 'Un fil fin pour descendre les objets dans l’éprouvette'],
    },
    securite: ['Descendre les objets dans l’éprouvette avec un fil, sans les laisser tomber : le verre peut casser.', 'Essuyer aussitôt l’huile et l’eau renversées.'],
    protocole: [
      'Peser l’objet sec et noter sa masse m.',
      'Verser 50 mL d’eau dans l’éprouvette, puis y descendre l’objet avec le fil ; lire le nouveau niveau.',
      'Calculer le volume de l’objet, puis sa masse volumique ρ = m ÷ V.',
      'Pour l’huile : tarer la balance avec le bécher vide, verser 50 mL d’huile mesurés à l’éprouvette, peser et calculer ρ.',
      'Comparer les résultats au tableau des masses volumiques.',
    ],
    tableau: {
      titre: 'Mesures et calculs',
      colonnes: [{ nom: 'Objet' }, { nom: 'Masse m (g)' }, { nom: 'Volume V (cm³)' }, { nom: 'ρ (g/cm³)' }, { nom: 'Matière' }],
      lignes: [
        ['Écrou', '', '', '', ''],
        ['Fil de cuivre', '', '', '', ''],
        ['Billes de verre', '', '', '', ''],
        ['Huile', '', '50', '', ''],
      ],
      attendu: [
        'Écrou : ρ voisin de 7,9 g/cm³ (fer ou acier).',
        'Fil de cuivre : ρ voisin de 9 g/cm³.',
        'Billes de verre : ρ voisin de 2,5 g/cm³.',
        'Huile : ρ voisin de 0,9 g/cm³ (densité inférieure à 1).',
      ],
    },
    observations: ['Note les deux lectures de l’éprouvette (avant et après) pour chaque objet.', 'Note si l’objet flotte ou coule.'],
    questions: [
      { question: 'Les objets qui coulent ont-ils une masse volumique supérieure à 1 g/cm³ ?', reponse: 'Oui : écrou, fil de cuivre et billes de verre ont une masse volumique supérieure à celle de l’eau.', indices: ['Compare chaque ρ à celle de l’eau, 1 g/cm³.'] },
      { question: 'Pourquoi tes résultats diffèrent-ils un peu des valeurs du tableau ?', reponse: 'À cause de la précision des instruments (1 mL pour l’éprouvette, petit volume des objets) et parce que les objets ne sont pas toujours faits d’une substance pure.' },
      { question: 'Comment rendre la mesure du volume plus précise ?', reponse: 'Mesurer plusieurs objets identiques ensemble (par exemple dix billes), pour un volume plus grand, ou utiliser une éprouvette plus fine.' },
    ],
    conclusion: 'La masse volumique, calculée avec ρ = m ÷ V, ne dépend pas de la taille de l’objet mais de sa matière : elle permet de reconnaître une substance et de vérifier sa pureté. Un objet de masse volumique inférieure à celle de l’eau (densité inférieure à 1) flotte.',
    criteres: ['Les mesures sont notées avec leurs unités.', 'Les calculs de ρ sont posés et justes.', 'La matière proposée est justifiée par la comparaison au tableau.'],
    sources: sourcesFiche('Masse, masse volumique et densité', 'balance et éprouvette graduée (masses volumiques usuelles arrondies)'),
  },
  quiz: [
    { question: 'La masse volumique se calcule par :', options: ['ρ = m × V', 'ρ = m ÷ V', 'ρ = V ÷ m', 'ρ = m + V'], correct: 1, explication: 'C’est la masse d’une unité de volume : ρ = m ÷ V.' },
    { question: 'Un liquide de densité 1,2 :', options: ['flotte sur l’eau', 'est moins dense que l’eau', 'est plus dense que l’eau', 'a une masse volumique de 0,12 g/cm³'], correct: 2, explication: 'Sa densité est supérieure à 1 : il est plus dense que l’eau.' },
    { question: '1 g/cm³ est égal à :', options: ['1 kg/m³', '10 kg/m³', '100 kg/m³', '1 000 kg/m³'], correct: 3, explication: '1 g/cm³ = 1 000 g/L = 1 000 kg/m³.' },
  ],
  references: references('Masse, masse volumique et densité', 'physique'),
};

export default P3;
