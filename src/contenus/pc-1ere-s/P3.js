// Physique Première S, P3 : énergie potentielle et énergie mécanique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

const rad = Math.PI / 180;

export default chapitre('pc-1ere-s:P3', {
  source: physique('chapitre sur l’énergie mécanique totale'),
  objectifs: T`
Définir et calculer une énergie potentielle de pesanteur et une énergie potentielle élastique.
Relier la variation d’énergie potentielle au travail du poids ou de la tension.
Définir l’énergie mécanique et reconnaître les cas où elle se conserve.
Calculer l’énergie dissipée par les frottements.
Lire un diagramme d’énergie (barrière et puits de potentiel).`,
  prerequis: T`
Travail du poids et de la tension d’un ressort (chapitre P1).
Théorème de l’énergie cinétique (chapitre P2).`,
  cours: T`
## 1. Énergie potentielle de pesanteur
Une pierre posée au bord d’un toit ne bouge pas, mais elle **peut** tomber et fournir un travail. Le système {pierre + Terre} possède de l’énergie à cause de la **position** de la pierre : c’est l’**énergie potentielle de pesanteur**.

**Expression.** Avec un axe vertical orienté vers le haut et une énergie nulle à l’altitude de référence $z_0$ :

$$E_{pp} = mg(z - z_0)$$

Si l’on prend l’origine des altitudes comme référence, $E_{pp} = mgz$.

- L’état de référence est **choisi** par celui qui fait le calcul ; il faut toujours le préciser.
- $E_{pp}$ peut être négative : le corps est alors plus bas que la référence.
- Seule la **variation** d’énergie potentielle a un sens physique : elle ne dépend pas de la référence.

**Lien avec le travail du poids.** Entre $A$ et $B$ : $W_{AB}(\vec P) = mgz_A - mgz_B = E_{pp}(A) - E_{pp}(B)$, donc

$$\Delta E_{pp} = E_{pp}(B) - E_{pp}(A) = -W_{AB}(\vec P)$$

[[reference]]

## 2. Énergie potentielle élastique
Un ressort étiré ou comprimé peut remettre un objet en mouvement : il possède une **énergie potentielle élastique**. En prenant la référence au ressort non déformé :

$$E_{pe} = \frac12 k x^2$$

$k$ en N/m, $x$ en m et $E_{pe}$ en J. L’énergie est la même pour un allongement ou une compression de même valeur. De même, un fil tordu d’un angle $\theta$ (en rad) possède l’énergie $E_{pe} = \dfrac12 C\theta^2$.

**Force conservative.** Une force dont le travail ne dépend pas du chemin suivi est dite **conservative** : on peut lui associer une énergie potentielle, et son travail vaut $-\Delta E_p$. Le poids et la tension d’un ressort sont conservatifs. Les frottements ne le sont pas : leur travail est plus grand, en valeur absolue, quand le chemin est plus long.

## 3. Énergie mécanique
**Définition.** L’**énergie mécanique** d’un système est la somme de son énergie cinétique et de ses énergies potentielles :

$$E_m = E_c + E_p$$

Écrivons le théorème de l’énergie cinétique en séparant les forces conservatives des autres :

$$\Delta E_c = -\Delta E_p + W(\vec F_{nc}) \qquad \text{donc} \qquad \Delta E_m = W_{AB}(\vec F_{nc})$$

La variation d’énergie mécanique est égale au travail des forces **non conservatives**.

## 4. Conservation de l’énergie mécanique
Si les seules forces qui travaillent sont conservatives (pas de frottements), alors $\Delta E_m = 0$ :

$$E_c(A) + E_p(A) = E_c(B) + E_p(B)$$

L’énergie cinétique et l’énergie potentielle se **transforment l’une en l’autre**, mais leur somme reste constante.

**Chute libre.** Une pierre lâchée d’une hauteur $h$ : $mgh = \dfrac12 mv^2$, donc $v = \sqrt{2gh}$.

[[chute]]

**Pendule simple.** Une petite boule de masse $m$, au bout d’un fil de longueur $\ell$, est lâchée sans vitesse d’un angle $\theta_0$. Quand le fil fait l’angle $\theta$ avec la verticale, la boule est à la hauteur $\ell(1 - \cos\theta)$ au-dessus du point le plus bas. La tension du fil, toujours perpendiculaire au déplacement, ne travaille pas. Donc au point le plus bas :

$$\frac12 mv^2 = mg\ell(1 - \cos\theta_0) \qquad \text{et} \qquad v = \sqrt{2g\ell(1 - \cos\theta_0)}$$

[[pendule]]

## 5. Quand l’énergie mécanique ne se conserve pas
Les frottements ont un travail **négatif** : l’énergie mécanique **diminue**. L’énergie perdue par le système n’est pas détruite : elle est transférée sous forme de **chaleur** aux surfaces en contact et à l’air. On calcule l’énergie dissipée par :

$$E_{\text{dissipée}} = E_m(A) - E_m(B) = \lvert W(\vec f) \rvert$$

Pour maintenir le mouvement, il faut un moteur : son travail, positif, compense les pertes.

## 6. Diagrammes d’énergie
**Barrière de potentiel.** Un chariot sans frottement aborde une bosse avec l’énergie mécanique $E_m$. Comme $E_c = E_m - E_p$ ne peut pas être négative, il n’atteint que les points où $E_p \le E_m$. Si le sommet de la bosse correspond à une énergie plus grande que $E_m$, le chariot s’arrête, puis revient : la bosse est une **barrière de potentiel**.

**Puits de potentiel.** Pour un objet accroché à un ressort horizontal, $E_p = \dfrac12 kx^2$ est représentée par une parabole. L’objet oscille entre $-x_m$ et $+x_m$, là où $E_p = E_m$ : il est piégé dans un **puits de potentiel**.

[[puits]]

## 7. Méthode et erreurs fréquentes
1. Choisir le système et **écrire** la référence des énergies potentielles.
2. Faire l’inventaire des forces ; repérer celles qui ne sont pas conservatives et qui travaillent.
3. S’il n’y en a pas : écrire $E_m(A) = E_m(B)$. Sinon : écrire $E_m(B) - E_m(A) = W(\vec F_{nc})$.
4. Résoudre, puis vérifier l’ordre de grandeur.

**À éviter :** compter deux fois le poids (dans $E_p$ **et** dans la somme des travaux) ; garder $x$ en centimètres dans $\dfrac12 kx^2$ ; croire que l’énergie mécanique se conserve toujours.`,
  figures: {
    reference: { titre: T`Un livre de 1 kg posé sur une étagère : la valeur de $E_{pp}$ change avec la référence, pas sa variation ($g = 10$ N/kg).`, vue: [0, 12, -2.6, 4.2], l: 440, objets: [['seg', 0.4, 0, 6.6, 0, { c: 'n', e: 2.4 }], ['txt', 3.6, -0.45, 'sol (z = 0)', { s: 13 }], ['seg', 0.4, -2, 2, -2, { c: 'n', e: 2.4 }], ['seg', 2, -2, 2, 0, { c: 'n' }], ['txt', 2.2, -2, 'fond de la fosse (z = −2 m)', { s: 13, a: 'start' }], ['seg', 3.6, 3, 6.6, 3, { c: 'o', e: 3 }], ['rect', 4.4, 3, 1.4, 0.45, { f: 'b', c: 'b' }], ['seg', 6.2, 0, 6.2, 3, { t: 1, c: 'g' }], ['txt', 6.05, 1.5, '3 m', { s: 13, a: 'end' }], ['bloc', 7, 2.2, 4.8, 1.3, 'référence au sol :|E_{pp} = 30 J', { f: 'v' }], ['bloc', 7, 0.4, 4.8, 1.3, 'référence à la fosse :|E_{pp} = 50 J', { f: 'j' }]] },
    chute: { titre: 'Chute libre d’une pierre : l’énergie potentielle se transforme en énergie cinétique, la somme reste constante.', vue: [0, 20, 0, 230], l: 420, h: 240, axes: { x: 'hauteur de chute (m)', y: 'énergie (J)', px: 5, py: 50 }, courbes: [[(x) => 200 - 10 * x, { c: 'b', nom: 'E_p', en: 4, dy: -8, dx: 8 }], [(x) => 10 * x, { c: 'r', nom: 'E_c', en: 16, dy: -10, dx: -10 }], [() => 200, { c: 'v', nom: 'E_m', en: 10, dy: -8 }]] },
    pendule: { titre: T`Pendule simple : la hauteur de la boule est $h = \ell(1 - \cos\theta)$.`, vue: [-2.4, 4.8, -4.6, 0.6], l: 340, objets: [['seg', -1.2, 0, 1.2, 0, { e: 3 }], ['pt', 0, 0, 'O', 'n'], ['seg', 0, 0, 0, -4, { t: 1, c: 'g' }], ['seg', 0, 0, 2.571, -3.064, { nom: 'ℓ', dx: 12, dy: -4 }], ['cer', 2.571, -3.064, 0.16, { f: 'b', c: 'b' }], ['pt', 2.571, -3.064, 'A', 'e'], ['cer', 0, -4, 0.16, { f: 'b', c: 'b' }], ['txt', -0.4, -4.1, 'B'], ['par', (t) => [4 * Math.sin(t * rad), -4 * Math.cos(t * rad)], -30, 48, { c: 'g', t: 1, e: 1.4 }], ['arc', 0, 0, 1.1, -90, -50, 'θ', { c: 'o' }], ['seg', 0, -3.064, 3.6, -3.064, { t: 1, c: 'g' }], ['seg', 0, -4, 3.6, -4, { t: 1, c: 'g' }], ['seg', 3.4, -4, 3.4, -3.064, { c: 'r' }], ['txt', 3.75, -3.55, 'h', { c: 'r' }]] },
    puits: { titre: T`Puits de potentiel d’un ressort : l’objet oscille entre $-x_m$ et $x_m$.`, vue: [-5, 5, 0, 6], l: 380, h: 240, axes: { x: 'x', y: 'énergie', px: 20, py: 20, grille: false, sansNombres: true }, courbes: [[(x) => 0.3 * x * x, { c: 'b', nom: 'E_p', en: 4.2, dx: 14, dy: 8 }], [() => 3.4, { c: 'v', nom: 'E_m', en: -4.4, dy: -8 }]], objets: [['seg', -3.366, 0, -3.366, 3.4, { t: 1, c: 'g' }], ['seg', 3.366, 0, 3.366, 3.4, { t: 1, c: 'g' }], ['txt', -3.2, 0.35, '−x_m', { c: 'n', a: 'start', s: 14 }], ['txt', 3.2, 0.35, 'x_m', { c: 'n', a: 'end', s: 14 }], ['vec', 1.6, 0.85, 1.6, 3.3, 'E_c', { c: 'r', dx: 16, dy: 4, e: 1.8 }]] },
  },
  essentiel: [
    ['f', 'Pesanteur', T`$E_{pp} = mg(z - z_0)$ avec un axe vertical vers le haut ; $\Delta E_{pp} = -W(\vec P)$.`],
    ['f', 'Élastique', T`$E_{pe} = \dfrac12 kx^2$ (ressort) et $E_{pe} = \dfrac12 C\theta^2$ (fil de torsion).`],
    ['d', 'Énergie mécanique', T`$E_m = E_c + E_p$.`],
    ['p', 'Conservation', 'Sans frottement ni moteur, l’énergie mécanique est constante.'],
    ['p', 'Cas général', T`$\Delta E_m = W(\vec F_{nc})$ ; l’énergie dissipée par les frottements devient de la chaleur.`],
    ['r', 'Positions permises', T`Un système ne peut occuper que les positions où $E_p \le E_m$.`],
  ],
  exemples: [
    X('Lancer vertical', T`On lance une mangue de 200 g verticalement vers le haut, à 8,0 m/s, d’une hauteur de 1,5 m. On néglige l’air ; $g = 10$ N/kg. Calculer l’altitude maximale et la vitesse à l’arrivée au sol.`,
      T`Référence au sol. $E_m = \dfrac12 \times 0{,}200 \times 8{,}0^2 + 0{,}200 \times 10 \times 1{,}5 = 6{,}4 + 3{,}0 = 9{,}4$ J. ¶ Au sommet, la vitesse est nulle : $mgz_{max} = 9{,}4$, donc $z_{max} = \dfrac{9{,}4}{2{,}0} = 4{,}7$ m. ¶ Au sol, $E_p = 0$ : $\dfrac12 mv^2 = 9{,}4$ donc $v = \sqrt{\dfrac{2 \times 9{,}4}{0{,}200}} \approx 9{,}7$ m/s.`,
      T`$z_{max} = 4{,}7$ m et $v \approx 9{,}7$ m/s.`),
    X('Piste et frottements', T`Un enfant de 30 kg part sans vitesse du haut d’un toboggan de 2,5 m de haut et arrive en bas à 5,0 m/s. Calculer l’énergie dissipée, puis la force de frottement si la glissière mesure 5,0 m ($g = 10$ N/kg).`,
      T`Référence au bas du toboggan. En haut : $E_m = 30 \times 10 \times 2{,}5 = 750$ J. ¶ En bas : $E_m = \dfrac12 \times 30 \times 5{,}0^2 = 375$ J. ¶ Énergie dissipée : $750 - 375 = 375$ J. ¶ $f \times 5{,}0 = 375$ donc $f = 75$ N.`,
      'Les frottements dissipent 375 J, la moitié de l’énergie de départ ; leur valeur est 75 N.'),
    X('Lance-pierre à ressort', T`Un ressort horizontal de raideur 500 N/m est comprimé de 8,0 cm et lance une bille de 50 g sur une table sans frottement. Calculer la vitesse de la bille.`,
      T`Énergie initiale : $E_{pe} = \dfrac12 \times 500 \times 0{,}080^2 = 1{,}6$ J. ¶ Quand le ressort a repris sa longueur, cette énergie est devenue cinétique : $\dfrac12 mv^2 = 1{,}6$. ¶ $v = \sqrt{\dfrac{2 \times 1{,}6}{0{,}050}} = 8{,}0$ m/s.`,
      T`$v = 8{,}0$ m/s.`),
  ],
  exercices: [
    N(1, T`Un sac de riz de 50 kg est posé sur une pile haute de 2 m. Calculer son énergie potentielle par rapport au sol, en joules ($g = 10$ N/kg).`, 1000, T`$E_{pp} = 50 \times 10 \times 2 = 1000$ J.`, { unite: 'J', calc: () => 50 * 10 * 2 }),
    N(1, 'Un ressort de raideur 40 N/m est comprimé de 10 cm. Calculer son énergie potentielle élastique en joules.', 0.2, T`$E_{pe} = \dfrac12 \times 40 \times 0{,}10^2 = 0{,}2$ J.`, { unite: 'J', calc: () => 0.5 * 40 * 0.01, tol: 1e-9 }),
    C(1, 'Une pierre tombe en chute libre. Pendant la chute :', T`$E_c$ et $E_p$ augmentent ¶ $E_c$ augmente et $E_p$ diminue ¶ $E_c$ diminue et $E_p$ augmente ¶ $E_m$ augmente`, 1, T`La vitesse augmente, l’altitude diminue ; la somme $E_m$ reste constante.`),
    N(1, T`Une pierre est lâchée sans vitesse d’une hauteur de 20 m. Calculer sa vitesse au sol en m/s ($g = 10$ N/kg, sans frottement).`, 20, T`$v = \sqrt{2gh} = \sqrt{2 \times 10 \times 20} = \sqrt{400} = 20$ m/s.`, { unite: 'm/s', calc: () => Math.sqrt(400) }),
    C(1, 'Quelle force n’est pas conservative ?', 'le poids ¶ la tension d’un ressort ¶ le frottement ¶ aucune des trois', 2, 'Le travail des frottements dépend de la longueur du chemin.'),
    N(2, T`Un solide de 2 kg est au fond d’un puits de 8 m. La référence est au niveau du sol. Calculer son énergie potentielle de pesanteur en joules ($g = 10$ N/kg).`, -160, T`$z = -8$ m. ¶ $E_{pp} = 2 \times 10 \times (-8) = -160$ J.`, { unite: 'J', calc: () => 2 * 10 * -8 }),
    N(2, T`Un pendule de longueur 0,80 m est lâché sans vitesse, fil horizontal. Calculer la vitesse de la boule au point le plus bas, en m/s ($g = 10$ N/kg).`, 4, T`La boule descend de $\ell = 0{,}80$ m. ¶ $v = \sqrt{2 \times 10 \times 0{,}80} = \sqrt{16} = 4$ m/s.`, { unite: 'm/s', calc: () => Math.sqrt(2 * 10 * 0.8), tol: 1e-6 }),
    L(2, T`Un chariot de 2,0 kg, sans frottement, est lancé à 5,0 m/s sur une piste horizontale qui se relève ensuite en pente douce ($g = 10$ N/kg).

1. Calculer son énergie mécanique (référence : la piste horizontale).
2. À quelle hauteur s’arrête-t-il ?
3. À quelle hauteur sa vitesse vaut-elle 3,0 m/s ?
4. La piste présente une bosse de 1,0 m. Avec quelle vitesse minimale faut-il lancer le chariot pour la franchir ?`,
      T`$E_m = \dfrac12 \times 2{,}0 \times 5{,}0^2 =$ **25 J**. ¶ $2{,}0 \times 10 \times h = 25$, donc $h =$ **1,25 m**. ¶ $E_c = \dfrac12 \times 2{,}0 \times 3{,}0^2 = 9$ J, donc $E_p = 25 - 9 = 16$ J et $h = \dfrac{16}{20} =$ **0,80 m**. ¶ Il faut $\dfrac12 mv^2 \ge mgh$ : $v \ge \sqrt{2 \times 10 \times 1{,}0} \approx$ **4,5 m/s**.`),
    N(2, T`Une balle de 0,10 kg, lâchée de 2,0 m, remonte à 1,5 m après un rebond. Calculer l’énergie mécanique perdue, en joules ($g = 10$ N/kg).`, 0.5, T`Au départ : $0{,}10 \times 10 \times 2{,}0 = 2{,}0$ J. ¶ Au sommet du rebond : $0{,}10 \times 10 \times 1{,}5 = 1{,}5$ J. ¶ Perte : $2{,}0 - 1{,}5 = 0{,}5$ J.`, { unite: 'J', calc: () => 0.1 * 10 * (2 - 1.5), tol: 1e-9 }),
    N(2, T`Un objet de 0,20 kg, accroché à un ressort horizontal de raideur 80 N/m, est écarté de 5,0 cm puis lâché sans vitesse. Il n’y a pas de frottement. Calculer sa vitesse maximale en m/s.`, 1, T`La vitesse est maximale quand $E_{pe} = 0$, au passage par la position d’équilibre. ¶ $\dfrac12 mv^2 = \dfrac12 kx_m^2$ donc $v = x_m\sqrt{\dfrac km} = 0{,}050 \times \sqrt{\dfrac{80}{0{,}20}} = 0{,}050 \times 20 = 1$ m/s.`, { unite: 'm/s', calc: () => 0.05 * Math.sqrt(80 / 0.2), tol: 1e-6 }),
    L(3, T`Une bille de masse $m = 100$ g est lâchée sans vitesse 30 cm au-dessus de l’extrémité libre d’un ressort vertical de raideur $k = 50$ N/m, posé sur le sol. On néglige l’air et la masse du ressort ; $g = 10$ N/kg.

1. Calculer la vitesse de la bille quand elle touche le ressort.
2. Le ressort se comprime au maximum de $x$. Montrer que $25x^2 - x - 0{,}30 = 0$.
3. Calculer $x$.`,
      T`$v = \sqrt{2 \times 10 \times 0{,}30} = \sqrt{6} \approx$ **2,4 m/s**. ¶ Au départ et à la compression maximale, la vitesse est nulle. Entre les deux, la bille descend de $0{,}30 + x$ : $mg(0{,}30 + x) = \dfrac12 kx^2$, soit $1{,}0 \times (0{,}30 + x) = 25x^2$, d’où l’équation. ¶ $\Delta = 1 + 4 \times 25 \times 0{,}30 = 31$ ; la racine positive est $x = \dfrac{1 + \sqrt{31}}{50} \approx$ **0,13 m**.`),
    L(3, T`**Problème : piste de skate.** Une planche et son pilote (60 kg) partent sans vitesse du point $A$, à 3,0 m de haut. La piste descend jusqu’en $B$ (altitude 0), reste horizontale sur $BC = 4{,}0$ m, puis remonte jusqu’en $D$ ($g = 10$ N/kg).

1. Sans frottement, quelle vitesse ont-ils en $B$ ? Jusqu’à quelle altitude remontent-ils ?
2. En réalité, des frottements de valeur constante 50 N agissent seulement entre $B$ et $C$. Calculer la vitesse en $C$.
3. Quelle altitude atteignent-ils alors ?
4. Ils font des allers et retours. Combien de fois traversent-ils complètement $BC$ avant de s’arrêter ? Où s’arrêtent-ils ?`,
      T`$v_B = \sqrt{2 \times 10 \times 3{,}0} \approx$ **7,7 m/s** ; ils remontent à **3,0 m**. ¶ $E_m(B) = 60 \times 10 \times 3{,}0 = 1800$ J ; perte : $50 \times 4{,}0 = 200$ J ; $E_c(C) = 1600$ J et $v_C = \sqrt{\dfrac{3200}{60}} \approx$ **7,3 m/s**. ¶ $z = \dfrac{1600}{600} \approx$ **2,7 m**. ¶ Chaque traversée coûte 200 J et $\dfrac{1800}{200} = 9$ : ils font **9 traversées** et s’arrêtent juste à la fin de la neuvième, c’est-à-dire en **$C$** (les traversées impaires vont de $B$ vers $C$).`),
    N(3, T`Un pendule de longueur 1,0 m est lâché sans vitesse d’un angle de 60°. Calculer sa vitesse, en m/s, quand le fil fait un angle de 30° avec la verticale ; arrondir au dixième ($g = 10$ N/kg).`, 2.7, T`Hauteurs : $h_1 = 1 - \cos 60° = 0{,}5$ m et $h_2 = 1 - \cos 30° \approx 0{,}134$ m. ¶ $\dfrac12 v^2 = g(h_1 - h_2)$ donc $v = \sqrt{2 \times 10 \times (\cos 30° - \cos 60°)} \approx \sqrt{7{,}32} \approx 2{,}7$ m/s.`, { unite: 'm/s', tol: 0.05, calc: () => Math.sqrt(20 * (Math.cos(30 * rad) - Math.cos(60 * rad))) }),
  ],
  questions: [
    V('Pourquoi dit-on que l’énergie potentielle de pesanteur appartient au système {objet + Terre} ?', 'Parce qu’elle vient de l’interaction entre l’objet et la Terre : sans la Terre, il n’y aurait pas de poids.'),
    V('Deux élèves choisissent des références différentes. Trouveront-ils la même vitesse d’arrivée ?', 'Oui : seule la variation d’énergie potentielle intervient, et elle ne dépend pas de la référence.'),
    V('Un parachutiste descend à vitesse constante. Son énergie mécanique est-elle constante ?', 'Non : son énergie cinétique est constante mais son énergie potentielle diminue. L’énergie est dissipée par les frottements de l’air.'),
    V('Que signifie « la vitesse est nulle » sur un diagramme d’énergie ?', T`$E_c = 0$, donc $E_p = E_m$ : ce sont les points où la courbe de $E_p$ coupe la droite $E_m$.`),
  ],
  quiz: [
    Q('L’énergie potentielle de pesanteur dépend :', 'de la vitesse ¶ de l’altitude ¶ du temps ¶ de la forme du chemin', 1, T`$E_{pp} = mg(z - z_0)$.`),
    Q('Quand un objet monte, le travail du poids est négatif et son énergie potentielle :', 'diminue ¶ augmente ¶ reste constante ¶ s’annule', 1, T`$\Delta E_{pp} = -W(\vec P) > 0$.`),
    Q('L’énergie mécanique se conserve si :', 'le mouvement est rectiligne ¶ seules des forces conservatives travaillent ¶ la vitesse est constante ¶ le solide est lourd', 1, 'Les frottements et les moteurs font varier l’énergie mécanique.'),
    Q('On double la compression d’un ressort. Son énergie potentielle élastique est :', 'inchangée ¶ doublée ¶ triplée ¶ quadruplée', 3, T`$E_{pe} = \dfrac12 kx^2$.`),
    Q('Une voiture freine sur une route horizontale. Son énergie mécanique :', 'se conserve ¶ se transforme en énergie potentielle ¶ diminue et devient de la chaleur ¶ augmente', 2, 'Le travail des frottements est négatif ; les freins et la route s’échauffent.'),
    Q(T`Un système d’énergie mécanique $E_m$ ne peut pas se trouver là où :`, T`$E_p < E_m$ ¶ $E_p = E_m$ ¶ $E_p > E_m$ ¶ $E_p = 0$`, 2, T`L’énergie cinétique $E_c = E_m - E_p$ ne peut pas être négative.`),
  ],
  controles: [
    ['mangue', () => [Math.sqrt((2 * 9.4) / 0.2), 9.7, 0.05]],
    ['ressort vertical', () => [(1 + Math.sqrt(31)) / 50, 0.13, 0.002]],
    ['skate en C', () => [Math.sqrt(3200 / 60), 7.3, 0.05]],
  ],
});
