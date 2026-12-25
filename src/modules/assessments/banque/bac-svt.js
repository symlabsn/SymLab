// Exercices de SVT de Terminale S1 et S2 préparant le BAC. Format et règles : docs/EXERCICES.md.
import { md, nouveau, S1S2 } from './commun.js';

export const BAC_SVT = [
  {
    id: 'bac-svt-dihybridisme-drosophile',
    ...nouveau(),
    title: 'Dihybridisme chez la drosophile',
    subject: 'svt', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 3, duration: 60,
    refs: ['svt-tle-s1:L18', 'svt-tle-s2:L28'],
    statement: md`On croise deux lignées pures de drosophiles : l’une à ailes longues et corps gris, l’autre à ailes vestigiales et corps ébène. Toutes les drosophiles de la première génération (F1) ont des ailes longues et un corps gris.

Le croisement de drosophiles F1 entre elles donne une génération F2 de 1 432 individus :
- 806 à ailes longues et corps gris ;
- 269 à ailes longues et corps ébène ;
- 270 à ailes vestigiales et corps gris ;
- 87 à ailes vestigiales et corps ébène.`,
    questions: [
      { id: '1', points: 1, text: md`Que montrent les résultats de la F1 ? Choisir des symboles pour les allèles.`,
        solution: md`La F1 est homogène (1re loi de Mendel) et présente les caractères « ailes longues » et « corps gris » : ces allèles sont **dominants**.

Symboles : $vg^+$ (longues) > $vg$ (vestigiales) ; $e^+$ (gris) > $e$ (ébène).` },
      { id: '2', points: 1.5, text: md`Calculer, en %, la proportion de drosophiles à ailes vestigiales et corps ébène en F2 (au dixième). Comparer les quatre proportions à des fractions simples.`, answer: { value: 6.1, unit: '%', tolerance: 0.05 },
        solution: md`$\dfrac{87}{1\,432} \approx 6{,}1\ \%$. Les quatre proportions (56,3 % ; 18,8 % ; 18,9 % ; 6,1 %) sont proches de $\dfrac{9}{16}$, $\dfrac{3}{16}$, $\dfrac{3}{16}$, $\dfrac{1}{16}$.` },
      { id: '3', points: 2, text: md`Interpréter ces résultats à l’aide d’un échiquier de croisement.`,
        solution: md`Les deux gènes sont **indépendants** (portés par des chromosomes différents). La F1 $(vg^+//vg \ ;\ e^+//e)$ produit quatre types de gamètes équiprobables ($\tfrac14$ chacun) : $vg^+ e^+$, $vg^+ e$, $vg\ e^+$, $vg\ e$.

L’échiquier 4 × 4 donne 16 combinaisons : 9 [longues, gris], 3 [longues, ébène], 3 [vestigiales, gris], 1 [vestigiales, ébène].` },
      { id: '4', points: 1, text: md`Calculer l’effectif théorique de drosophiles à ailes vestigiales et corps ébène attendu en F2.`, answer: { value: 89.5 },
        solution: md`$1\,432 \times \dfrac{1}{16} = 89{,}5$, proche des 87 observées.` },
      { id: '5', points: 1.5, text: md`On croise une drosophile F1 avec une drosophile à ailes vestigiales et corps ébène (croisement-test). Combien de drosophiles [vestigiales, ébène] attend-on sur 400 descendants ?`, answer: { value: 100 },
        solution: md`Le parent double récessif ne donne que des gamètes $vg\ e$ ; les quatre types de gamètes F1 donnent quatre phénotypes équiprobables (25 % chacun) : $400 \times \tfrac14 = 100$.` },
    ],
  },
];
