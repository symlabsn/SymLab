// Exercices de sciences physiques des sujets blancs n° 2 à 5 du BFEM.
// Format d'un sujet : contrôle de connaissances (8 points), chimie (6 points), physique (6 points).
import { bfem, choix, md, nombre, ouverte } from './commun.js';
import { figure, graphe } from './figures.js';

const ex = bfem('pc');
const CONSIGNE = md`Pour chaque question, une seule réponse est juste. Écris sur ta copie le numéro de la question et la réponse choisie.`;
const qcm = (n, refs, questions) => ex(`qcm-${n}`, `Contrôle de connaissances (série ${n})`, refs, { niveau: 1, duree: 20, statement: CONSIGNE, questions });

const montageDosage = figure('Montage de dosage : une burette graduée au-dessus d’un bécher posé sur un agitateur', 420, 290, [
  ['l', 120, 270, 120, 16, 'trait'], ['l', 90, 270, 245, 270, 'trait'], ['l', 120, 60, 182, 60, 'fin'],
  ['r', 182, 20, 16, 130, 'symbole'], ['r', 183, 48, 14, 101, 'zone-a'], ['l', 176, 158, 204, 158, 'trait'], ['p', [[186, 150], [188, 176], [192, 176], [194, 150]], 'fin'],
  ['l', 190, 182, 190, 190, 'tiret'],
  ['p', [[150, 196], [150, 252], [230, 252], [230, 196]], 'trait'], ['z', [[151, 216], [229, 216], [229, 251], [151, 251]], 'zone-b'], ['r', 146, 254, 90, 14, 'plein-gris'],
  ['l', 206, 84, 250, 84, 'fin'], ['t', 256, 88, 'soude (0,1 mol/L)', 'start', 'petit'], ['l', 206, 158, 250, 158, 'fin'], ['t', 256, 162, 'robinet', 'start', 'petit'],
  ['l', 226, 234, 250, 234, 'fin'], ['t', 256, 231, '20 mL d’acide', 'start', 'petit'], ['t', 256, 246, '+ quelques gouttes de BBT', 'start', 'petit'], ['t', 256, 266, 'agitateur', 'start', 'petit'],
], 'Le montage du dosage.');

const circuitOhm = figure('Circuit : générateur réglable, ampèremètre en série avec le conducteur ohmique, voltmètre branché aux bornes du conducteur', 380, 230, [
  ['p', [[166, 40], [60, 40], [60, 140], [150, 140]], 'trait'], ['p', [[214, 40], [320, 40], [320, 68]], 'trait'], ['p', [[320, 104], [320, 140], [230, 140]], 'trait'],
  ['c', 190, 40, 24, 'symbole'], ['t', 190, 45, 'G', 'middle', 'fort'], ['c', 320, 86, 18, 'symbole'], ['t', 320, 91, 'A', 'middle', 'fort'],
  ['r', 150, 127, 80, 26, 'symbole'], ['t', 190, 145, 'D', 'middle', 'fort'],
  ['p', [[120, 140], [120, 195], [172, 195]], 'fin'], ['p', [[208, 195], [260, 195], [260, 140]], 'fin'], ['c', 190, 195, 18, 'symbole'], ['t', 190, 200, 'V', 'middle', 'fort'],
  ['c', 120, 140, 3, 'plein'], ['c', 260, 140, 3, 'plein'],
], 'G : générateur réglable ; A : ampèremètre, en série ; V : voltmètre, en dérivation aux bornes de D.');

const loupe = figure('Construction de l’image virtuelle A′B′ donnée par une loupe : elle est droite, plus grande que l’objet et du même côté que lui', 420, 230, [
  ['l', 20, 150, 400, 150, 'axe'], ['l', 230, 30, 230, 210, 'a'], ['p', [[222, 40], [230, 28], [238, 40]], 'a'], ['p', [[222, 200], [230, 212], [238, 200]], 'a'],
  ['l', 158, 150, 158, 114, 'trait'], ['p', [[154, 120], [158, 114], [162, 120]], 'trait'], ['l', 50, 150, 50, 60, 'b'], ['p', [[45, 68], [50, 60], [55, 68]], 'b'],
  ['l', 158, 114, 230, 114, 'c'], ['l', 230, 114, 390, 162, 'c'], ['l', 158, 114, 320, 195, 'c'], ['l', 230, 114, 50, 60, 'tiret'], ['l', 158, 114, 50, 60, 'tiret'],
  ['c', 110, 150, 2.5, 'plein'], ['c', 350, 150, 2.5, 'plein'],
  ['t', 158, 166, 'A', 'middle', 'fort'], ['t', 164, 108, 'B', 'start', 'fort'], ['t', 50, 166, 'A′', 'middle', 'fort'], ['t', 38, 56, 'B′', 'middle', 'fort'], ['t', 110, 166, 'F', 'middle', 'fort'], ['t', 350, 144, 'F′', 'middle', 'fort'], ['t', 220, 166, 'O', 'middle', 'fort'],
], 'Les rayons sortent en vert ; leurs prolongements, en pointillés, se coupent en B′.');

