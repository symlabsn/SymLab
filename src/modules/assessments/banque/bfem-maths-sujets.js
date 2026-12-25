// Exercices de mathématiques des sujets blancs n° 2 à 5 du BFEM.
// Format d'un sujet : questions à choix (6 points), exercice (6 points), problème (8 points).
import { bfem, choix, md, nombre, ouverte } from './commun.js';
import { ellipse, figure, geometrie, graphe } from './figures.js';

const ex = bfem('maths');
const CONSIGNE = md`Pour chaque question, une seule réponse est juste. Écris sur ta copie le numéro de la question et la réponse choisie. Aucune justification n’est demandée.`;
const qcm = (n, refs, questions) => ex(`qcm-${n}`, `Questions à choix multiple (série ${n})`, refs, { niveau: 2, duree: 25, statement: CONSIGNE, questions });

const coneToit = figure('Cône de sommet S et de base un disque de centre O ; A est un point du cercle de base ; la hauteur SO est en pointillés', 340, 250, [
  ['d', ellipse(170, 200, 110, 24, 'arriere'), 'tiret'], ['d', ellipse(170, 200, 110, 24, 'avant'), 'trait'],
  ['l', 170, 30, 60, 200, 'trait'], ['l', 170, 30, 280, 200, 'trait'],
  ['l', 170, 30, 170, 200, 'tiret'], ['l', 170, 200, 280, 200, 'tiret'], ['p', [[170, 190], [180, 190], [180, 200]], 'fin'],
  ['d', ellipse(170, 72.5, 27.5, 6, 'arriere'), 'tiret'], ['d', ellipse(170, 72.5, 27.5, 6, 'avant'), 'a'],
  ['t', 170, 22, 'S', 'middle', 'fort'], ['t', 158, 214, 'O', 'middle', 'fort'], ['t', 292, 204, 'A', 'middle', 'fort'],
  ['t', 176, 94, 'O′', 'start', 'fort'], ['t', 160, 140, '4 m', 'end', 'petit'], ['t', 225, 194, '3 m', 'middle', 'petit'],
], 'Le toit de la case. La section demandée à la question 6 est en bleu. Figure sans échelle.');

const pyramideTente = figure('Pyramide de sommet S et de base carrée ABCD de centre O ; I est le milieu de l’arête AB', 380, 260, [
  ['z', [[60, 210], [230, 210], [320, 150], [150, 150]], 'plein-gris'],
  ['l', 190, 30, 60, 210, 'trait'], ['l', 190, 30, 230, 210, 'trait'], ['l', 190, 30, 320, 150, 'trait'], ['l', 190, 30, 150, 150, 'tiret'],
  ['l', 60, 210, 230, 210, 'trait'], ['l', 230, 210, 320, 150, 'trait'],
  ['l', 60, 210, 320, 150, 'tiret'], ['l', 230, 210, 150, 150, 'tiret'], ['l', 190, 30, 190, 180, 'tiret'], ['l', 190, 30, 145, 210, 'a'], ['l', 190, 180, 145, 210, 'a'],
  ['t', 190, 22, 'S', 'middle', 'fort'], ['t', 50, 224, 'A', 'middle', 'fort'], ['t', 236, 228, 'B', 'middle', 'fort'], ['t', 332, 154, 'C', 'middle', 'fort'],
  ['t', 138, 146, 'D', 'middle', 'fort'], ['t', 203, 184, 'O', 'middle', 'fort'], ['t', 145, 228, 'I', 'middle', 'fort'],
], 'La tente : une pyramide régulière de base carrée. Figure sans échelle.');

