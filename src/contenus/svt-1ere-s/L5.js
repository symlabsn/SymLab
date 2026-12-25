// SVT Première S, L5 : la synthèse des protéines. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { legende, programme } from '../lycee/svt.js';

const COUL = { A: '#86efac', T: '#fca5a5', U: '#fdba74', G: '#93c5fd', C: '#fde047' };
const brin = (seq, x, y, sens = 1, pas = 0.8) => [...seq].flatMap((b, i) => [['rect', x + i * pas, y, pas * 0.86, 0.8, { f: COUL[b], c: 'n' }], ['txt', x + i * pas + pas * 0.43, y + 0.4, b, { s: 13 }]]).concat([['seg', x - 0.1, y + (sens > 0 ? 0.92 : -0.12), x + seq.length * pas, y + (sens > 0 ? 0.92 : -0.12), { e: 3, c: '#64748b' }]]);

export default chapitre('svt-1ere-s:L5', {
  source: programme('Première S1 et S2', 'thème 2, synthèse des protéines'),
  objectifs: T`
Décrire la molécule d’ADN et comparer ADN et ARN.
Définir gène, transcription, traduction et code génétique.
Écrire l’ARN messager puis la chaîne d’acides aminés d’un gène.
Expliquer les étapes de la traduction.
Prévoir l’effet d’une mutation simple.`,
  prerequis: T`
Organites de la cellule (leçon L2).
Chromosomes et information génétique (3e).
Acides aminés et protéines.`,
  cours: T`
## 1. Des protéines très diverses
Les **protéines** construisent la cellule (kératine, collagène), accélèrent les réactions (**enzymes**), transportent (hémoglobine), défendent (**anticorps**), transmettent des messages (insuline).

Une protéine est une **chaîne d’acides aminés** ; il en existe **20** sortes. Elle est définie par le **nombre**, la **nature** et surtout l’**ordre** (la **séquence**) de ses acides aminés. Cet ordre décide de sa forme, donc de sa fonction.

**Question** : comment la cellule connaît-elle l’ordre à respecter ?

## 2. L’ADN, support de l’information
**Expérience.** On retire le noyau d’une amibe : elle cesse peu à peu de fabriquer des protéines et meurt. Si on lui greffe un autre noyau, elle repart. L’information vient donc du **noyau**.

[[adn]]

L’**ADN** (acide désoxyribonucléique) est formé de **deux brins** enroulés en **double hélice**. Chaque brin est une suite de **nucléotides**, chacun composé d’un phosphate, d’un sucre (désoxyribose) et d’une **base** : **A** (adénine), **T** (thymine), **G** (guanine) ou **C** (cytosine).

**Complémentarité** : A est toujours en face de T, et G en face de C. Donc, dans une molécule d’ADN, il y a autant de A que de T et autant de G que de C.

Un **gène** est une portion d’ADN dont la séquence commande la fabrication d’une protéine.

## 3. L’ARN messager
L’ADN ne sort pas du noyau, alors que les ribosomes sont dans le cytoplasme. Une copie fait le trajet : l’**ARN messager** (ARNm).

| | ADN | ARN |
|---|---|---|
| Brins | deux | un |
| Sucre | désoxyribose | ribose |
| Bases | A, **T**, G, C | A, **U**, G, C (U : uracile) |
| Taille | très longue | courte |
| Place | noyau | fabriqué dans le noyau, passe dans le cytoplasme |

## 4. Première étape : la transcription
Elle a lieu dans le **noyau**. L’enzyme **ARN polymérase** ouvre la double hélice et lit un seul brin, le **brin transcrit**. Elle assemble les nucléotides d’ARN complémentaires : en face de A se place **U**, en face de T, A ; en face de G, C ; en face de C, G.

[[transcription]]

L’ARNm a donc la même séquence que l’**autre** brin d’ADN, avec U à la place de T. Il sort par un **pore** de l’enveloppe nucléaire.

## 5. Le code génétique
Avec 4 bases, des groupes de 2 donneraient $4^2 = 16$ possibilités : pas assez pour 20 acides aminés. Avec des groupes de 3, il y en a $4^3 = 64$. Un groupe de **trois** nucléotides de l’ARNm est un **codon** ; il désigne un acide aminé.

**Extrait du code génétique**

| Codon | Acide aminé | Codon | Acide aminé |
|---|---|---|---|
| AUG | Méthionine (départ) | GAA, GAG | Acide glutamique |
| UUU, UUC | Phénylalanine | AAA, AAG | Lysine |
| GUU, GUC, GUA, GUG | Valine | CAU, CAC | Histidine |
| GCU, GCC, GCA, GCG | Alanine | UGU, UGC | Cystéine |
| GGU, GGC, GGA, GGG | Glycine | UGG | Tryptophane |
| CCU, CCC, CCA, CCG | Proline | ACU, ACC, ACA, ACG | Thréonine |
| CUU, CUC, CUA, CUG | Leucine | UAA, UAG, UGA | **STOP** |

Le code génétique est :

- **universel** : le même, à de rares exceptions près, chez presque tous les êtres vivants ;
- **redondant** : plusieurs codons pour un même acide aminé ;
- **sans ambiguïté** : un codon ne désigne qu’un seul acide aminé.

## 6. Seconde étape : la traduction
Elle a lieu dans le **cytoplasme**, sur les **ribosomes**. Les **ARN de transfert** (ARNt) apportent les acides aminés : chaque ARNt porte à une extrémité un acide aminé, et à l’autre un **anticodon** qui s’accroche au codon complémentaire.

[[traduction]]

1. **Initiation** : le ribosome se fixe sur le codon **AUG**, le premier ARNt apporte la méthionine.
2. **Élongation** : le ribosome avance d’un codon à la fois ; à chaque pas, un nouvel acide aminé est ajouté par une **liaison peptidique**.
3. **Terminaison** : sur un codon **STOP**, aucun ARNt ne correspond ; la chaîne est libérée. La méthionine de départ est souvent enlevée.

Il faut de l’énergie (ATP). Plusieurs ribosomes lisent le même ARNm à la suite : ils forment un **polysome**, ce qui donne beaucoup de protéines en peu de temps.

## 7. Une erreur dans le message : la mutation
Une **mutation** est un changement de la séquence de l’ADN. Remplacer une seule base peut avoir trois effets :

- **aucun**, si le nouveau codon désigne le même acide aminé ;
- un acide aminé **différent**, donc parfois une protéine qui fonctionne mal ;
- un codon **STOP** trop tôt : la protéine est incomplète.

**La drépanocytose.** Dans le gène d’une chaîne de l’hémoglobine, le sixième codon GAG (acide glutamique) devient GUG (valine). L’hémoglobine anormale (HbS) déforme les globules rouges en **faucille** : ils se bloquent dans les petits vaisseaux et sont détruits. Au Sénégal, près d’une personne sur dix porte cet allèle sans être malade ; un test sanguin avant le mariage permet de connaître le risque pour les enfants.`,
  figures: {
    adn: { titre: 'Un fragment d’ADN déroulé : deux brins complémentaires.', vue: [0, 13.4, -0.8, 3.6], l: 460, objets: [...brin('TACCTTCAC', 1, 1.75), ...brin('ATGGAAGTG', 1, 0.35, -1), ...Array.from({ length: 9 }, (_, i) => ['seg', 1.35 + i * 0.8, 1.2, 1.35 + i * 0.8, 1.7, { t: 1, c: 'g' }]), ['txt', 9.2, 2.2, 'brin transcrit', { a: 'start', s: 13 }], ['txt', 9.2, 0.7, 'brin non transcrit', { a: 'start', s: 13 }]] },
    transcription: { titre: 'Transcription : l’ARNm est complémentaire du brin transcrit.', vue: [0, 13.4, -1, 4.6], l: 460, objets: [...brin('TACCTTCAC', 1, 2.9), ['vec', 4.4, 2.75, 4.4, 1.45, '', { c: 'v', e: 2.4 }], ['txt', 4.8, 2.1, 'ARN polymérase', { c: 'v', s: 13, a: 'start' }], ...brin('AUGGAAGUG', 1, 0.5, -1), ['txt', 9.2, 3.3, 'ADN : brin transcrit', { a: 'start', s: 13 }], ['txt', 9.2, 0.9, 'ARN messager', { a: 'start', s: 13 }], ...[0, 1, 2].flatMap((i) => [['seg', 1 + i * 2.4, 0, 3.25 + i * 2.4, 0, { c: 'r', e: 2 }], ['txt', 2.1 + i * 2.4, -0.45, 'codon', { s: 12, c: 'r' }]])] },
    traduction: { titre: 'Traduction : le ribosome avance le long de l’ARNm et assemble les acides aminés.', vue: [-1, 15.6, -0.8, 8.6], l: 480, objets: [['ell', 6.35, 2.9, 3.4, 2.5, { f: '#fef3c7', c: 'o', e: 2 }], ['ell', 6.35, 0.6, 3.2, 1, { f: '#fde68a', c: 'o', e: 2 }], ...brin('AUGGAAGUGCACUGA', 0.4, 0.6, -1), ...[[4, 'CUU', 'Glu'], [6.4, 'CAC', 'Val']].flatMap(([x, anti, aa]) => [...[...anti].flatMap((b, i) => [['rect', x - 1.2 + i * 0.8 - 0 + (0), 1.6, 0.69, 0.7, { f: COUL[b], c: 'n' }], ['txt', x - 0.86 + i * 0.8, 1.95, b, { s: 12 }]]), ['poly', [[x - 0.1, 2.3], [x - 0.1, 4.2]], { ouvert: true, c: '#64748b', e: 5 }], ['cer', x - 0.1, 4.75, 0.55, { f: '#ddd6fe', c: '#6d28d9' }], ['txt', x - 0.1, 4.75, aa, { s: 12 }]]), ['cer', 1.9, 6.1, 0.55, { f: '#ddd6fe', c: '#6d28d9' }], ['txt', 1.9, 6.1, 'Met', { s: 12 }], ['seg', 2.4, 5.85, 3.45, 5.05, { c: 'r', e: 3 }], ['seg', 4.45, 4.75, 5.75, 4.75, { c: 'r', e: 3 }], ...legende([[3, 5.4, 4.6, 7.6, 'liaison peptidique'], [6.3, 3.4, 10.6, 5.6, 'ARN de transfert'], [7.2, 2, 10.6, 4.2, 'anticodon'], [9.4, 2.4, 10.6, 2.9, 'ribosome'], [12, 0.4, 12.4, -0.4, 'STOP']], 13), ['vec', 10.4, 1.9, 12.6, 1.9, '', { c: 'v', e: 2.4 }], ['txt', 13.2, 2.4, 'sens de lecture', { s: 12, c: 'v' }]] },
  },
  essentiel: [
    ['d', 'Gène', 'Portion d’ADN dont la séquence commande la fabrication d’une protéine.'],
    ['p', 'Complémentarité', 'ADN : A avec T, G avec C. Dans l’ARN, U remplace T.'],
    ['d', 'Transcription', 'Dans le noyau : copie d’un brin d’ADN en ARN messager.'],
    ['d', 'Traduction', 'Dans le cytoplasme, sur les ribosomes : les codons sont lus et les acides aminés assemblés.'],
    ['p', 'Code génétique', 'Un codon de 3 nucléotides désigne un acide aminé ; il est universel, redondant et sans ambiguïté.'],
    ['d', 'Mutation', 'Changement de la séquence de l’ADN ; elle peut modifier la protéine.'],
  ],
  exemples: [
    X('Du gène à la protéine', T`Le brin transcrit d’un gène commence par TAC AAA CGA CCG ACT. Écrire l’ARNm, puis la chaîne d’acides aminés.`,
      T`On écrit la base complémentaire de chaque base, avec U en face de A : AUG UUU GCU GGC UGA. ¶ AUG : méthionine (départ) ; UUU : phénylalanine ; GCU : alanine ; GGC : glycine ; UGA : STOP.`,
      'ARNm : AUG UUU GCU GGC UGA ; protéine : Méthionine – Phénylalanine – Alanine – Glycine.'),
    X('Compter les bases', T`Une molécule d’ADN contient 1 200 nucléotides dont 22 % de A. Calculer le nombre de chaque base.`,
      T`A : $0{,}22 \times 1200 = 264$ ; T aussi : 264. ¶ Il reste $1200 - 528 = 672$ pour G et C, à égalité : 336 chacune.`,
      '264 A, 264 T, 336 G et 336 C.'),
    X('Effet d’une mutation', T`Dans l’ARNm précédent, le codon GCU devient : a) GCC ; b) GUU. Quel est l’effet sur la protéine ?`,
      T`a) GCC désigne toujours l’alanine : la protéine ne change pas (mutation silencieuse). ¶ b) GUU désigne la valine : un acide aminé est remplacé par un autre.`,
      'a) aucun effet ; b) la valine remplace l’alanine, la protéine peut fonctionner moins bien.'),
  ],
  exercices: [
    C(1, 'Dans l’ADN, la base complémentaire de G est :', 'A ¶ T ¶ C ¶ U', 2, 'G s’associe à C, A à T.'),
    C(1, 'La transcription a lieu dans :', 'le cytoplasme ¶ le noyau ¶ la mitochondrie seulement ¶ la membrane', 1, 'L’ADN ne quitte pas le noyau.'),
    C(1, 'La base présente dans l’ARN mais pas dans l’ADN est :', 'l’uracile ¶ la thymine ¶ la guanine ¶ l’adénine', 0, 'U remplace T.'),
    N(1, 'Un ARNm utile contient 300 nucléotides, codon STOP compris. Combien de codons contient-il ?', 100, T`$\dfrac{300}{3} = 100$ codons.`, { calc: () => 300 / 3 }),
    C(1, 'Les ribosomes participent à :', 'la transcription ¶ la traduction ¶ la respiration ¶ la digestion', 1, 'Ils assemblent les acides aminés.'),
    N(2, 'Une protéine compte 146 acides aminés, sans la méthionine de départ. Combien de nucléotides de l’ARNm, codons de départ et STOP compris, ont été lus ?', 444, T`$146 + 2 = 148$ codons. ¶ $148 \times 3 = 444$ nucléotides.`, { calc: () => (146 + 2) * 3 }),
    L(2, T`Le brin **non transcrit** d’un gène commence par ATG CTG CAC ACT CCT GAG TGA.

1. Écrire le brin transcrit.
2. Écrire l’ARNm. Que remarque-t-on ?
3. Écrire la chaîne d’acides aminés.`,
      T`TAC GAC GTG TGA GGA CTC ACT. ¶ AUG CUG CAC ACU CCU GAG UGA : c’est le brin non transcrit avec **U à la place de T**. ¶ **Méthionine – Leucine – Histidine – Thréonine – Proline – Acide glutamique**, puis STOP.`),
    N(2, 'Dans une molécule d’ADN, 30 % des bases sont des G. Quel est le pourcentage de T ?', 20, T`G et C ensemble : $30 + 30 = 60$ pour cent. ¶ A et T se partagent le reste, $100 - 60 = 40$ pour cent, soit 20 % chacune.`, { unite: '%', calc: () => (100 - 60) / 2 }),
    L(2, T`On cultive des cellules avec de l’uracile radioactif pendant 10 minutes, puis on observe où se trouve la radioactivité : d’abord seulement dans le noyau, et, une heure plus tard, surtout dans le cytoplasme.

1. Pourquoi a-t-on choisi l’uracile et non la thymine ?
2. Interpréter les deux observations.
3. Qu’observerait-on avec une substance qui bloque l’ARN polymérase ?`,
      T`L’uracile n’entre que dans l’**ARN** ; la thymine marquerait l’ADN. ¶ L’ARN est **fabriqué dans le noyau** (transcription), puis il **passe dans le cytoplasme** par les pores nucléaires. ¶ Aucune radioactivité dans l’ARN : la transcription serait arrêtée, puis la fabrication des protéines.`),
    L(2, T`Voici un ARNm : AUG AAA UGU GAA GGU UAA. Donner la chaîne d’acides aminés, puis l’effet de chaque mutation :

a) le codon UGU devient UGC ; b) UGU devient UGG ; c) GAA devient UAA.`,
      T`Méthionine – Lysine – Cystéine – Acide glutamique – Glycine. ¶ a) **Aucun** : UGC désigne aussi la cystéine. ¶ b) La cystéine est remplacée par le **tryptophane**. ¶ c) UAA est un codon **STOP** : la chaîne s’arrête après la cystéine ; la protéine est incomplète.`),
    N(3, 'Un ribosome ajoute 5 acides aminés par seconde. Combien de secondes lui faut-il pour assembler une protéine dont le gène compte 1 803 paires de nucléotides, codon STOP compris ?', 120, T`$\dfrac{1803}{3} = 601$ codons, dont le STOP : 600 acides aminés. ¶ $\dfrac{600}{5} = 120$ s.`, { unite: 's', calc: () => (1803 / 3 - 1) / 5 }),
    L(3, T`**La drépanocytose.** On donne le début du brin transcrit du gène de la chaîne bêta de l’hémoglobine, à partir du deuxième codon.

- HbA (normale) : CAC GTG GAC TGA GGA CTC CTC
- HbS (drépanocytose) : CAC GTG GAC TGA GGA CAC CTC

1. Écrire les deux ARNm, puis les deux chaînes d’acides aminés.
2. Localiser la mutation et la différence entre les protéines.
3. Expliquer comment un changement d’une seule base provoque la maladie, en suivant la chaîne : gène, protéine, cellule, organisme.
4. Pourquoi conseille-t-on un test (électrophorèse de l’hémoglobine) avant d’avoir des enfants ?`,
      T`HbA : GUG CAC CUG ACU CCU GAG GAG, soit Valine – Histidine – Leucine – Thréonine – Proline – **Acide glutamique** – Acide glutamique. HbS : GUG CAC CUG ACU CCU GUG GAG, soit Valine – Histidine – Leucine – Thréonine – Proline – **Valine** – Acide glutamique. ¶ Une base **T** du brin transcrit est remplacée par **A** dans le sixième triplet ; la valine remplace l’acide glutamique. ¶ Gène modifié → hémoglobine anormale, qui forme des fibres quand le dioxygène manque → globules rouges en **faucille** → vaisseaux bouchés, douleurs, anémie. ¶ Deux parents porteurs sains peuvent avoir un enfant malade ; connaître leur statut permet de s’informer et de décider.`),
  ],
  questions: [
    V('Pourquoi la cellule passe-t-elle par un ARN messager ?', 'L’ADN reste protégé dans le noyau ; de nombreuses copies d’ARNm permettent de fabriquer beaucoup de protéines en même temps.'),
    V('Pourquoi un codon a-t-il trois nucléotides et pas deux ?', 'Deux nucléotides ne donnent que 16 combinaisons, insuffisantes pour 20 acides aminés ; trois en donnent 64.'),
    V('Que signifie « le code génétique est universel » ?', 'Presque tous les êtres vivants lisent les codons de la même façon : une bactérie peut fabriquer de l’insuline humaine si on lui donne le gène.'),
    V('Toutes les cellules de l’organisme ont le même ADN. Pourquoi sont-elles différentes ?', 'Elles n’utilisent pas les mêmes gènes : une cellule du pancréas transcrit le gène de l’insuline, un neurone non.'),
  ],
  quiz: [
    Q('Un gène est :', 'une protéine ¶ une portion d’ADN ¶ un ribosome ¶ un acide aminé', 1, 'Sa séquence commande une protéine.'),
    Q('Le nombre de sortes d’acides aminés des protéines est :', '4 ¶ 20 ¶ 64 ¶ 100', 1, 'Pour 64 codons.'),
    Q('L’ARN de transfert :', 'copie l’ADN ¶ apporte les acides aminés ¶ forme la membrane ¶ détruit les protéines', 1, 'Son anticodon reconnaît le codon.'),
    Q('Le brin transcrit TAC donne le codon :', 'ATG ¶ AUG ¶ UAC ¶ TUG', 1, 'T → A, A → U, C → G.'),
    Q('Le codon UAA signifie :', 'méthionine ¶ départ ¶ arrêt de la traduction ¶ valine', 2, 'C’est l’un des trois codons STOP.'),
    Q('Une mutation est :', 'un changement de la séquence de l’ADN ¶ une division ¶ une enzyme ¶ toujours mortelle', 0, 'Elle peut n’avoir aucun effet.'),
  ],
  controles: [
    ['bases', () => [264 * 2 + 336 * 2, 1200, 0]],
  ],
});
