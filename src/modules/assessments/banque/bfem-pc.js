// Exercices de sciences physiques de 3e préparant le BFEM. Format et règles : docs/EXERCICES.md.
import { md, nouveau, reprise } from './commun.js';

export const BFEM_PC = [
  {
    id: 'bfem-pc-lentille-convergente',
    ...reprise('Reprise de la page Examens : position et taille de l’image déterminées par la construction.'),
    title: 'Image donnée par une lentille convergente',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 2, duration: 22,
    refs: ['pc-3e:P1'],
    statement: md`Un objet $AB$ de hauteur 4 cm est placé perpendiculairement à l’axe optique d’une lentille convergente de distance focale $f = 10$ cm. Le point $A$ est sur l’axe, à 15 cm devant le centre optique $O$.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer la vergence $C$ de la lentille.`, answer: { value: 10, unit: 'δ' },
        solution: md`$C = \dfrac{1}{f} = \dfrac{1}{0{,}10\ \text{m}} = 10$ dioptries ($\delta$). La distance focale s’exprime en mètres.` },
      { id: '2', points: 2, text: md`Construire l’image $A'B'$ de l’objet (échelle : 1 cm sur le schéma pour 5 cm en réalité), à l’aide de deux rayons particuliers issus de $B$.`,
        solution: md`- Le rayon issu de $B$ qui passe par $O$ n’est pas dévié.
- Le rayon issu de $B$ parallèle à l’axe ressort en passant par le foyer image $F'$.

$B'$ est à l’intersection de ces deux rayons ; $A'$ est sur l’axe, à la verticale de $B'$.` },
      { id: '3', points: 1, text: md`Mesurer sur la construction la distance $OA'$ entre la lentille et l’image (en cm réels).`, answer: { value: 30, unit: 'cm', tolerance: 1 },
        solution: md`On lit 6 cm sur le schéma, soit $OA' = 30$ cm. (Au lycée, la relation de conjugaison $\dfrac{1}{OA'} = \dfrac{1}{f} - \dfrac{1}{OA}$ le confirme : $\dfrac{1}{10} - \dfrac{1}{15} = \dfrac{1}{30}$.)` },
      { id: '4', points: 1, text: md`Quelle est la taille de l’image $A'B'$ ? Préciser sa nature et son sens.`, answer: { value: 8, unit: 'cm', tolerance: 0.5 },
        solution: md`On lit $A'B' = 8$ cm : l’image est **réelle** (on peut la recueillir sur un écran), **renversée** et deux fois plus grande que l’objet.` },
    ],
  },
  {
    id: 'bfem-pc-energie-electrique',
    ...reprise('Reprise de la page Examens : question sur les lampes à LED ajoutée.'),
    title: 'Puissance et énergie électriques à la maison',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 1, duration: 22,
    refs: ['pc-3e:P7'],
    statement: md`Dans une maison, 5 lampes de 60 W chacune et un téléviseur de 100 W fonctionnent ensemble 4 heures par jour. On prendra 120 F pour le prix d’un kilowattheure (kWh).`,
    questions: [
      { id: '1', points: 1, text: md`Calculer la puissance totale des appareils en fonctionnement.`, answer: { value: 400, unit: 'W' },
        solution: md`$P = 5 \times 60 + 100 = 400$ W.` },
      { id: '2a', points: 1, text: md`Calculer l’énergie électrique consommée en une journée, en kWh.`, answer: { value: 1.6, unit: 'kWh' },
        solution: md`$E = P \times t = 400\ \text{W} \times 4\ \text{h} = 1\,600$ Wh $= 1{,}6$ kWh.` },
      { id: '2b', points: 1, text: md`Exprimer cette énergie en joules.`, answer: { value: 5.76e6, unit: 'J', tolerance: 0.005e6 },
        solution: md`$E = 400\ \text{W} \times (4 \times 3\,600)\ \text{s} = 5\,760\,000$ J $= 5{,}76 \times 10^6$ J.` },
      { id: '3', points: 1, text: md`Calculer le coût de cette consommation pour une journée.`, answer: { value: 192, unit: 'F' },
        solution: md`$1{,}6 \times 120 = 192$ F.` },
      { id: '4', points: 1, text: md`On remplace les 5 lampes par des lampes à LED de 12 W qui éclairent autant. Quelle somme économise-t-on sur un mois de 30 jours ?`, answer: { value: 3456, unit: 'F' },
        solution: md`Économie de puissance : $5 \times (60 - 12) = 240$ W, soit $240 \times 4 = 960$ Wh $= 0{,}96$ kWh par jour.

Sur 30 jours : $0{,}96 \times 30 \times 120 = 3\,456$ F.` },
    ],
  },
  {
    id: 'bfem-pc-solution-bissap',
    ...nouveau(),
    title: 'Concentration d’un jus de bissap sucré',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 2, duration: 22,
    refs: ['pc-3e:C1'],
    statement: md`Pour préparer 2 L de jus de bissap, Awa dissout 300 g de sucre (saccharose, de formule $C_{12}H_{22}O_{11}$) dans l’infusion de fleurs d’oseille. On admet que le volume de la solution reste égal à 2 L.

Masses molaires atomiques : $M(C) = 12$ g/mol ; $M(H) = 1$ g/mol ; $M(O) = 16$ g/mol.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer la concentration massique du jus en sucre.`, answer: { value: 150, unit: 'g/L' },
        solution: md`$C_m = \dfrac{m}{V} = \dfrac{300}{2} = 150$ g/L.` },
      { id: '2', points: 1, text: md`Calculer la masse molaire du saccharose.`, answer: { value: 342, unit: 'g/mol' },
        solution: md`$M = 12 \times 12 + 22 \times 1 + 11 \times 16 = 144 + 22 + 176 = 342$ g/mol.` },
      { id: '3', points: 1, text: md`En déduire la concentration molaire du jus en sucre (au centième).`, answer: { value: 0.44, unit: 'mol/L', tolerance: 0.005 },
        solution: md`$C = \dfrac{C_m}{M} = \dfrac{150}{342} \approx 0{,}44$ mol/L.` },
      { id: '4', points: 1, text: md`Le jus est trop sucré : Awa ajoute 1 L d’eau. Calculer la nouvelle concentration massique.`, answer: { value: 100, unit: 'g/L' },
        solution: md`La masse de sucre ne change pas lors d’une dilution : $C_m' = \dfrac{300}{2 + 1} = 100$ g/L.` },
      { id: '5', points: 1, text: md`Quel volume d’eau aurait-il fallu ajouter aux 2 L de départ pour obtenir 60 g/L ?`, answer: { value: 3, unit: 'L' },
        solution: md`Volume final : $V = \dfrac{300}{60} = 5$ L. Il faut donc ajouter $5 - 2 = 3$ L d’eau.` },
    ],
  },
  {
    id: 'bfem-pc-hydrocarbures-butane',
    ...reprise('Reprise de la page Examens : combustion du gaz d’une bonbonne ajoutée.'),
    title: 'Le butane de la bonbonne de gaz',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 2, duration: 22,
    refs: ['pc-3e:C4'],
    statement: md`Un alcane gazeux a une densité par rapport à l’air $d = 2$. On rappelle que $M = 29\,d$ (en g/mol) et qu’un alcane a pour formule générale $C_nH_{2n+2}$.

Masses molaires : $M(C) = 12$ g/mol ; $M(H) = 1$ g/mol ; $M(CO_2) = 44$ g/mol.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer la masse molaire de cet alcane.`, answer: { value: 58, unit: 'g/mol' },
        solution: md`$M = 29 \times 2 = 58$ g/mol.` },
      { id: '2', points: 1, text: md`Déterminer $n$ et la formule brute de l’alcane.`, answer: { value: 4, label: 'n' },
        solution: md`$M = 12n + 2n + 2 = 14n + 2 = 58$, donc $n = 4$ : c’est le butane $C_4H_{10}$.` },
      { id: '3', points: 1.5, text: md`Écrire les formules semi-développées des deux isomères de cette formule brute et les nommer.`,
        solution: md`- $CH_3-CH_2-CH_2-CH_3$ : butane ;
- $CH_3-CH(CH_3)-CH_3$ : méthylpropane.` },
      { id: '4', points: 0.75, text: md`Écrire l’équation-bilan de la combustion complète du butane.`,
        solution: md`$2\,C_4H_{10} + 13\,O_2 \longrightarrow 8\,CO_2 + 10\,H_2O$` },
      { id: '5', points: 0.75, text: md`Une bonbonne contient 6 kg de butane. Quelle masse de dioxyde de carbone sa combustion complète rejette-t-elle ? (en kg, au dixième)`, answer: { value: 18.2, unit: 'kg', tolerance: 0.05 },
        solution: md`$n(C_4H_{10}) = \dfrac{6\,000}{58} \approx 103{,}4$ mol. D’après l’équation, 1 mol de butane donne 4 mol de $CO_2$ : $n(CO_2) \approx 413{,}8$ mol.

$m(CO_2) = 413{,}8 \times 44 \approx 18\,207$ g $\approx 18{,}2$ kg.` },
    ],
  },
  {
    id: 'bfem-pc-travail-puissance',
    ...nouveau(),
    title: 'Charger des sacs de riz au port',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 1, duration: 22,
    refs: ['pc-3e:P3', 'pc-3e:P4'],
    statement: md`Au port de Dakar, un docker soulève un sac de riz de 50 kg du sol jusqu’au plateau d’un camion situé à 1,2 m de hauteur. Il met 2 s. On prendra $g = 10$ N/kg.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer le poids du sac.`, answer: { value: 500, unit: 'N' },
        solution: md`$P = m \times g = 50 \times 10 = 500$ N.` },
      { id: '2', points: 1, text: md`Représenter le poids du sac (échelle : 1 cm pour 100 N) et donner ses caractéristiques.`,
        solution: md`Point d’application : centre de gravité du sac ; direction : verticale ; sens : vers le bas ; intensité : 500 N (flèche de 5 cm).` },
      { id: '3', points: 1.5, text: md`Le docker exerce une force verticale d’intensité égale au poids. Calculer le travail de cette force pendant la montée.`, answer: { value: 600, unit: 'J' },
        solution: md`La force et le déplacement ont même direction et même sens : $W = F \times h = 500 \times 1{,}2 = 600$ J. (Le travail du poids, lui, est résistant : $-600$ J.)` },
      { id: '4', points: 1, text: md`Calculer la puissance moyenne développée par le docker.`, answer: { value: 300, unit: 'W' },
        solution: md`$\mathcal{P} = \dfrac{W}{t} = \dfrac{600}{2} = 300$ W.` },
      { id: '5', points: 0.5, text: md`Il charge 120 sacs en une heure. Quel travail minimal fournit-il, en kJ ?`, answer: { value: 72, unit: 'kJ' },
        solution: md`$120 \times 600 = 72\,000$ J $= 72$ kJ (sans compter l’énergie dépensée pour se déplacer et redescendre).` },
    ],
  },
];
