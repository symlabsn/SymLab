// Exercices de SVT de 3e préparant le BFEM. Format et règles : docs/EXERCICES.md.
import { md, nouveau } from './commun.js';

export const BFEM_SVT = [
  {
    id: 'bfem-svt-quotient-respiratoire',
    ...nouveau(),
    title: 'Échanges respiratoires et énergie',
    subject: 'svt', level: '3e', exam: 'bfem', difficulty: 2, duration: 25,
    refs: ['svt-3e:L3', 'svt-3e:L4'],
    statement: md`Au repos, on mesure pendant 10 minutes les échanges gazeux respiratoires d’un élève : il consomme 2,5 L de dioxygène ($O_2$) et rejette 2,0 L de dioxyde de carbone ($CO_2$).

Le quotient respiratoire est $QR = \dfrac{\text{volume de } CO_2 \text{ rejeté}}{\text{volume de } O_2 \text{ consommé}}$.

Oxydation complète du glucose : $C_6H_{12}O_6 + 6\,O_2 \longrightarrow 6\,CO_2 + 6\,H_2O$.
Oxydation complète d’une graisse (la trioléine) : $C_{57}H_{104}O_6 + 80\,O_2 \longrightarrow 57\,CO_2 + 52\,H_2O$.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer le quotient respiratoire de l’élève.`, answer: { value: 0.8 },
        solution: md`$QR = \dfrac{2{,}0}{2{,}5} = 0{,}8$.` },
      { id: '2a', points: 0.5, text: md`Calculer le quotient respiratoire de l’oxydation du glucose.`, answer: { value: 1 },
        solution: md`À volume égal, les gaz contiennent autant de molécules : $QR = \dfrac{6}{6} = 1$.` },
      { id: '2b', points: 0.75, text: md`Calculer le quotient respiratoire de l’oxydation de la trioléine (au centième).`, answer: { value: 0.71, tolerance: 0.005 },
        solution: md`$QR = \dfrac{57}{80} \approx 0{,}71$.` },
      { id: '3', points: 1.25, text: md`Que peut-on dire des nutriments oxydés par cet élève au repos ?`,
        solution: md`Son QR (0,8) est compris entre celui des lipides (environ 0,7) et celui des glucides (1) : ses cellules oxydent un mélange de nutriments (glucides, lipides et un peu de protides), et non du glucose seul.` },
      { id: '4a', points: 0.75, text: md`La consommation d’un litre de dioxygène libère environ 20 kJ. Calculer l’énergie libérée en 10 minutes.`, answer: { value: 50, unit: 'kJ' },
        solution: md`$2{,}5 \times 20 = 50$ kJ.` },
      { id: '4b', points: 0.75, text: md`En déduire la dépense énergétique de l’élève sur 24 heures, s’il restait au repos.`, answer: { value: 7200, unit: 'kJ' },
        solution: md`24 h représentent $6 \times 24 = 144$ périodes de 10 minutes : $50 \times 144 = 7\,200$ kJ. C’est l’ordre de grandeur du métabolisme de base d’un adolescent.` },
    ],
  },
  {
    id: 'bfem-svt-groupes-sanguins',
    ...nouveau(),
    title: 'Groupes sanguins et transfusion',
    subject: 'svt', level: '3e', exam: 'bfem', difficulty: 2, duration: 25,
    refs: ['svt-3e:L9'],
    statement: md`Pour déterminer son groupe sanguin, Fatou dépose trois gouttes de son sang sur une plaque et ajoute à chacune un sérum test : anti-A, anti-B, puis anti-A + anti-B. On observe une agglutination (formation de petits amas) avec le sérum anti-A et avec le sérum anti-A + anti-B, mais pas avec le sérum anti-B.`,
    questions: [
      { id: '1', points: 1, text: md`Quel est le groupe sanguin de Fatou ? Justifier.`,
        solution: md`Ses hématies sont agglutinées par les anticorps anti-A : elles portent l’agglutinogène (antigène) A. Elles ne réagissent pas aux anti-B : pas d’agglutinogène B. Fatou est du **groupe A**.` },
      { id: '2', points: 1, text: md`Quelles agglutinines (anticorps) son plasma contient-il ?`,
        solution: md`Son plasma contient des agglutinines **anti-B**. Il ne peut pas contenir d’anti-A, qui agglutineraient ses propres hématies.` },
      { id: '3', points: 1.5, text: md`Son frère Ousmane est du groupe O. Ousmane peut-il donner son sang à Fatou ? Fatou peut-elle donner son sang à Ousmane ?`,
        solution: md`- Ousmane → Fatou : **oui**. Les hématies du groupe O ne portent ni A ni B ; les anti-B du plasma de Fatou ne les agglutinent pas.
- Fatou → Ousmane : **non**. Le plasma d’Ousmane contient des anti-A et des anti-B : les anti-A agglutineraient les hématies A reçues.` },
      { id: '4', points: 1.5, text: md`Expliquer pourquoi on dit que le groupe O est « donneur universel » et le groupe AB « receveur universel ».`,
        solution: md`Le receveur ne doit pas avoir d’anticorps contre les agglutinogènes des hématies reçues.

- Les hématies O ne portent aucun agglutinogène A ou B : aucun receveur ne les agglutine.
- Le plasma AB ne contient ni anti-A ni anti-B : il n’agglutine aucune hématie reçue.

En pratique, on transfuse de préférence du sang du même groupe (et du même rhésus).` },
    ],
  },
];
