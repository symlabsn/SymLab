// Mathématiques Seconde S, M6 : géométrie dans l'espace. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

// Cube en perspective cavalière : arête 3, fuyantes à 35° avec un coefficient 0,5.
const F = [3 * 0.5 * Math.cos(0.61), 3 * 0.5 * Math.sin(0.61)];
const P = { A: [0, 0], B: [3, 0], C: [3 + F[0], F[1]], D: F, E: [0, 3], F: [3, 3], G: [3 + F[0], 3 + F[1]], H: [F[0], 3 + F[1]] };
const s = (a, b, o) => ['seg', ...P[a], ...P[b], o];
const cube = [s('A', 'D', { c: 'g', t: 1 }), s('D', 'C', { c: 'g', t: 1 }), s('D', 'H', { c: 'g', t: 1 }), s('A', 'B'), s('B', 'C'), s('A', 'E'), s('B', 'F'), s('C', 'G'), s('E', 'F'), s('F', 'G'), s('G', 'H'), s('H', 'E')];
const lettres = [['A', 'so'], ['B', 's'], ['C', 'e'], ['D', 'no'], ['E', 'o'], ['F', 'se'], ['G', 'ne'], ['H', 'n']].map(([k, p]) => ['pt', ...P[k], k, p]);
const milieu = (a, b, t = 0.5) => [P[a][0] + t * (P[b][0] - P[a][0]), P[a][1] + t * (P[b][1] - P[a][1])];
const cadre = [-0.7, 5, -0.6, 4.6];

