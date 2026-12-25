// Exercices de SVT des sujets blancs du BAC S1 (n° 1 à 3) et S2 (n° 1 à 4).
// S1 : connaissances 4 points, exercices de 8 et 6 points. S2 : connaissances 5 points, exercices de 6 et 7 points.
// Les 2 points de communication sont ajoutés par la page. Les données des documents sont simplifiées.
import { bac, md, nombre, ouverte, S1S2 } from './commun.js';
import { ellipse, figure, graphe, pedigree, schema } from './figures.js';

const { exp } = Math;
const s1 = bac('svt', ['S1']);
const s2 = bac('svt', ['S2']);
const s12 = bac('svt', S1S2);
const refs = (codesS1, codesS2) => [...codesS1.map((c) => `svt-tle-s1:${c}`), ...codesS2.map((c) => `svt-tle-s2:${c}`)];
const EXPOSE = 'Ton exposé comprendra une introduction, un développement et une conclusion.';

// ---------- Figures ----------
const tissuNodal = figure('Schéma du cœur : deux oreillettes en haut, deux ventricules en bas ; nœud sinusal dans l’oreillette droite, nœud septal entre oreillettes et ventricules, faisceau de His dans la cloison, réseau de Purkinje dans les ventricules', 440, 300, [
  ['d', 'M110 60 Q60 60 60 110 Q60 150 90 158 Q80 230 175 285 Q275 235 262 158 Q290 150 290 110 Q290 60 240 60 Z', 'zone-d'],
  ['l', 175, 62, 175, 235, 'trait'], ['l', 88, 156, 262, 156, 'trait'],
  ['c', 90, 88, 8, 'plein-b'], ['c', 166, 146, 8, 'plein-a'],
  ['p', [[170, 152], [175, 170], [175, 205]], 'a'], ['p', [[175, 205], [150, 235], [118, 215], [104, 185]], 'a'], ['p', [[175, 205], [200, 235], [235, 212], [248, 185]], 'a'],
  ['t', 118, 122, 'oreillette droite', 'middle', 'petit'], ['t', 230, 90, 'oreillette gauche', 'middle', 'petit'], ['t', 134, 177, 'ventricule', 'middle', 'petit'], ['t', 134, 191, 'droit', 'middle', 'petit'], ['t', 215, 173, 'ventricule', 'middle', 'petit'], ['t', 215, 187, 'gauche', 'middle', 'petit'],
  ['l', 98, 84, 316, 36, 'fin'], ['t', 320, 40, 'nœud sinusal', 'start', 'petit'], ['l', 174, 144, 316, 78, 'fin'], ['t', 320, 82, 'nœud septal', 'start', 'petit'],
  ['l', 177, 195, 316, 196, 'fin'], ['t', 320, 200, 'faisceau de His', 'start', 'petit'], ['l', 214, 226, 316, 246, 'fin'], ['t', 320, 250, 'réseau de Purkinje', 'start', 'petit'],
], 'Le cœur est vu de face : l’oreillette droite est à gauche du schéma.');

const sarcomeres = (() => {
  const un = (y, demi, nom) => {
    const c = 220; const el = [['l', c - demi, y - 34, c - demi, y + 34, 'b'], ['l', c + demi, y - 34, c + demi, y + 34, 'b']];
    for (const dy of [-24, 0, 24]) el.push(['l', c - demi, y + dy, c - demi + 88, y + dy, 'a'], ['l', c + demi, y + dy, c + demi - 88, y + dy, 'a']);
    for (const dy of [-12, 12]) el.push(['r', c - 62, y + dy - 3, 124, 6, 'plein-c']);
    el.push(['t', 12, y - 40, nom, 'start', 'fort']);
    return el;
  };
  return figure('Un sarcomère au repos, puis contracté : les stries Z se rapprochent, les filaments d’actine glissent entre les filaments de myosine sans changer de longueur', 440, 250, [
    ...un(70, 130, 'au repos'), ...un(180, 98, 'contracté'),
    ['t', 108, 22, 'strie Z', 'middle', 'petit'], ['t', 350, 22, 'strie Z', 'middle', 'petit'], ['t', 130, 118, 'actine', 'middle', 'petit'], ['t', 220, 118, 'myosine', 'middle', 'petit'],
    ['l', 220, 107, 220, 86, 'fin'], ['l', 130, 107, 130, 95, 'fin'],
  ], 'Traits bleus : actine. Barres vertes : myosine. Traits rouges : stries Z, qui limitent le sarcomère.');
})();

const sacEmbryonnaire = figure('Sac embryonnaire mûr : trois antipodes en haut, deux noyaux polaires au centre, oosphère entourée de deux synergides en bas, près du micropyle', 400, 290, [
  ['d', ellipse(150, 145, 70, 125), 'zone-b'],
  ...[[118, 55], [150, 42], [182, 55]].flatMap(([x, y]) => [['c', x, y, 13, 'zone-c'], ['c', x, y, 4, 'plein']]),
  ['c', 143, 140, 6, 'plein-a'], ['c', 159, 146, 6, 'plein-a'],
  ['c', 150, 226, 18, 'zone-d'], ['c', 150, 226, 5, 'plein'], ...[[115, 222], [185, 222]].flatMap(([x, y]) => [['c', x, y, 13, 'zone-a'], ['c', x, y, 4, 'plein']]),
  ['l', 196, 55, 256, 50, 'fin'], ['t', 262, 54, '3 antipodes (n)', 'start', 'petit'], ['l', 166, 145, 256, 140, 'fin'], ['t', 262, 144, '2 noyaux polaires (n)', 'start', 'petit'],
  ['l', 198, 218, 256, 205, 'fin'], ['t', 262, 209, '2 synergides (n)', 'start', 'petit'], ['l', 166, 234, 256, 246, 'fin'], ['t', 262, 250, 'oosphère (n)', 'start', 'petit'],
  ['t', 150, 286, 'micropyle', 'middle', 'petit'],
], 'Sept cellules et huit noyaux haploïdes, tous issus de la même mégaspore.');

const hormonesCycle = graphe('Œstradiol, progestérone et LH au cours d’un cycle de 28 jours : pic d’œstradiol au 12e jour, pic de LH au 13e jour, progestérone maximale vers le 21e jour', {
  x: { min: 0, max: 28, pas: 7, nom: 'jours du cycle' }, y: { min: 0, max: 120, pas: 20, nom: 'taux (unités arbitraires)' }, h: 300,
  series: [
    { f: (t) => 10 + 75 * exp(-(((t - 12) / 2.4) ** 2)) + 40 * exp(-(((t - 21) / 4) ** 2)), style: 'a', nom: 'œstradiol', nomAu: 28, dx: -8, dy: -4 },
    { f: (t) => 4 + 82 * exp(-(((t - 21) / 3.6) ** 2)), style: 'c', nom: 'progestérone', nomAu: 62, dx: 46, dy: -12 },
    { f: (t) => 8 + 100 * exp(-(((t - 13) / 0.9) ** 2)), style: 'b', nom: 'LH', nomAu: 37, dx: -8, dy: 0 },
  ],
  reperes: [{ x: 14, nom: 'ovulation' }],
});

const potentiels = graphe('Potentiel de membrane du neurone N : dépolarisation de 8 mV après une stimulation de X, hyperpolarisation de 6 mV après Y, potentiel d’action après deux stimulations rapprochées de X, faible dépolarisation après X et Y ensemble', {
  x: { min: 0, max: 120, pas: 10, nom: 'temps', etiquettes: [[10, 'X'], [40, 'Y'], [70, 'X puis X'], [100, 'X et Y']] }, y: { min: -90, max: 40, pas: 10, nom: 'potentiel (mV)' }, h: 330,
  series: [{ pts: [[0, -70], [10, -70], [13, -64], [15, -62], [19, -66], [25, -69], [30, -70], [40, -70], [43, -75], [45, -76], [49, -73], [55, -70.5], [60, -70], [68, -70], [71, -63], [73, -62], [74, -61], [76, -55], [77, 10], [77.8, 30], [79, 0], [80.5, -60], [82, -78], [86, -74], [92, -70], [100, -70], [103, -68.5], [105, -68], [109, -69], [115, -70], [120, -70]], style: 'a' }],
  reperes: [{ y: -55, nom: 'seuil' }],
  legende: 'Document 1 : potentiel de membrane enregistré au départ de l’axone du neurone N.',
});

const gel = (() => {
  const pistes = [['II1', [1350]], ['II3', [1350, 1150]], ['II4', [1350, 1150]], ['fœtus', [1350, 1150]]];
  const y = (t) => (t === 1350 ? 92 : 138);
  return figure('Électrophorèse : II1 a une seule bande de 1 350 paires de bases ; II3, II4 et le fœtus ont deux bandes, 1 350 et 1 150', 400, 200, [
    ['r', 90, 40, 240, 130, 'plein-gris'],
    ...pistes.flatMap(([nom, bandes], i) => [['t', 125 + i * 58, 30, nom, 'middle', 'fort'], ['r', 105 + i * 58, 50, 40, 7, 'symbole'], ...bandes.map((b) => ['r', 105 + i * 58, y(b), 40, 9, 'plein-a'])]),
    ['t', 82, 101, '1 350', 'end', 'petit'], ['t', 82, 147, '1 150', 'end', 'petit'], ['t', 82, 57, 'dépôts', 'end', 'petit'],
    ['l', 350, 50, 350, 165, 'fleche'], ['t', 360, 112, 'sens', 'start', 'petit'],
  ], 'Document 2 : fragments d’ADN du gène de la β-globine, taille en paires de bases.');
})();

const boucleGlycemie = schema('Boucle de régulation : une hausse de la glycémie fait sécréter l’insuline par les cellules β, qui agit sur le foie, les muscles et le tissu adipeux et fait baisser la glycémie ; une baisse fait sécréter le glucagon par les cellules α, qui agit sur le foie et fait monter la glycémie', {
  w: 460, h: 270,
  boites: {
    H: [100, 32, 150, 34, 'glycémie trop haute', 'zone-d'], B: [360, 32, 170, 40, ['cellules β', 'sécrètent l’insuline'], 'zone-a'], S: [360, 118, 170, 46, ['foie, muscles, graisse', 'stockent le glucose'], 'zone-c'],
    N: [100, 135, 150, 34, 'environ 1 g/L', 'zone-b'], G: [360, 235, 170, 40, ['cellules α', 'sécrètent le glucagon'], 'zone-a'], F: [360, 178, 170, 40, ['foie', 'libère du glucose'], 'zone-c'], L: [100, 235, 150, 34, 'glycémie trop basse', 'zone-d'],
  },
  fleches: [['H', 'B'], ['B', 'S', '', {}], ['S', 'N', 'baisse', { dy: -10 }], ['L', 'G'], ['G', 'F'], ['F', 'N', 'hausse', { dy: 18 }]],
});

