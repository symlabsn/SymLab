// Physique Seconde S, P12 : équilibre d'un solide mobile autour d'un axe. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P12', {
  source: physique('chapitre sur l’équilibre d’un solide mobile autour d’un axe fixe'),
  objectifs: T`
Calculer le moment d’une force par rapport à un axe, avec son signe.
Énoncer et appliquer le théorème des moments.
Définir un couple de forces et calculer son moment.
Étudier un pendule de torsion.
Expliquer le rôle d’un levier, d’une poulie et d’un treuil.`,
  prerequis: T`
Forces et bilan des forces (chapitre P9).
Conditions d’équilibre d’un solide (chapitre P11).
Projection orthogonale d’un point sur une droite.`,
  cours: T`
## 1. Effet d’une force sur un solide mobile autour d’un axe
Une porte tourne autour de ses gonds. Pour l’ouvrir :
- on la pousse **loin** des gonds : c’est plus facile ;
- on pousse **perpendiculairement** à la porte ;
- une force **parallèle** à l’axe, ou dont la droite d’action **coupe** l’axe, ne la fait pas tourner.

L’effet de rotation dépend donc de la norme de la force **et** de la position de sa droite d’action.

## 2. Moment d’une force par rapport à un axe
Soit $\Delta$ un axe et $\vec F$ une force située dans un plan perpendiculaire à $\Delta$, qui coupe l’axe en $O$. Le **bras de levier** $d$ est la distance de $O$ à la **droite d’action** de $\vec F$ (longueur de la perpendiculaire $OH$).

**Définition.** Le **moment** de $\vec F$ par rapport à $\Delta$ a pour valeur absolue

$$\mathcal M = F \times d$$

Il s’exprime en **newtons-mètres** (N·m).

[[levier]]

**Signe.** On choisit un **sens positif** de rotation. Le moment est **positif** si la force tend à faire tourner le solide dans ce sens, **négatif** dans le sens contraire.

Si la force est appliquée en $A$ et fait un angle $\beta$ avec $(OA)$, alors $d = OA\sin\beta$.

## 3. Théorème des moments
**Énoncé.** Un solide mobile autour d’un axe fixe est en équilibre si la **somme algébrique des moments** de toutes les forces extérieures par rapport à cet axe est nulle :

$$\sum \mathcal M_{\Delta}(\vec F) = 0$$

La réaction de l’axe, dont la droite d’action passe par l’axe, a un moment **nul** (sans frottement) : on n’a pas besoin de la connaître pour écrire l’équilibre. C’est l’intérêt de la méthode.

**Condition complète d’équilibre.** Pour un solide quelconque, il faut à la fois $\sum\vec F = \vec 0$ et $\sum\mathcal M = 0$. La première relation permet ensuite de calculer la réaction de l’axe.

## 4. Les leviers
Un **levier** est une barre mobile autour d’un axe (le point d’appui). Pour une barre horizontale et deux forces verticales :

$$F_1 \times d_1 = F_2 \times d_2$$

[[balance]]

Une petite force placée loin de l’axe peut équilibrer une grande force placée près de l’axe.

| Type | Position | Exemples |
|---|---|---|
| **inter-appui** | l’axe est entre les deux forces | balance, ciseaux, pied-de-biche |
| **inter-résistant** | la charge est entre l’axe et la force motrice | brouette, casse-noix |
| **inter-moteur** | la force motrice est entre l’axe et la charge | pince à épiler, avant-bras |

## 5. Poulies et treuils
**Poulie fixe.** La poulie tourne autour de son axe ; les deux brins sont tangents à la gorge, à la même distance $r$ de l’axe : $F r = P r$, donc $F = P$. Elle ne réduit pas l’effort, elle **change la direction** de la force. C’est la poulie d’un puits.

**Poulie mobile.** La charge est accrochée à la poulie, portée par deux brins : chacun supporte la moitié, $F = \dfrac P2$ (poids de la poulie négligé). Mais il faut tirer **deux fois plus** de corde.

**Treuil.** Une manivelle de longueur $L$ fait tourner un tambour de rayon $r$ : $F L = P r$, donc $F = P\,\dfrac rL$.

[[treuil]]

## 6. Couple de forces
**Définition.** Un **couple** est un ensemble de deux forces de **même direction**, de **sens contraires**, de **même norme** et de droites d’action **différentes**.

La résultante d’un couple est nulle, mais il fait **tourner** le solide. Si $d$ est la distance entre les deux droites d’action, son moment est

$$\mathcal M_C = F \times d$$

Il est le **même par rapport à tout axe** perpendiculaire au plan des forces. Exemples : volant tenu à deux mains, tournevis, clé en croix.

## 7. Couple de torsion
Quand on tord un fil fixé à son extrémité supérieure d’un angle $\alpha$, il exerce un couple qui tend à le ramener à sa position d’équilibre, le **couple de torsion** :

$$\mathcal M = -C\,\alpha$$

$C$ est la **constante de torsion** du fil, en N·m/rad, et $\alpha$ est en **radians**. Elle dépend du matériau, de la longueur et du diamètre du fil.

## 8. Erreurs fréquentes
- Prendre pour bras de levier la distance de l’axe au **point d’application**, au lieu de la distance à la **droite d’action**.
- Oublier le poids de la barre : il s’applique en son centre de gravité.
- Oublier les signes des moments.
- Mettre l’angle en degrés dans la formule du couple de torsion.`,
  figures: {
    levier: { titre: T`Bras de levier $d = OH$ : distance de l’axe à la droite d’action de la force.`, vue: [-1.4, 8, -3, 4], l: 400, objets: [['rect', 0, -0.25, 5, 0.5, { f: 'g', c: 'n' }], ['dr', 5, 0, 6.7, 2.4, { c: 'g', t: 1, e: 1.2 }], ['vec', 5, 0, 6.7, 2.4, '>F', { c: 'r', k: 1, dx: 14 }], ['seg', 0, 0, 3.33, -2.36, { c: 'v', e: 2.6, nom: 'd', dy: 22 }], ['droit', 3.33, -2.36, 54.7, { c: 'v' }], ['pt', 3.33, -2.36, 'H', 'se'], ['pt', 0, 0, 'O (axe Δ)', 'n', { c: 'b' }], ['pt', 5, 0, 'A', 'se'], ['arc', 5, 0, 0.9, 0, 54.7, 'β', { c: 'o' }], ['seg', 5, 0, 6.6, 0, { t: 1, c: 'g' }]] },
    balance: { titre: T`Levier en équilibre : $F_1d_1 = F_2d_2$.`, vue: [-5, 3, -3.4, 1.6], l: 420, objets: [['seg', -4.4, 0, 2.2, 0, { e: 5 }], ['poly', [[0, 0], [-0.45, -0.9], [0.45, -0.9]], { f: 'g' }], ['vec', -4, 0, -4, -1.4, '>F_1', { c: 'b', k: 1, dy: 18 }], ['vec', 2, 0, 2, -2.8, '>F_2', { c: 'r', k: 1, dx: -16, dy: 4 }], ['seg', -4, 0.7, 0, 0.7, { c: 'v', nom: 'd_1' }], ['seg', 0, 0.7, 2, 0.7, { c: 'v', nom: 'd_2' }], ['seg', 0, 0, 0, 0.9, { t: 1, c: 'g' }], ['seg', -4, 0, -4, 0.9, { t: 1, c: 'g' }], ['seg', 2, 0, 2, 0.9, { t: 1, c: 'g' }]] },
    treuil: { titre: T`Treuil de puits : $F L = P r$.`, vue: [-3.4, 5, -4.4, 2.6], l: 360, objets: [['cer', 0, 0, 1, { f: 'o', c: 'n' }], ['seg', 0, 0, 3.4, 0, { e: 4 }], ['pt', 0, 0, 'O', 'no'], ['seg', -1, 0, -1, -2.4], ['rect', -1.5, -3.3, 1, 0.9, { f: 'b' }], ['vec', -1, -2.9, -1, -4.3, '>P', { c: 'r', k: 1, dx: 14, dy: 0 }], ['vec', 3.4, 0, 3.4, -1.6, '>F', { c: 'v', k: 1, dx: 14, dy: 0 }], ['seg', 0, 1.6, 3.4, 1.6, { c: 'b', nom: 'L' }], ['seg', -1, 1.6, 0, 1.6, { c: 'o', nom: 'r' }], ['seg', 3.4, 0, 3.4, 1.8, { t: 1, c: 'g' }], ['seg', 0, 0, 0, 1.8, { t: 1, c: 'g' }], ['seg', -1, 0, -1, 1.8, { t: 1, c: 'g' }]] },
  },
  essentiel: [
    ['f', 'Moment d’une force', T`$\mathcal M = \pm F \times d$, $d$ étant la distance de l’axe à la droite d’action ; en N·m.`],
    ['r', 'Théorème des moments', T`À l’équilibre, $\sum\mathcal M_\Delta(\vec F) = 0$.`],
    ['f', 'Couple', T`$\mathcal M_C = F \times d$, $d$ étant la distance entre les deux droites d’action.`],
    ['f', 'Couple de torsion', T`$\mathcal M = -C\alpha$, avec $\alpha$ en radians.`],
    ['p', 'Machines simples', T`Poulie fixe : $F = P$. Poulie mobile : $F = \dfrac P2$. Treuil : $F = P\dfrac rL$.`],
  ],
  exemples: [
    X('Une balançoire', T`Une planche homogène de 4 m est posée en son milieu sur un support. Awa (30 kg) s’assoit à une extrémité. Où doit se placer Moussa (40 kg) pour l’équilibre ?`,
      T`Le poids de la planche passe par l’axe : moment nul. ¶ $m_1 g\,d_1 = m_2 g\,d_2$, donc $30 \times 2 = 40 \times d_2$. ¶ $d_2 = \dfrac{60}{40} = 1{,}5$ m.`,
      T`Moussa se place à 1,5 m de l’axe, de l’autre côté.`),
    X('Une barre inclinée retenue par un fil', T`Une barre homogène $OA$ de longueur 1 m et de poids 20 N est mobile autour de l’axe horizontal passant par $O$. Elle est maintenue horizontale par un fil attaché en $A$, qui fait un angle de 30° avec la barre. Calculer la tension du fil.`,
      T`Poids appliqué au milieu : bras de levier 0,5 m, moment $20 \times 0{,}5 = 10$ N·m. ¶ Fil : bras de levier $OA\sin 30° = 0{,}5$ m, moment $T \times 0{,}5$. ¶ Équilibre : $0{,}5\,T = 10$.`,
      T`$T = 20$ N.`,
      { fig: { titre: 'Barre horizontale retenue par un fil.', vue: [-0.6, 6, -2.4, 3.6], l: 340, objets: [['seg', 0, -1.4, 0, 3.5, { e: 3 }], ['seg', 0, 0, 5, 0, { e: 5 }], ['seg', 0, 2.89, 5, 0, { e: 1.4 }], ['vec', 5, 0, 3, 1.155, '>T', { c: 'v', k: 0.6, dy: -16 }], ['vec', 2.5, 0, 2.5, -2, '>P', { c: 'r', k: 1, dx: 14, dy: 0 }], ['pt', 0, 0, 'O', 'se', { c: 'b' }], ['pt', 5, 0, 'A', 'e'], ['arc', 5, 0, 1.2, 150, 180, '30°', { c: 'o', dr: 18 }]] } }),
    X('Un couple de torsion', T`On applique à une tige horizontale, fixée à un fil de torsion, un couple de deux forces de 0,02 N distantes de 15 cm. La tige tourne de 60°. Calculer la constante de torsion du fil.`,
      T`Moment du couple : $0{,}02 \times 0{,}15 = 0{,}003$ N·m. ¶ $60° = \dfrac{\pi}{3} \approx 1{,}047$ rad. ¶ À l’équilibre : $C\alpha = \mathcal M_C$, donc $C = \dfrac{0{,}003}{1{,}047} \approx 0{,}00287$.`,
      T`$C \approx 2{,}9 \times 10^{-3}$ N·m/rad.`),
  ],
  exercices: [
    N(1, 'On pousse une porte avec une force de 25 N, perpendiculaire à la porte, à 80 cm des gonds. Calculer le moment en newtons-mètres.', 20, T`$\mathcal M = 25 \times 0{,}80 = 20$ N·m.`, { unite: 'N·m', calc: () => 25 * 0.8 }),
    C(1, 'Une force dont la droite d’action coupe l’axe de rotation a un moment :', T`maximal ¶ nul ¶ négatif ¶ égal à sa norme`, 1, 'Le bras de levier est nul.'),
    N(1, 'Une charge de 600 N est à 0,2 m de l’axe d’un levier. À quelle distance de l’axe, en mètres, faut-il appuyer avec 80 N pour l’équilibrer ?', 1.5, T`$600 \times 0{,}2 = 80 \times d$, donc $d = \dfrac{120}{80} = 1{,}5$ m.`, { unite: 'm', calc: () => (600 * 0.2) / 80, tol: 1e-9 }),
    C(1, 'Un couple de forces a :', T`une résultante nulle et un moment non nul ¶ une résultante non nulle et un moment nul ¶ une résultante et un moment nuls ¶ un effet de translation`, 0, 'Il fait tourner sans déplacer.'),
    N(2, T`Un seau de 15 kg est accroché au treuil d’un puits. Le tambour a un rayon de 8 cm et la manivelle une longueur de 40 cm. Quelle force faut-il exercer, en newtons, pour maintenir le seau ? ($g = 9{,}8$ N/kg)`, 29.4, T`$F = P\dfrac rL = 15 \times 9{,}8 \times \dfrac{8}{40} = 147 \times 0{,}2 = 29{,}4$ N.`, { unite: 'N', calc: () => 15 * 9.8 * (8 / 40), tol: 1e-9 }),
    N(2, T`Une brouette chargée a une masse de 90 kg. Son centre de gravité est à 50 cm de l’axe de la roue ; les poignées sont à 1,50 m de cet axe. Quelle force verticale totale faut-il exercer sur les poignées, en newtons ? ($g = 9{,}8$ N/kg)`, 294, T`$F \times 1{,}50 = 90 \times 9{,}8 \times 0{,}50$. ¶ $F = \dfrac{441}{1{,}5} = 294$ N : le tiers du poids.`, { unite: 'N', calc: () => (90 * 9.8 * 0.5) / 1.5, tol: 1e-6 }),
    L(2, T`Une règle homogène de 1 m et de masse 100 g est mobile autour d’un axe horizontal placé sur la graduation 40 cm. On suspend une masse de 200 g à la graduation 10 cm.

1. Où s’applique le poids de la règle ? Quel est son bras de levier ?
2. Où faut-il suspendre une masse de 300 g pour que la règle reste horizontale ?`,
      T`Au milieu, à la graduation 50 cm : bras de levier **10 cm**, à droite de l’axe. ¶ Moments divisés par $g$ : à gauche $200 \times 30 = 6000$ ; à droite $100 \times 10 + 300 \times d = 1000 + 300d$. ¶ $300d = 5000$, donc $d \approx 16{,}7$ cm : à la graduation $40 + 16{,}7 \approx$ **56,7 cm**.`),
    L(2, T`Pour dévisser une roue, un conducteur exerce avec une clé en croix deux forces de 180 N, perpendiculaires aux bras, de sens contraires, distantes de 40 cm.

1. Calculer le moment du couple.
2. Avec une clé simple, il exerce une seule force à 20 cm de l’axe. Quelle norme doit-elle avoir pour obtenir le même moment ?
3. Quel est l’avantage de la clé en croix ?`,
      T`$\mathcal M = 180 \times 0{,}40 =$ **72 N·m**. ¶ $F = \dfrac{72}{0{,}20} =$ **360 N**. ¶ L’effort est réparti entre les deux mains, et la résultante est **nulle** : la clé n’est pas poussée de côté et ne glisse pas de l’écrou.`),
    N(2, T`Un fil a une constante de torsion de 0,04 N·m/rad. Quel couple, en newtons-mètres, faut-il exercer pour le tordre d’un quart de tour ? Arrondir au millième.`, 0.063, T`Un quart de tour vaut $\dfrac{\pi}{2} \approx 1{,}571$ rad. ¶ $\mathcal M = 0{,}04 \times 1{,}571 \approx 0{,}063$ N·m.`, { unite: 'N·m', tol: 0.0005, calc: () => 0.04 * (Math.PI / 2) }),
    L(3, T`Une barre homogène $AB$ de longueur 3 m et de poids 60 N repose horizontalement sur deux appuis, en $A$ et en un point $C$ situé à 2 m de $A$. On suspend une charge de 20 N en $B$.

1. En choisissant un axe passant par $A$, calculer la réaction en $C$.
2. Calculer la réaction en $A$.
3. Quelle charge maximale peut-on suspendre en $B$ sans que la barre bascule ?`,
      T`Moments par rapport à $A$ : $R_C \times 2 = 60 \times 1{,}5 + 20 \times 3 = 90 + 60 = 150$, donc $R_C =$ **75 N**. ¶ Somme des forces : $R_A + 75 = 60 + 20$, donc $R_A = 80 - 75 =$ **5 N**, vers le haut. ¶ À la limite du basculement, la barre ne s’appuie plus sur $A$ : $R_A = 0$. Moments par rapport à $C$ : $60 \times 0{,}5 = Q \times 1$, donc $Q =$ **30 N**. Au-delà, il faudrait attacher la barre en $A$.`),
    L(3, T`**Problème : l’exhaure de l’eau.** Pour tirer l’eau d’un puits, un village compare trois dispositifs. Le seau plein a une masse de 20 kg ($g = 9{,}8$ N/kg) et le puits une profondeur de 15 m.

1. Poulie fixe : quelle force faut-il exercer ? Quelle longueur de corde faut-il tirer ?
2. Poulie mobile (poids négligé) : mêmes questions.
3. Balancier (chadouf) : une perche de 5 m est mobile autour d’un axe situé à 3 m du bout qui porte le seau. Quelle masse faut-il fixer à l’autre bout pour équilibrer le seau **à moitié plein** (10 kg) ? On néglige le poids de la perche.
4. Avec ce contrepoids, quelle force faut-il exercer au niveau du seau pour descendre le seau vide (1 kg), puis pour remonter le seau plein ? Pourquoi ce choix est-il judicieux ?`,
      T`$F = P = 20 \times 9{,}8 =$ **196 N** ; **15 m** de corde. ¶ $F = \dfrac{196}{2} =$ **98 N**, mais **30 m** de corde. ¶ $m \times 2 = 10 \times 3$, donc **$m = 15$ kg**. ¶ Le contrepoids équilibre 10 kg. Seau vide : il faut tirer vers le bas avec $(10 - 1) \times 9{,}8 \approx$ **88 N**. Seau plein : il faut tirer vers le haut avec $(20 - 10) \times 9{,}8 =$ **98 N**. L’effort est **partagé** entre la descente et la montée au lieu de 196 N à la montée.`),
  ],
  questions: [
    V('Pourquoi place-t-on la poignée d’une porte loin des gonds ?', 'Le bras de levier est plus grand : une petite force donne un moment suffisant.'),
    V('Pourquoi une poulie fixe est-elle utile, si elle ne réduit pas la force ?', 'Elle change la direction de la force : on tire vers le bas, en s’aidant de son poids, au lieu de tirer vers le haut.'),
    V('Une machine simple permet-elle de gagner sur tout ?', 'Non : ce que l’on gagne en force, on le perd en déplacement. Avec une poulie mobile, il faut tirer deux fois plus de corde.'),
    V('Pourquoi porte-t-on une lourde bassine au plus près du corps ?', 'Le bras de levier de son poids par rapport à la colonne vertébrale est plus petit : les muscles du dos ont moins d’effort à fournir.'),
  ],
  quiz: [
    Q('Le moment d’une force s’exprime en :', T`newtons ¶ newtons par mètre ¶ newtons-mètres ¶ kilogrammes-mètres`, 2, 'Force × distance.'),
    Q('Le bras de levier est :', T`la longueur de la barre ¶ la distance de l’axe à la droite d’action de la force ¶ la norme de la force ¶ la distance entre les deux extrémités`, 1, 'On trace la perpendiculaire.'),
    Q('Dans une brouette, la charge est entre la roue et les poignées. C’est un levier :', T`inter-appui ¶ inter-résistant ¶ inter-moteur ¶ sans appui`, 1, 'La résistance est entre l’axe et la force motrice.'),
    Q('Avec une poulie mobile de poids négligeable, pour soulever 300 N il faut tirer avec :', T`600 N ¶ 300 N ¶ 150 N ¶ 100 N`, 2, 'Chaque brin supporte la moitié.'),
    Q('À l’équilibre d’un solide mobile autour d’un axe :', T`toutes les forces sont nulles ¶ la somme algébrique des moments est nulle ¶ tous les moments sont positifs ¶ les forces sont parallèles`, 1, 'C’est le théorème des moments.'),
  ],
  controles: [
    ['constante de torsion', () => [0.003 / (Math.PI / 3), 2.9e-3, 0.05e-3]],
    ['règle', () => [40 + 5000 / 300, 56.7, 0.05]],
  ],
});
