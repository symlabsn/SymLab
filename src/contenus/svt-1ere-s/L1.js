// SVT Première S, L1 : techniques d'étude de la cellule. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L1', {
  source: programme('Première S1 et S2', 'thème 1, organisation de la cellule'),
  objectifs: T`
Décrire le microscope optique et l’utiliser avec méthode.
Réaliser une préparation microscopique et choisir un colorant.
Calculer un grossissement et une taille réelle.
Comparer le microscope optique et le microscope électronique.
Expliquer le principe du fractionnement cellulaire et de la culture de cellules.`,
  prerequis: T`
La cellule, unité du vivant (collège).
Unités de longueur : millimètre, micromètre, nanomètre.`,
  cours: T`
## 1. Des objets trop petits pour l’œil
L’œil humain distingue deux points s’ils sont séparés d’au moins **0,1 mm** environ. Or une cellule animale mesure 10 à 30 µm, une cellule végétale 50 à 100 µm : il faut un instrument.

- 1 mm = 1 000 **micromètres** (µm) ;
- 1 µm = 1 000 **nanomètres** (nm).

**Pouvoir séparateur** : c’est la plus petite distance entre deux points que l’instrument montre séparés. Plus il est **petit**, plus l’image contient de détails.

[[echelle]]

**Un peu d’histoire.** En 1665, Robert Hooke observe du liège et voit de petites cases, qu’il appelle « cellules ». Au XIX$^\text{e}$ siècle, Schleiden et Schwann énoncent la **théorie cellulaire** : tous les êtres vivants sont formés de cellules ; Virchow ajoute que toute cellule provient d’une autre cellule.

## 2. Le microscope optique (photonique)
[[microscope]]

La lumière traverse un objet **mince**, puis deux systèmes de lentilles : l’**objectif**, près de l’objet, et l’**oculaire**, près de l’œil.

$$\text{Grossissement} = \text{grossissement de l’objectif} \times \text{grossissement de l’oculaire}$$

Son pouvoir séparateur est d’environ **0,2 µm** : on peut grossir utilement jusqu’à 1 000 à 1 500 fois.

**Méthode d’observation**

1. Allumer la lampe, placer l’objectif le plus **faible**.
2. Poser la lame sur la platine, l’objet au-dessus du trou.
3. Mettre au point avec la grosse vis (vis macrométrique) en **éloignant** l’objectif de la lame.
4. Centrer la zone intéressante, puis passer à l’objectif suivant.
5. Affiner avec la petite vis (vis micrométrique), régler la lumière avec le diaphragme.

## 3. Préparer l’objet
**a) Observation vitale : la cellule est vivante.** On monte l’objet dans une goutte d’eau, entre **lame et lamelle**, en évitant les bulles. Certains colorants, dits **vitaux**, ne tuent pas la cellule : le **rouge neutre** colore la vacuole.

- Épiderme interne d’oignon : on soulève un petit carré avec une pince.
- Muqueuse de la joue : on frotte doucement l’intérieur de la joue avec un coton-tige propre, à **usage unique**.

**b) Observation après fixation et coloration.** Pour garder l’objet et mieux voir les structures :

| Étape | Rôle |
|---|---|
| Fixation (alcool, formol) | tuer les cellules sans les déformer |
| Inclusion dans la paraffine | durcir le tissu |
| Coupe au microtome | obtenir une tranche de 5 à 10 µm |
| Coloration | rendre visibles des structures transparentes |
| Montage | conserver la préparation |

| Colorant | Structure colorée |
|---|---|
| Bleu de méthylène | noyau, en bleu |
| Eau iodée | amidon, en bleu-noir ; noyau, en jaune |
| Carmin acétique ou orcéine | chromosomes, en rouge |
| Rouge neutre | vacuole |

## 4. Les microscopes électroniques
Un **faisceau d’électrons** remplace la lumière et des bobines magnétiques remplacent les lentilles.

| | Microscope optique | Microscope électronique à transmission (MET) |
|---|---|---|
| Rayonnement | lumière | électrons |
| Pouvoir séparateur | 0,2 µm | environ 0,2 nm |
| Grossissement utile | jusqu’à 1 500 | jusqu’à 500 000 et plus |
| Objet | vivant ou fixé, mince | toujours mort, coupe d’environ 0,05 µm, dans le vide |
| Image | en couleurs | en noir et blanc |
| Ce que l’on voit | la **structure** | l’**ultrastructure** (organites en détail) |

Le microscope électronique **à balayage** (MEB) donne des images en relief de la surface des objets. Une image publiée en couleurs a été coloriée par ordinateur.

## 5. Isoler et cultiver
**Fractionnement cellulaire.** On broie un tissu dans un liquide froid, puis on fait tourner le broyat très vite dans une **centrifugeuse**. Les organites les plus lourds tombent les premiers.

[[centrifugation]]

On peut ainsi étudier le rôle de chaque organite séparément.

**Culture de cellules.** Des cellules placées dans un milieu nutritif stérile, à bonne température, se divisent : on teste sur elles des médicaments, sans danger pour un patient.

**Marquage.** On fournit à la cellule une molécule contenant un atome radioactif ou une molécule fluorescente : on suit ensuite son trajet.

## 6. Dessiner et mesurer
Un dessin d’observation est fait au crayon, il est **légendé**, porte un **titre** et le **grossissement**.

$$\text{taille réelle} = \frac{\text{taille sur l’image}}{\text{grossissement}}$$

Il faut convertir les deux tailles dans la même unité.`,
  figures: {
    echelle: { titre: 'Ordres de grandeur : domaines de l’œil, du microscope optique et du microscope électronique (chaque graduation est 10 fois plus petite que la précédente).', vue: [-0.6, 15.6, -1.6, 5.4], l: 500, objets: [['vec', 0, 2, 15.4, 2, '', { c: 'n', e: 1.8 }], ...['1 mm', '0,1 mm', '10 µm', '1 µm', '0,1 µm', '10 nm', '1 nm'].flatMap((t, i) => [['seg', 0.8 + i * 2.2, 1.85, 0.8 + i * 2.2, 2.15], ['txt', 0.8 + i * 2.2, 1.35, t, { s: 12 }]]), ['seg', 0, 0.4, 3, 0.4, { c: 'v', e: 6 }], ['txt', 1.5, -0.1, 'œil', { c: 'v', s: 13 }], ['seg', 0.8, -0.6, 9.4, -0.6, { c: 'b', e: 6 }], ['txt', 7, -1.1, 'microscope optique', { c: 'b', s: 13 }], ['seg', 5, 0.4, 14.9, 0.4, { c: 'r', e: 6 }], ['txt', 12, -0.1, 'microscope électronique', { c: 'r', s: 13 }], ['vec', 3.6, 4.2, 3.6, 2.3, '', { c: 'g' }], ['txt', 3.4, 4.6, 'cellule végétale', { s: 12 }], ['vec', 5.6, 3.4, 5, 2.3, '', { c: 'g' }], ['txt', 6.1, 3.8, 'cellule animale', { s: 12 }], ['vec', 7.4, 2.9, 7.4, 2.3, '', { c: 'g' }], ['txt', 8.4, 3.1, 'bactérie', { s: 12 }], ['vec', 10, 4.2, 10, 2.3, '', { c: 'g' }], ['txt', 10, 4.6, 'virus', { s: 12 }], ['vec', 12.3, 3.4, 12.3, 2.3, '', { c: 'g' }], ['txt', 12.6, 3.8, 'membrane (7 nm)', { s: 12 }]] },
    microscope: { titre: 'Les parties du microscope optique.', vue: [-1.4, 15.4, -0.6, 11.4], l: 420, h: 330, objets: [['rect', 2.6, 0, 6, 0.8, { f: '#cbd5e1', c: 'n' }], ['poly', [[7.4, 0.8], [8.4, 0.8], [8.6, 5.5], [7, 8.6], [5.6, 8.6], [5.6, 7.7], [6.6, 7.7], [7.5, 5.2]], { f: '#94a3b8', c: 'n' }], ['rect', 3, 3.7, 4.6, 0.4, { f: '#475569', c: 'n' }], ['rect', 4.1, 6.4, 1.6, 3.2, { f: '#e2e8f0', c: 'n' }], ['rect', 4.4, 9.6, 1, 0.9, { f: '#475569', c: 'n' }], ['rect', 4.6, 4.7, 0.6, 1.7, { f: '#64748b', c: 'n' }], ['poly', [[5.3, 6.4], [6.2, 5.2], [5.8, 4.9], [5.2, 5.8]], { f: '#64748b', c: 'n' }], ['cer', 8.2, 4.6, 0.6, { f: '#e2e8f0', c: 'n' }], ['cer', 8.2, 3.1, 0.35, { f: '#e2e8f0', c: 'n' }], ['rect', 4.2, 0.8, 1.4, 0.7, { f: 'j', c: 'o' }], ['poly', [[4.5, 1.5], [5.3, 1.5], [5, 3.7], [4.8, 3.7]], { f: 'j', c: 'o' }], ['rect', 3.6, 4.1, 2.6, 0.16, { f: '#7dd3fc', c: 'b' }], ...[[4.4, 10, 2.6, 10.3, 'oculaire', 'end'], [4.6, 5.2, 2.6, 6.2, 'objectif', 'end'], [3.6, 4.2, 2.2, 4.8, 'lame et objet', 'end'], [3, 3.9, 2, 3.4, 'platine', 'end'], [4.2, 1.1, 2.2, 1.6, 'lampe', 'end'], [8.8, 4.6, 9.8, 5, 'vis macrométrique', 'start'], [8.55, 3.1, 9.8, 3.1, 'vis micrométrique', 'start'], [5.6, 8, 9, 9, 'potence et tube', 'start']].flatMap(([a, b, c, d, t, p]) => [['seg', a, b, c, d, { c: 'g' }], ['txt', c + (p === 'end' ? -0.15 : 0.15), d, t, { a: p, s: 13 }]])] },
    centrifugation: { titre: 'Centrifugation différentielle : à chaque étape on tourne plus vite et plus longtemps.', vue: [-0.4, 16.4, -1.6, 4.6], l: 500, objets: [...[['noyaux', '1 000 g', '#a5b4fc'], ['mitochondries,', '10 000 g', '#fca5a5'], ['membranes', '100 000 g', '#fcd34d'], ['ribosomes', '200 000 g', '#86efac']].flatMap(([n, v, f], i) => { const x = 0.6 + i * 4.3; return [['poly', [[x, 3], [x, 0.7], [x + 0.5, 0.1], [x + 1, 0.7], [x + 1, 3]], { f: '#e0f2fe', c: 'n' }], ['poly', [[x, 0.7], [x + 0.5, 0.1], [x + 1, 0.7]], { f, c: 'n' }], ['txt', x + 0.5, 3.6, v, { s: 12, c: 'g' }], ['txt', x + 0.5, -0.5, n, { s: 13 }], ...(i === 1 ? [['txt', x + 0.5, -1.1, 'chloroplastes', { s: 13 }]] : []), ...(i < 3 ? [['vec', x + 1.4, 1.8, x + 3.8, 1.8, 'liquide', { c: 'b', dy: -12 }]] : [])]; })] },
  },
  essentiel: [
    ['f', 'Grossissement', 'Grossissement total = objectif × oculaire ; taille réelle = taille de l’image ÷ grossissement.'],
    ['d', 'Pouvoir séparateur', 'Plus petite distance entre deux points vus séparés : 0,2 µm (optique), 0,2 nm (électronique).'],
    ['p', 'Deux microscopes', 'Optique : cellules vivantes, en couleurs, structure. Électronique : objets morts, noir et blanc, ultrastructure.'],
    ['m', 'Préparation', 'Objet mince, entre lame et lamelle, avec un colorant adapté ; commencer par le plus faible objectif.'],
    ['p', 'Fractionnement', 'La centrifugation sépare les organites selon leur masse et leur taille.'],
  ],
  exemples: [
    X('Calculer une taille réelle', T`Sur une photographie prise au grossissement 400, une cellule d’oignon mesure 6 cm de long. Quelle est sa taille réelle en micromètres ?`,
      T`6 cm = 60 mm = 60 000 µm. ¶ $\dfrac{60000}{400} = 150$ µm.`,
      'La cellule mesure 150 µm, soit 0,15 mm.'),
    X('Mesurer avec le champ du microscope', T`Au grossissement 100, le diamètre du champ est 1,6 mm. On voit 8 cellules bout à bout le long du diamètre. Quelle est la longueur d’une cellule ? Quel est le diamètre du champ au grossissement 400 ?`,
      T`$\dfrac{1600}{8} = 200$ µm par cellule. ¶ Quand le grossissement est multiplié par 4, le champ est divisé par 4 : $\dfrac{1{,}6}{4} = 0{,}4$ mm.`,
      'Une cellule mesure 200 µm ; le champ n’est plus que de 0,4 mm au grossissement 400.'),
    X('Choisir une technique', T`Quelle technique choisir pour : a) voir des cellules sanguines vivantes bouger ; b) voir les deux membranes d’une mitochondrie ; c) étudier l’activité des mitochondries seules ?`,
      T`a) L’objet doit rester vivant : microscope optique. ¶ b) Les deux membranes sont séparées de quelques nanomètres, bien moins que 0,2 µm : microscope électronique à transmission. ¶ c) Il faut isoler les mitochondries : fractionnement cellulaire par centrifugation.`,
      'Microscope optique ; microscope électronique ; centrifugation.'),
  ],
  exercices: [
    N(1, 'Un microscope a un oculaire × 10 et un objectif × 40. Quel est son grossissement total ?', 400, T`$10 \times 40 = 400$.`, { calc: () => 10 * 40 }),
    C(1, 'Le pouvoir séparateur du microscope optique est environ :', '0,2 mm ¶ 0,2 µm ¶ 0,2 nm ¶ 2 mm', 1, 'La lumière ne permet pas de voir des détails plus fins.'),
    C(1, 'Pour voir l’amidon d’une cellule de pomme de terre, on utilise :', 'le bleu de méthylène ¶ l’eau iodée ¶ le rouge neutre ¶ le carmin', 1, 'L’amidon devient bleu-noir.'),
    N(1, 'Convertir 0,05 mm en micromètres.', 50, T`$0{,}05 \times 1000 = 50$ µm.`, { unite: 'µm', calc: () => 0.05 * 1000, tol: 1e-6 }),
    C(1, 'Au début d’une observation, on place :', 'l’objectif le plus fort ¶ l’objectif le plus faible ¶ aucun objectif ¶ l’oculaire le plus fort', 1, 'Le champ est plus large et on ne risque pas de casser la lame.'),
    N(2, 'Une bactérie de 2 µm est photographiée au grossissement 20 000. Quelle est sa longueur sur la photographie, en centimètres ?', 4, T`$2 \times 20000 = 40000$ µm, soit 40 mm ou 4 cm.`, { unite: 'cm', calc: () => (2 * 20000) / 10000 }),
    L(2, T`Un élève écrit : « J’ai observé au microscope optique, au grossissement 600, un ribosome (20 nm) dans une cellule vivante de foie, colorée au bleu de méthylène. »

1. Relever deux erreurs et les expliquer.
2. Avec quel instrument peut-on voir les ribosomes ?`,
      T`**Première erreur** : le ribosome (20 nm) est dix fois plus petit que le pouvoir séparateur du microscope optique (200 nm) : on ne peut pas le voir. ¶ **Seconde erreur** : le bleu de méthylène, à la dose habituelle, et la préparation d’un tissu de foie tuent les cellules : elles ne sont plus vivantes. ¶ Avec un **microscope électronique à transmission**.`),
    N(2, 'Sur un dessin, une mitochondrie mesure 4 cm. Sa taille réelle est 2 µm. Quel est le grossissement du dessin ?', 20000, T`4 cm = 40 000 µm. ¶ $\dfrac{40000}{2} = 20000$.`, { calc: () => 40000 / 2 }),
    L(2, T`On veut observer des cellules de la joue.

1. Écrire le protocole en cinq étapes, avec les précautions d’hygiène.
2. Pourquoi ajoute-t-on du bleu de méthylène ?
3. Quelles structures verra-t-on ? Lesquelles ne verra-t-on pas ?`,
      T`Frotter doucement l’intérieur de la joue avec un **coton-tige neuf** ; étaler sur une lame propre ; ajouter une goutte de bleu de méthylène ; poser la lamelle en l’inclinant pour chasser les bulles ; observer au faible, puis au fort grossissement. Jeter le coton-tige après usage. ¶ Les cellules sont transparentes : le colorant fait apparaître le **noyau**. ¶ On voit la membrane, le cytoplasme et le noyau ; on ne voit pas les ribosomes, ni le détail des mitochondries.`),
    L(2, T`On centrifuge un broyat de foie. Résultats : le culot 1 contient beaucoup d’ADN ; le culot 2 consomme du dioxygène ; le culot 3, obtenu à très grande vitesse, contient de petits grains qui fabriquent des protéines.

1. Quels organites contient chaque culot ?
2. Pourquoi faut-il travailler à froid ?
3. Classer ces organites du plus lourd au plus léger.`,
      T`Culot 1 : **noyaux** ; culot 2 : **mitochondries** ; culot 3 : **ribosomes**. ¶ Le froid ralentit les enzymes libérées par le broyage, qui détruiraient les organites. ¶ Noyaux, mitochondries, ribosomes : les plus lourds tombent aux plus faibles vitesses.`),
    N(3, 'Au grossissement 100, le diamètre du champ est 1 800 µm. Au grossissement 600, combien de cellules de 30 µm peut-on aligner sur le diamètre du champ ?', 10, T`Le grossissement est multiplié par 6, donc le champ mesure $\dfrac{1800}{6} = 300$ µm. ¶ $\dfrac{300}{30} = 10$ cellules.`, { calc: () => 1800 / 6 / 30 }),
    L(3, T`**Étude d’une image.** Une photographie au microscope électronique (grossissement 40 000) montre une cellule végétale. On mesure sur l’image : épaisseur de la paroi 1,6 cm ; diamètre d’un chloroplaste 16 cm ; distance entre les deux membranes du chloroplaste 0,8 mm.

1. Calculer les trois dimensions réelles.
2. Lesquelles seraient visibles au microscope optique ? Justifier.
3. La cellule mesure en réalité 60 µm. Quelle serait la taille de son image entière à ce grossissement ? Conclure sur le nombre de photographies nécessaires.`,
      T`Paroi : $\dfrac{16}{40000} = 0{,}0004$ mm, soit **0,4 µm** ; chloroplaste : $\dfrac{160}{40000} = 0{,}004$ mm, soit **4 µm** ; distance entre membranes : $\dfrac{0{,}8}{40000} = 0{,}00002$ mm, soit **20 nm**. ¶ La paroi et le chloroplaste, plus grands que 0,2 µm ; la double membrane apparaîtrait comme un seul trait. ¶ $60 \times 40000 = 2400000$ µm, soit **2,4 m** : une photographie ne montre qu’une petite partie de la cellule ; il faut en assembler beaucoup.`),
  ],
  questions: [
    V('Pourquoi l’objet doit-il être mince ?', 'La lumière ou les électrons doivent le traverser ; trop épais, il apparaît noir et les cellules se superposent.'),
    V('Pourquoi ne peut-on pas observer une cellule vivante au microscope électronique ?', 'L’objet est placé dans le vide et bombardé d’électrons, après avoir été fixé et coupé.'),
    V('Grossir davantage donne-t-il toujours plus de détails ?', 'Non : au-delà de la limite fixée par le pouvoir séparateur, l’image est plus grande mais floue.'),
    V('Pourquoi colore-t-on les préparations ?', 'La plupart des structures cellulaires sont transparentes ; un colorant se fixe sur certaines d’entre elles et crée un contraste.'),
  ],
  quiz: [
    Q('1 µm est égal à :', '1 000 mm ¶ 0,001 mm ¶ 0,01 mm ¶ 10 nm', 1, 'Un millième de millimètre.'),
    Q('Le microscope électronique utilise :', 'des rayons X ¶ un faisceau d’électrons ¶ la lumière bleue ¶ des ultrasons', 1, 'C’est ce qui lui donne un très bon pouvoir séparateur.'),
    Q('Quand on passe à un objectif plus fort, le champ observé est :', 'plus grand ¶ plus petit ¶ identique ¶ plus lumineux', 1, 'On voit une zone plus petite, mais plus agrandie.'),
    Q('Le microtome sert à :', 'colorer ¶ couper des tranches fines ¶ centrifuger ¶ compter les cellules', 1, 'Les coupes mesurent quelques micromètres.'),
    Q('Lors d’une centrifugation, les premiers organites à tomber sont :', 'les ribosomes ¶ les mitochondries ¶ les noyaux ¶ les membranes', 2, 'Ce sont les plus gros et les plus lourds.'),
    Q('Un colorant vital :', 'tue la cellule ¶ colore sans tuer la cellule ¶ colore seulement l’amidon ¶ est toujours rouge', 1, 'Exemple : le rouge neutre dilué.'),
  ],
  controles: [
    ['champ', () => [1.6 / 4, 0.4, 1e-9]],
  ],
});