export const BFEM_MATHS_SUJETS = [
  // ---------- Sujet n° 2 ----------
  qcm(1, ['A1', 'A2', 'A6', 'G2', 'G3', 'G5', 'G6'], [
    choix('1', 0.75, md`Le nombre $\sqrt{7 - 4\sqrt3}$ est égal à :`, [md`$\sqrt3 - 2$`, md`$2 - \sqrt3$`, md`$\sqrt7 - 2\sqrt3$`], 1,
      md`$(2 - \sqrt3)^2 = 4 - 4\sqrt3 + 3 = 7 - 4\sqrt3$, donc $\sqrt{7 - 4\sqrt3} = |2 - \sqrt3|$. Comme $2 > \sqrt3$, c’est $2 - \sqrt3$. La réponse $\sqrt3 - 2$ est négative : une racine carrée ne l’est jamais.`),
    choix('2', 0.75, md`$|1 - \sqrt2|$ est égal à :`, [md`$1 - \sqrt2$`, md`$1 + \sqrt2$`, md`$\sqrt2 - 1$`], 2,
      md`$\sqrt2 \approx 1{,}41$, donc $1 - \sqrt2$ est négatif. Sa valeur absolue est son opposé : $\sqrt2 - 1$.`),
    choix('3', 0.75, md`L’ensemble des solutions de l’inéquation $-2x + 3 \ge 7$ est :`, [md`$]-\infty\,;\,-2]$`, md`$[-2\,;\,+\infty[$`, md`$]-\infty\,;\,2]$`], 0,
      md`$-2x \ge 4$. On divise par $-2$, qui est négatif, donc le sens change : $x \le -2$. L’ensemble des solutions est $]-\infty\,;\,-2]$.`),
    choix('4', 0.75, md`L’application définie par $f(x) = -3x + 5$ est :`, ['linéaire', 'affine et croissante', 'affine et décroissante'], 2,
      md`$f(x) = ax + b$ avec $a = -3$ et $b = 5$ : elle est affine. Le coefficient $a$ est négatif, elle est donc décroissante.`),
    choix('5', 0.75, md`Dans un cercle, un angle inscrit mesure $35°$. L’angle au centre qui intercepte le même arc mesure :`, [md`$17{,}5°$`, md`$70°$`, md`$35°$`], 1,
      md`L’angle au centre est le double de l’angle inscrit qui intercepte le même arc : $2 \times 35° = 70°$.`),
    choix('6', 0.75, md`$ABC$ est rectangle en $A$ et $\sin \widehat B = 0{,}6$. Alors $\cos \widehat B$ est égal à :`, [md`$0{,}8$`, md`$0{,}4$`, md`$0{,}64$`], 0,
      md`$\cos^2 \widehat B = 1 - \sin^2 \widehat B = 1 - 0{,}36 = 0{,}64$ et le cosinus d’un angle aigu est positif : $\cos \widehat B = \sqrt{0{,}64} = 0{,}8$.`),
    choix('7', 0.75, md`Dans un repère orthonormal, $A(1\,;\,2)$ et $B(4\,;\,6)$. La distance $AB$ est égale à :`, [md`$7$`, md`$\sqrt7$`, md`$5$`], 2,
      md`$AB = \sqrt{(4-1)^2 + (6-2)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$.`),
    choix('8', 0.75, md`Les vecteurs $\vec u(2\,;\,-3)$ et $\vec v(-4\,;\,6)$ sont :`, ['égaux', 'colinéaires', 'orthogonaux'], 1,
      md`$\vec v = -2\,\vec u$, donc ils sont colinéaires. Vérification : $2 \times 6 - (-3) \times (-4) = 12 - 12 = 0$.`),
  ]),

  ex('statistiques-peche', 'La pêche du jour à Kayar', ['A5'], {
    duree: 35,
    statement: md`Un matin, au débarcadère de Kayar, on pèse le poisson rapporté par 40 pirogues. Les masses, en kilogrammes, sont regroupées en classes.

| Masse (kg) | [0 ; 20[ | [20 ; 40[ | [40 ; 60[ | [60 ; 80[ | [80 ; 100[ |
|---|---|---|---|---|---|
| Nombre de pirogues | 4 | 10 | 14 | 8 | 4 |`,
    questions: [
      ouverte('1', 1.25, md`Dresse le tableau des effectifs cumulés croissants.`,
        md`On ajoute les effectifs au fur et à mesure.

| Masse (kg) | [0 ; 20[ | [20 ; 40[ | [40 ; 60[ | [60 ; 80[ | [80 ; 100[ |
|---|---|---|---|---|---|
| Effectif cumulé croissant | 4 | 14 | 28 | 36 | 40 |

Le dernier nombre est bien l’effectif total, 40.`),
      ouverte('2', 0.5, md`Quelle est la classe modale ?`,
        md`C’est la classe qui a le plus grand effectif (14 pirogues) : **[40 ; 60[**.`),
      nombre('3', 1.25, md`Calcule la masse moyenne de poisson par pirogue. Utilise le centre de chaque classe.`, [49, 'kg'],
        md`Les centres sont 10, 30, 50, 70 et 90.

Total : $4 \times 10 + 10 \times 30 + 14 \times 50 + 8 \times 70 + 4 \times 90 = 1\,960$ kg.

Moyenne : $\dfrac{1\,960}{40} = 49$ kg.`),
      ouverte('4', 1.5, md`Trace le polygone des effectifs cumulés croissants (1 cm pour 10 kg en abscisse, 1 cm pour 5 pirogues en ordonnée).`,
        md`On part du point $(0\,;\,0)$, puis on place les points $(20\,;\,4)$, $(40\,;\,14)$, $(60\,;\,28)$, $(80\,;\,36)$ et $(100\,;\,40)$ : l’effectif cumulé se lit à la **fin** de chaque classe. On les joint par des segments.`,
        { figureCorrige: graphe('Polygone des effectifs cumulés croissants, de (0 ; 0) à (100 ; 40), avec la lecture de la médiane à 20 pirogues', {
          x: { min: 0, max: 100, pas: 20, nom: 'masse (kg)' }, y: { min: 0, max: 40, pas: 10, nom: 'effectif cumulé' },
          series: [{ pts: [[0, 0], [20, 4], [40, 14], [60, 28], [80, 36], [100, 40]], style: 'a' }],
          reperes: [{ x: 340 / 7, y: 20, nom: 'médiane' }],
        }) }),
      nombre('5', 1, md`Détermine la masse médiane, par lecture graphique ou par le calcul (réponse à 1 kg près).`, [340 / 7, 'kg', 1.1],
        md`La moitié de l’effectif est 20. On cherche l’abscisse du point d’ordonnée 20 : il est dans la classe [40 ; 60[.

Par le calcul (Thalès sur le segment qui va de $(40\,;\,14)$ à $(60\,;\,28)$) : $m = 40 + 20 \times \dfrac{20 - 14}{28 - 14} = 40 + \dfrac{120}{14} \approx 48{,}6$ kg.

La moitié des pirogues rapporte moins de 49 kg environ.`),
      nombre('6', 0.5, md`Quel est le pourcentage de pirogues qui rapportent au moins 60 kg de poisson ?`, [30, '%'],
        md`$8 + 4 = 12$ pirogues sur 40 : $\dfrac{12}{40} = 0{,}30$, soit **30 %**.`),
    ],
  }),

  ex('cone-case', 'Le toit conique de la case', ['G4', 'G3'], {
    duree: 55,
    statement: md`Dans un village du Saloum, on refait le toit de chaume d’une case. Ce toit a la forme d’un cône de révolution de sommet $S$. Sa base est un disque de centre $O$ et de rayon $OA = 3$ m ; sa hauteur est $SO = 4$ m.`,
    figure: coneToit,
    questions: [
      nombre('1', 1, md`Montre que la génératrice $[SA]$ mesure 5 m.`, [5, 'm'],
        md`Le triangle $SOA$ est rectangle en $O$. Théorème de Pythagore : $SA^2 = SO^2 + OA^2 = 16 + 9 = 25$, donc $SA = 5$ m.`),
      nombre('2', 1, md`Calcule l’angle $\widehat{OSA}$, arrondi au degré.`, [37, '°', 0.5],
        md`Dans le triangle $SOA$ rectangle en $O$ : $\tan \widehat{OSA} = \dfrac{OA}{SO} = \dfrac34 = 0{,}75$. La calculatrice donne $\widehat{OSA} \approx 36{,}87°$, soit $37°$.`),
      nombre('3', 1, md`Calcule l’aire latérale du toit, arrondie au dixième de m².`, [47.1, 'm²', 0.06],
        md`$\mathcal A = \pi \times OA \times SA = \pi \times 3 \times 5 = 15\pi \approx 47{,}1$ m².`),
      nombre('4', 1, md`Une botte de paille couvre 1,5 m² de toit. Combien de bottes faut-il au minimum ?`, [32, 'bottes'],
        md`$47{,}1 \div 1{,}5 \approx 31{,}4$. Avec 31 bottes, une petite partie du toit resterait découverte : il faut **32 bottes**.`),
      nombre('5', 1, md`Calcule le volume situé sous le toit, arrondi au dixième de m³.`, [37.7, 'm³', 0.06],
        md`$V = \dfrac13 \times \pi \times OA^2 \times SO = \dfrac13 \times \pi \times 9 \times 4 = 12\pi \approx 37{,}7$ m³.`),
      nombre('6', 1.25, md`Pour l’aération, on coupe le sommet du cône par un plan parallèle à la base, passant par le point $O'$ de $[SO]$ tel que $SO' = 1$ m. Quelle est la nature de la section ? Calcule son rayon.`, [0.75, 'm', 0, 'Rayon'],
        md`La section d’un cône par un plan parallèle à la base est un **disque** de centre $O'$, réduction de la base.

Le rapport de réduction est $k = \dfrac{SO'}{SO} = \dfrac14$. Le rayon est $\dfrac14 \times 3 = 0{,}75$ m.`),
      nombre('7', 0.75, md`Calcule le volume du petit cône enlevé, arrondi au centième de m³.`, [0.59, 'm³', 0.006],
        md`Les volumes sont multipliés par $k^3$ : $V' = \left(\dfrac14\right)^3 \times 12\pi = \dfrac{12\pi}{64} \approx 0{,}59$ m³.`),
      nombre('8', 1, md`Calcule le volume du tronc de cône restant, arrondi au dixième de m³.`, [37.1, 'm³', 0.06],
        md`$V - V' = 12\pi - \dfrac{12\pi}{64} = \dfrac{189\pi}{16} \approx 37{,}1$ m³.`),
    ],
  }),

  // ---------- Sujet n° 3 ----------
  qcm(2, ['A1', 'A2', 'A3', 'G1', 'G4', 'G6', 'G7'], [
    choix('1', 0.75, md`$(2\sqrt3)^2$ est égal à :`, [md`$6$`, md`$12$`, md`$36$`], 1,
      md`$(2\sqrt3)^2 = 2^2 \times (\sqrt3)^2 = 4 \times 3 = 12$.`),
    choix('2', 0.75, md`L’écriture de $\dfrac{1}{\sqrt5 - 2}$ sans radical au dénominateur est :`, [md`$\sqrt5 + 2$`, md`$\sqrt5 - 2$`, md`$\dfrac{\sqrt5 + 2}{3}$`], 0,
      md`On multiplie par l’expression conjuguée : $\dfrac{\sqrt5 + 2}{(\sqrt5 - 2)(\sqrt5 + 2)} = \dfrac{\sqrt5 + 2}{5 - 4} = \sqrt5 + 2$.`),
    choix('3', 0.75, md`Les solutions de l’équation $(x - 3)(2x + 1) = 0$ sont :`, [md`$3$ et $-1$`, md`$-3$ et $\dfrac12$`, md`$3$ et $-\dfrac12$`], 2,
      md`Un produit est nul si l’un des facteurs est nul : $x - 3 = 0$ donne $x = 3$ ; $2x + 1 = 0$ donne $x = -\dfrac12$.`),
    choix('4', 0.75, md`Un couple solution de l’équation $3x + 2y = 4$ est :`, [md`$(2\,;\,-1)$`, md`$(-1\,;\,2)$`, md`$(0\,;\,4)$`], 0,
      md`$3 \times 2 + 2 \times (-1) = 6 - 2 = 4$. Les deux autres couples donnent $1$ et $8$.`),
    choix('5', 0.75, md`$ABC$ est un triangle, $M \in [AB]$, $N \in [AC]$ et $(MN) \parallel (BC)$. Si $AM = 2$, $AB = 5$ et $BC = 7{,}5$, alors $MN$ est égal à :`, [md`$4{,}5$`, md`$3$`, md`$18{,}75$`], 1,
      md`Théorème de Thalès : $\dfrac{MN}{BC} = \dfrac{AM}{AB} = \dfrac25$, donc $MN = \dfrac25 \times 7{,}5 = 3$.`),
    choix('6', 0.75, md`Le volume d’un cône de rayon 3 cm et de hauteur 4 cm est, en cm³ :`, [md`$36\pi$`, md`$4\pi$`, md`$12\pi$`], 2,
      md`$V = \dfrac13 \pi r^2 h = \dfrac13 \times \pi \times 9 \times 4 = 12\pi$. La réponse $36\pi$ est le volume du cylindre de même base et de même hauteur.`),
    choix('7', 0.75, md`Dans un repère orthonormal, les droites d’équations $y = 2x + 1$ et $y = -\dfrac12 x + 3$ sont :`, ['parallèles', 'perpendiculaires', 'confondues'], 1,
      md`Le produit des coefficients directeurs est $2 \times \left(-\dfrac12\right) = -1$ : les droites sont perpendiculaires.`),
    choix('8', 0.75, md`Deux symétries centrales successives, de centres différents, reviennent à faire une seule :`, ['translation', 'symétrie orthogonale', 'symétrie centrale'], 0,
      md`La symétrie de centre $I$ suivie de la symétrie de centre $J$ est la translation de vecteur $2\,\overrightarrow{IJ}$.`),
  ]),

  ex('calcul-litteral', 'Racines carrées, factorisation et inéquation', ['A1', 'A2'], {
    duree: 35,
    statement: md`Les deux parties sont indépendantes.

**Partie A.** On donne $E = 3\sqrt{12} - 2\sqrt{27} + \sqrt{75}$.

**Partie B.** On donne $H(x) = (3x - 1)^2 - (x + 5)^2$.`,
    questions: [
      nombre('A1', 1, md`Écris $E$ sous la forme $a\sqrt3$, où $a$ est un entier. Donne $a$.`, [5, null, 0, 'a'],
        md`$\sqrt{12} = 2\sqrt3$, $\sqrt{27} = 3\sqrt3$ et $\sqrt{75} = 5\sqrt3$.

$E = 6\sqrt3 - 6\sqrt3 + 5\sqrt3 = 5\sqrt3$, donc $a = 5$.`),
      ouverte('A2', 1, md`Développe $(\sqrt3 - 2)^2$, puis écris $\sqrt{7 - 4\sqrt3}$ plus simplement.`,
        md`$(\sqrt3 - 2)^2 = 3 - 4\sqrt3 + 4 = 7 - 4\sqrt3$.

Donc $\sqrt{7 - 4\sqrt3} = |\sqrt3 - 2|$. Comme $\sqrt3 < 2$, on obtient $2 - \sqrt3$.`),
      ouverte('A3', 0.75, md`On sait que $1{,}732 < \sqrt3 < 1{,}733$. Donne un encadrement de $2 - \sqrt3$ au millième près.`,
        md`En prenant les opposés, l’ordre change : $-1{,}733 < -\sqrt3 < -1{,}732$. On ajoute 2 : $\mathbf{0{,}267 < 2 - \sqrt3 < 0{,}268}$.`),
      ouverte('B1', 0.75, md`Développe et réduis $H(x)$.`,
        md`$H(x) = (9x^2 - 6x + 1) - (x^2 + 10x + 25) = 8x^2 - 16x - 24$.`),
      ouverte('B2', 1, md`Factorise $H(x)$.`,
        md`C’est une différence de deux carrés :

$H(x) = \big[(3x - 1) - (x + 5)\big]\big[(3x - 1) + (x + 5)\big] = (2x - 6)(4x + 4) = 8(x - 3)(x + 1)$.`),
      ouverte('B3', 0.75, md`Résous l’équation $H(x) = 0$.`,
        md`$x - 3 = 0$ ou $x + 1 = 0$ : les solutions sont $3$ et $-1$.`),
      ouverte('B4', 0.75, md`Résous l’inéquation $H(x) \le 0$.`,
        md`On étudie le signe de $(x - 3)(x + 1)$ :

| $x$ | $x < -1$ | $-1 < x < 3$ | $x > 3$ |
|---|---|---|---|
| $x - 3$ | − | − | + |
| $x + 1$ | − | + | + |
| produit | + | − | + |

Le produit est nul pour $x = -1$ et pour $x = 3$. L’ensemble des solutions est $[-1\,;\,3]$.`),
    ],
  }),

  ex('repere-carre', 'Un carré dans un repère', ['G5', 'G6', 'G7'], {
    duree: 55,
    statement: md`Le plan est muni d’un repère orthonormal $(O\,;\,\vec\imath,\,\vec\jmath)$, l’unité étant le centimètre. On donne les points $A(-2\,;\,1)$, $B(4\,;\,3)$ et $C(-4\,;\,7)$.`,
    questions: [
      ouverte('1', 0.75, md`Place les points $A$, $B$ et $C$. Tu compléteras la figure au fur et à mesure.`,
        md`La figure complète est donnée ici, avec les points des questions suivantes.`,
        { figureCorrige: graphe('Carré ABDC de centre K et son cercle circonscrit dans un repère orthonormal', {
          x: { min: -6, max: 6, pas: 2, nom: 'x' }, y: { min: 0, max: 10, pas: 2, nom: 'y' }, w: 452, h: 384,
          series: [
            { pts: [[-2, 1], [4, 3], [2, 9], [-4, 7], [-2, 1]], style: 'a' }, { pts: [[4, 3], [-4, 7]], style: 'tiret' },
            { pts: Array.from({ length: 73 }, (_, i) => [2 * Math.sqrt(5) * Math.cos((i * Math.PI) / 36), 5 + 2 * Math.sqrt(5) * Math.sin((i * Math.PI) / 36)]), style: 'b' },
          ],
          points: [{ x: -2, y: 1, nom: 'A', dx: -16, dy: 6 }, { x: 4, y: 3, nom: 'B', dy: 14 }, { x: -4, y: 7, nom: 'C', dx: -18 }, { x: 0, y: 5, nom: 'K' }, { x: 2, y: 9, nom: 'D' }],
        }) }),
      ouverte('2a', 1.5, md`Calcule les distances $AB$, $AC$ et $BC$.`,
        md`$\overrightarrow{AB}(6\,;\,2)$, donc $AB = \sqrt{36 + 4} = \sqrt{40} = 2\sqrt{10}$ cm.

$\overrightarrow{AC}(-2\,;\,6)$, donc $AC = \sqrt{4 + 36} = \sqrt{40} = 2\sqrt{10}$ cm.

$\overrightarrow{BC}(-8\,;\,4)$, donc $BC = \sqrt{64 + 16} = \sqrt{80} = 4\sqrt5$ cm.`),
      ouverte('2b', 1, md`Quelle est la nature du triangle $ABC$ ? Justifie.`,
        md`$AB = AC$ : il est isocèle en $A$. De plus $AB^2 + AC^2 = 40 + 40 = 80 = BC^2$ : d’après la réciproque du théorème de Pythagore, il est rectangle en $A$.

$ABC$ est **rectangle et isocèle en $A$**.`),
      ouverte('3', 0.75, md`Calcule les coordonnées du milieu $K$ de $[BC]$.`,
        md`$x_K = \dfrac{4 + (-4)}{2} = 0$ et $y_K = \dfrac{3 + 7}{2} = 5$ : $K(0\,;\,5)$.`),
      ouverte('4a', 0.75, md`$D$ est l’image de $A$ par la symétrie de centre $K$. Calcule les coordonnées de $D$.`,
        md`$K$ est le milieu de $[AD]$ : $x_D = 2 \times 0 - (-2) = 2$ et $y_D = 2 \times 5 - 1 = 9$. Donc $D(2\,;\,9)$.`),
      ouverte('4b', 1, md`Démontre que $ABDC$ est un carré.`,
        md`Les diagonales $[AD]$ et $[BC]$ ont le même milieu $K$ : $ABDC$ est un parallélogramme. Il a un angle droit en $A$ : c’est un rectangle. Il a deux côtés consécutifs égaux, $AB = AC$ : c’est un **carré**.`),
      ouverte('5', 1, md`Détermine une équation de la droite $(AB)$.`,
        md`Un point $M(x\,;\,y)$ est sur $(AB)$ si $\overrightarrow{AM}(x + 2\,;\,y - 1)$ et $\overrightarrow{AB}(6\,;\,2)$ sont colinéaires : $2(x + 2) - 6(y - 1) = 0$.

On obtient $2x - 6y + 10 = 0$, soit $x - 3y + 5 = 0$. Vérification avec $B$ : $4 - 9 + 5 = 0$.`),
      ouverte('6a', 0.5, md`Quel est le rayon du cercle circonscrit au triangle $ABC$ ?`,
        md`$ABC$ est rectangle en $A$ : le centre du cercle est le milieu $K$ de l’hypoténuse et le rayon est $\dfrac{BC}{2} = 2\sqrt5$ cm (environ 4,5 cm).`),
      ouverte('6b', 0.75, md`Le point $D$ est-il sur ce cercle ? Justifie.`,
        md`$\overrightarrow{KD}(2\,;\,4)$, donc $KD = \sqrt{4 + 16} = \sqrt{20} = 2\sqrt5$ cm : c’est le rayon. **Oui**, $D$ est sur le cercle.`),
    ],
  }),

  // ---------- Sujet n° 4 ----------
  qcm(3, ['A1', 'A2', 'A5', 'A6', 'G2', 'G3', 'G4', 'G5'], [
    choix('1', 0.75, md`$\sqrt{50} - \sqrt{18} + \sqrt2$ est égal à :`, [md`$\sqrt{34}$`, md`$2\sqrt2$`, md`$3\sqrt2$`], 2,
      md`$\sqrt{50} = 5\sqrt2$ et $\sqrt{18} = 3\sqrt2$ : $5\sqrt2 - 3\sqrt2 + \sqrt2 = 3\sqrt2$. On n’ajoute jamais les nombres sous les radicaux.`),
    choix('2', 0.75, md`L’équation $x^2 = 5$ a pour solutions :`, [md`$\sqrt5$ seulement`, md`$-\sqrt5$ et $\sqrt5$`, md`$2{,}5$`], 1,
      md`$x^2 - 5 = (x - \sqrt5)(x + \sqrt5) = 0$ : il y a deux solutions, $\sqrt5$ et $-\sqrt5$.`),
    choix('3', 0.75, md`$f$ est une application linéaire telle que $f(3) = 7{,}5$. Alors :`, [md`$f(x) = 2{,}5x$`, md`$f(x) = x + 4{,}5$`, md`$f(x) = 4{,}5x$`], 0,
      md`$f(x) = ax$ avec $3a = 7{,}5$, donc $a = 2{,}5$. L’application $x \mapsto x + 4{,}5$ donne aussi $7{,}5$ pour $x = 3$, mais elle est affine, pas linéaire.`),
    choix('4', 0.75, md`La médiane de la série 5 ; 7 ; 8 ; 10 ; 12 ; 14 est :`, [md`$8$`, md`$9$`, md`$10$`], 1,
      md`Il y a 6 valeurs rangées : la médiane est la demi-somme de la 3ᵉ et de la 4ᵉ, $\dfrac{8 + 10}{2} = 9$.`),
    choix('5', 0.75, md`$\alpha$ est un angle aigu et $\cos \alpha = 0{,}28$. Alors $\sin \alpha$ est égal à :`, [md`$0{,}72$`, md`$0{,}9216$`, md`$0{,}96$`], 2,
      md`$\sin^2 \alpha = 1 - 0{,}28^2 = 1 - 0{,}0784 = 0{,}9216$, donc $\sin \alpha = \sqrt{0{,}9216} = 0{,}96$.`),
    choix('6', 0.75, md`$[AB]$ est un diamètre d’un cercle et $M$ un point de ce cercle, distinct de $A$ et de $B$. Le triangle $AMB$ est :`, [md`isocèle en $M$`, md`rectangle en $M$`, 'équilatéral'], 1,
      md`L’angle inscrit $\widehat{AMB}$ intercepte un demi-cercle : il mesure la moitié de $180°$, soit $90°$.`),
    choix('7', 0.75, md`$A$, $B$ et $C$ sont trois points du plan. $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CA}$ est égal à :`, [md`$\vec 0$`, md`$2\,\overrightarrow{AC}$`, md`$\overrightarrow{CB}$`], 0,
      md`Relation de Chasles : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$, puis $\overrightarrow{AC} + \overrightarrow{CA} = \overrightarrow{AA} = \vec 0$.`),
    choix('8', 0.75, md`On réduit une pyramide dans le rapport $\dfrac13$. Son volume est multiplié par :`, [md`$\dfrac13$`, md`$\dfrac19$`, md`$\dfrac1{27}$`], 2,
      md`Dans une réduction de rapport $k$, les longueurs sont multipliées par $k$, les aires par $k^2$ et les volumes par $k^3 = \left(\dfrac13\right)^3 = \dfrac{1}{27}$.`),
  ]),

  ex('tarifs-oignons', 'Transporter les oignons des Niayes', ['A6', 'A2'], {
    duree: 35,
    statement: md`Une maraîchère des Niayes veut transporter ses sacs d’oignons jusqu’au marché de Thiaroye. Deux transporteurs lui font une proposition :

- **transporteur A** : une somme fixe de 5 000 F, plus 150 F par sac ;
- **transporteur B** : 400 F par sac, sans somme fixe.

On note $x$ le nombre de sacs, $f(x)$ le prix demandé par A et $g(x)$ le prix demandé par B, en francs CFA.`,
    questions: [
      ouverte('1', 1, md`Exprime $f(x)$ et $g(x)$ en fonction de $x$. Quelle est la nature de chaque application ?`,
        md`$f(x) = 150x + 5\,000$ : application **affine**. $g(x) = 400x$ : application **linéaire**.`),
      ouverte('2', 1, md`Quel transporteur est le moins cher pour 10 sacs ?`,
        md`$f(10) = 1\,500 + 5\,000 = 6\,500$ F et $g(10) = 4\,000$ F. Pour 10 sacs, c’est le transporteur **B**.`),
      ouverte('3', 1.5, md`Représente $f$ et $g$ dans un même repère, pour $0 \le x \le 40$ (1 cm pour 5 sacs ; 1 cm pour 2 000 F).`,
        md`$f$ : segment joignant $(0\,;\,5\,000)$ et $(40\,;\,11\,000)$. $g$ : segment joignant l’origine et $(40\,;\,16\,000)$.`,
        { figureCorrige: graphe('Droites représentant les prix des transporteurs A et B ; elles se coupent au point (20 ; 8 000)', {
          x: { min: 0, max: 40, pas: 5, nom: 'nombre de sacs' }, y: { min: 0, max: 16000, pas: 2000, nom: 'prix (F)' }, h: 320,
          series: [{ f: (x) => 150 * x + 5000, style: 'a', nom: 'A' }, { f: (x) => 400 * x, style: 'b', nom: 'B', dx: -24, dy: 6 }],
          reperes: [{ x: 20, y: 8000 }], points: [{ x: 20, y: 8000, nom: '' }],
        }) }),
      nombre('4', 1, md`Pour quel nombre de sacs les deux prix sont-ils égaux ? Retrouve le résultat sur le graphique.`, [20, 'sacs'],
        md`$150x + 5\,000 = 400x$ équivaut à $250x = 5\,000$, donc $x = 20$ sacs. Le prix est alors 8 000 F : c’est le point d’intersection des deux droites.`),
      nombre('5', 0.75, md`La maraîchère a 35 sacs. Quelle économie fait-elle en choisissant le transporteur le moins cher ?`, [3750, 'F'],
        md`$f(35) = 5\,250 + 5\,000 = 10\,250$ F et $g(35) = 14\,000$ F. Elle choisit A et économise $14\,000 - 10\,250 = 3\,750$ F.`),
      nombre('6', 0.75, md`Un troisième transporteur demande 250 F par sac jusqu’à 40 sacs, puis 150 F pour chaque sac au-delà du quarantième. Combien demande-t-il pour 60 sacs ?`, [13000, 'F'],
        md`Les 40 premiers sacs coûtent $40 \times 250 = 10\,000$ F ; les 20 suivants $20 \times 150 = 3\,000$ F. Total : **13 000 F**.

L’application est affine par intervalles : $h(x) = 250x$ si $x \le 40$, et $h(x) = 150x + 4\,000$ si $x > 40$.`),
    ],
  }),

  ex('cercle-tangente', 'Cercle, angles et tangente', ['G1', 'G2', 'G3'], {
    duree: 55,
    statement: md`$(\mathcal C)$ est un cercle de centre $O$ et de diamètre $[AB]$, avec $AB = 10$ cm. $M$ est un point de $(\mathcal C)$ tel que $AM = 5$ cm. $N$ est un point de $(\mathcal C)$ situé du même côté que $A$ par rapport à la droite $(BM)$. La tangente à $(\mathcal C)$ en $B$ coupe la droite $(AM)$ en $P$.`,
    questions: [
      ouverte('1', 0.75, md`Fais la figure en vraie grandeur.`,
        md`On trace $[AB]$, son milieu $O$ et le cercle de rayon 5 cm. $M$ est à l’intersection du cercle avec l’arc de centre $A$ et de rayon 5 cm. La tangente en $B$ est la perpendiculaire à $(AB)$ passant par $B$.`,
        { figureCorrige: geometrie('Cercle de diamètre AB, point M du cercle, tangente en B coupant la droite AM en P, point N du cercle et hauteur MH', {
          points: { A: [-5, 0], B: [5, 0], O: [0, 0], M: [-2.5, 4.33], N: [-3, -4], P: [5, 17.32], H: [-2.5, 0] },
          segments: ['AB', 'AP', 'BP', 'MB', ['OM', 'fin'], ['BN', 'fin'], ['MN', 'fin'], ['MH', 'tiret']], cercles: [['O', 5]], droits: [['B', 'A', 'P'], ['M', 'A', 'B'], ['H', 'M', 'B']],
          decale: { H: [6, 16], O: [6, 14], M: [-14, -6], A: [-15, 0], B: [14, 6] }, w: 320, h: 460,
        }) }),
      ouverte('2a', 0.75, md`Démontre que le triangle $AMB$ est rectangle.`,
        md`$[AB]$ est un diamètre et $M$ est sur le cercle : l’angle inscrit $\widehat{AMB}$ intercepte un demi-cercle, il mesure $90°$. $AMB$ est rectangle en $M$.`),
      nombre('2b', 1, md`Calcule $MB$. Donne la valeur exacte sur ta copie et l’arrondi au dixième.`, [8.7, 'cm', 0.05],
        md`Théorème de Pythagore : $MB^2 = AB^2 - AM^2 = 100 - 25 = 75$, donc $MB = \sqrt{75} = 5\sqrt3 \approx 8{,}7$ cm.`),
      nombre('3a', 1, md`Calcule la mesure de l’angle $\widehat{BAM}$.`, [60, '°'],
        md`Dans $AMB$ rectangle en $M$ : $\cos \widehat{BAM} = \dfrac{AM}{AB} = \dfrac{5}{10} = 0{,}5$, donc $\widehat{BAM} = 60°$.`),
      nombre('3b', 0.75, md`Déduis-en la mesure de l’angle au centre $\widehat{BOM}$.`, [120, '°'],
        md`$\widehat{BOM}$ est l’angle au centre qui intercepte le même arc que l’angle inscrit $\widehat{BAM}$ : il mesure $2 \times 60° = 120°$.`),
      nombre('3c', 0.75, md`Quelle est la mesure de l’angle $\widehat{BNM}$ ? Justifie.`, [60, '°'],
        md`$\widehat{BNM}$ et $\widehat{BAM}$ sont deux angles inscrits qui interceptent le même arc $BM$ : ils ont la même mesure, $60°$.`),
      nombre('4a', 1, md`Calcule $BP$ (arrondi au dixième).`, [17.3, 'cm', 0.05],
        md`La tangente en $B$ est perpendiculaire au rayon : $ABP$ est rectangle en $B$. $\tan \widehat{BAP} = \dfrac{BP}{AB}$, donc $BP = 10 \times \tan 60° = 10\sqrt3 \approx 17{,}3$ cm.`),
      nombre('4b', 0.75, md`Calcule $AP$.`, [20, 'cm'],
        md`$\cos \widehat{BAP} = \dfrac{AB}{AP}$, donc $AP = \dfrac{10}{\cos 60°} = \dfrac{10}{0{,}5} = 20$ cm.`),
      nombre('5', 1.25, md`$H$ est le pied de la perpendiculaire à $(AB)$ passant par $M$. Démontre que $(MH)$ est parallèle à $(PB)$, puis calcule $AH$.`, [2.5, 'cm'],
        md`$(MH)$ et $(PB)$ sont toutes les deux perpendiculaires à $(AB)$ : elles sont parallèles.

Dans le triangle $APB$, le théorème de Thalès donne $\dfrac{AH}{AB} = \dfrac{AM}{AP} = \dfrac{5}{20} = \dfrac14$, donc $AH = \dfrac{10}{4} = 2{,}5$ cm.`),
    ],
  }),

  // ---------- Sujet n° 5 ----------
  qcm(4, ['A2', 'A3', 'A4', 'A6', 'G1', 'G3', 'G6', 'G7'], [
    choix('1', 0.75, md`Les solutions de l’équation $|x - 2| = 3$ sont :`, [md`$5$ seulement`, md`$-1$ et $5$`, md`$-5$ et $1$`], 1,
      md`$x - 2 = 3$ donne $x = 5$ ; $x - 2 = -3$ donne $x = -1$. Ce sont les deux nombres situés à la distance 3 de 2.`),
    choix('2', 0.75, md`Le système $\begin{cases} x + y = 10 \\ x - y = 4 \end{cases}$ a pour solution :`, [md`$(7\,;\,3)$`, md`$(3\,;\,7)$`, md`$(6\,;\,4)$`], 0,
      md`En ajoutant les deux équations : $2x = 14$, donc $x = 7$, puis $y = 3$.`),
    choix('3', 0.75, md`Le couple qui vérifie l’inéquation $2x - y - 3 < 0$ est :`, [md`$(3\,;\,1)$`, md`$(2\,;\,-1)$`, md`$(1\,;\,1)$`], 2,
      md`Pour $(1\,;\,1)$ : $2 - 1 - 3 = -2 < 0$. Les deux autres couples donnent $2$, qui est positif.`),
    choix('4', 0.75, md`$f$ est une application affine telle que $f(0) = 4$ et $f(2) = 10$. Son coefficient est :`, [md`$3$`, md`$5$`, md`$4$`], 0,
      md`$a = \dfrac{f(2) - f(0)}{2 - 0} = \dfrac{10 - 4}{2} = 3$. Le nombre 4 est le terme constant.`),
    choix('5', 0.75, md`$ABC$ est un triangle, $M \in [AB]$ et $N \in [AC]$. On a $\dfrac{AM}{AB} = \dfrac23$ et $\dfrac{AN}{AC} = 0{,}6$. Les droites $(MN)$ et $(BC)$ sont :`, ['parallèles', 'sécantes', 'perpendiculaires'], 1,
      md`$\dfrac23 \approx 0{,}667$ est différent de $0{,}6$ : les droites ne sont pas parallèles, elles sont sécantes.`),
    choix('6', 0.75, md`Dans un triangle rectangle, l’hypoténuse mesure 12 cm et un angle aigu mesure $30°$. Le côté opposé à cet angle mesure :`, [md`$6\sqrt3$ cm`, md`$24$ cm`, md`$6$ cm`], 2,
      md`$\text{côté opposé} = 12 \times \sin 30° = 12 \times 0{,}5 = 6$ cm.`),
    choix('7', 0.75, md`$A(-2\,;\,5)$ et $B(4\,;\,1)$. Le milieu de $[AB]$ a pour coordonnées :`, [md`$(3\,;\,-2)$`, md`$(1\,;\,3)$`, md`$(2\,;\,6)$`], 1,
      md`$\left(\dfrac{-2 + 4}{2}\,;\,\dfrac{5 + 1}{2}\right) = (1\,;\,3)$.`),
    choix('8', 0.75, md`L’image du point $M(2\,;\,4)$ par la translation de vecteur $\vec u(3\,;\,-1)$ est :`, [md`$(5\,;\,3)$`, md`$(-1\,;\,5)$`, md`$(5\,;\,5)$`], 0,
      md`On ajoute les coordonnées du vecteur : $(2 + 3\,;\,4 - 1) = (5\,;\,3)$.`),
  ]),

  ex('cooperative-inequations', 'Le groupement de femmes de Fatick', ['A3', 'A4'], {
    duree: 35,
    statement: md`Un groupement de femmes de Fatick prépare des lots de confiture de bissap et des lots de pâte d’arachide. Chaque semaine, il dispose de 24 heures de travail et de 14 cartons.

- Un lot de confiture demande 2 heures de travail et 1 carton.
- Un lot de pâte d’arachide demande 3 heures de travail et 2 cartons.

On note $x$ le nombre de lots de confiture et $y$ le nombre de lots de pâte d’arachide.`,
    questions: [
      ouverte('1', 1.5, md`Traduis les contraintes par un système d’inéquations.`,
        md`Travail : $2x + 3y \le 24$. Cartons : $x + 2y \le 14$. Un nombre de lots est positif ou nul : $x \ge 0$ et $y \ge 0$.`),
      ouverte('2', 1.5, md`Résous le système $\begin{cases} 2x + 3y = 24 \\ x + 2y = 14 \end{cases}$. Que signifie sa solution pour le groupement ?`,
        md`La deuxième équation donne $x = 14 - 2y$. On remplace : $2(14 - 2y) + 3y = 24$, soit $28 - y = 24$, donc $y = 4$ et $x = 6$.

Avec 6 lots de confiture et 4 lots de pâte d’arachide, le groupement utilise **toutes** ses heures et **tous** ses cartons.`),
      ouverte('3', 1.5, md`Dans un repère, trace les droites d’équations $2x + 3y = 24$ et $x + 2y = 14$, puis colorie la région des points qui vérifient toutes les contraintes.`,
        md`La première droite passe par $(12\,;\,0)$ et $(0\,;\,8)$ ; la seconde par $(14\,;\,0)$ et $(0\,;\,7)$. L’origine vérifie les deux inéquations ($0 \le 24$ et $0 \le 14$) : la région est du côté de l’origine, au-dessus de l’axe des abscisses et à droite de l’axe des ordonnées.`,
        { figureCorrige: graphe('Région des productions possibles, limitée par deux droites qui se coupent au point (6 ; 4)', {
          x: { min: 0, max: 14, pas: 2, nom: 'x (confiture)' }, y: { min: 0, max: 8, pas: 1, nom: 'y (arachide)' }, h: 300,
          zones: [{ pts: [[0, 0], [12, 0], [6, 4], [0, 7]], style: 'zone-c' }],
          series: [{ pts: [[0, 8], [12, 0]], style: 'a' }, { pts: [[0, 7], [14, 0]], style: 'b' }],
          points: [{ x: 6, y: 4, nom: '(6 ; 4)' }],
        }) }),
      ouverte('4', 0.75, md`Le groupement peut-il préparer 3 lots de confiture et 5 lots de pâte d’arachide ?`,
        md`$2 \times 3 + 3 \times 5 = 21 \le 24$ et $3 + 2 \times 5 = 13 \le 14$ : **oui**. Il lui reste 3 heures et 1 carton.`),
      nombre('5', 0.75, md`Un lot de confiture est vendu 2 500 F et un lot de pâte d’arachide 4 000 F. Calcule la recette pour 6 lots de confiture et 4 lots de pâte d’arachide.`, [31000, 'F'],
        md`$6 \times 2\,500 + 4 \times 4\,000 = 15\,000 + 16\,000 = 31\,000$ F.`),
    ],
  }),

  ex('pyramide-tente', 'La grande tente de cérémonie', ['G3', 'G4'], {
    duree: 55,
    statement: md`Pour un baptême, une famille de Kaolack loue une grande tente en forme de pyramide régulière $SABCD$. Sa base $ABCD$ est un carré de centre $O$ et de côté 6 m. Sa hauteur est $SO = 4$ m. $I$ est le milieu de $[AB]$.`,
    figure: pyramideTente,
    questions: [
      nombre('1', 1, md`Montre que $OA = 3\sqrt2$ m et donne son arrondi au centième.`, [4.24, 'm', 0.006],
        md`$[AC]$ est une diagonale du carré : $AC = \sqrt{6^2 + 6^2} = 6\sqrt2$. $O$ est son milieu : $OA = 3\sqrt2 \approx 4{,}24$ m.`),
      nombre('2', 1, md`Calcule la longueur du mât de coin $[SA]$ (arrondi au centième).`, [5.83, 'm', 0.006],
        md`$SOA$ est rectangle en $O$ : $SA^2 = SO^2 + OA^2 = 16 + 18 = 34$, donc $SA = \sqrt{34} \approx 5{,}83$ m.`),
      nombre('3', 1, md`Calcule la hauteur $SI$ d’une face latérale.`, [5, 'm'],
        md`$OI$ est la moitié du côté : $OI = 3$ m. $SOI$ est rectangle en $O$ : $SI^2 = 16 + 9 = 25$, donc $SI = 5$ m.`),
      nombre('4', 1, md`Calcule l’aire latérale de la tente.`, [60, 'm²'],
        md`Les 4 faces sont des triangles isocèles de base 6 m et de hauteur 5 m : $4 \times \dfrac{6 \times 5}{2} = 60$ m².`),
      nombre('5', 0.75, md`Pour les coutures, on ajoute 10 % de toile. Le mètre carré de toile coûte 2 500 F. Calcule le prix de la toile.`, [165000, 'F'],
        md`$60 \times 1{,}10 = 66$ m² ; $66 \times 2\,500 = 165\,000$ F.`),
      nombre('6', 0.75, md`Calcule le volume de la tente.`, [48, 'm³'],
        md`$V = \dfrac13 \times \text{aire de la base} \times \text{hauteur} = \dfrac13 \times 36 \times 4 = 48$ m³.`),
      nombre('7', 1, md`À 1 m du sol, on tend une corde sur tout le tour de la tente : elle dessine la section de la pyramide par un plan parallèle à la base. Quelle est la nature de cette section ? Calcule la longueur de son côté.`, [4.5, 'm', 0, 'Côté'],
        md`La section est un **carré**, réduction de la base. Le plan est à $4 - 1 = 3$ m du sommet : le rapport est $k = \dfrac34$. Le côté mesure $\dfrac34 \times 6 = 4{,}5$ m.`),
      nombre('8', 1, md`Calcule le volume de la petite pyramide située au-dessus de la corde.`, [20.25, 'm³'],
        md`$V' = k^3 \times V = \dfrac{27}{64} \times 48 = 20{,}25$ m³. Vérification : $\dfrac13 \times 4{,}5^2 \times 3 = 20{,}25$.`),
      nombre('9', 0.5, md`Déduis-en le volume du tronc de pyramide situé sous la corde.`, [27.75, 'm³'],
        md`$48 - 20{,}25 = 27{,}75$ m³.`),
    ],
  }),
];