export default chapitre('maths-2nde-s:M6', {
  source: source('chapitre M6'),
  objectifs: T`
Représenter un solide en perspective cavalière et extraire une figure plane.
Connaître les propriétés de base des points, droites et plans et les façons de déterminer un plan.
Reconnaître les positions relatives de deux droites, d’une droite et d’un plan, de deux plans.
Démontrer un parallélisme ou une orthogonalité dans l’espace.
Déterminer l’intersection de deux plans et construire la section d’un solide par un plan.`,
  prerequis: T`
Solides usuels du collège : pavé, prisme, pyramide, cylindre, cône.
Théorèmes de Pythagore et de Thalès.
Propriétés des triangles et des quadrilatères particuliers.`,
  cours: T`
## 1. Représenter un solide en perspective cavalière
La **perspective cavalière** dessine un solide sur une feuille en suivant quatre règles :

1. Une figure située dans un plan **de face** (frontal) est dessinée en vraie grandeur.
2. Les droites perpendiculaires au plan frontal, les **fuyantes**, sont dessinées parallèles entre elles, inclinées (souvent à 30° ou 45°).
3. Sur les fuyantes, les longueurs sont multipliées par un même **coefficient de réduction** (souvent 0,5).
4. Les arêtes cachées sont en **pointillés**.

[[cube]]

**Ce que la perspective conserve** : l’alignement, le parallélisme, les milieux et les rapports de longueurs sur une même droite.

**Ce qu’elle ne conserve pas** : les longueurs, les angles, les angles droits. Deux droites qui se croisent sur le dessin ne se coupent **pas forcément** dans l’espace.

> Pour calculer une longueur ou un angle, on **extrait** du solide la figure plane qui les contient, on la redessine en vraie grandeur, et on utilise la géométrie plane.

## 2. Propriétés de base et détermination d’un plan
**Propriétés admises.**
- Par deux points distincts passe une seule droite ; par trois points **non alignés** passe un seul plan.
- Si deux points d’une droite sont dans un plan, toute la droite est dans ce plan.
- Si deux plans distincts ont un point commun, leur intersection est une **droite** qui passe par ce point.
- Dans chaque plan de l’espace, tous les théorèmes de géométrie plane s’appliquent.

**Quatre façons de déterminer un plan** : trois points non alignés ; une droite et un point extérieur ; deux droites sécantes ; deux droites strictement parallèles.

Des points ou des droites sont **coplanaires** s’ils sont dans un même plan.

## 3. Positions relatives
**Deux droites.** Elles sont **coplanaires** (sécantes ou parallèles) ou **non coplanaires**. Dans l’espace, deux droites sans point commun ne sont donc pas toujours parallèles : sur le cube, $(AB)$ et $(CG)$ n’ont aucun point commun et ne sont pas parallèles.

**Une droite et un plan.** La droite est **sécante** au plan (un seul point commun), ou **parallèle** au plan (aucun point commun, ou droite contenue dans le plan).

**Deux plans.** Ils sont **sécants** (leur intersection est une droite) ou **parallèles** (aucun point commun, ou confondus).

## 4. Parallélisme
**Droite parallèle à un plan.** Une droite est parallèle à un plan si, et seulement si, elle est parallèle à **une** droite de ce plan.

**Plans parallèles.** Deux plans sont parallèles si l’un contient **deux droites sécantes** parallèles à l’autre plan.

**Droites parallèles.**
- Deux droites parallèles à une même troisième sont parallèles entre elles.
- Si deux plans sont parallèles, tout plan qui coupe l’un coupe l’autre, et les deux droites d’intersection sont **parallèles**.
- **Théorème du toit.** Si deux plans sécants contiennent respectivement deux droites parallèles $(d_1)$ et $(d_2)$, alors leur intersection est parallèle à $(d_1)$ et $(d_2)$.

[[toit]]

## 5. Sections planes
La **section** d’un solide par un plan est le polygone formé par les intersections du plan avec les faces.

**Méthode.**
1. Joindre deux points de la section situés dans une **même face**.
2. Prolonger un segment de la section et une arête d’un même plan pour trouver leur point commun, qui se trouve dans une autre face.
3. Utiliser le parallélisme : dans un cube ou un pavé, un plan coupe deux faces opposées selon des segments **parallèles**.
4. Continuer jusqu’à refermer le polygone.

[[section]]

Sur cette figure, $I$, $J$, $K$ sont les milieux de $[AE]$, $[EF]$ et $[FG]$. En continuant avec des parallèles, on obtient un **hexagone** : le plan coupe les six faces du cube.

## 6. Orthogonalité
**Droites orthogonales.** Deux droites de l’espace sont **orthogonales** si leurs parallèles menées par un même point sont perpendiculaires. On réserve le mot « perpendiculaires » aux droites sécantes. Sur le cube, $(AB)$ et $(CG)$ sont orthogonales sans être sécantes.

**Droite perpendiculaire à un plan.** Une droite est perpendiculaire à un plan si elle est orthogonale à **toutes** les droites de ce plan.

**Théorème fondamental.** Pour qu’une droite soit perpendiculaire à un plan, il suffit qu’elle soit orthogonale à **deux droites sécantes** de ce plan.

**Conséquences.**
- Par un point, il passe une seule droite perpendiculaire à un plan donné, et un seul plan perpendiculaire à une droite donnée.
- Deux droites perpendiculaires à un même plan sont parallèles ; deux plans perpendiculaires à une même droite sont parallèles.

**Plans perpendiculaires.** Deux plans sont perpendiculaires si l’un contient une droite perpendiculaire à l’autre.

> Deux plans perpendiculaires à un même troisième ne sont **pas** forcément parallèles : pense à deux murs d’une pièce et au sol.

## 7. Longueurs et volumes utiles
- Diagonale d’un pavé de dimensions $a$, $b$, $c$ : $d = \sqrt{a^2 + b^2 + c^2}$. Pour un cube : $d = a\sqrt3$.
- Volume d’un prisme ou d’un cylindre : $V = B \times h$ ; d’une pyramide ou d’un cône : $V = \frac13B \times h$.
- Une section parallèle à la base d’une pyramide est une **réduction** de rapport $k$ : longueurs $\times k$, aires $\times k^2$, volumes $\times k^3$.

## 8. Rédiger une démonstration
**Pour montrer qu’une droite est perpendiculaire à un plan** : citer deux droites **sécantes** du plan et montrer que la droite est orthogonale à chacune.

**Pour montrer que deux droites sont orthogonales** : montrer que l’une est perpendiculaire à un plan qui contient l’autre. C’est la méthode la plus efficace.

**Erreurs fréquentes.**
- Appliquer Thalès ou Pythagore à des points qui ne sont pas dans un même plan.
- Lire une intersection sur le dessin sans vérifier que les droites sont coplanaires.
- Oublier le mot « sécantes » dans les théorèmes sur les plans.`,
  figures: {
    cube: { titre: 'Un cube en perspective cavalière. Les trois arêtes cachées partent de $D$.', vue: cadre, l: 330, objets: [...cube, ...lettres] },
    toit: { titre: T`Théorème du toit : $(d_1) \parallel (d_2)$, donc $(\Delta)$ leur est parallèle.`, vue: [-0.3, 8.3, -0.4, 4.3], l: 400, objets: [['poly', [[0, 0], [5.4, 0], [7.4, 3], [2, 3]], { f: 'b', c: 'b' }], ['poly', [[2, 3], [7.4, 3], [8, 1.2], [6.2, 1.2]], { f: 'j', c: 'o' }], ['seg', 2, 3, 7.4, 3, { c: 'r', e: 3, nom: '(Δ)', dy: -10 }], ['seg', 0.8, 1.2, 6.2, 1.2, { c: 'v', e: 2.4, nom: '(d_1)', dy: -8 }], ['seg', 6.95, 1.8, 7.8, 1.8, { c: 'v', e: 2.4, nom: '(d_2)', dy: -8 }]] },
    section: { titre: T`Section du cube par le plan $(IJK)$ : un hexagone.`, vue: cadre, l: 330, objets: [['poly', [milieu('A', 'E'), milieu('E', 'F'), milieu('F', 'G'), milieu('G', 'C'), milieu('C', 'D'), milieu('D', 'A')], { f: 'r', c: 'r', o: 0.7 }], ...cube, ['pt', ...milieu('A', 'E'), 'I', 'o', { c: 'r' }], ['pt', ...milieu('E', 'F'), 'J', 'n', { c: 'r' }], ['pt', ...milieu('F', 'G'), 'K', 'no', { c: 'r' }], ['pt', ...milieu('G', 'C'), '', 'e', { c: 'r' }], ['pt', ...milieu('C', 'D'), '', 'e', { c: 'r' }], ['pt', ...milieu('D', 'A'), '', 'e', { c: 'r' }], ...lettres] },
  },
  essentiel: [
    ['p', 'Déterminer un plan', T`Trois points non alignés, une droite et un point extérieur, deux droites sécantes ou deux droites strictement parallèles.`],
    ['p', 'Droite parallèle à un plan', T`Il suffit qu’elle soit parallèle à une droite du plan.`],
    ['p', 'Plans parallèles', T`Il suffit que l’un contienne deux droites sécantes parallèles à l’autre. Un troisième plan les coupe selon deux droites parallèles.`],
    ['p', 'Théorème du toit', T`Deux plans sécants qui contiennent deux droites parallèles se coupent selon une droite parallèle à ces droites.`],
    ['p', 'Droite perpendiculaire à un plan', T`Il suffit qu’elle soit orthogonale à deux droites **sécantes** du plan ; elle est alors orthogonale à toutes les droites du plan.`],
    ['f', 'Diagonale et volumes', T`Pavé : $d = \sqrt{a^2 + b^2 + c^2}$. Pyramide et cône : $V = \frac13B \times h$.`],
  ],
  exemples: [
    X('Démontrer qu’une droite est perpendiculaire à un plan', T`$ABCDEFGH$ est un cube. Démontrer que $(BD)$ est perpendiculaire au plan $(ACE)$ et en déduire que $(BD)$ et $(EC)$ sont orthogonales.`,
      T`$ABCD$ est un carré : ses diagonales sont perpendiculaires, donc $(BD) \perp (AC)$. ¶ $(AE)$ est perpendiculaire au plan $(ABC)$, donc orthogonale à toutes les droites de ce plan, en particulier à $(BD)$. ¶ $(AC)$ et $(AE)$ sont deux droites sécantes du plan $(ACE)$ : $(BD)$ est perpendiculaire à ce plan. ¶ $(EC)$ est contenue dans $(ACE)$.`,
      T`$(BD) \perp (ACE)$, donc $(BD)$ est orthogonale à $(EC)$, bien que ces droites ne se coupent pas.`),
    X('Trouver l’intersection de deux plans', T`$SABCD$ est une pyramide dont la base $ABCD$ est un parallélogramme de centre $O$. Déterminer l’intersection des plans $(SAC)$ et $(SBD)$, puis celle des plans $(SAB)$ et $(SCD)$.`,
      T`$S$ est commun aux deux premiers plans. $O$ est le milieu de $[AC]$ et de $[BD]$ : il est aussi dans les deux plans. Leur intersection est $(SO)$. ¶ $S$ est commun à $(SAB)$ et $(SCD)$, qui sont distincts : ils se coupent selon une droite $(\Delta)$ passant par $S$. ¶ $(AB)$ est dans $(SAB)$, $(CD)$ est dans $(SCD)$ et $(AB) \parallel (CD)$. On applique le théorème du toit.`,
      T`$(SAC) \cap (SBD) = (SO)$ et $(SAB) \cap (SCD)$ est la parallèle à $(AB)$ passant par $S$.`),
    X('Calculer une longueur en extrayant une figure', T`$ABCDEFGH$ est un pavé droit avec $AB = 6$ cm, $AD = 3$ cm et $AE = 2$ cm. Calculer $AG$ et l’angle $\widehat{GAC}$ au degré près.`,
      T`Dans le rectangle $ABCD$ : $AC^2 = 36 + 9 = 45$. ¶ $(CG)$ est perpendiculaire au plan $(ABC)$, donc à $(AC)$ : $ACG$ est rectangle en $C$. ¶ $AG^2 = 45 + 4 = 49$, donc $AG = 7$ cm. ¶ $\sin\widehat{GAC} = \frac{CG}{AG} = \frac27$.`,
      T`$AG = 7$ cm et $\widehat{GAC} \approx 17^\circ$.`),
  ],
  exercices: [
    C(1, T`Sur le cube $ABCDEFGH$, les droites $(AB)$ et $(FG)$ sont :`, T`parallèles ¶ sécantes ¶ non coplanaires ¶ confondues`, 2, T`$(AB)$ est parallèle à $(EF)$, qui coupe $(FG)$ en $F$. ¶ $(AB)$ et $(FG)$ n’ont pas de point commun et ne sont pas parallèles : elles sont non coplanaires.`),
    C(1, T`Laquelle de ces données ne détermine pas un plan ?`, T`deux droites sécantes ¶ trois points alignés ¶ une droite et un point extérieur ¶ deux droites strictement parallèles`, 1, T`Par trois points alignés passe une infinité de plans, comme les pages d’un livre autour de la reliure.`),
    N(1, T`Un cube a une arête de 6 cm. Calculer la longueur de sa grande diagonale, au dixième.`, 10.4, T`$d = 6\sqrt3 \approx 10{,}4$ cm.`, { unite: 'cm', tol: 0.05, calc: () => 6 * Math.sqrt(3) }),
    N(1, T`Une pyramide à base carrée de côté 4 cm a une hauteur de 9 cm. Calculer son volume.`, 48, T`$V = \frac13 \times 4^2 \times 9 = 48$ cm³.`, { unite: 'cm³', calc: () => (16 * 9) / 3 }),
    C(2, T`Deux droites orthogonales à une même troisième dans l’espace sont :`, T`toujours parallèles ¶ toujours sécantes ¶ toujours orthogonales entre elles ¶ dans n’importe quelle position`, 3, T`Sur le cube, $(AB)$ et $(AD)$ sont toutes deux orthogonales à $(AE)$, et elles sont sécantes. $(AB)$ et $(EF)$ le sont aussi, et elles sont parallèles.`),
    N(2, T`Une pyramide de hauteur 12 cm est coupée par un plan parallèle à la base, à 9 cm du sommet. Le volume de la pyramide entière est 320 cm³. Calculer le volume de la petite pyramide.`, 135, T`Le rapport de réduction est $k = \frac{9}{12} = 0{,}75$. ¶ $320 \times 0{,}75^3 = 320 \times 0{,}421875 = 135$ cm³.`, { unite: 'cm³', calc: () => 320 * 0.75 ** 3 }),
    L(2, T`$ABCD$ est un tétraèdre. $I$, $J$, $K$ sont les milieux de $[AB]$, $[AC]$ et $[AD]$.

1. Démontrer que $(IJ)$ est parallèle au plan $(BCD)$.
2. Démontrer que les plans $(IJK)$ et $(BCD)$ sont parallèles.`,
      T`Dans le plan $(ABC)$, le théorème des milieux donne $(IJ) \parallel (BC)$. $(BC)$ est contenue dans $(BCD)$, donc **$(IJ) \parallel (BCD)$**. ¶ De même, dans $(ACD)$, $(JK) \parallel (CD)$, donc $(JK) \parallel (BCD)$. ¶ $(IJ)$ et $(JK)$ sont deux droites **sécantes** du plan $(IJK)$, toutes deux parallèles à $(BCD)$ : **les plans sont parallèles**.`),
    L(2, T`$ABCD$ est un tétraèdre. $I$ est le milieu de $[AB]$ et $J$ est le point de $[AC]$ tel que $AJ = \frac14AC$.

1. Pourquoi les droites $(IJ)$ et $(BC)$ sont-elles sécantes ?
2. On note $K$ leur point commun. Déterminer l’intersection des plans $(IJD)$ et $(BCD)$.`,
      T`$I$, $J$, $B$, $C$ sont dans le plan $(ABC)$. $\frac{AI}{AB} = \frac12$ et $\frac{AJ}{AC} = \frac14$ : les rapports sont différents, donc $(IJ)$ n’est pas parallèle à $(BC)$. Deux droites coplanaires non parallèles sont **sécantes**. ¶ $K \in (IJ)$ donc $K \in (IJD)$ ; $K \in (BC)$ donc $K \in (BCD)$. ¶ $D$ est aussi commun aux deux plans : **$(IJD) \cap (BCD) = (KD)$**.`),
    L(3, T`$ABCDEFGH$ est un cube d’arête 4 cm. $M$ est le milieu de $[EF]$ et $N$ celui de $[EH]$.

1. Démontrer que $(MN)$ est parallèle à $(FH)$, puis à $(BD)$.
2. En déduire la section du cube par le plan $(MNB)$ et sa nature.
3. Calculer les longueurs des quatre côtés de cette section.`,
      T`Dans le triangle $EFH$, le théorème des milieux donne $(MN) \parallel (FH)$. $BFHD$ est un rectangle, donc $(FH) \parallel (BD)$ : **$(MN) \parallel (BD)$**. ¶ $(MN)$ et $(BD)$ parallèles sont coplanaires : $D$ est dans le plan $(MNB)$. La section est **$MNDB$**, un **trapèze** de bases $[MN]$ et $[BD]$. ¶ $BD = 4\sqrt2$ cm et $MN = \frac12FH = 2\sqrt2$ cm. ¶ Dans le carré $ABFE$ : $BM^2 = BF^2 + FM^2 = 16 + 4 = 20$, donc $BM = 2\sqrt5$ cm. De même $DN = 2\sqrt5$ cm : le trapèze est **isocèle**.`,
      { fig: { titre: 'La section $MNDB$ est un trapèze isocèle.', vue: cadre, l: 330, objets: [['poly', [milieu('E', 'F'), milieu('E', 'H'), P.D, P.B], { f: 'r', c: 'r', o: 0.7 }], ...cube, ['pt', ...milieu('E', 'F'), 'M', 's', { c: 'r' }], ['pt', ...milieu('E', 'H'), 'N', 'no', { c: 'r' }], ...lettres] } }),
    L(3, T`$ABC$ est un triangle rectangle en $B$. Sur la perpendiculaire en $A$ au plan $(ABC)$, on place un point $S$ distinct de $A$.

1. Démontrer que $(BC)$ est perpendiculaire au plan $(SAB)$.
2. En déduire que le triangle $SBC$ est rectangle.
3. $H$ est le pied de la hauteur issue de $A$ dans le triangle $SAB$. Démontrer que $(AH)$ est perpendiculaire au plan $(SBC)$.`,
      T`$(BC) \perp (AB)$ car $ABC$ est rectangle en $B$. $(SA)$ est perpendiculaire à $(ABC)$, donc orthogonale à $(BC)$. $(AB)$ et $(SA)$ sont sécantes : **$(BC) \perp (SAB)$**. ¶ $(SB)$ est dans $(SAB)$, donc $(BC) \perp (SB)$ : **$SBC$ est rectangle en $B$**. ¶ $(AH) \perp (SB)$ par définition de $H$. $(AH)$ est dans $(SAB)$, donc $(BC) \perp (AH)$. ¶ $(SB)$ et $(BC)$ sont deux droites sécantes du plan $(SBC)$ : **$(AH) \perp (SBC)$**.`),
    L(3, T`**Problème : un grenier à mil.** Un grenier a la forme d’un pavé droit $ABCDEFGH$ surmonté d’une pyramide régulière $OEFGH$. $AB = AD = 3$ m, $AE = 2$ m et la hauteur de la pyramide est 1 m.

1. Calculer le volume total du grenier.
2. Calculer la longueur d’une arête $[OE]$, au centième.
3. $I$ est le milieu de $[EF]$. Montrer que $(OI) \perp (EF)$ et calculer $OI$, puis l’aire du toit au dixième de m².`,
      T`Pavé : $3 \times 3 \times 2 = 18$ m³. Pyramide : $\frac13 \times 9 \times 1 = 3$ m³. **Total : 21 m³**. ¶ Soit $K$ le centre du carré $EFGH$ : $EK = \frac{3\sqrt2}{2}$, $EK^2 = 4{,}5$. $OE^2 = 1 + 4{,}5 = 5{,}5$, donc **$OE \approx 2{,}35$ m**. ¶ La pyramide est régulière : $OE = OF$. Dans le triangle isocèle $OEF$, la médiane $(OI)$ est aussi hauteur : **$(OI) \perp (EF)$**. ¶ $OKI$ est rectangle en $K$ avec $KI = 1{,}5$ m : $OI^2 = 1 + 2{,}25 = 3{,}25$ et $OI \approx 1{,}80$ m. ¶ Aire du toit : $4 \times \frac12 \times 3 \times \sqrt{3{,}25} \approx$ **10,8 m²**.`),
  ],
  questions: [
    V('Sur un dessin en perspective, deux droites se croisent. Sont-elles sécantes ?', T`Pas forcément. Il faut montrer qu’elles sont dans un même plan. Sur le cube, les droites $(BF)$ et $(DC)$ se croisent sur le dessin mais ne se coupent pas dans l’espace.`),
    V('Pourquoi un tabouret à trois pieds ne boite-t-il jamais ?', T`Trois points non alignés déterminent toujours un plan : les extrémités des trois pieds sont dans le plan du sol. Avec quatre pieds, le quatrième point peut être hors de ce plan.`),
    V('Pourquoi faut-il deux droites sécantes, et non deux droites parallèles, pour prouver qu’une droite est perpendiculaire à un plan ?', T`Une droite peut être orthogonale à toute une famille de droites parallèles d’un plan sans lui être perpendiculaire, par exemple si elle est contenue dans ce plan.`),
    V('Comment un maçon vérifie-t-il qu’un poteau est vertical ?', T`Il place le niveau ou le fil à plomb dans **deux directions différentes** : c’est le théorème fondamental de l’orthogonalité appliqué au sol horizontal.`),
  ],
  quiz: [
    Q('Deux plans distincts qui ont un point commun se coupent selon :', T`un point ¶ un segment ¶ une droite ¶ un cercle`, 2, 'C’est une propriété de base : leur intersection est une droite.'),
    Q('Deux droites sans point commun dans l’espace sont :', T`toujours parallèles ¶ parallèles ou non coplanaires ¶ toujours non coplanaires ¶ orthogonales`, 1, 'Dans le plan elles seraient parallèles ; dans l’espace, elles peuvent ne pas être coplanaires.'),
    Q('Deux plans perpendiculaires à une même droite sont :', T`perpendiculaires ¶ sécants ¶ parallèles ¶ confondus dans tous les cas`, 2, 'Comme le sol et le plafond, perpendiculaires à un même poteau.'),
    Q('En perspective cavalière, on conserve toujours :', T`les angles droits ¶ les longueurs ¶ le parallélisme ¶ les aires`, 2, 'Le parallélisme et les milieux sont conservés, pas les longueurs ni les angles.'),
    Q(T`Un pavé de dimensions 2, 3 et 6 a une diagonale de longueur :`, T`11 ¶ 7 ¶ $\sqrt{11}$ ¶ 36`, 1, T`$\sqrt{4 + 9 + 36} = \sqrt{49} = 7$.`),
    Q('Une droite parallèle à deux plans sécants est :', T`perpendiculaire à leur intersection ¶ parallèle à leur intersection ¶ contenue dans l’un des plans ¶ sécante à leur intersection`, 1, 'C’est une conséquence du théorème du toit.'),
  ],
  controles: [
    ['angle GAC', () => [(Math.asin(2 / 7) * 180) / Math.PI, 17, 0.5]],
    ['arête du grenier', () => [Math.sqrt(5.5), 2.35, 0.005]],
    ['aire du toit', () => [6 * Math.sqrt(3.25), 10.8, 0.05]],
  ],
});