export const BFEM_PC_SUJETS = [
  // ---------- Sujet n° 2 ----------
  qcm(1, ['C1', 'C2', 'C3', 'C4', 'P1', 'P3', 'P5', 'P6'], [
    choix('1', 1, md`On dissout 10 g de sel dans l’eau pour obtenir 500 mL de solution. La concentration massique est :`, ['5 g/L', '20 g/L', '50 g/L'], 1,
      md`500 mL = 0,5 L et $C_m = \dfrac{m}{V} = \dfrac{10}{0{,}5} = 20$ g/L.`),
    choix('2', 1, md`Le pH d’une solution est égal à 3. Le bleu de bromothymol (BBT) y devient :`, ['jaune', 'vert', 'bleu'], 0,
      md`Un pH inférieur à 7 est celui d’une solution **acide** ; le BBT est jaune en milieu acide.`),
    choix('3', 1, md`L’acide chlorhydrique dilué attaque le zinc. Le gaz qui se dégage est :`, ['le dioxygène', 'le dioxyde de carbone', 'le dihydrogène'], 2,
      md`$Zn + 2\,H^+ \rightarrow Zn^{2+} + H_2$. Le dihydrogène fait une petite détonation à l’approche d’une flamme.`),
    choix('4', 1, md`La formule générale des alcanes est :`, [md`$C_nH_{2n}$`, md`$C_nH_{2n+2}$`, md`$C_nH_{2n-2}$`], 1,
      md`$C_nH_{2n+2}$ : par exemple le méthane $CH_4$ et le butane $C_4H_{10}$. $C_nH_{2n}$ correspond aux alcènes et $C_nH_{2n-2}$ aux alcynes.`),
    choix('5', 1, md`Une lentille convergente a une vergence de 5 dioptries. Sa distance focale est :`, ['20 cm', '5 cm', '50 cm'], 0,
      md`$f = \dfrac{1}{C} = \dfrac15 = 0{,}20$ m, soit 20 cm.`),
    choix('6', 1, md`Un solide soumis à deux forces est en équilibre. Ces deux forces ont la même droite d’action, la même intensité et :`, ['le même sens', 'des points d’application confondus', 'des sens contraires'], 2,
      md`Deux forces qui se compensent ont la même droite d’action, la même intensité et des **sens contraires**.`),
    choix('7', 1, md`Deux corps qui portent des charges électriques de même signe :`, ['s’attirent', 'se repoussent', 'n’agissent pas l’un sur l’autre'], 1,
      md`Deux charges de même signe se repoussent ; deux charges de signes contraires s’attirent.`),
    choix('8', 1, md`Un conducteur ohmique est traversé par un courant de 0,5 A sous une tension de 12 V. Sa résistance est :`, [md`$6\ \Omega$`, md`$12{,}5\ \Omega$`, md`$24\ \Omega$`], 2,
      md`Loi d’Ohm : $R = \dfrac{U}{I} = \dfrac{12}{0{,}5} = 24\ \Omega$.`),
  ]),

  ex('dosage-acide-soude', 'Contrôler un produit détartrant', ['C2', 'C1'], {
    duree: 35,
    statement: md`Un détartrant pour lavabo contient de l’acide chlorhydrique. Après l’avoir dilué, une technicienne en prélève 20 mL, ajoute quelques gouttes de bleu de bromothymol (BBT), puis verse peu à peu une solution de soude de concentration 0,1 mol/L. Il faut 15 mL de soude pour atteindre l’équivalence.

Masses molaires : H : 1 g/mol ; Cl : 35,5 g/mol.`,
    figure: montageDosage,
    questions: [
      ouverte('1', 1, md`Quel ion est responsable du caractère acide de la solution du bécher ? Quel ion est responsable du caractère basique de la soude ?`,
        md`L’ion hydrogène $H^+$ pour la solution acide ; l’ion hydroxyde $OH^-$ pour la soude.`),
      ouverte('2', 1, md`Quelle est la couleur du BBT dans le bécher avant l’équivalence, à l’équivalence, puis après l’équivalence ?`,
        md`Avant : **jaune** (acide en excès). À l’équivalence : **vert** (solution neutre). Après : **bleu** (soude en excès).`),
      ouverte('3', 1, md`Écris l’équation-bilan de la réaction du dosage.`,
        md`$H^+ + OH^- \rightarrow H_2O$. On accepte aussi l’équation globale $HCl + NaOH \rightarrow NaCl + H_2O$.`),
      nombre('4', 1.25, md`Calcule la concentration molaire de l’acide du bécher.`, [0.075, 'mol/L'],
        md`À l’équivalence, l’acide et la base sont apportés en quantités égales : $C_a \times V_a = C_b \times V_b$.

$C_a = \dfrac{0{,}1 \times 15}{20} = 0{,}075$ mol/L.`),
      nombre('5', 0.75, md`Déduis-en la concentration massique en chlorure d’hydrogène HCl (arrondie au centième).`, [2.74, 'g/L', 0.006],
        md`$M(HCl) = 1 + 35{,}5 = 36{,}5$ g/mol. $C_m = C_a \times M = 0{,}075 \times 36{,}5 \approx 2{,}74$ g/L.`),
      ouverte('6', 1, md`La technicienne verse par erreur 20 mL de soude au lieu de 15 mL. Le mélange final est-il acide, neutre ou basique ? Justifie par un calcul.`,
        md`Quantité de $H^+$ : $0{,}075 \times 0{,}020 = 0{,}0015$ mol. Quantité de $OH^-$ : $0{,}1 \times 0{,}020 = 0{,}0020$ mol.

Il reste $0{,}0005$ mol de $OH^-$ : le mélange est **basique** et le BBT est bleu.`),
    ],
  }),

  ex('pompe-puits', 'La pompe du jardin maraîcher', ['P4', 'P7'], {
    duree: 35,
    statement: md`À Sangalkam, une pompe électrique remonte l’eau d’un puits profond de 12 m pour remplir un réservoir. Elle remonte 500 L d’eau en 150 s. Elle reçoit une puissance électrique de 500 W.

Données : $g = 10$ N/kg ; 1 L d’eau a une masse de 1 kg.`,
    questions: [
      nombre('1', 1, md`Calcule le poids de l’eau remontée.`, [5000, 'N'],
        md`500 L d’eau ont une masse de 500 kg : $P = m \times g = 500 \times 10 = 5\,000$ N.`),
      nombre('2', 1.25, md`Calcule le travail que la pompe doit fournir pour élever cette eau de 12 m. Pendant la montée, le travail du poids de l’eau est-il moteur ou résistant ?`, [60000, 'J', 0, 'Travail'],
        md`$W = P \times h = 5\,000 \times 12 = 60\,000$ J. Le poids est dirigé vers le bas et l’eau monte : le travail du poids est **résistant**.`),
      nombre('3', 1, md`Calcule la puissance mécanique utile de la pompe.`, [400, 'W'],
        md`$\mathcal P = \dfrac{W}{t} = \dfrac{60\,000}{150} = 400$ W.`),
      nombre('4', 1, md`Calcule le rendement de la pompe, en pourcentage.`, [80, '%'],
        md`$r = \dfrac{\text{puissance utile}}{\text{puissance reçue}} = \dfrac{400}{500} = 0{,}80$, soit **80 %**.`),
      ouverte('5', 0.75, md`Que devient l’énergie électrique qui n’est pas transformée en énergie mécanique ?`,
        md`Elle est perdue sous forme de **chaleur** : effet Joule dans les fils du moteur et frottements dans la pompe.`),
      nombre('6', 1, md`La pompe marche 3 heures par jour pendant 30 jours. Calcule l’énergie électrique consommée en kilowattheures, puis son prix à 82 F le kilowattheure (sans les taxes).`, [3690, 'F', 0, 'Prix'],
        md`$E = 0{,}5\ \text{kW} \times 3\ \text{h} \times 30 = 45$ kWh. Prix : $45 \times 82 = 3\,690$ F.`),
    ],
  }),

  // ---------- Sujet n° 3 ----------
  qcm(2, ['C1', 'C2', 'C3', 'C4', 'P2', 'P4', 'P5', 'P7'], [
    choix('1', 1, md`400 mL de solution contiennent 0,2 mol de soluté. La concentration molaire est :`, ['0,08 mol/L', '0,5 mol/L', '2 mol/L'], 1,
      md`400 mL = 0,4 L et $C = \dfrac{n}{V} = \dfrac{0{,}2}{0{,}4} = 0{,}5$ mol/L.`),
    choix('2', 1, md`La réaction entre l’acide chlorhydrique et la soude donne :`, ['du chlorure de sodium et de l’eau', 'du dihydrogène et de l’eau', 'du dioxyde de carbone et de l’eau'], 0,
      md`$HCl + NaOH \rightarrow NaCl + H_2O$ : on obtient de l’eau salée, et la solution s’échauffe.`),
    choix('3', 1, md`Le métal qui n’est pas attaqué par l’acide chlorhydrique dilué est :`, ['le fer', 'l’aluminium', 'le cuivre'], 2,
      md`Le fer, le zinc et l’aluminium sont attaqués et donnent du dihydrogène. Le **cuivre** n’est pas attaqué.`),
    choix('4', 1, md`La combustion complète d’un hydrocarbure donne :`, ['du carbone et de l’eau', 'du dioxyde de carbone et de l’eau', 'du monoxyde de carbone et du dihydrogène'], 1,
      md`Avec assez de dioxygène, il se forme seulement du dioxyde de carbone et de l’eau. Le carbone (la suie) et le monoxyde de carbone apparaissent quand la combustion est incomplète.`),
    choix('5', 1, md`Quand la lumière blanche traverse un prisme, la lumière la plus déviée est :`, ['le rouge', 'le vert', 'le violet'], 2,
      md`Dans le spectre, le rouge est le moins dévié et le **violet** le plus dévié.`),
    choix('6', 1, md`Une force de 20 N déplace son point d’application de 5 m dans son sens. Son travail est :`, ['100 J', '4 J', '25 J'], 0,
      md`$W = F \times d = 20 \times 5 = 100$ J.`),
    choix('7', 1, md`Un moteur reçoit 500 J d’énergie électrique et fournit 400 J d’énergie mécanique. Son rendement est :`, ['125 %', '80 %', '20 %'], 1,
      md`$r = \dfrac{400}{500} = 0{,}80$, soit 80 %. Un rendement est toujours inférieur à 100 %.`),
    choix('8', 1, md`Un courant de 0,5 A circule pendant 2 minutes. La quantité d’électricité transportée est :`, ['1 C', '60 C', '0,25 C'], 1,
      md`2 min = 120 s et $Q = I \times t = 0{,}5 \times 120 = 60$ C.`),
  ]),

  ex('metaux-gouttiere', 'Zinc, cuivre et fer', ['C3'], {
    duree: 35,
    statement: md`Un ferrailleur de Colobane trie trois métaux : du zinc (une vieille gouttière), du cuivre (un fil électrique) et du fer (une chute de tôle).

Données : Zn : 65 g/mol ; Fe : 56 g/mol ; O : 16 g/mol. Une mole de gaz occupe 24 L dans les conditions de l’expérience.`,
    questions: [
      ouverte('1', 1, md`On verse de l’acide chlorhydrique dilué sur un morceau de zinc. Quel gaz se dégage ? Comment le reconnaître ?`,
        md`Il se dégage du **dihydrogène**. On approche une flamme de l’ouverture du tube : on entend une petite détonation.`),
      ouverte('2', 1, md`Écris l’équation-bilan de cette réaction avec les ions.`,
        md`$Zn + 2\,H^+ \rightarrow Zn^{2+} + H_2$. Les ions chlorure $Cl^-$ sont spectateurs.`),
      nombre('3', 0.75, md`On utilise 6,5 g de zinc. Calcule la quantité de matière de zinc.`, [0.1, 'mol'],
        md`$n = \dfrac{m}{M} = \dfrac{6{,}5}{65} = 0{,}1$ mol.`),
      nombre('4', 1.25, md`L’acide est en excès. Calcule le volume de gaz obtenu.`, [2.4, 'L'],
        md`Une mole de zinc donne une mole de dihydrogène : $n(H_2) = 0{,}1$ mol et $V = 0{,}1 \times 24 = 2{,}4$ L.`),
      ouverte('5', 0.5, md`Que se passe-t-il si l’on verse le même acide sur le cuivre ?`,
        md`Rien : le cuivre n’est pas attaqué par l’acide chlorhydrique dilué.`),
      nombre('6', 1.5, md`On brûle 16,8 g de fer dans un excès de dioxygène ; il se forme de l’oxyde magnétique $Fe_3O_4$. Écris l’équation-bilan, puis calcule la masse d’oxyde obtenue.`, [23.2, 'g', 0.05, 'Masse'],
        md`$3\,Fe + 2\,O_2 \rightarrow Fe_3O_4$.

$n(Fe) = \dfrac{16{,}8}{56} = 0{,}3$ mol. Trois moles de fer donnent une mole d’oxyde : $n(Fe_3O_4) = 0{,}1$ mol.

$M(Fe_3O_4) = 3 \times 56 + 4 \times 16 = 232$ g/mol, donc $m = 0{,}1 \times 232 = 23{,}2$ g.

La masse a augmenté de 6,4 g : c’est la masse du dioxygène fixé.`),
    ],
  }),

  ex('caracteristique-ohm', 'La caractéristique d’un conducteur ohmique', ['P6'], {
    duree: 35,
    statement: md`Au laboratoire, un groupe d’élèves mesure la tension $U$ aux bornes d’un dipôle $D$ et l’intensité $I$ du courant qui le traverse.

| $I$ (mA) | 0 | 50 | 100 | 150 | 200 |
|---|---|---|---|---|---|
| $U$ (V) | 0 | 2 | 4 | 6 | 8 |`,
    questions: [
      ouverte('1', 1, md`Fais le schéma du montage avec un générateur réglable, un ampèremètre et un voltmètre.`,
        md`L’ampèremètre est en **série** avec $D$ ; le voltmètre est en **dérivation** aux bornes de $D$.`, { figureCorrige: circuitOhm }),
      ouverte('2', 1.25, md`Trace la caractéristique $U = f(I)$ (1 cm pour 25 mA ; 1 cm pour 1 V). Que peux-tu dire de ce dipôle ?`,
        md`Les points sont alignés avec l’origine : $U$ est proportionnelle à $I$. $D$ est un **conducteur ohmique**.`,
        { figureCorrige: graphe('Caractéristique du dipôle : une droite qui passe par l’origine et par le point (200 mA ; 8 V)', {
          x: { min: 0, max: 200, pas: 50, nom: 'I (mA)' }, y: { min: 0, max: 8, pas: 2, nom: 'U (V)' },
          series: [{ pts: [[0, 0], [200, 8]], style: 'a' }, { pts: [[0, 0], [50, 2], [100, 4], [150, 6], [200, 8]], nuage: true, style: 'b' }],
        }) }),
      nombre('3', 0.75, md`Calcule la résistance $R$ de $D$.`, [40, 'Ω'],
        md`On convertit : 200 mA = 0,2 A. $R = \dfrac{U}{I} = \dfrac{8}{0{,}2} = 40\ \Omega$.`),
      nombre('4', 1, md`Quelle est l’intensité du courant dans $D$, en milliampères, quand la tension est 5 V ?`, [125, 'mA'],
        md`$I = \dfrac{U}{R} = \dfrac{5}{40} = 0{,}125$ A, soit 125 mA.`),
      nombre('5', 1, md`On place $D$ en série avec un conducteur ohmique de $60\ \Omega$ ; la tension aux bornes de l’ensemble est 12 V. Calcule l’intensité du courant, en ampères.`, [0.12, 'A'],
        md`En série, les résistances s’ajoutent : $40 + 60 = 100\ \Omega$. $I = \dfrac{12}{100} = 0{,}12$ A.`),
      nombre('6', 1, md`On place maintenant ces deux conducteurs ohmiques en dérivation. Calcule la résistance équivalente.`, [24, 'Ω'],
        md`$R_e = \dfrac{40 \times 60}{40 + 60} = \dfrac{2\,400}{100} = 24\ \Omega$. Elle est plus petite que chacune des deux résistances.`),
    ],
  }),

  // ---------- Sujet n° 4 ----------
  qcm(3, ['C1', 'C2', 'C3', 'C4', 'P1', 'P3', 'P6', 'P7'], [
    choix('1', 1, md`On ajoute de l’eau à une solution d’eau sucrée. La concentration en sucre :`, ['augmente', 'ne change pas', 'diminue'], 2,
      md`La masse de sucre reste la même et le volume augmente : la concentration **diminue**. C’est une dilution.`),
    choix('2', 1, md`Une solution dont le pH est 12 est :`, ['basique', 'neutre', 'acide'], 0,
      md`Un pH supérieur à 7 est celui d’une solution **basique**, comme l’eau de chaux.`),
    choix('3', 1, md`À l’air, l’aluminium se couvre d’une couche mince qui le protège. Cette couche est :`, ['de la rouille', 'de l’alumine', 'du vert-de-gris'], 1,
      md`L’**alumine** $Al_2O_3$ est compacte et protège le métal. La rouille se forme sur le fer et le vert-de-gris sur le cuivre.`),
    choix('4', 1, md`Le gaz de formule $C_2H_4$ s’appelle :`, ['éthane', 'acétylène', 'éthylène'], 2,
      md`$C_2H_4$ est de la forme $C_nH_{2n}$ : c’est un alcène, l’**éthylène** (ou éthène).`),
    choix('5', 1, md`Pour corriger l’œil myope, on utilise une lentille :`, ['divergente', 'convergente', 'à faces planes et parallèles'], 0,
      md`Dans l’œil myope, l’image d’un objet éloigné se forme devant la rétine. Une lentille **divergente** la recule sur la rétine.`),
    choix('6', 1, md`Un paquet a une masse de 250 g. Avec $g = 10$ N/kg, son poids est :`, ['25 N', '2,5 N', '2 500 N'], 1,
      md`250 g = 0,25 kg et $P = m \times g = 0{,}25 \times 10 = 2{,}5$ N.`),
    choix('7', 1, md`Deux conducteurs ohmiques de $10\ \Omega$ et $15\ \Omega$ sont montés en série. La résistance équivalente est :`, [md`$6\ \Omega$`, md`$150\ \Omega$`, md`$25\ \Omega$`], 2,
      md`En série, les résistances s’ajoutent : $10 + 15 = 25\ \Omega$. ($6\ \Omega$ est la valeur obtenue en dérivation.)`),
    choix('8', 1, md`Une lampe de 60 W reste allumée pendant 3 heures. Elle consomme :`, ['0,18 kWh', '20 kWh', '180 kWh'], 0,
      md`$E = \mathcal P \times t = 0{,}060\ \text{kW} \times 3\ \text{h} = 0{,}18$ kWh.`),
  ]),

  ex('biogaz-methane', 'Le biogaz de la famille Ba', ['C4'], {
    duree: 35,
    statement: md`Dans le Ferlo, une famille d’éleveurs produit du biogaz à partir des bouses de ses vaches. Ce gaz sert à faire la cuisine. On admet que la partie qui brûle est du méthane $CH_4$. En une journée, la famille brûle 1 200 L de méthane.

Données : C : 12 g/mol ; H : 1 g/mol ; O : 16 g/mol. Une mole de gaz occupe 24 L. L’air contient environ un cinquième de dioxygène en volume.`,
    questions: [
      ouverte('1', 1, md`À quelle famille d’hydrocarbures appartient le méthane ? Donne la formule générale de cette famille.`,
        md`Le méthane est un **alcane**. Formule générale : $C_nH_{2n+2}$, avec $n = 1$ pour le méthane.`),
      nombre('2', 0.5, md`Calcule la masse molaire du méthane.`, [16, 'g/mol'], md`$M = 12 + 4 \times 1 = 16$ g/mol.`),
      ouverte('3', 1, md`Écris l’équation-bilan de la combustion complète du méthane.`,
        md`$CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O$.`),
      nombre('4', 0.75, md`Calcule la quantité de matière de méthane brûlée en une journée.`, [50, 'mol'],
        md`$n = \dfrac{V}{24} = \dfrac{1\,200}{24} = 50$ mol.`),
      nombre('5', 1, md`Calcule la masse de dioxyde de carbone formée.`, [2200, 'g'],
        md`Une mole de méthane donne une mole de $CO_2$ : $n(CO_2) = 50$ mol. $M(CO_2) = 12 + 2 \times 16 = 44$ g/mol, donc $m = 50 \times 44 = 2\,200$ g, soit 2,2 kg.`),
      nombre('6', 1, md`Calcule le volume d’air nécessaire à cette combustion.`, [12000, 'L'],
        md`Il faut deux moles de dioxygène pour une mole de méthane : $V(O_2) = 2 \times 1\,200 = 2\,400$ L. L’air en contient un cinquième : $V(\text{air}) = 5 \times 2\,400 = 12\,000$ L.`),
      ouverte('7', 0.75, md`Un soir, la flamme devient jaune et noircit la marmite. Explique ce qui se passe et le danger qui menace la famille.`,
        md`L’air arrive mal : la combustion est **incomplète**. Elle produit du carbone (la suie) et du **monoxyde de carbone**, un gaz sans odeur et mortel. Il faut aérer la cuisine et nettoyer le brûleur.`),
    ],
  }),

  ex('charrette-forces', 'La charrette du marché', ['P3', 'P4'], {
    duree: 35,
    statement: md`Un cheval tire une charrette sur une route horizontale, à vitesse constante. Une caisse de tomates de masse 40 kg est posée au milieu du plateau. Le cheval exerce une force horizontale de 150 N sur la charrette. On prend $g = 10$ N/kg.`,
    questions: [
      nombre('1', 1, md`Calcule le poids de la caisse.`, [400, 'N'], md`$P = m \times g = 40 \times 10 = 400$ N.`),
      ouverte('2', 1.5, md`La caisse est immobile sur le plateau. Fais l’inventaire des forces qui s’exercent sur elle, puis représente-les (1 cm pour 200 N).`,
        md`Deux forces s’exercent sur la caisse :

- son poids $\vec P$ : vertical, vers le bas, 400 N, appliqué au centre de gravité $G$ ;
- la réaction $\vec R$ du plateau : verticale, vers le haut, appliquée à la surface de contact.

La caisse est en équilibre : les deux forces ont la même droite d’action, la même intensité (400 N) et des sens contraires. Chaque flèche mesure 2 cm.`,
        { figureCorrige: figure('Caisse posée sur un plateau, soumise à son poids vers le bas et à la réaction du plateau vers le haut', 300, 240, [
          ['r', 100, 90, 100, 70, 'zone-b'], ['l', 40, 160, 260, 160, 'trait'], ['l', 150, 125, 150, 205, 'fleche'], ['l', 150, 160, 150, 80, 'fleche'],
          ['c', 150, 125, 3, 'plein'], ['t', 162, 130, 'G', 'start', 'fort'], ['t', 160, 200, 'P = 400 N', 'start', 'fort'], ['t', 160, 82, 'R = 400 N', 'start', 'fort'],
        ], 'Les deux forces ont la même droite d’action, dessinée au milieu de la caisse.') }),
      nombre('3', 1, md`La charrette avance de 400 m. Calcule le travail de la force exercée par le cheval.`, [60000, 'J'],
        md`$W = F \times d = 150 \times 400 = 60\,000$ J, soit 60 kJ. Ce travail est moteur.`),
      nombre('4', 1, md`Ce trajet dure 5 minutes. Calcule la puissance moyenne du cheval.`, [200, 'W'],
        md`5 min = 300 s et $\mathcal P = \dfrac{W}{t} = \dfrac{60\,000}{300} = 200$ W.`),
      ouverte('5', 0.75, md`Quel est le travail du poids de la caisse pendant ce trajet ? Justifie.`,
        md`Il est **nul** : le poids est vertical et le déplacement est horizontal, donc la force est perpendiculaire au déplacement.`),
      ouverte('6', 0.75, md`Quelle force la charrette exerce-t-elle sur le cheval ? Cite le principe utilisé.`,
        md`D’après le **principe des actions réciproques**, la charrette exerce sur le cheval une force de même droite d’action, de même intensité (150 N) et de sens contraire.`),
    ],
  }),

  // ---------- Sujet n° 5 ----------
  qcm(4, ['C1', 'C2', 'C3', 'C4', 'P2', 'P4', 'P5', 'P6'], [
    choix('1', 1, md`On prépare un verre d’eau sucrée. Le sucre est :`, ['le solvant', 'le soluté', 'la solution'], 1,
      md`Le **soluté** est l’espèce dissoute (le sucre), le solvant est l’eau, et la solution est le mélange obtenu.`),
    choix('2', 1, md`L’équation-bilan de la réaction entre une solution acide et une solution basique est :`, [md`$2\,H_2 + O_2 \rightarrow 2\,H_2O$`, md`$H_2O \rightarrow H^+ + OH^-$`, md`$H^+ + OH^- \rightarrow H_2O$`], 2,
      md`Les ions $H^+$ de l’acide et les ions $OH^-$ de la base forment de l’eau. La première équation est la combustion du dihydrogène.`),
    choix('3', 1, md`Le fer rouille lorsqu’il est en contact avec :`, ['le dioxygène et l’eau', 'le dioxygène seul', 'l’eau sans dioxygène'], 0,
      md`Il faut à la fois du **dioxygène** et de l’**eau**. C’est pourquoi on peint ou on graisse le fer.`),
    choix('4', 1, md`Un alcane possède 5 atomes de carbone. Sa formule brute est :`, [md`$C_5H_{10}$`, md`$C_5H_{12}$`, md`$C_5H_8$`], 1,
      md`$C_nH_{2n+2}$ avec $n = 5$ : $2 \times 5 + 2 = 12$, donc $C_5H_{12}$.`),
    choix('5', 1, md`L’arc-en-ciel se forme parce que les gouttes de pluie :`, ['fabriquent des couleurs', 'absorbent la lumière blanche', 'dispersent la lumière du Soleil'], 2,
      md`La lumière blanche contient déjà toutes les couleurs. Chaque goutte les sépare, comme un prisme : c’est la **dispersion**.`),
    choix('6', 1, md`Une machine fournit un travail de 3 000 J en 10 s. Sa puissance est :`, ['300 W', '30 000 W', '3 010 W'], 0,
      md`$\mathcal P = \dfrac{W}{t} = \dfrac{3\,000}{10} = 300$ W.`),
    choix('7', 1, md`Une règle en plastique frottée avec un tissu porte une charge négative. Elle a :`, ['perdu des électrons', 'gagné des protons', 'gagné des électrons'], 2,
      md`Seuls les électrons passent d’un corps à l’autre. Ils portent une charge négative : la règle en a **gagné**.`),
    choix('8', 1, md`Deux conducteurs ohmiques de $20\ \Omega$ sont montés en dérivation. La résistance équivalente est :`, [md`$40\ \Omega$`, md`$10\ \Omega$`, md`$20\ \Omega$`], 1,
      md`$\dfrac{1}{R_e} = \dfrac{1}{20} + \dfrac{1}{20} = \dfrac{1}{10}$, donc $R_e = 10\ \Omega$.`),
  ]),

  ex('sels-rehydratation', 'La solution de réhydratation', ['C1'], {
    duree: 35,
    statement: md`Quand un enfant a la diarrhée, il perd de l’eau et des sels minéraux. Au poste de santé, on donne des sachets de sels de réhydratation orale (SRO). On dissout **un sachet entier dans 1 L d’eau potable**. On obtient 1 L de solution.

| Contenu d’un sachet | Masse (g) |
|---|---|
| glucose $C_6H_{12}O_6$ | 13,5 |
| chlorure de sodium $NaCl$ | 2,6 |
| autres sels | 4,4 |
| **total** | **20,5** |

Données : C : 12 ; H : 1 ; O : 16 ; Na : 23 ; Cl : 35,5 (en g/mol).`,
    questions: [
      ouverte('1', 1, md`Dans cette solution, quel est le solvant ? Cite deux solutés.`,
        md`Le solvant est l’**eau**. Le glucose et le chlorure de sodium sont deux des solutés.`),
      nombre('2', 0.75, md`Calcule la masse molaire du glucose.`, [180, 'g/mol'],
        md`$M = 6 \times 12 + 12 \times 1 + 6 \times 16 = 72 + 12 + 96 = 180$ g/mol.`),
      nombre('3', 1, md`Calcule la concentration molaire du glucose dans la solution.`, [0.075, 'mol/L'],
        md`$n = \dfrac{13{,}5}{180} = 0{,}075$ mol dans 1 L, donc $C = 0{,}075$ mol/L.`),
      nombre('4', 1, md`Calcule la concentration molaire du chlorure de sodium (arrondie au millième).`, [0.044, 'mol/L', 0.0006],
        md`$M(NaCl) = 23 + 35{,}5 = 58{,}5$ g/mol et $n = \dfrac{2{,}6}{58{,}5} \approx 0{,}044$ mol. $C \approx 0{,}044$ mol/L.`),
      nombre('5', 0.75, md`Une maman dissout par erreur le sachet dans 500 mL d’eau. Calcule la concentration massique totale obtenue. Que faut-il faire ?`, [41, 'g/L', 0, 'Concentration'],
        md`$C_m = \dfrac{20{,}5}{0{,}5} = 41$ g/L : c’est deux fois trop. Une solution trop concentrée peut aggraver la déshydratation. Il faut ajouter 500 mL d’eau potable pour revenir à 1 L.`),
      nombre('6', 1, md`Au laboratoire, on veut 200 mL d’une solution de glucose à 0,015 mol/L à partir d’une solution à 0,075 mol/L. Quel volume de cette solution faut-il prélever ?`, [40, 'mL'],
        md`La quantité de glucose ne change pas pendant la dilution : $C_i \times V_i = C_f \times V_f$.

$V_i = \dfrac{0{,}015 \times 200}{0{,}075} = 40$ mL. On dilue 5 fois.`),
      ouverte('7', 0.5, md`Décris en deux phrases comment faire cette dilution.`,
        md`On prélève 40 mL de solution avec une éprouvette ou une pipette et on les verse dans une fiole jaugée de 200 mL. On complète avec de l’eau distillée jusqu’au trait de jauge, puis on agite.`),
    ],
  }),

  ex('loupe-couleurs', 'La loupe du bijoutier et la couleur des objets', ['P1', 'P2'], {
    duree: 35,
    statement: md`**Partie A.** Un bijoutier de Dakar regarde un bijou avec une loupe. C’est une lentille convergente de distance focale 10 cm. Le détail observé, $AB$, mesure 1 cm ; il est perpendiculaire à l’axe optique, $A$ étant sur l’axe, à 6 cm du centre optique $O$.

**Partie B.** On envoie un faisceau de lumière blanche sur un prisme, puis on éclaire des objets avec des lumières colorées.`,
    questions: [
      nombre('A1', 0.75, md`Calcule la vergence de la loupe.`, [10, 'δ'],
        md`$C = \dfrac{1}{f} = \dfrac{1}{0{,}10} = 10$ dioptries. La distance focale est en mètres.`),
      ouverte('A2', 1.5, md`Construis l’image $A'B'$ de $AB$ (sur l’axe : 1 cm pour 2 cm ; en hauteur : 1 cm pour 1 cm).`,
        md`- Le rayon issu de $B$ parallèle à l’axe sort en passant par $F'$.
- Le rayon issu de $B$ qui passe par $O$ n’est pas dévié.

Ces deux rayons s’écartent après la lentille : ils ne se coupent pas. On les prolonge **vers l’arrière**, en pointillés : $B'$ est à l’intersection des prolongements.`, { figureCorrige: loupe }),
      nombre('A3', 0.75, md`Mesure sur ta construction la taille de l’image $A'B'$.`, [2.5, 'cm', 0.2],
        md`On trouve $A'B' = 2{,}5$ cm, à 15 cm de la lentille. L’image est 2,5 fois plus grande que l’objet : $\dfrac{OA'}{OA} = \dfrac{15}{6} = 2{,}5$.`),
      ouverte('A4', 1, md`Donne les caractéristiques de cette image (nature, sens, taille).`,
        md`L’image est **virtuelle** (on la voit à travers la loupe mais on ne peut pas la recueillir sur un écran), **droite** et **plus grande** que l’objet. C’est le cas quand l’objet est entre le foyer et la lentille.`),
      ouverte('B1', 1, md`Qu’observe-t-on sur un écran placé après le prisme ? Comment s’appelle ce phénomène ?`,
        md`On observe une bande de couleurs, du rouge au violet : le **spectre** de la lumière blanche. Le phénomène est la **dispersion** de la lumière.`),
      ouverte('B2', 1, md`Une feuille d’arbre est verte en lumière blanche. De quelle couleur paraît-elle si on l’éclaire avec une lumière rouge seule ? Explique.`,
        md`La feuille absorbe presque toutes les lumières et renvoie la lumière verte. En lumière rouge, elle absorbe le rouge et ne reçoit pas de vert à renvoyer : elle paraît **noire**.`),
    ],
  }),
];