export const BAC_SVT_SUJETS = [
  // ==================== Exercices communs S1 et S2 (6 points) ====================
  s12('genes-lies-mais', 'Deux caractères du grain de maïs', refs(['L18'], ['L28']), {
    duree: 35,
    statement: md`On croise deux lignées pures de maïs : l’une à grains colorés et pleins, l’autre à grains incolores et ridés. Tous les grains de la F1 sont colorés et pleins.

On croise ensuite des plants F1 avec la lignée à grains incolores et ridés. On obtient 2 000 grains :

| Phénotype | coloré, plein | incolore, ridé | coloré, ridé | incolore, plein |
|---|---|---|---|---|
| Nombre | 966 | 964 | 34 | 36 |

Symboles : couleur $(C, c)$ ; forme $(R, r)$.`,
    questions: [
      ouverte('1', 1, md`Que montrent les résultats de la F1 ?`,
        md`La F1 est homogène : c’est la première loi de Mendel, les parents sont bien de race pure. Tous les grains sont colorés et pleins : l’allèle « coloré » $C$ **domine** l’allèle « incolore » $c$, et l’allèle « plein » $R$ **domine** l’allèle « ridé » $r$.`),
      ouverte('2', 0.5, md`Comment appelle-t-on le deuxième croisement ? Quel est son intérêt ?`,
        md`C’est un **croisement-test** (test-cross) : l’un des parents est double récessif. Il ne produit que des gamètes $c\,r$ : les phénotypes des descendants indiquent directement les gamètes de la F1 et leurs proportions.`),
      nombre('3', 1, md`Calcule le pourcentage de phénotypes recombinés.`, [3.5, '%'],
        md`Les phénotypes recombinés sont [coloré, ridé] et [incolore, plein] : $\dfrac{34 + 36}{2\,000} = 3{,}5$ %.`),
      ouverte('4', 1.5, md`Les deux gènes sont-ils indépendants ou liés ? Explique l’origine des phénotypes recombinés.`,
        md`Avec deux gènes indépendants, on aurait 25 % de chaque phénotype. Ici, les phénotypes parentaux représentent 96,5 % des grains : les deux gènes sont **liés**, c’est-à-dire portés par la même paire de chromosomes.

La liaison n’est pas totale. Pendant la prophase I de la méiose, un **crossing-over** se produit parfois entre les deux gènes : deux chromatides homologues échangent des segments, ce qui donne des gamètes recombinés $C\,r$ et $c\,R$.`),
      ouverte('5', 1, md`Écris les génotypes des deux parents du croisement-test, puis dresse le tableau de ce croisement.`,
        md`F1 : $\dfrac{C\,R}{c\,r}$ ; testeur : $\dfrac{c\,r}{c\,r}$. Le testeur ne donne que des gamètes $c\,r$.

| Gamètes de la F1 | $C\,R$ (48,3 %) | $c\,r$ (48,2 %) | $C\,r$ (1,7 %) | $c\,R$ (1,8 %) |
|---|---|---|---|---|
| Génotype du grain | $\dfrac{C\,R}{c\,r}$ | $\dfrac{c\,r}{c\,r}$ | $\dfrac{C\,r}{c\,r}$ | $\dfrac{c\,R}{c\,r}$ |
| Phénotype | coloré, plein | incolore, ridé | coloré, ridé | incolore, plein |`),
      ouverte('6', 1, md`Un troisième gène $(W, w)$ est porté par le même chromosome. D’autres croisements-tests donnent 19,5 % de recombinés entre $R$ et $W$, et 23 % entre $C$ et $W$. Établis la carte des trois gènes.`,
        md`1 % de recombinaison correspond à 1 centimorgan (cM). Distances : 3,5 cM entre $C$ et $R$ ; 19,5 cM entre $R$ et $W$ ; 23 cM entre $C$ et $W$.

Comme $3{,}5 + 19{,}5 = 23$, le gène $R$ est situé **entre** $C$ et $W$.`,
        { figureCorrige: figure('Carte génétique : C, puis R à 3,5 cM, puis W à 19,5 cM de R', 400, 90, [
          ['l', 30, 45, 370, 45, 'trait'], ...[[70, 'C'], [109, 'R'], [326, 'W']].flatMap(([x, t]) => [['l', x, 36, x, 54, 'b'], ['t', x, 28, t, 'middle', 'fort']]),
          ['t', 89, 72, '3,5 cM', 'middle', 'petit'], ['t', 218, 72, '19,5 cM', 'middle', 'petit'],
        ]) }),
    ],
  }),

  s12('synapses-integration', 'Un neurone qui fait des sommes', refs(['L3', 'L4', 'L5', 'L7'], ['L3', 'L4', 'L5', 'L7']), {
    duree: 35,
    statement: md`Un neurone moteur $N$ reçoit les terminaisons de deux neurones, $X$ et $Y$. On stimule $X$ et $Y$ séparément, puis ensemble, et on enregistre le potentiel de membrane de $N$ (document 1).

[figure]

**Document 2.** On place la synapse entre $X$ et $N$ dans différentes conditions.

| Condition | Réponse de $N$ à la stimulation de $X$ |
|---|---|
| milieu normal | dépolarisation |
| milieu sans ions calcium | aucune réponse |
| injection d’ions calcium dans la terminaison de $X$, sans stimulation | dépolarisation |

**Document 3.** La toxine du bacille du tétanos pénètre dans la terminaison de $Y$ et empêche la libération de son neurotransmetteur.`,
    figure: potentiels,
    questions: [
      nombre('1', 0.5, md`Quelle est l’amplitude de la réponse de $N$ à une stimulation de $X$ ?`, [8, 'mV', 1],
        md`Le potentiel passe de $-70$ mV à $-62$ mV : la dépolarisation est de $8$ mV.`),
      ouverte('2', 1, md`Déduis du document 1 la nature des synapses de $X$ et de $Y$ avec $N$.`,
        md`La stimulation de $X$ **dépolarise** $N$ : c’est un potentiel postsynaptique excitateur (PPSE). La synapse entre $X$ et $N$ est **excitatrice**.

La stimulation de $Y$ **hyperpolarise** $N$ ($-76$ mV) : c’est un potentiel postsynaptique inhibiteur (PPSI). La synapse entre $Y$ et $N$ est **inhibitrice**.`),
      ouverte('3', 1.5, md`Explique les réponses de $N$ à deux stimulations rapprochées de $X$, puis à la stimulation simultanée de $X$ et de $Y$.`,
        md`Un seul PPSE n’atteint pas le seuil ($-55$ mV) : $N$ ne transmet rien. Deux stimulations rapprochées de $X$ s’additionnent : c’est la **sommation temporelle**. Le seuil est atteint et un **potentiel d’action** part dans l’axone.

Quand $X$ et $Y$ sont stimulés ensemble, le PPSE et le PPSI s’additionnent ($+8 - 6 = +2$ mV) : c’est la **sommation spatiale**. Le potentiel reste sous le seuil : pas de potentiel d’action. Le neurone $N$ **intègre** tous les messages qu’il reçoit.`),
      ouverte('4', 1.5, md`À partir du document 2 et de tes connaissances, décris les étapes de la transmission du message entre $X$ et $N$.`,
        md`Sans calcium, pas de réponse ; le calcium injecté suffit à provoquer la réponse : l’**entrée de calcium** dans la terminaison déclenche la transmission.

1. Le potentiel d’action arrive dans la terminaison de $X$.
2. Des ions calcium entrent dans la terminaison.
3. Les vésicules synaptiques libèrent le **neurotransmetteur** dans la fente (exocytose).
4. Le neurotransmetteur se fixe sur les récepteurs de la membrane de $N$ ; des canaux à sodium s’ouvrent : c’est le PPSE.
5. Le neurotransmetteur est détruit ou recapturé : la transmission s’arrête.`),
      ouverte('5', 1.5, md`Une personne atteinte du tétanos a des contractures musculaires très douloureuses. Explique-les à l’aide des documents 1 et 3.`,
        md`La toxine bloque la libération du neurotransmetteur de $Y$ : il n’y a plus de PPSI. Les messages excitateurs ne sont plus compensés : le seuil est atteint très souvent et le neurone moteur $N$ envoie sans arrêt des potentiels d’action au muscle.

Les muscles, y compris les muscles opposés, se contractent en même temps et sans repos : ce sont les **contractures**. La vaccination évite cette maladie.`),
    ],
  }),

  s12('drepanocytose-famille', 'La drépanocytose dans une famille', refs(['L19'], ['L29', 'L30']), {
    duree: 35,
    statement: md`La drépanocytose est une maladie héréditaire fréquente au Sénégal : l’hémoglobine anormale $S$ déforme les globules rouges. Le document 1 est l’arbre généalogique d’une famille. II3 et II4 attendent un enfant et demandent un diagnostic.

Le laboratoire coupe l’ADN avec une **enzyme de restriction**, qui reconnaît une séquence présente dans l’allèle normal $A$ et absente de l’allèle $S$. Les fragments sont séparés par électrophorèse (document 2, dans la question 3).`,
    figure: pedigree('Arbre généalogique : I1 et I2 non atteints ont trois enfants, II1 fille atteinte, II2 garçon non atteint, II3 fille non atteinte ; II3 et II4 non atteints attendent un enfant, III1', [
      [['I1', 'H', false, 110], ['I2', 'F', false, 230]],
      [['II1', 'F', true, 80], ['II2', 'H', false, 170], ['II3', 'F', false, 260], ['II4', 'H', false, 370]],
      [['III1 (fœtus)', 'H', false, 315]],
    ], [['I1', 'I2', ['II1', 'II2', 'II3']], ['II3', 'II4', ['III1 (fœtus)']]], { legende: 'Document 1. Cercle : femme ; carré : homme ; symbole plein : personne atteinte. L’état du fœtus n’est pas connu.' }),
    questions: [
      ouverte('1', 1, md`L’allèle responsable de la maladie est-il dominant ou récessif ? Justifie.`,
        md`I1 et I2 ne sont pas malades, mais leur fille II1 l’est. Ils portent donc l’allèle de la maladie sans qu’il s’exprime : il est **récessif**.`),
      ouverte('2', 1, md`Montre que le gène n’est pas porté par le chromosome X.`,
        md`Si le gène était sur X, la fille malade II1 aurait reçu un X portant $S$ de chacun de ses parents. Son père I1, qui n’a qu’un X, serait alors malade. Or il est sain : le gène est porté par un **autosome** (le chromosome 11).`),
      ouverte('3', 1, md`À l’aide du document 2, indique la taille du fragment qui correspond à chaque allèle. Explique la différence de taille.`,
        md`II1 est malade, donc homozygote $S//S$ : elle n’a que le fragment de **1 350** paires de bases, qui correspond à l’allèle $S$. Le fragment de **1 150** correspond à l’allèle $A$.

L’enzyme coupe l’allèle $A$ : le fragment est plus court. La mutation a supprimé le site de coupure dans l’allèle $S$ : le fragment reste plus long.`,
        { figure: gel }),
      nombre('4', 1, md`Donne les génotypes de II3 et de II4, puis calcule la probabilité que leur enfant soit malade.`, [0.25],
        md`Ils ont les deux fragments : ils sont hétérozygotes $A//S$. Chacun donne l’allèle $S$ à un gamète sur deux.

$p(S//S) = \dfrac12 \times \dfrac12 = \dfrac14 = 0{,}25$.`),
      ouverte('5', 1, md`Quel est le résultat du diagnostic pour le fœtus ?`,
        md`Il possède les fragments de 1 350 et de 1 150 : son génotype est $A//S$. Il **ne sera pas malade**, mais il pourra transmettre l’allèle $S$ à ses enfants.`),
      ouverte('6', 1, md`Pourquoi conseille-t-on aux futurs mariés de faire une électrophorèse de l’hémoglobine ?`,
        md`Une personne $A//S$ est en bonne santé et ignore souvent qu’elle porte l’allèle $S$. Le test permet aux futurs époux de **connaître leur génotype**. Si les deux sont $A//S$, chaque enfant a un risque sur quatre d’être malade : le couple peut décider en connaissance de cause, avec l’aide d’un médecin.`),
    ],
  }),

  s12('nerf-cortex', 'Du réflexe au mouvement volontaire', refs(['L1', 'L2', 'L3', 'L6'], ['L1', 'L2', 'L3', 'L6', 'L8', 'L9']), {
    duree: 35,
    statement: md`**Document 1.** On pose sur la patte d’une grenouille un papier trempé dans de l’acide dilué.

| État de la grenouille | Réaction |
|---|---|
| intacte | elle retire la patte et s’enfuit |
| encéphale détruit, moelle épinière intacte | elle retire la patte |
| moelle épinière détruite | aucune réaction |
| nerf sciatique de la patte anesthésié | aucune réaction de cette patte |

**Document 2.** On stimule un nerf moteur en deux points et on mesure le temps qui s’écoule avant la contraction du muscle.

| Point stimulé | Distance au muscle | Temps de latence |
|---|---|---|
| $S_1$ | 10 cm | 5,5 ms |
| $S_2$ | 4 cm | 3,0 ms |

**Document 3.** Après un accident vasculaire cérébral (AVC), un homme de 62 ans ne peut plus bouger volontairement la main gauche. L’examen montre une lésion du cortex droit. Le réflexe de retrait de la main gauche existe toujours.`,
    questions: [
      ouverte('1', 1.5, md`Exploite le document 1 pour préciser le rôle de l’encéphale, de la moelle épinière et du nerf sciatique.`,
        md`- Sans encéphale, la patte se retire encore : l’**encéphale n’est pas nécessaire au réflexe**. Il commande la fuite, qui a disparu.
- Sans moelle épinière, plus de réflexe : la **moelle est le centre nerveux** de ce réflexe.
- Nerf anesthésié, plus de réaction : le **nerf conduit** le message sensitif vers la moelle et le message moteur vers les muscles. Le nerf sciatique est un nerf mixte.`),
      nombre('2', 1, md`Calcule la vitesse de conduction du message dans le nerf moteur.`, [24, 'm/s'],
        md`La différence des temps ne dépend que du trajet entre $S_1$ et $S_2$ : $v = \dfrac{0{,}10 - 0{,}04}{(5{,}5 - 3{,}0) \times 10^{-3}} = \dfrac{0{,}06}{2{,}5 \times 10^{-3}} = 24$ m/s.`),
      nombre('3', 0.5, md`Pour une stimulation en $S_2$, quelle durée ne s’explique pas par le trajet dans le nerf (en ms, arrondie au dixième) ? À quoi correspond-elle ?`, [1.3, 'ms', 0.06],
        md`Trajet : $\dfrac{0{,}04}{24} \approx 1{,}7$ ms. Il reste $3{,}0 - 1{,}7 = 1{,}3$ ms : c’est le temps de la transmission à la **plaque motrice** et du début de la contraction.`),
      ouverte('4', 1.5, md`Explique la paralysie de l’homme du document 3 en décrivant le trajet de la commande volontaire.`,
        md`Le message moteur naît dans l’**aire motrice** du cortex. Il descend par les axones du faisceau pyramidal, **croise le plan médian** au niveau du bulbe rachidien, puis gagne la moelle épinière. Il est transmis par synapse au neurone moteur, dont l’axone atteint le muscle.

À cause de ce croisement, le cortex droit commande le côté gauche. La lésion du cortex droit supprime la commande volontaire de la main gauche.`),
      ouverte('5', 0.75, md`Pourquoi le réflexe de retrait existe-t-il toujours ?`,
        md`L’arc réflexe ne passe pas par le cortex : récepteur de la peau, neurone sensitif, moelle épinière, neurone moteur, muscle. Toutes ces structures sont intactes.`),
      ouverte('6', 0.75, md`Chez l’être humain, une fibre motrice entourée de myéline conduit le message à environ 100 m/s ; une fibre sans myéline, à 1 m/s. Explique cette différence.`,
        md`La gaine de myéline isole l’axone. Les potentiels d’action n’apparaissent qu’aux **nœuds de Ranvier** et sautent de l’un à l’autre : c’est la conduction **saltatoire**, beaucoup plus rapide que la conduction de proche en proche des fibres sans myéline.`),
    ],
  }),

  // ==================== BAC S2 : maîtrise des connaissances (5 points) ====================
  s2('connaissances-coeur', 'Maîtrise des connaissances : le cœur bat tout seul', ['L12', 'L13'], {
    duree: 60,
    statement: md`Un cœur de grenouille isolé, placé dans un liquide physiologique, continue de battre pendant plusieurs minutes. Ton camarade ne comprend pas : « Le cerveau ne le commande plus ! »

**Consigne.** Dans un exposé, explique l’origine des battements du cœur chez les mammifères et le rôle des nerfs. ${EXPOSE} Tu suivras l’ordre des questions. Un schéma du tissu nodal est attendu.`,
    questions: [
      ouverte('1', 1.25, md`Décris les étapes d’une révolution cardiaque.`,
        md`Au repos, le cœur bat environ 70 fois par minute. Une révolution cardiaque dure environ 0,8 s :

- **systole auriculaire** (0,1 s) : les oreillettes se contractent et finissent de remplir les ventricules ;
- **systole ventriculaire** (0,3 s) : les ventricules se contractent ; les valvules auriculo-ventriculaires se ferment, puis le sang est éjecté dans l’aorte et l’artère pulmonaire ;
- **diastole générale** (0,4 s) : tout le cœur est relâché et se remplit de sang.`),
      ouverte('2', 2.25, md`Localise le tissu nodal et explique son rôle dans l’automatisme cardiaque.`,
        md`Le cœur isolé bat : l’origine des battements est dans le cœur lui-même. C’est l’**automatisme cardiaque**. Il est dû au **tissu nodal**, un tissu musculaire particulier dont les cellules se dépolarisent spontanément.

- Le **nœud sinusal**, dans la paroi de l’oreillette droite, est le plus rapide : il impose son rythme. C’est le « chef d’orchestre ».
- La dépolarisation gagne les oreillettes, qui se contractent, puis atteint le **nœud septal**, où elle est ralentie : les ventricules se contractent donc après les oreillettes.
- Le **faisceau de His** et le **réseau de Purkinje** la distribuent très vite à tout le muscle des ventricules, qui se contractent ensemble.`,
        { figureCorrige: tissuNodal }),
      ouverte('3', 1.5, md`Montre que les nerfs modifient le rythme cardiaque sans le créer. Conclus.`,
        md`Le cœur reçoit deux types de nerfs du système nerveux végétatif :

- les nerfs **parasympathiques** (nerfs X ou pneumogastriques) libèrent l’acétylcholine : ils **ralentissent** le cœur ;
- les nerfs **sympathiques** libèrent la noradrénaline : ils **accélèrent** le cœur et renforcent ses contractions.

Au repos, l’action du parasympathique l’emporte. Pendant un effort, celle du sympathique domine.

**Conclusion :** le cœur crée lui-même ses battements grâce au tissu nodal ; les nerfs adaptent son rythme aux besoins de l’organisme.`),
    ],
  }),

  s2('connaissances-contraction', 'Maîtrise des connaissances : la contraction musculaire', ['L7', 'L10', 'L11'], {
    duree: 60,
    statement: md`Pendant un combat de lutte, les muscles des lutteurs se contractent avec force. Ta petite sœur te demande ce qui se passe à l’intérieur d’un muscle qui se contracte.

**Consigne.** Dans un exposé, décris la structure de la fibre musculaire squelettique, puis explique sa contraction à partir de l’arrivée du message nerveux. ${EXPOSE} Tu suivras l’ordre des questions. Le schéma d’un sarcomère au repos et contracté est attendu.`,
    questions: [
      ouverte('1', 1.5, md`Décris l’organisation d’une fibre musculaire, du muscle au sarcomère.`,
        md`Le muscle est formé de faisceaux de **fibres musculaires**, cellules géantes à plusieurs noyaux. Le cytoplasme de chaque fibre est rempli de **myofibrilles**, entourées d’un réticulum sarcoplasmique riche en ions calcium.

Chaque myofibrille est une suite de **sarcomères**, limités par deux stries Z. Un sarcomère contient des filaments fins d’**actine** (avec la troponine et la tropomyosine), fixés aux stries Z, et des filaments épais de **myosine**, au centre.`),
      ouverte('2', 1.25, md`Explique comment le message nerveux provoque la libération du calcium dans la fibre.`,
        md`Le potentiel d’action du neurone moteur arrive à la **plaque motrice**. L’**acétylcholine** est libérée et se fixe sur la membrane de la fibre musculaire, où naît un potentiel d’action musculaire.

Il se propage le long de la membrane et dans les tubules transverses. Le réticulum sarcoplasmique **libère alors ses ions calcium** dans le cytoplasme.`),
      ouverte('3', 1.75, md`Explique le raccourcissement du sarcomère.`,
        md`Le calcium se fixe sur la troponine : la tropomyosine se déplace et libère les sites de fixation de l’actine.

Les têtes de myosine s’attachent à l’actine, **pivotent** et tirent les filaments d’actine vers le centre du sarcomère. L’**ATP** permet ensuite aux têtes de se détacher ; son hydrolyse les remet en position. Le cycle recommence tant qu’il y a du calcium et de l’ATP.

Les filaments **glissent** les uns entre les autres sans changer de longueur : les stries Z se rapprochent et le sarcomère raccourcit.`,
        { figureCorrige: sarcomeres }),
      ouverte('4', 0.5, md`Comment le muscle se relâche-t-il ? Conclus.`,
        md`Quand le message nerveux s’arrête, le calcium est repompé dans le réticulum, avec dépense d’ATP. Les sites de l’actine sont de nouveau masqués : la fibre se relâche.

**Conclusion :** la contraction transforme l’énergie chimique de l’ATP en énergie mécanique.`),
    ],
  }),

  s2('connaissances-spermaphytes', 'Maîtrise des connaissances : de la fleur à la graine', ['L27'], {
    duree: 60,
    statement: md`Au pied d’un manguier en fleurs, un élève affirme que « l’arbre n’a pas de cellules reproductrices comme les animaux ».

**Consigne.** Montre qu’il se trompe : expose la formation des gamètes chez les plantes à fleurs, puis la fécondation et ses conséquences. ${EXPOSE} Tu suivras l’ordre des questions. Le schéma d’un sac embryonnaire mûr est attendu.`,
    questions: [
      ouverte('1', 1.5, md`Explique la formation du grain de pollen.`,
        md`Dans les sacs polliniques de l’anthère, chaque cellule mère diploïde ($2n$) subit une **méiose** : elle donne quatre **microspores** haploïdes ($n$).

Le noyau de chaque microspore se divise par mitose. Le **grain de pollen** mûr contient deux cellules : une grande **cellule végétative**, qui formera le tube pollinique, et une petite **cellule reproductrice**, qui donnera les deux gamètes mâles.`),
      ouverte('2', 1.5, md`Explique la formation du sac embryonnaire.`,
        md`Dans chaque ovule, une cellule mère diploïde subit une **méiose** : elle donne quatre mégaspores haploïdes ; trois dégénèrent.

Le noyau de la dernière se divise trois fois par **mitose** : on obtient huit noyaux répartis en sept cellules. C’est le **sac embryonnaire** : l’oosphère (gamète femelle) et deux synergides près du micropyle, trois antipodes à l’opposé, et une grande cellule centrale à deux noyaux polaires.`,
        { figureCorrige: sacEmbryonnaire }),
      ouverte('3', 2, md`Explique la double fécondation et ses conséquences. Conclus.`,
        md`Le grain de pollen déposé sur le stigmate germe : le **tube pollinique** traverse le style et conduit les deux gamètes mâles jusqu’au sac embryonnaire. La fécondation est **double** :

- un gamète mâle ($n$) et l’oosphère ($n$) donnent l’**œuf principal** ($2n$), futur embryon ;
- l’autre gamète mâle ($n$) et les deux noyaux polaires ($n + n$) donnent l’**œuf accessoire** ($3n$), futur albumen, qui nourrit l’embryon.

Ensuite, l’ovule devient la **graine** et l’ovaire devient le **fruit**.

**Conclusion :** les plantes à fleurs ont bien des gamètes ; elles se distinguent des animaux par la double fécondation.`),
    ],
  }),

  s2('connaissances-gametogenese', 'Maîtrise des connaissances : la gamétogenèse', ['L21', 'L22'], {
    duree: 60,
    statement: md`Un homme produit des spermatozoïdes par millions chaque jour, alors qu’une femme ne libère en général qu’un seul ovocyte par cycle.

**Consigne.** Dans un exposé, compare la formation des gamètes chez l’homme et chez la femme. ${EXPOSE} Tu suivras l’ordre des questions. Un tableau de comparaison est attendu.`,
    questions: [
      ouverte('1', 1.75, md`Décris les étapes de la spermatogenèse.`,
        md`Elle a lieu dans la paroi des **tubes séminifères** des testicules, de la puberté jusqu’à la fin de la vie. Elle dure environ 74 jours.

- **Multiplication** : les spermatogonies ($2n$) se divisent par mitose.
- **Accroissement** : elles grandissent et deviennent des spermatocytes I ($2n$).
- **Maturation** : la méiose donne deux spermatocytes II ($n$), puis quatre spermatides ($n$).
- **Différenciation** (spermiogenèse) : chaque spermatide devient un **spermatozoïde** : le noyau se condense, l’acrosome et le flagelle se forment, le cytoplasme est réduit.`),
      ouverte('2', 1.75, md`Décris les étapes de l’ovogenèse.`,
        md`Elle a lieu dans les follicules des **ovaires** et commence **avant la naissance**.

- **Multiplication** : les ovogonies ($2n$) se divisent chez le fœtus.
- **Accroissement** : elles deviennent des ovocytes I ($2n$), bloqués en prophase I de la méiose jusqu’à la puberté.
- **Maturation** : à partir de la puberté, à chaque cycle, un ovocyte I termine en général sa première division juste avant l’ovulation. Il donne un **ovocyte II** ($n$) et un petit premier globule polaire. L’ovocyte II est bloqué en métaphase II.`),
      ouverte('3', 1.5, md`Compare les deux phénomènes et montre que la fécondation achève l’ovogenèse. Conclus.`,
        md`| | Spermatogenèse | Ovogenèse |
|---|---|---|
| Début | puberté | vie fœtale |
| Déroulement | continu | par étapes, avec des arrêts |
| Résultat d’une méiose | 4 spermatozoïdes | 1 gamète et des globules polaires |
| Fin | très tard dans la vie | ménopause |
| Gamète | petit et mobile | gros, immobile, riche en réserves |

L’entrée du spermatozoïde débloque l’ovocyte II : il termine sa deuxième division et expulse le second globule polaire. Sans **fécondation**, il dégénère.

**Conclusion :** dans les deux cas, la méiose donne des cellules haploïdes ; la fécondation rétablit le nombre diploïde de chromosomes.`),
    ],
  }),

  // ==================== BAC S2 : compétences méthodologiques (7 points) ====================
  s2('vih-cooperation', 'Le VIH et les lymphocytes T4', ['L17', 'L18', 'L19', 'L20'], {
    duree: 75,
    statement: md`**Document 1.** Taux de lymphocytes T4 (LT4) d’une personne infectée par le VIH et non traitée. La charge virale est la quantité de virus dans le sang.

| Temps après l’infection | 0 | 6 semaines | 1 an | 5 ans | 9 ans | 11 ans |
|---|---|---|---|---|---|---|
| LT4 (par mm³ de sang) | 1 000 | 500 | 700 | 460 | 220 | 50 |
| Charge virale | nulle | très forte | faible | faible | moyenne | très forte |

**Document 2.** On cultive des lymphocytes en présence d’un antigène $A$ et on compte les plasmocytes qui sécrètent des anticorps anti-$A$.

| Culture | Plasmocytes anti-$A$ |
|---|---|
| 1 : lymphocytes B seuls | 20 |
| 2 : lymphocytes B + LT4 | 960 |
| 3 : lymphocytes B + LT4 infectés par le VIH | 45 |
| 4 : lymphocytes B + liquide prélevé dans une culture de LT4 activés | 900 |

**Document 3.** Une autre personne infectée prend chaque jour une association de médicaments antirétroviraux, qui bloquent la transcriptase inverse et la protéase du virus. En six mois, sa charge virale devient indétectable et ses LT4 passent de 300 à 550 par mm³. Quand elle arrête le traitement, la charge virale remonte en quelques semaines.`,
    questions: [
      ouverte('1', 1.5, md`Distingue les trois phases de l’infection à partir du document 1.`,
        md`- **Primo-infection** (premières semaines) : le virus se multiplie beaucoup, les LT4 chutent de 1 000 à 500.
- **Phase asymptomatique** (de 1 an à environ 9 ans) : la réponse immunitaire limite le virus, la charge virale est faible, mais les LT4 baissent lentement. La personne semble en bonne santé et peut transmettre le virus.
- **Phase de sida** (LT4 sous 200 par mm³) : la charge virale remonte fortement, le système immunitaire s’effondre.`),
      nombre('2', 0.5, md`Calcule la perte moyenne de LT4 par mm³ et par an entre la 1ʳᵉ et la 9ᵉ année.`, [60, 'LT4/mm³'],
        md`$\dfrac{700 - 220}{9 - 1} = 60$ LT4 par mm³ et par an.`),
      ouverte('3', 1.75, md`Exploite le document 2 pour montrer le rôle des LT4 et leur mode d’action.`,
        md`Cultures 1 et 2 : les lymphocytes B seuls donnent très peu de plasmocytes ; avec les LT4, 48 fois plus. Les **LT4 aident les lymphocytes B** : c’est la coopération cellulaire.

Cultures 2 et 4 : le liquide de culture des LT4 a presque le même effet que les cellules. Les LT4 agissent donc par des **substances solubles** qu’ils sécrètent : les **interleukines**. Elles stimulent la multiplication et la différenciation des lymphocytes B en plasmocytes.

Culture 3 : les LT4 infectés ne jouent presque plus ce rôle.`),
      ouverte('4', 1, md`Déduis-en pourquoi des maladies opportunistes apparaissent au stade du sida.`,
        md`Les interleukines des LT4 stimulent aussi les lymphocytes T8, qui deviennent cytotoxiques. Sans LT4, les deux réponses spécifiques, à médiation humorale et à médiation cellulaire, sont très affaiblies.

Des microbes normalement bien combattus se développent alors : tuberculose, candidoses, pneumonies, certains cancers. Ce sont les **maladies opportunistes**.`),
      ouverte('5', 1.25, md`Explique les résultats du document 3. Le traitement guérit-il la personne ?`,
        md`Sans transcriptase inverse, l’ARN du virus n’est pas copié en ADN : le virus ne peut plus infecter de nouveaux LT4. Sans protéase, les nouveaux virus ne sont pas infectieux. La charge virale s’effondre et les LT4 se reconstituent.

La charge virale remonte à l’arrêt : l’ADN du virus reste intégré dans des cellules réservoirs. Le traitement **ne guérit pas** ; il doit être pris toute la vie.`),
      ouverte('6', 1, md`Rédige une synthèse : pourquoi faut-il se faire dépister tôt ?`,
        md`Pendant des années, une personne infectée peut n’avoir aucun signe alors que ses LT4 diminuent et qu’elle peut transmettre le virus. Un dépistage précoce permet de commencer le traitement avant l’effondrement des LT4 : la personne reste en bonne santé. Avec une charge virale indétectable et un traitement bien suivi, elle ne transmet plus le virus par voie sexuelle.`),
    ],
  }),

  s2('diabetes-insuline', 'Deux malades, deux diabètes', ['L15', 'L16'], {
    duree: 75,
    statement: md`Trois adultes à jeun boivent la même quantité de glucose dissous dans l’eau : un témoin en bonne santé et deux malades, $A$ et $B$. On mesure leur glycémie (document 1) et leur taux d’insuline (document 2).

[figure]

**Document 2.** Taux d’insuline dans le sang (unités arbitraires).

| Temps (min) | 0 | 30 | 60 | 120 | 180 |
|---|---|---|---|---|---|
| Témoin | 10 | 70 | 50 | 18 | 10 |
| Malade $A$ | 1 | 1 | 2 | 1 | 1 |
| Malade $B$ | 22 | 45 | 75 | 85 | 60 |

**Document 3.** Observations complémentaires.

| | Malade $A$ | Malade $B$ |
|---|---|---|
| Cellules β des îlots de Langerhans | presque toutes détruites | présentes |
| Récepteurs de l’insuline sur les cellules musculaires | nombre normal | peu nombreux, peu efficaces |
| Glycémie après injection d’insuline | redevient normale | baisse peu |`,
    figure: graphe('Glycémie après absorption de glucose : le témoin monte à 1,5 g/L et revient à 0,9 en deux heures ; A part de 2 et monte à 3,4 ; B part de 1,4 et monte à 2,6', {
      x: { min: 0, max: 180, pas: 30, nom: 'temps (min)' }, y: { min: 0, max: 4, pas: 0.5, nom: 'glycémie (g/L)' }, h: 300,
      series: [
        { pts: [[0, 0.9], [30, 1.5], [60, 1.25], [90, 1.05], [120, 0.9], [180, 0.9]], style: 'c', nom: 'témoin' },
        { pts: [[0, 2], [30, 2.8], [60, 3.3], [90, 3.4], [120, 3.3], [180, 3]], style: 'b', nom: 'A' },
        { pts: [[0, 1.4], [30, 2.1], [60, 2.5], [90, 2.6], [120, 2.5], [180, 2.1]], style: 'a', nom: 'B' },
      ],
      legende: 'Document 1 : glycémie après l’absorption de glucose à t = 0.',
    }),
    questions: [
      ouverte('1', 1.25, md`Compare les trois courbes du document 1. Que montrent-elles ?`,
        md`Chez le témoin, la glycémie à jeun est de 0,9 g/L ; elle monte à 1,5 g/L, puis revient à sa valeur de départ en 2 heures : elle est **régulée**.

Chez $A$ et $B$, la glycémie à jeun dépasse 1,26 g/L (2 et 1,4 g/L). Après le glucose, elle monte beaucoup plus (3,4 et 2,6 g/L) et reste au-dessus de 2 g/L au bout de 2 heures : ils sont **diabétiques**.`),
      ouverte('2', 1.25, md`Exploite le document 2 en le reliant au document 1.`,
        md`Chez le témoin, le taux d’insuline augmente quand la glycémie monte et diminue quand elle redescend : l’insuline fait baisser la glycémie.

Chez $A$, l’insuline est presque absente, même quand la glycémie est très élevée. Chez $B$, l’insuline est abondante, plus que chez le témoin, mais la glycémie reste élevée : l’insuline agit mal.`),
      ouverte('3', 1.5, md`À l’aide du document 3, explique l’origine de chaque diabète.`,
        md`Malade $A$ : les **cellules β**, qui fabriquent l’insuline, sont détruites. L’insuline injectée agit normalement : il lui manque seulement l’hormone. C’est un diabète **insulinodépendant**, ou de type 1.

Malade $B$ : les cellules β fabriquent l’insuline, mais les **récepteurs** des cellules cibles sont rares et peu efficaces. C’est une résistance à l’insuline : un diabète **non insulinodépendant**, ou de type 2.`),
      ouverte('4', 2, md`Avec tes connaissances, explique la régulation de la glycémie chez une personne en bonne santé. Un schéma est attendu.`,
        md`La glycémie est maintenue autour de 1 g/L par deux hormones du pancréas :

- quand elle **augmente**, les cellules β sécrètent l’**insuline** : le foie et les muscles stockent le glucose sous forme de glycogène, le tissu adipeux le transforme en graisses, et les cellules en consomment davantage ;
- quand elle **diminue**, les cellules α sécrètent le **glucagon** : le foie dégrade son glycogène et libère du glucose.

Le pancréas détecte lui-même les écarts et les corrige : c’est un rétrocontrôle négatif, un exemple d’**homéostasie**.`,
        { figureCorrige: boucleGlycemie }),
      ouverte('5', 1, md`Propose un traitement adapté à chaque malade et un conseil de prévention.`,
        md`Malade $A$ : des **injections d’insuline** tous les jours et une surveillance de la glycémie.

Malade $B$ : une **alimentation équilibrée**, moins sucrée et moins grasse, de l’**activité physique** et, si nécessaire, des médicaments qui rendent les cellules plus sensibles à l’insuline.

Prévention : limiter les boissons sucrées, surveiller son poids, bouger chaque jour, faire contrôler sa glycémie.`),
    ],
  }),

  s2('hemorragie-pression', 'Après une hémorragie', ['L13', 'L14', 'L15'], {
    duree: 75,
    statement: md`Un accident de la route provoque une perte de sang. On cherche à comprendre comment l’organisme réagit. On prélève 15 % du sang de deux chiens endormis. Chez le chien 2, les nerfs issus des **barorécepteurs** (récepteurs sensibles à la pression, dans la paroi de l’aorte et des sinus carotidiens) ont été coupés avant.

[figure]

**Document 2.** Mesures chez le chien 1.

| | Avant | 1 min après l’hémorragie |
|---|---|---|
| Potentiels d’action par seconde dans les nerfs des barorécepteurs | 40 | 12 |
| Potentiels d’action par seconde dans les nerfs X | 20 | 5 |
| Potentiels d’action par seconde dans les nerfs sympathiques | 5 | 25 |
| Fréquence cardiaque (battements/min) | 90 | 150 |
| Diamètre des artérioles de la peau | normal | réduit |

**Document 3.** Les jours suivants, chez le chien 1.

| | Avant | 2 h après | 48 h après |
|---|---|---|---|
| Taux d’aldostérone et d’ADH | normal | très élevé | normal |
| Volume d’urine par heure | normal | très faible | normal |
| Volume du plasma (% de la normale) | 100 | 90 | 100 |`,
    figure: graphe('Pression artérielle moyenne après l’hémorragie : chez le chien 1 elle tombe de 100 à 60 puis remonte à 90 en deux minutes ; chez le chien 2 elle tombe à 50 et y reste', {
      x: { min: -1, max: 5, pas: 1, nom: 'temps (min)' }, y: { min: 0, max: 120, pas: 20, nom: 'pression (mm Hg)' }, h: 280,
      series: [
        { pts: [[-1, 100], [0, 100], [0.3, 70], [0.5, 60], [0.8, 66], [1.2, 78], [1.6, 86], [2, 90], [3, 92], [5, 92]], style: 'a', nom: 'chien 1' },
        { pts: [[-1, 100], [0, 100], [0.3, 68], [0.6, 54], [1, 50], [2, 50], [3, 51], [5, 52]], style: 'b', nom: 'chien 2' },
      ],
      legende: 'Document 1 : pression artérielle moyenne. L’hémorragie a lieu à t = 0.',
    }),
    questions: [
      ouverte('1', 1, md`Exploite le document 1. Quel est le rôle des barorécepteurs ?`,
        md`Chez le chien 1, la pression chute de 100 à 60 mm Hg, puis remonte à 90 en 2 minutes. Chez le chien 2, elle reste vers 50 mm Hg.

Les barorécepteurs et leurs nerfs sont donc **nécessaires à la correction rapide** de la pression : c’est une régulation nerveuse.`),
      ouverte('2', 1.5, md`Exploite le document 2 pour expliquer la remontée rapide de la pression chez le chien 1.`,
        md`La pression baisse : les barorécepteurs, moins étirés, envoient **moins** de messages au bulbe rachidien (40 puis 12 par seconde).

Le bulbe réduit l’activité des **nerfs X**, qui freinent le cœur, et augmente celle des **nerfs sympathiques**, qui l’accélèrent : la fréquence cardiaque passe de 90 à 150. Les nerfs sympathiques contractent aussi les artérioles (vasoconstriction).

Le débit cardiaque et la résistance des vaisseaux augmentent : la pression remonte.`),
      nombre('3', 0.5, md`Avant l’hémorragie, chaque battement éjecte 30 mL de sang. Calcule le débit cardiaque, en L/min.`, [2.7, 'L/min'],
        md`$90 \times 30 = 2\,700$ mL/min $= 2{,}7$ L/min.`),
      ouverte('4', 1.25, md`Exploite le document 3. Quel mécanisme prend le relais ?`,
        md`Deux heures après, les taux d’**aldostérone** et d’**ADH** sont très élevés et l’urine est très peu abondante. L’aldostérone fait réabsorber le sodium par le rein, l’ADH fait réabsorber l’eau : l’organisme **garde son eau**.

Le volume du plasma redevient normal en 48 heures. C’est une régulation **hormonale**, plus lente mais durable.`),
      ouverte('5', 1.75, md`Fais une synthèse des deux régulations sous forme d’un schéma commenté.`,
        md`La baisse de la pression déclenche deux réponses qui la font remonter : une réponse **nerveuse**, en quelques secondes, et une réponse **hormonale**, en quelques heures. L’effet s’oppose à la cause : c’est un **rétrocontrôle négatif**, qui maintient la pression autour de sa valeur normale (homéostasie).`,
        { figureCorrige: schema('Schéma : la baisse de pression agit par les barorécepteurs et le bulbe sur le cœur et les artérioles, et par les hormones sur le rein ; les deux voies font remonter la pression', {
          w: 460, h: 300,
          boites: {
            P: [230, 26, 180, 34, 'baisse de la pression', 'zone-d'], B: [110, 100, 180, 44, ['barorécepteurs, bulbe', 'réponse nerveuse'], 'zone-a'], R: [350, 100, 180, 44, ['aldostérone, ADH', 'réponse hormonale'], 'zone-a'],
            C: [110, 185, 180, 44, ['cœur plus rapide', 'artérioles contractées'], 'zone-c'], U: [350, 185, 180, 44, ['rein', 'garde l’eau et le sodium'], 'zone-c'], H: [230, 268, 180, 34, 'la pression remonte', 'zone-b'],
          },
          fleches: [['P', 'B', 'secondes', { dx: -36 }], ['P', 'R', 'heures', { dx: 32 }], ['B', 'C'], ['R', 'U'], ['C', 'H'], ['U', 'H']],
        }) }),
      ouverte('6', 1, md`On perfuse les blessés avec une solution de chlorure de sodium à 9 g/L, jamais avec de l’eau pure. Pourquoi ?`,
        md`Cette solution a la même pression osmotique que le plasma : elle est **isotonique**. Elle augmente le volume du sang sans abîmer les cellules.

L’eau pure diluerait le milieu intérieur : l’eau entrerait par osmose dans les globules rouges, qui gonfleraient et éclateraient (hémolyse).`),
    ],
  }),

  s2('grossesse-hormones', 'Grossesse, allaitement et contraception', ['L23', 'L24', 'L25', 'L26'], {
    duree: 75,
    statement: md`**Document 1.** Taux de deux hormones dans le sang d’une femme enceinte.

[figure]

**Document 2.** Expériences chez la femelle d’un mammifère dont la grossesse ressemble à celle de la femme.

| Expérience | Résultat |
|---|---|
| ablation des ovaires au début de la gestation | avortement |
| ablation des ovaires au début de la gestation, puis injections régulières d’œstrogènes et de progestérone | la gestation continue |
| ablation des ovaires au milieu de la gestation | la gestation continue |

**Document 3.** Mesures chez deux femmes non enceintes.

| | Sans pilule | Avec une pilule contenant un œstrogène et un progestatif |
|---|---|---|
| Maximum de LH pendant le cycle (UI/L) | 45 | 4 |
| Ovulation | oui | non |

**Document 4.** Après l’accouchement, chaque tétée est suivie d’une forte hausse du taux de prolactine et d’ocytocine. Si la mère n’allaite pas, le taux de prolactine redevient normal et la production de lait s’arrête en deux à trois semaines.`,
    figure: graphe('Taux d’HCG et de progestérone pendant la grossesse : l’HCG passe par un maximum vers la 10e semaine puis baisse ; la progestérone augmente jusqu’à l’accouchement', {
      x: { min: 0, max: 40, pas: 5, nom: 'semaines de grossesse' }, y: { min: 0, max: 100, pas: 20, nom: 'taux (unités arbitraires)' }, h: 280,
      series: [
        { pts: [[0, 0], [2, 1], [4, 10], [6, 45], [8, 82], [10, 95], [12, 80], [14, 52], [16, 34], [20, 20], [25, 15], [30, 14], [40, 12]], style: 'b', nom: 'HCG', nomAu: 5, dx: 26, dy: 0, ancre: 'start' },
        { pts: [[0, 6], [2, 12], [4, 14], [8, 14], [12, 20], [16, 30], [20, 42], [25, 56], [30, 70], [35, 84], [40, 92]], style: 'a', nom: 'progestérone', nomAu: 9, dx: -14 },
      ],
      legende: 'Document 1 : taux d’HCG et de progestérone pendant la grossesse.',
    }),
    questions: [
      ouverte('1', 1, md`D’où vient l’HCG ? Quel est son rôle ? Pourquoi sert-elle de base aux tests de grossesse ?`,
        md`L’HCG est sécrétée par l’embryon : par le trophoblaste, puis par le jeune placenta. Elle **maintient le corps jaune** en activité : il continue de produire la progestérone et les œstrogènes.

Elle n’existe que chez la femme enceinte et passe dans l’urine : sa présence prouve la grossesse dès les premières semaines.`),
      ouverte('2', 1.5, md`Exploite les documents 1 et 2 pour préciser l’origine des hormones ovariennes au cours de la grossesse.`,
        md`Sans ovaires au début, la gestation s’arrête ; les hormones injectées la rétablissent : au début, ce sont les **hormones des ovaires** (corps jaune) qui sont indispensables.

Au milieu de la gestation, l’ablation des ovaires n’a plus d’effet : un autre organe produit ces hormones, le **placenta**. Cela explique le document 1 : l’HCG baisse après la 10ᵉ semaine, le corps jaune régresse, mais la progestérone continue d’augmenter.`),
      ouverte('3', 1, md`Pourquoi une femme enceinte n’a-t-elle ni règles ni ovulation ?`,
        md`Le taux élevé de progestérone et d’œstrogènes maintient la muqueuse de l’utérus : elle n’est pas éliminée, il n’y a pas de règles.

Ces hormones exercent un **rétrocontrôle négatif** sur l’hypothalamus et l’hypophyse : FSH et LH restent basses, aucun follicule ne mûrit, il n’y a pas de pic de LH, donc pas d’ovulation.`),
      ouverte('4', 1.5, md`Exploite le document 3 pour expliquer l’action de la pilule.`,
        md`Sans pilule, le pic de LH (45 UI/L) déclenche l’ovulation. Avec la pilule, la LH reste à 4 UI/L et il n’y a pas d’ovulation.

Les hormones de synthèse freinent l’hypothalamus et l’hypophyse par **rétrocontrôle négatif**. La pilule rend aussi la glaire du col peu perméable aux spermatozoïdes et la muqueuse de l’utérus peu favorable à la nidation. Elle évite les grossesses, mais **ne protège pas des infections sexuellement transmissibles** : seul le préservatif le fait.`),
      ouverte('5', 1.5, md`Exploite le document 4 : explique comment l’allaitement entretient la production et la sortie du lait.`,
        md`La succion du mamelon envoie un message nerveux à l’hypothalamus. L’hypophyse libère alors :

- la **prolactine**, qui fait produire le lait par les cellules des glandes mammaires ;
- l’**ocytocine**, qui contracte les cellules autour des acini et fait sortir le lait.

C’est un **réflexe neuro-hormonal** : plus l’enfant tète, plus il y a de lait. Sans tétée, la prolactine baisse et la lactation s’arrête.`),
      ouverte('6', 0.5, md`Donne deux avantages de l’allaitement maternel exclusif pendant les six premiers mois.`,
        md`Le lait maternel est complet et adapté au bébé ; il lui apporte des **anticorps** de sa mère ; il est toujours propre et à la bonne température, ce qui limite les diarrhées ; il est gratuit. (Deux réponses suffisent.)`),
    ],
  }),

  // ==================== BAC S1 : maîtrise des connaissances (4 points) ====================
  s1('connaissances-pression', 'Maîtrise des connaissances : la pression artérielle', ['L10'], {
    duree: 35,
    statement: md`Au centre de santé, l’infirmière mesure la pression artérielle de ton oncle : « 12/8, c’est parfait ! »

**Consigne.** Dans un exposé, définis la pression artérielle, puis explique comment l’organisme la corrige quand elle devient trop élevée. ${EXPOSE} Tu suivras l’ordre des questions. Un schéma de la régulation nerveuse est attendu.`,
    questions: [
      ouverte('1', 1, md`Définis la pression artérielle et indique ses principaux facteurs.`,
        md`C’est la pression exercée par le sang sur la paroi des artères. « 12/8 » signifie : 12 cm Hg pendant la systole (pression maximale) et 8 cm Hg pendant la diastole (pression minimale).

Elle dépend du **débit cardiaque** (fréquence cardiaque × volume éjecté à chaque battement), de la **résistance des artérioles** (leur diamètre) et du **volume de sang**.`),
      ouverte('2', 2, md`Décris la régulation nerveuse rapide après une hausse de la pression.`,
        md`- **Détection** : les **barorécepteurs** des sinus carotidiens et de la crosse aortique sont étirés ; ils envoient plus de potentiels d’action par les nerfs de Hering et de Cyon.
- **Intégration** : le **bulbe rachidien** stimule le centre parasympathique et freine le centre sympathique.
- **Réponse** : les nerfs X ralentissent le cœur (acétylcholine) ; l’activité sympathique diminue, les artérioles se dilatent.

Le débit cardiaque et les résistances baissent : la pression revient à la normale.`,
        { figureCorrige: schema('Boucle nerveuse : hausse de pression, barorécepteurs, bulbe rachidien, cœur ralenti et artérioles dilatées, retour de la pression à la normale', {
          w: 460, h: 220,
          boites: {
            H: [90, 40, 150, 40, 'hausse de la pression', 'zone-d'], R: [350, 40, 190, 44, ['barorécepteurs', 'plus de messages'], 'zone-a'],
            B: [350, 120, 190, 44, ['bulbe rachidien', 'X activés, sympathique freiné'], 'zone-b'], E: [350, 195, 190, 40, ['cœur ralenti', 'artérioles dilatées'], 'zone-c'], N: [90, 195, 150, 40, ['pression', 'normale'], 'zone-b'],
          },
          fleches: [['H', 'R', 'étirement'], ['R', 'B'], ['B', 'E'], ['E', 'N', 'baisse']],
        }) }),
      ouverte('3', 1, md`Indique le rôle des hormones à plus long terme. Conclus.`,
        md`Quand la pression est trop élevée, les sécrétions de rénine, d’**aldostérone** et d’**ADH** diminuent : le rein élimine plus de sodium et d’eau, le volume de sang baisse. L’effet inverse se produit quand la pression est trop basse.

**Conclusion :** une régulation nerveuse rapide et une régulation hormonale durable maintiennent la pression autour d’une valeur normale. Une pression toujours trop élevée, l’hypertension, abîme le cœur, les reins et le cerveau : il faut limiter le sel et se faire contrôler.`),
    ],
  }),

  s1('connaissances-fecondation', 'Maîtrise des connaissances : du spermatozoïde à l’œuf', ['L15', 'L16'], {
    duree: 35,
    statement: md`Un seul spermatozoïde sur des millions féconde l’ovocyte.

**Consigne.** Dans un exposé, décris la formation des spermatozoïdes, puis les étapes de la fécondation. ${EXPOSE} Tu suivras l’ordre des questions. Le schéma d’un spermatozoïde est attendu.`,
    questions: [
      ouverte('1', 2, md`Décris la spermatogenèse et la structure du spermatozoïde.`,
        md`Elle se déroule dans la paroi des **tubes séminifères**, à partir de la puberté :

- **multiplication** des spermatogonies ($2n$) par mitose ;
- **accroissement** : elles deviennent des spermatocytes I ($2n$) ;
- **maturation** : la méiose donne deux spermatocytes II, puis quatre spermatides ($n$) ;
- **différenciation** des spermatides en spermatozoïdes.

Le spermatozoïde comprend une **tête** (noyau haploïde coiffé de l’acrosome), une **pièce intermédiaire** riche en mitochondries et un **flagelle**.`,
        { figureCorrige: figure('Spermatozoïde : tête avec acrosome et noyau, pièce intermédiaire avec mitochondries, flagelle', 440, 130, [
          ['d', ellipse(56, 62, 34, 22), 'zone-c'], ['d', 'M40 42.5 A34 22 0 0 0 40 81.5 A46 40 0 0 1 40 42.5 z', 'zone-d'], ['d', ellipse(62, 62, 19, 13), 'plein-a'],
          ['r', 90, 55, 60, 14, 'zone-b'], ...[98, 109, 120, 131, 142].map((x) => ['l', x, 56, x - 5, 68, 'b']), ['p', Array.from({ length: 41 }, (_, i) => [150 + i * 6.5, 62 + 7 * Math.sin(i / 3.2)]), 'trait'],
          ['l', 28, 55, 28, 26, 'fin'], ['t', 14, 20, 'acrosome', 'start', 'petit'], ['l', 64, 72, 64, 102, 'fin'], ['t', 64, 116, 'noyau (n)', 'middle', 'petit'],
          ['l', 120, 54, 120, 26, 'fin'], ['t', 100, 20, 'pièce intermédiaire (mitochondries)', 'start', 'petit'], ['t', 300, 100, 'flagelle', 'middle', 'petit'],
        ]) }),
      ouverte('2', 2, md`Décris les étapes de la fécondation. Conclus.`,
        md`Elle a lieu dans le tiers supérieur de la trompe :

1. **Rencontre** : les spermatozoïdes, rendus fécondants dans les voies génitales féminines (capacitation), entourent l’ovocyte II.
2. **Réaction acrosomique** : les enzymes de l’acrosome ouvrent un passage dans la zone pellucide.
3. **Fusion des membranes** : un seul spermatozoïde entre. Les granules corticaux de l’ovocyte rendent la zone pellucide infranchissable aux autres : c’est le blocage de la polyspermie.
4. **Activation** : l’ovocyte II termine sa méiose et expulse le second globule polaire.
5. **Caryogamie** : les pronucléus mâle et femelle se rapprochent et leurs chromosomes se réunissent.

**Conclusion :** la fécondation donne une cellule-œuf diploïde ($2n$), unique, à l’origine d’un nouvel individu.`),
    ],
  }),

  s1('connaissances-cycle', 'Maîtrise des connaissances : les cycles de la femme', ['L17'], {
    duree: 35,
    statement: md`Les règles reviennent en moyenne tous les 28 jours, mais les ovaires, l’utérus et le cerveau travaillent ensemble pendant tout le cycle.

**Consigne.** Dans un exposé, décris le cycle des ovaires et celui de l’utérus, puis explique leur commande hormonale. ${EXPOSE} Tu suivras l’ordre des questions. Les courbes des hormones sont attendues.`,
    questions: [
      ouverte('1', 1.5, md`Décris les événements qui se déroulent dans les ovaires et dans l’utérus au cours d’un cycle.`,
        md`- **Phase folliculaire** (jours 1 à 14) : un follicule mûrit et sécrète de plus en plus d’**œstradiol** ; après les règles, la muqueuse de l’utérus s’épaissit.
- **Ovulation** (vers le 14ᵉ jour) : le follicule mûr libère l’ovocyte II.
- **Phase lutéale** (jours 14 à 28) : le follicule devient le **corps jaune**, qui sécrète la **progestérone** et de l’œstradiol ; la muqueuse se creuse de glandes et de vaisseaux : elle est prête pour la nidation.

Sans fécondation, le corps jaune régresse, les hormones chutent et la muqueuse se détruit : ce sont les règles.`,
        { figureCorrige: hormonesCycle }),
      ouverte('2', 1.75, md`Explique la commande par l’hypothalamus et l’hypophyse, et les rétrocontrôles exercés par les ovaires.`,
        md`L’**hypothalamus** sécrète la GnRH de façon pulsatile. Elle stimule l’**hypophyse**, qui sécrète la **FSH** (croissance des follicules) et la **LH** (ovulation, formation du corps jaune).

Les ovaires agissent en retour :

- pendant presque tout le cycle, l’œstradiol à faible taux, puis la progestérone, **freinent** l’hypothalamus et l’hypophyse : rétrocontrôle **négatif** ;
- vers le 12ᵉ jour, l’œstradiol à taux élevé les **stimule** : rétrocontrôle **positif**. Il provoque le pic de LH, qui déclenche l’ovulation.`),
      ouverte('3', 0.75, md`Qu’est-ce qui change si l’ovocyte est fécondé ? Conclus.`,
        md`L’embryon sécrète l’HCG, qui maintient le corps jaune : la progestérone reste élevée, la muqueuse n’est pas détruite et les règles n’apparaissent pas.

**Conclusion :** les cycles de l’ovaire et de l’utérus sont synchronisés par des hormones, sous la commande du complexe hypothalamo-hypophysaire.`),
    ],
  }),

  // ==================== BAC S1 : compétences méthodologiques (8 points) ====================
  s1('reponse-cellulaire', 'Coopération entre lymphocytes', ['L12', 'L13', 'L14'], {
    duree: 50,
    statement: md`**Document 1.** Des souris ont été irradiées : leurs lymphocytes sont détruits. On leur injecte différents lymphocytes et des globules rouges de mouton (GRM), qui jouent le rôle d’antigène. Une semaine plus tard, on mesure les anticorps anti-GRM.

| Lot | Lymphocytes injectés | Anticorps anti-GRM |
|---|---|---|
| 1 | aucun | aucun |
| 2 | lymphocytes T | aucun |
| 3 | lymphocytes B | très peu |
| 4 | lymphocytes B et T | beaucoup |

**Document 2.** Dans une boîte de culture à deux compartiments séparés par une membrane qui laisse passer les molécules, mais pas les cellules, on place des lymphocytes B et l’antigène d’un côté, des lymphocytes T4 activés de l’autre. Les lymphocytes B se transforment en plasmocytes.

**Document 3.** Une souris de lignée $K$ a guéri d’une infection par un virus $V$. On met ses lymphocytes T8 en contact avec différentes cellules cibles.

| Cellules cibles | Cellules détruites |
|---|---|
| lignée $K$, non infectées | 2 % |
| lignée $K$, infectées par $V$ | 85 % |
| lignée $K$, infectées par un autre virus | 3 % |
| lignée $H$, infectées par $V$ | 3 % |

**Consigne.** À partir des documents et de tes connaissances, explique comment les lymphocytes coopèrent et comment ils éliminent un antigène.`,
    questions: [
      ouverte('1', 1.5, md`Exploite le document 1.`,
        md`Lot 1 : sans lymphocytes, pas d’anticorps. Lots 2 et 3 : les lymphocytes T seuls n’en produisent pas, les lymphocytes B seuls en produisent très peu. Lot 4 : ensemble, ils en produisent beaucoup.

La production d’anticorps contre les GRM demande une **coopération entre les lymphocytes B et les lymphocytes T**.`),
      ouverte('2', 1.5, md`Exploite le document 2.`,
        md`Les lymphocytes B deviennent des plasmocytes sans toucher les LT4. L’aide des LT4 passe donc par des **molécules solubles** qui traversent la membrane : les **interleukines**.

Elles stimulent la multiplication et la différenciation des lymphocytes B qui ont reconnu l’antigène.`),
      ouverte('3', 2, md`Exploite le document 3.`,
        md`Les cellules saines ne sont pas détruites : les LT8 n’attaquent que les cellules infectées. Avec un autre virus, pas de destruction : la réponse est **spécifique** de l’antigène $V$.

Avec la lignée $H$, infectée par le même virus, pas de destruction non plus : les LT8 ne reconnaissent l’antigène que s’il est présenté par les molécules du **CMH** de leur propre lignée. C’est une **double reconnaissance** : le soi (CMH) et le non-soi (peptide viral).`),
      ouverte('4', 2, md`Rédige la synthèse demandée par la consigne. Un schéma est attendu.`,
        md`Les macrophages présentent l’antigène aux **LT4**, qui s’activent et sécrètent des interleukines. Celles-ci stimulent :

- les **lymphocytes B**, qui deviennent des plasmocytes et libèrent des **anticorps** : ils neutralisent l’antigène circulant et facilitent la phagocytose (réponse à médiation humorale) ;
- les **LT8**, qui deviennent des lymphocytes T **cytotoxiques** : ils percent la membrane des cellules infectées avec la perforine et déclenchent leur mort (réponse à médiation cellulaire).

Des cellules mémoires rendent la réponse suivante plus rapide et plus forte.`,
        { figureCorrige: schema('Schéma de la coopération : le macrophage active le LT4, dont les interleukines stimulent les lymphocytes B, qui produisent des anticorps, et les LT8, qui détruisent les cellules infectées', {
          w: 460, h: 290,
          boites: {
            M: [230, 26, 200, 40, ['macrophage', 'présente l’antigène'], 'zone-b'], T: [230, 105, 150, 34, 'LT4 activé', 'zone-a'],
            B: [105, 180, 160, 34, 'lymphocytes B', 'zone-c'], C: [355, 180, 160, 34, 'LT8', 'zone-c'], P: [105, 258, 180, 42, ['plasmocytes', 'anticorps'], 'zone-d'], K: [355, 258, 190, 42, ['LT cytotoxiques', 'cellules infectées détruites'], 'zone-d'],
          },
          fleches: [['M', 'T'], ['T', 'B', 'interleukines', { dx: -52, dy: 0 }], ['T', 'C', 'interleukines', { dx: 52, dy: 0 }], ['B', 'P'], ['C', 'K']],
        }) }),
      ouverte('5', 1, md`Le VIH détruit les LT4. Quelles sont les conséquences sur les deux réponses étudiées ?`,
        md`Sans LT4, il n’y a plus d’interleukines : ni les lymphocytes B ni les LT8 ne sont assez stimulés. Les **deux réponses** s’effondrent et des maladies opportunistes apparaissent : c’est le sida.`),
    ],
  }),

  s1('energie-muscle', 'L’énergie du sprinteur et du marathonien', ['L8', 'L9'], {
    duree: 50,
    statement: md`**Document 1.** On place des myofibrilles isolées dans différents milieux.

| Milieu | Résultat |
|---|---|
| ATP + ions calcium | contraction |
| ATP, sans calcium | pas de contraction |
| calcium, sans ATP | pas de contraction |
| calcium + molécule voisine de l’ATP qui ne peut pas être hydrolysée | pas de contraction |

**Document 2.** On stimule trois muscles : le muscle 1 est normal ; dans le muscle 2, on a bloqué la glycolyse et la respiration ; dans le muscle 3, on a bloqué en plus l’utilisation de la phosphocréatine. Les taux sont donnés avant et après les contractions, pour 1 kg de muscle.

| | Muscle 1 | Muscle 2 | Muscle 3 |
|---|---|---|---|
| Durée des contractions | 3 min | 20 s | 2 s |
| ATP (mmol) | 6 puis 6 | 6 puis 1 | 6 puis 0 |
| Phosphocréatine (mmol) | 20 puis 18 | 20 puis 0 | 20 puis 20 |
| Glycogène (g) | 12 puis 9 | 12 puis 12 | 12 puis 12 |

**Document 3.** Part des voies qui fournissent l’ATP au muscle pendant un effort intense, selon sa durée.`,
    figure: graphe('Part de l’énergie fournie par chaque voie : la phosphocréatine domine les 10 premières secondes, la fermentation lactique autour d’une minute, la respiration au-delà de deux minutes', {
      x: { min: 0, max: 240, pas: 30, nom: 'durée de l’effort (s)' }, y: { min: 0, max: 100, pas: 20, nom: 'part de l’énergie (%)' }, h: 290,
      series: [
        { f: (t) => 90 * exp(-t / 18), style: 'a', nom: 'phosphocréatine', nomAu: 0, dx: 8, dy: 0, ancre: 'start' },
        { f: (t) => 100 - 90 * exp(-t / 18) - (5 + 90 * (1 - exp(-((t / 110) ** 1.6)))), a: 239, style: 'b', nom: 'fermentation lactique', nomAu: 14, dx: 4, dy: -8, ancre: 'start' },
        { f: (t) => 5 + 90 * (1 - exp(-((t / 110) ** 1.6))), style: 'c', nom: 'respiration', dy: 18 },
      ],
      legende: 'Document 3 : ordres de grandeur, pour un effort mené à son maximum pendant la durée indiquée.',
    }),
    questions: [
      ouverte('1', 1.75, md`Exploite le document 1 : quelles sont les conditions de la contraction ? Explique le rôle de chaque élément.`,
        md`Il faut **à la fois** du calcium et de l’ATP, et cet ATP doit être **hydrolysé**.

- Le **calcium** se fixe sur la troponine et libère les sites de l’actine : les têtes de myosine peuvent s’y attacher.
- L’hydrolyse de l’**ATP** fournit l’énergie du mouvement des têtes de myosine, qui font glisser l’actine vers le centre du sarcomère ; une nouvelle molécule d’ATP permet aux têtes de se détacher.`),
      ouverte('2', 2, md`Exploite le document 2 : montre que l’ATP est renouvelé et indique par quelles voies.`,
        md`Muscle 1 : l’ATP ne change pas alors que le muscle travaille : il est **renouvelé au fur et à mesure**. Le glycogène diminue : il fournit l’énergie.

Muscle 3 : sans aucune voie de renouvellement, l’ATP est épuisé en 2 s et la contraction s’arrête.

Muscle 2 : seule la **phosphocréatine** est utilisable. Elle renouvelle l’ATP pendant 20 s (phosphocréatine + ADP → créatine + ATP). Quand elle est épuisée, l’ATP chute et la contraction s’arrête.

Pour un effort plus long, il faut dégrader le glycogène par la **glycolyse** suivie de la **fermentation lactique** ou de la **respiration**.`),
      nombre('3', 0.75, md`Vérifie par un calcul la durée observée pour le muscle 3 : il consomme 3 mmol d’ATP par kilogramme et par seconde.`, [2, 's'],
        md`$\dfrac{6}{3} = 2$ s. La réserve d’ATP est minuscule : sans renouvellement, l’effort s’arrêterait aussitôt.`),
      ouverte('4', 1.5, md`Exploite le document 3.`,
        md`- Pendant les 10 premières secondes, la **phosphocréatine** fournit la plus grande part de l’énergie.
- Vers 30 à 60 s, c’est la **fermentation lactique** : rapide, sans dioxygène, mais elle produit de l’acide lactique et peu d’ATP par glucose.
- Au-delà de 2 minutes, la **respiration** domine : plus lente à se mettre en route, elle demande du dioxygène et produit beaucoup d’ATP.`),
      ouverte('5', 2, md`Synthèse : compare l’origine de l’énergie d’un coureur de 100 m (10 s) et celle d’un marathonien (plus de 2 h). Conclus sur leur entraînement.`,
        md`Le **sprinteur** dépend de l’ATP présent, de la phosphocréatine, puis du début de la fermentation lactique. Ses muscles sont riches en fibres rapides, puissantes mais vite fatiguées.

Le **marathonien** dépend de la **respiration** : ses muscles reçoivent beaucoup de dioxygène, contiennent de nombreuses mitochondries et utilisent le glycogène et les graisses. Ses fibres sont surtout lentes et résistantes.

Le premier s’entraîne par des efforts courts et intenses ; le second par des courses longues, qui développent le cœur, les capillaires et les mitochondries. Dans tous les cas, l’ATP est la **seule énergie directement utilisable** par le muscle.`),
    ],
  }),

  s1('pancreas-glycemie', 'Le pancréas et la glycémie', ['L11'], {
    duree: 50,
    statement: md`**Document 1.** On enlève le pancréas d’un chien, puis on lui en greffe un sous la peau, relié seulement par des vaisseaux sanguins. On retire enfin le greffon.

[figure]

**Document 2.** On fait circuler dans un pancréas isolé des solutions de plus en plus riches en glucose et on dose les hormones à la sortie.

| Glucose de la solution (g/L) | 0,5 | 1 | 2 |
|---|---|---|---|
| Insuline (unités arbitraires) | 5 | 20 | 100 |
| Glucagon (unités arbitraires) | 90 | 40 | 10 |

**Document 3.** On fait circuler du sang dans un foie isolé.

| Hormone ajoutée au sang | Glycogène du foie | Glucose à la sortie |
|---|---|---|
| insuline | augmente | diminue |
| glucagon | diminue | augmente |

**Consigne.** À partir des documents et de tes connaissances, explique comment le pancréas règle la glycémie.`,
    figure: graphe('Glycémie du chien : 1 g/L au départ, hausse jusqu’à 3 après l’ablation du pancréas, retour à 1 après la greffe, nouvelle hausse après le retrait du greffon', {
      x: { min: 0, max: 72, pas: 12, nom: 'temps (h)' }, y: { min: 0, max: 3.5, pas: 0.5, nom: 'glycémie (g/L)' }, h: 280,
      series: [{ pts: [[0, 1], [6, 1], [9, 1.5], [14, 2.3], [20, 2.8], [28, 3], [31, 2.4], [35, 1.6], [40, 1.1], [46, 1], [54, 1], [57, 1.5], [62, 2.2], [68, 2.7], [72, 2.9]], style: 'a' }],
      reperes: [{ x: 6, nom: 'ablation' }, { x: 28, nom: 'greffe' }, { x: 54, nom: 'retrait' }],
      legende: 'Document 1 : glycémie du chien au cours de l’expérience.',
    }),
    questions: [
      ouverte('1', 1.5, md`Exploite le document 1.`,
        md`Sans pancréas, la glycémie monte de 1 à 3 g/L : le pancréas **fait baisser la glycémie**. La greffe, sans aucune liaison nerveuse, la ramène à 1 g/L ; le retrait du greffon la fait remonter.

Le greffon n’est relié à l’organisme que par le sang : le pancréas agit donc par une **substance transportée par le sang**, une hormone.`),
      ouverte('2', 2, md`Exploite le document 2.`,
        md`Quand le glucose passe de 0,5 à 2 g/L, l’insuline augmente (de 5 à 100) et le glucagon diminue (de 90 à 10).

Le pancréas est isolé : il **détecte lui-même** la glycémie. Il répond à une hyperglycémie par l’**insuline** (cellules β des îlots de Langerhans) et à une hypoglycémie par le **glucagon** (cellules α). Les deux sécrétions varient en sens inverse.`),
      ouverte('3', 1.5, md`Exploite le document 3.`,
        md`L’**insuline** fait entrer le glucose dans le foie, qui le stocke sous forme de glycogène (glycogénogenèse) : elle est **hypoglycémiante**.

Le **glucagon** fait dégrader le glycogène en glucose, libéré dans le sang (glycogénolyse) : il est **hyperglycémiant**. Le foie est l’organe effecteur principal.`),
      ouverte('4', 2, md`Rédige la synthèse demandée par la consigne. Un schéma est attendu.`,
        md`Après un repas, la glycémie augmente : les cellules β sécrètent l’**insuline**, qui fait stocker le glucose par le foie, les muscles et le tissu adipeux. La glycémie baisse.

À jeun ou pendant un effort, elle diminue : les cellules α sécrètent le **glucagon**, qui fait libérer du glucose par le foie. La glycémie remonte.

Chaque hormone corrige l’écart qui l’a fait sécréter : ce **rétrocontrôle négatif** maintient la glycémie autour de 1 g/L.`,
        { figureCorrige: boucleGlycemie }),
      nombre('5', 1, md`Une personne a 5 L de sang et une glycémie de 1 g/L. Un repas apporte 75 g de glucose. Quelle serait sa glycémie, en g/L, si tout ce glucose restait dans le sang ? Conclus.`, [16, 'g/L'],
        md`Le sang contient $5 \times 1 = 5$ g de glucose. Après le repas : $\dfrac{5 + 75}{5} = 16$ g/L.

En réalité, la glycémie dépasse rarement 1,5 g/L chez une personne en bonne santé : le glucose est stocké très vite, grâce à l’insuline.`),
    ],
  }),
];
