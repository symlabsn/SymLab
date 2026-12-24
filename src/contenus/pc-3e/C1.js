// Physique-chimie 3e, C1 : Solutions aqueuses. Contenu original SymLab ; notions vérifiées dans le fascicule
// ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const C1 = {
  ref: 'pc-3e:C1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Distinguer soluté, solvant et solution, et reconnaître une solution saturée.',
    'Calculer une concentration massique et une concentration molaire, et passer de l’une à l’autre.',
    'Préparer une solution de concentration donnée par dissolution d’un solide.',
    'Préparer une solution moins concentrée par dilution.',
  ],
  prerequis: ['Mélanges homogènes et hétérogènes (4e, C1).', 'Mole, masse molaire : n = m ÷ M (4e, C3).', 'Conversions : 1 L = 1 000 mL ; 1 g = 1 000 mg.'],
  cours: [
    {
      titre: '1. Soluté, solvant, solution',
      texte: `Verse une cuillerée de sucre dans un verre d’eau et remue : les grains disparaissent, mais l’eau est sucrée partout, en haut comme en bas. Le sucre n’a pas disparu : il est **dissous**.

**Définitions.**
- Le **soluté** est le corps que l’on dissout : solide (sucre, sel), liquide (alcool, jus de citron) ou gaz (dioxyde de carbone d’une boisson gazeuse).
- Le **solvant** est le liquide qui dissout le soluté.
- La **solution** est le mélange **homogène** obtenu. Si le solvant est l’eau, la solution est **aqueuse**.

| Solution | Soluté(s) | Solvant |
|---|---|---|
| eau salée | chlorure de sodium | eau |
| jus de bissap sucré, filtré | sucre, colorants, acides de la fleur | eau |
| boisson gazeuse | dioxyde de carbone, sucre | eau |
| eau iodée d’une pharmacie | diiode | alcool |

**Attention.** L’eau boueuse n’est pas une solution : on distingue les grains de terre, le mélange est hétérogène.

La **masse se conserve** pendant la dissolution : 5 g de sel dans 100 g d’eau donnent 105 g d’eau salée.`,
    },
    {
      titre: '2. La concentration massique',
      texte: `Deux verres d’eau sucrée n’ont pas le même goût : l’un contient plus de sucre **pour le même volume**. Il est plus **concentré**.

**Définition.** La concentration massique d’un soluté est la masse de ce soluté dissoute dans **un litre** de solution :

$$C_m = \\frac{m}{V}$$

avec $m$ en grammes (g), $V$ en litres (L) et $C_m$ en **grammes par litre (g/L)**.

**Exemple.** On dissout 12 g de sucre pour obtenir 250 mL de solution. Le volume vaut 0,25 L : 12 ÷ 0,25 = 48. La concentration massique est de 48 g/L.

**À l’envers**, $m = C_m \\times V$. Pour 0,5 L d’une solution à 30 g/L : 30 × 0,5 = 15 g de soluté.

**Attention.** $V$ est le volume de la **solution** finale, et non celui de l’eau versée au départ.`,
    },
    {
      titre: '3. La concentration molaire',
      texte: `En chimie, on compte les espèces chimiques en **moles**.

**Définition.** La concentration molaire est la quantité de matière de soluté dissoute dans un litre de solution :

$$C = \\frac{n}{V}$$

avec $n$ en moles (mol), $V$ en litres et $C$ en **moles par litre (mol/L)**.

**Exemple.** 0,5 mol de soluté dans 2 L de solution : 0,5 ÷ 2 = 0,25 mol/L.

**Lien entre les deux concentrations.** Comme $m = n \\times M$ :

$$C_m = C \\times M \\qquad\\qquad C = \\frac{C_m}{M}$$

**Exemple.** Une eau salée contient 11,7 g/L de chlorure de sodium, de masse molaire 58,5 g/mol : 11,7 ÷ 58,5 = 0,2 mol/L.

**Vocabulaire.** Une solution à 1 mol/L est dite **molaire** ; à 0,1 mol/L, elle est **décimolaire** ; à 0,01 mol/L, **centimolaire**.

**Un gaz dissous.** On calcule d’abord $n$ avec le volume molaire : 4,48 L de gaz, avec un volume molaire de 22,4 L/mol, donnent 4,48 ÷ 22,4 = 0,2 mol.`,
    },
    {
      titre: '4. Solution saturée et solubilité',
      texte: `On ajoute du sel dans 100 mL d’eau à 20 °C, en remuant à chaque fois :

| Sel ajouté | On observe | La solution est |
|---|---|---|
| 10 g | tout disparaît | non saturée |
| 30 g | tout disparaît | non saturée |
| 40 g | 4 g restent au fond | **saturée** |

**Définition.** Une solution est **saturée** quand elle ne peut plus dissoudre de soluté à la température considérée.

**Solubilité.** C’est la masse maximale de soluté que l’on peut dissoudre dans un litre de solvant, à une température donnée. À 20 °C, dans l’eau :

| Corps | Solubilité |
|---|---|
| saccharose (sucre) | environ 2 000 g/L |
| chlorure de sodium (sel) | environ 360 g/L |
| sulfate de cuivre hydraté | environ 320 g/L |
| calcaire | presque nulle : il est **insoluble** |

Ajouter du soluté dans une solution saturée **n’augmente plus** sa concentration : le dépôt grossit, c’est tout. C’est ainsi que l’on récolte le sel au lac Rose et dans les salines du Saloum : l’eau s’évapore, la solution devient saturée et le sel se dépose.`,
    },
    {
      titre: '5. Préparer une solution par dissolution',
      texte: `**But** : préparer 100 mL d’une solution de sulfate de cuivre à 0,1 mol/L ($M$ = 249,5 g/mol).

**Calculs.** Volume : 100 mL, c’est 0,1 L. Quantité de matière : 0,1 × 0,1 = 0,01 mol. Masse : 0,01 × 249,5 = 2,495 g, que l’on arrondit à 2,5 g.

**Mode opératoire.**
1. Poser la coupelle sur la balance et appuyer sur **« Tare »**.
2. Peser 2,5 g de solide avec une spatule sèche.
3. Verser le solide dans une **fiole jaugée** de 100 mL, avec un entonnoir ; rincer la coupelle et l’entonnoir.
4. Ajouter de l’eau distillée jusqu’aux **trois quarts**, boucher et agiter jusqu’à dissolution **complète**.
5. Compléter avec de l’eau, **goutte à goutte** à la fin, jusqu’au **trait de jauge**.
6. Boucher et retourner la fiole plusieurs fois pour que la solution soit homogène.

**Lire le niveau.** Dans le col, la surface est creuse : c’est le **ménisque**. Le **bas** du ménisque doit toucher le trait, l’œil à la même hauteur.

**Si le trait est dépassé**, on recommence : retirer de l’eau enlèverait aussi du soluté.`,
    },
    {
      titre: '6. Diluer une solution',
      texte: `**Diluer**, c’est ajouter du solvant à une solution pour la rendre **moins concentrée**.

La solution de départ est la **solution mère** ($C_1$) ; la solution obtenue est la **solution fille** ($C_2$).

**Ce qui ne change pas** : la quantité de soluté. Celle que l’on a prélevée dans le volume $V_1$ se retrouve dans le volume $V_2$ :

$$C_1 \\times V_1 = C_2 \\times V_2$$

**Exemple.** On prélève 10 mL d’une solution à 0,5 mol/L et on complète à 100 mL : 0,5 × 10 ÷ 100 = 0,05 mol/L. La solution est diluée **10 fois** : c’est le **facteur de dilution**, égal à $V_2 \\div V_1$.

**Mode opératoire.**
1. Aspirer la solution mère dans une **pipette jaugée**, avec une **poire** et jamais avec la bouche.
2. Vider la pipette dans la fiole jaugée.
3. Compléter avec de l’eau distillée jusqu’au trait, boucher, agiter.

**L’échelle de teintes.** Une solution colorée est d’autant plus foncée qu’elle est concentrée. En comparant sa couleur à celle de tubes connus, on **estime** sa concentration.`,
    },
    {
      titre: '7. Les concentrations autour de nous',
      texte: `**Sur une étiquette d’eau.** « Calcium 80 mg/L » est une concentration massique : 80 mg, c’est 0,08 g. Un verre de 0,25 L apporte 80 × 0,25 = 20 mg de calcium.

**Sur une analyse de sang.** Le taux de glucose est donné en g/L et en mmol/L (millimole par litre). À jeun, un adulte en bonne santé a environ 0,7 à 1,1 g/L de glucose. Avec $M$ = 180 g/mol, 0,9 g/L correspondent à 0,9 ÷ 180 = 0,005 mol/L, soit 5 mmol/L. Seul un médecin interprète une analyse.

**Les sels de réhydratation orale (SRO).** En cas de diarrhée, l’enfant perd de l’eau et des sels. Le sachet se dissout dans **exactement un litre** d’eau potable :
- trop peu d’eau : la solution est trop concentrée et peut être **dangereuse** ;
- trop d’eau : elle est trop diluée et **moins efficace**.

**Les produits ménagers.** L’eau de Javel concentrée se dilue selon la notice. Ne mélange **jamais** l’eau de Javel avec un autre produit : il peut se dégager un gaz toxique.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode** :
- écrire les données avec leurs unités et convertir le volume **en litres** ;
- choisir la formule : $C_m = m \\div V$ avec une masse, $C = n \\div V$ avec des moles ;
- pour passer de l’une à l’autre, utiliser $M$ ;
- vérifier le sens du résultat : une solution diluée est toujours **moins** concentrée.

**Erreurs fréquentes** :
- diviser par 250 au lieu de 0,25 quand le volume est de 250 mL ;
- confondre « ajouter 100 mL d’eau » et « compléter **à** 100 mL » ;
- croire qu’une dilution fait disparaître du soluté : seule la concentration diminue ;
- dire que le sucre « fond » dans l’eau : il se **dissout**. Fondre, c’est passer de l’état solide à l’état liquide en chauffant ;
- confondre masse volumique et concentration massique : la première divise la masse de la solution **entière** par son volume, la seconde seulement la masse du **soluté**.`,
    },
  ],
  essentiel: [
    { type: 'definition', texte: 'Une solution est un mélange homogène d’un soluté dissous dans un solvant ; elle est aqueuse si le solvant est l’eau.' },
    { type: 'formule', texte: 'Concentration massique : $C_m = \\dfrac{m}{V}$, en g/L. Concentration molaire : $C = \\dfrac{n}{V}$, en mol/L.' },
    { type: 'formule', texte: 'Lien entre les deux : $C_m = C \\times M$.' },
    { type: 'propriete', texte: 'Dans une dilution, la quantité de soluté ne change pas : $C_1 \\times V_1 = C_2 \\times V_2$.' },
    { type: 'methode', texte: 'Pour préparer une solution : peser, dissoudre dans une fiole jaugée aux trois quarts pleine, compléter jusqu’au trait, agiter.' },
  ],
  visualisations: [
    { widget: 'labo-3e', titre: 'Masse, volume et concentration', consigne: 'Change la masse de soluté et le volume de la solution. Trouve deux préparations différentes qui ont la même concentration, puis dépasse la limite de solubilité du sel.', props: { mode: 'concentration' } },
    { widget: 'labo-3e', titre: 'Diluer sans perdre de soluté', consigne: 'Choisis le volume prélevé et le volume final. Compte les grains prélevés : combien en reste-t-il dans la solution fille ? Dilue la solution 20 fois.', props: { mode: 'dilution' } },
  ],
  exemples: [
    {
      titre: 'Du sachet à la concentration',
      enonce: 'On dissout 9 g de chlorure de sodium (M = 58,5 g/mol) pour obtenir 500 mL de solution. Calcule la concentration massique, puis la concentration molaire.',
      etapes: ['Volume en litres : 500 ÷ 1 000 = 0,5 L.', 'Concentration massique : 9 ÷ 0,5 = 18 g/L.', 'Concentration molaire : 18 ÷ 58,5, environ 0,31 mol/L.'],
      conclusion: 'La solution contient 18 g/L de sel, soit environ 0,31 mol/L.',
    },
    {
      titre: 'Quelle masse peser ?',
      enonce: 'On veut 250 mL d’une solution de saccharose (M = 342 g/mol) à 0,2 mol/L. Quelle masse faut-il peser ?',
      etapes: ['Volume : 0,25 L.', 'Quantité de matière : 0,2 × 0,25 = 0,05 mol.', 'Masse : 0,05 × 342 = 17,1 g.'],
      conclusion: 'On pèse 17,1 g de sucre et on complète à 250 mL dans une fiole jaugée.',
    },
    {
      titre: 'Préparer une dilution',
      enonce: 'À partir d’une solution à 2 mol/L, on veut 200 mL de solution à 0,1 mol/L. Quel volume de solution mère prélever ? Quel est le facteur de dilution ?',
      etapes: ['La quantité de soluté ne change pas : C₁ × V₁ = C₂ × V₂.', 'V₁ = 0,1 × 200 ÷ 2 = 10 mL.', 'Facteur de dilution : 200 ÷ 10 = 20.'],
      conclusion: 'On prélève 10 mL de solution mère et on complète à 200 mL : la solution est diluée 20 fois.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Dans l’eau sucrée, le sucre est…', reponse: { type: 'choix', options: ['le solvant', 'le soluté', 'la solution'], correct: 1 }, corrige: ['Le sucre est dissous : c’est le soluté. L’eau est le solvant.'] },
    { niveau: 1, enonce: 'On dissout 20 g de sel pour obtenir 0,5 L de solution. Calcule la concentration massique, en g/L.', reponse: { type: 'nombre', valeur: 40 }, corrige: ['20 ÷ 0,5 = 40 : la concentration massique est de 40 g/L.'] },
    { niveau: 1, enonce: 'Une solution contient 0,6 mol de soluté dans 3 L. Calcule sa concentration molaire, en mol/L.', reponse: { type: 'nombre', valeur: 0.2 }, corrige: ['0,6 ÷ 3 = 0,2 : la concentration est de 0,2 mol/L.'] },
    { niveau: 1, enonce: 'Après avoir remué longtemps, un dépôt de sel reste au fond du verre. Comment appelle-t-on cette solution ?', reponse: { type: 'texte', attendu: ['saturée', 'saturee', 'une solution saturée', 'solution saturée'] }, corrige: ['Elle ne peut plus dissoudre de sel à cette température : elle est saturée.'] },
    { niveau: 2, enonce: 'Quelle masse de sucre, en grammes, faut-il pour préparer 250 mL d’une solution à 60 g/L ?', reponse: { type: 'nombre', valeur: 15 }, indice: 'Convertis 250 mL en litres.', corrige: ['250 mL = 0,25 L.', '60 × 0,25 = 15 : il faut 15 g de sucre.'] },
    { niveau: 2, enonce: 'Une solution d’hydroxyde de sodium (M = 40 g/mol) a une concentration massique de 8 g/L. Calcule sa concentration molaire, en mol/L.', reponse: { type: 'nombre', valeur: 0.2 }, indice: 'C = Cm ÷ M.', corrige: ['8 ÷ 40 = 0,2 : la concentration molaire est de 0,2 mol/L.'] },
    { niveau: 2, enonce: 'On prélève 20 mL d’une solution à 1 mol/L et on complète à 200 mL avec de l’eau. Calcule la nouvelle concentration, en mol/L.', reponse: { type: 'nombre', valeur: 0.1 }, corrige: ['Le facteur de dilution est 200 ÷ 20 = 10.', '1 ÷ 10 = 0,1 : la solution fille est à 0,1 mol/L.'] },
    { niveau: 2, enonce: 'On ajoute 50 g de sel dans 100 mL d’eau à 20 °C (solubilité : 360 g par litre d’eau). Quelle masse de sel reste au fond, en grammes ?', reponse: { type: 'nombre', valeur: 14 }, indice: 'Calcule d’abord la masse qui peut se dissoudre dans 0,1 L.', corrige: ['Masse dissoute au plus : 360 × 0,1 = 36 g.', 'Dépôt : 50 − 36 = 14 g.'] },
    { niveau: 3, enonce: 'On veut 500 mL d’une solution de sulfate de sodium Na₂SO₄ à 0,1 mol/L. Quelle masse peser, en grammes ? (Na : 23 ; S : 32 ; O : 16 g/mol)', reponse: { type: 'nombre', valeur: 7.1 }, indice: 'Calcule la masse molaire, puis la quantité de matière.', corrige: ['Masse molaire : 2 × 23 + 32 + 4 × 16 = 142 g/mol.', 'Quantité de matière : 0,1 × 0,5 = 0,05 mol.', 'Masse : 0,05 × 142 = 7,1 g.'] },
    { niveau: 3, enonce: 'On dissout 1,12 L de chlorure d’hydrogène (gaz) dans l’eau pour obtenir 250 mL de solution. Le volume molaire est de 22,4 L/mol. Calcule la concentration molaire, en mol/L.', reponse: { type: 'nombre', valeur: 0.2 }, corrige: ['Quantité de matière : 1,12 ÷ 22,4 = 0,05 mol.', 'Volume : 0,25 L.', 'Concentration : 0,05 ÷ 0,25 = 0,2 mol/L.'] },
    { niveau: 3, enonce: 'Un sachet de sels de réhydratation contient 13,5 g de glucose pour 1 L d’eau. Par erreur, on le dissout dans un demi-litre. Calcule la concentration en glucose obtenue, en g/L, et explique pourquoi c’est une erreur grave.', reponse: { type: 'nombre', valeur: 27 }, indice: 'Le volume est divisé par deux.', corrige: ['13,5 ÷ 0,5 = 27 : la concentration est de 27 g/L, deux fois trop.', 'La solution est trop concentrée : elle peut aggraver la perte d’eau de l’enfant. Il faut toujours un litre d’eau potable par sachet.'] },
    { niveau: 3, enonce: 'Tu as 100 mL d’eau salée à 50 g/L et tu veux la ramener à 10 g/L. Quel volume d’eau dois-tu ajouter ? Explique ta démarche.', reponse: { type: 'libre' }, indice: 'Cherche d’abord le volume final.', corrige: ['La concentration est divisée par 5 : 50 ÷ 10 = 5.', 'Le volume final est donc 5 fois plus grand : 100 × 5 = 500 mL.', 'Eau à ajouter : 500 − 100 = 400 mL.'] },
  ],
  questions: [
    { question: 'Quelle différence y a-t-il entre une solution saturée et une solution concentrée ?', reponse: 'Une solution concentrée contient beaucoup de soluté par litre. Une solution saturée en contient le maximum possible. Une solution de calcaire est saturée tout en étant très peu concentrée, car le calcaire est presque insoluble.' },
    { question: 'Pourquoi remplit-on la fiole aux trois quarts avant d’agiter ?', reponse: 'Le liquide peut bouger et dissoudre le solide. Si la fiole était pleine jusqu’au trait, l’agitation serait difficile et le volume pourrait changer pendant la dissolution.' },
    { question: 'Que devient le sel quand on fait évaporer toute l’eau d’une eau salée ?', reponse: 'L’eau part sous forme de vapeur ; le sel reste au fond et cristallise. On retrouve la masse de soluté dissous.' },
    { question: 'Deux solutions de sulfate de cuivre n’ont pas la même couleur. Que peut-on en déduire ?', reponse: 'Vues sous la même épaisseur, la plus foncée est la plus concentrée.' },
  ],
  activite: {
    type: 'tp',
    titre: 'TP : préparer, diluer, saturer',
    objectif: 'Préparer une solution de concentration donnée, la diluer et chercher la solubilité du sel.',
    consignes: ['Prépare 100 mL de solution avec 2,5 g de sulfate de cuivre dans l’atelier 3D.', 'Recommence avec la même masse dans 250 mL et compare les couleurs.', 'Dilue dix fois la solution mère et place le résultat sur l’échelle de teintes.', 'Ajoute du sel dans 100 mL d’eau jusqu’à voir un dépôt qui reste.'],
    questions: [
      { question: 'Calcule la concentration massique des deux premières solutions.', reponse: '2,5 ÷ 0,1 = 25 g/L et 2,5 ÷ 0,25 = 10 g/L.' },
      { question: 'Quelle est la concentration de la solution diluée ?', reponse: '0,5 ÷ 10 = 0,05 mol/L.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : préparer et diluer une solution',
    duree: '1 h',
    objectifs: ['Préparer une solution avec une fiole jaugée.', 'Calculer sa concentration.', 'Réaliser une dilution.'],
    prerequis: ['Peser avec une tare.', 'Convertir des millilitres en litres.'],
    problematique: 'Comment préparer un volume précis de solution qui contient exactement la quantité de soluté voulue ?',
    hypotheses: ['Pour une même masse de soluté, la solution est plus concentrée si le volume est plus petit.'],
    materiel: {
      virtuel: ['Balance, spatule et coupelle', 'Sulfate de cuivre, sel, sucre', 'Fioles jaugées, pipettes, pissette', 'Échelle de teintes, bécher et agitateur'],
      reel: ['Sel et sucre de cuisine', 'Balance de cuisine', 'Bouteilles graduées ou vides de 0,5 L et 1 L', 'Entonnoir, cuillère, eau potable', 'Verres transparents et bissap filtré pour les dilutions'],
    },
    securite: ['Ne goûte aucun produit du laboratoire.', 'Le sulfate de cuivre se manipule avec des gants et des lunettes, avec le professeur.', 'Pipette toujours avec une poire.'],
    protocole: [
      'Pose la coupelle sur la balance, fais la tare et pèse le soluté.',
      'Verse-le dans la fiole jaugée, ajoute de l’eau aux trois quarts et agite.',
      'Complète jusqu’au trait de jauge, bouche et retourne la fiole.',
      'Prélève 10 mL de solution mère et complète à 100 mL dans une autre fiole.',
      'Ajoute du sel dans 100 mL d’eau, par petites quantités, jusqu’à la saturation.',
    ],
    tableau: {
      titre: 'Solutions préparées',
      colonnes: [{ nom: 'Solution' }, { nom: 'Soluté' }, { nom: 'Volume' }, { nom: 'Concentration' }],
      lignes: [
        ['Sulfate de cuivre, petite fiole', '', '', ''],
        ['Sulfate de cuivre, grande fiole', '', '', ''],
        ['Eau salée à 9 g/L', '', '', ''],
        ['Solution diluée dix fois', '', '', ''],
      ],
      attendu: ['Petite fiole : 2,5 g dans 100 mL, 25 g/L.', 'Grande fiole : 2,5 g dans 250 mL, 10 g/L.', 'Eau salée : 0,9 g dans 100 mL.', 'Solution diluée : 10 mL de solution mère complétés à 100 mL, 0,05 mol/L.'],
    },
    observations: ['Note la couleur de chaque solution et l’aspect du ménisque.', 'Repère le moment où le sel ne se dissout plus.'],
    questions: [
      { question: 'Pourquoi la deuxième solution est-elle plus claire que la première ?', reponse: 'Elle contient la même masse de soluté dans un volume 2,5 fois plus grand : elle est moins concentrée.' },
      { question: 'Que faut-il faire si l’on dépasse le trait de jauge ?', reponse: 'Recommencer la préparation : retirer du liquide enlèverait aussi du soluté.' },
      { question: 'À partir de quelle masse de sel la solution est-elle saturée dans 100 mL d’eau ?', reponse: 'À partir d’environ 36 g, à 20 °C.' },
    ],
    conclusion: 'Une solution précise se prépare dans une fiole jaugée. Sa concentration est la masse (ou la quantité de matière) de soluté par litre de solution. La dilution diminue la concentration sans changer la quantité de soluté.',
    criteres: ['La masse est pesée après la tare.', 'Le bas du ménisque est au trait.', 'Les volumes sont convertis en litres.', 'Chaque concentration porte son unité.'],
    sources: sourcesAtelier('Solutions aqueuses', 'Préparer, diluer, saturer', 'solutions-aqueuses'),
  },
  quiz: [
    { question: 'L’unité de la concentration molaire est…', options: ['g/L', 'mol/L', 'g/mol', 'L/mol'], correct: 1, explication: 'La concentration molaire est une quantité de matière (mol) divisée par un volume (L).' },
    { question: '10 g de sel dans 200 mL de solution : la concentration massique est de…', options: ['20 g/L', '50 g/L', '0,05 g/L', '2 000 g/L'], correct: 1, explication: '200 mL = 0,2 L et 10 ÷ 0,2 = 50.' },
    { question: 'Quand on dilue une solution…', options: ['la quantité de soluté diminue', 'la concentration diminue', 'le volume diminue', 'le soluté se dépose'], correct: 1, explication: 'On ajoute du solvant : le volume augmente, la quantité de soluté reste la même, la concentration diminue.' },
    { question: 'Quel récipient donne le volume le plus précis pour préparer une solution ?', options: ['le bécher', 'la fiole jaugée', 'le verre à pied', 'le tube à essai'], correct: 1, explication: 'Son col étroit porte un seul trait : un petit écart de volume se voit bien.' },
    { question: 'Une solution saturée de sel reçoit 5 g de sel de plus. Sa concentration…', options: ['augmente', 'diminue', 'ne change pas', 'double'], correct: 2, explication: 'Le sel ajouté ne se dissout pas : il reste au fond.' },
  ],
  references: references('Solutions aqueuses'),
};

export default C1;
