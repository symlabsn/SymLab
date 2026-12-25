// Physique Seconde S, P11 : équilibre d'un solide soumis à des forces non parallèles. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

const rad = Math.PI / 180;
// Solide posé sur un plan incliné d'angle a : renvoie les objets de la figure.
const plan = (a, avecFil) => {
  const [c, s] = [Math.cos(a * rad), Math.sin(a * rad)];
  const G = [4.6 * c - 0.62 * s, 4.6 * s + 0.62 * c];
  const carre = [[-0.9, -0.6], [0.9, -0.6], [0.9, 0.6], [-0.9, 0.6]].map(([u, v]) => [G[0] + u * c - v * s, G[1] + u * s + v * c]);
  const P = 2.6;
  return [
    ['poly', [[0, 0], [8 * c, 0], [8 * c, 8 * s]], { f: 'g', c: 'g' }], ['arc', 0, 0, 1.5, 0, a, 'α', { c: 'o' }],
    ['poly', carre, { f: 'j', c: 'n' }],
    ['vec', ...G, G[0], G[1] - P, '>P', { c: 'r', k: 1, dx: 14, dy: 0 }],
    ['vec', ...G, G[0] - P * c * s, G[1] + P * c * c, avecFil ? '>R' : '>R_N', { c: 'b', k: 1, dx: -16, dy: 4 }],
    ...(avecFil ? [['vec', ...G, G[0] + P * s * c, G[1] + P * s * s, '>T', { c: 'v', k: 1, dy: 20, dx: 6 }], ['seg', G[0] + 0.9 * c, G[1] + 0.9 * s, 8 * c - 0.62 * s, 8 * s + 0.62 * c, { c: 'n', e: 1.2 }], ['seg', 8 * c, 8 * s, 8 * c - 0.9 * s, 8 * s + 0.9 * c, { e: 3 }]]
      : [['vec', G[0] - 0.62 * -s, G[1] - 0.62 * c, G[0] + 0.62 * s + P * s * c, G[1] - 0.62 * c + P * s * s, '>f', { c: 'v', k: 1, dy: 20, dx: 6 }]]),
    ['pt', ...G, 'G', 'ne'],
  ];
};

export default chapitre('pc-2nde-s:P11', {
  source: physique('chapitre sur l’équilibre d’un solide soumis à deux ou trois forces'),
  objectifs: T`
Énoncer les conditions d’équilibre d’un solide soumis à deux, puis à trois forces.
Faire le bilan des forces appliquées à un système.
Résoudre un problème d’équilibre par construction et par projection.
Étudier l’équilibre d’un solide sur un plan incliné, avec ou sans frottement.
Vérifier expérimentalement les conditions d’équilibre.`,
  prerequis: T`
Forces et résultante (chapitre P9).
Poids et masse (chapitre P10).
Cosinus, sinus et tangente dans un triangle rectangle.`,
  cours: T`
## 1. Qu’est-ce qu’un solide en équilibre ?
**Définition.** Un solide est en **équilibre** dans un référentiel si tous ses points y sont **immobiles**.

On étudie dans ce chapitre les solides qui ne peuvent pas tourner autour d’un axe fixe. Le cas d’un solide mobile autour d’un axe est l’objet du chapitre P12.

**Marche à suivre pour tout problème :**
1. Choisir le **système** et le référentiel.
2. Faire le **bilan** des forces **extérieures**.
3. Faire un schéma et y représenter les forces.
4. Écrire la **condition d’équilibre**.
5. Exploiter cette condition par une **construction** ou par des **projections**.

## 2. Équilibre d’un solide soumis à deux forces
**Conditions.** Si un solide soumis à deux forces est en équilibre, alors ces forces ont :
- la **même droite d’action** ;
- la même norme et des sens contraires : $\vec F_1 + \vec F_2 = \vec 0$.

**Exemple 1 : objet suspendu à un fil.** Le poids $\vec P$ et la tension $\vec T$ ont la même droite d’action : le centre de gravité est à la **verticale du point d’attache**, et $T = P = mg$. On trouve ainsi le centre de gravité d’une plaque : on la suspend successivement par deux points et on trace les deux verticales ; elles se coupent en $G$.

**Exemple 2 : objet posé sur une table horizontale.** La réaction $\vec R$ est verticale et $R = P$. L’équilibre n’est possible que si la verticale de $G$ passe par la **base d’appui**.

## 3. Équilibre d’un solide soumis à trois forces
**Conditions.** Si un solide soumis à trois forces **non parallèles** est en équilibre, alors :
- les trois droites d’action sont dans un même plan (**coplanaires**) et se coupent en un même point (**concourantes**) ;
- la somme des forces est nulle : $\vec F_1 + \vec F_2 + \vec F_3 = \vec 0$.

> Ces conditions sont nécessaires. Elles permettent de **calculer** les forces quand on sait que le solide est en équilibre.

**Traduction graphique.** Les trois vecteurs mis bout à bout forment un **triangle fermé** : c’est le **dynamique** des forces.

[[dynamique]]

**Traduction par projection.** Dans un repère orthonormé $(O, x, y)$ : $\sum F_x = 0$ et $\sum F_y = 0$. On obtient deux équations.

> **Choisir les axes** pour que le plus grand nombre de forces soient portées par eux.

## 4. Solide sur un plan incliné sans frottement
Un solide de poids $\vec P$ est retenu sur un plan incliné d’un angle $\alpha$ par un fil parallèle au plan. Le contact est sans frottement : $\vec R$ est perpendiculaire au plan.

[[incline]]

On projette $\vec P + \vec R + \vec T = \vec 0$ sur deux axes : $(x)$ parallèle au plan vers le haut, $(y)$ perpendiculaire au plan.
- Sur $(x)$ : $-P\sin\alpha + 0 + T = 0$
- Sur $(y)$ : $-P\cos\alpha + R + 0 = 0$

$$T = P\sin\alpha \qquad\text{et}\qquad R = P\cos\alpha$$

Comme $\sin\alpha < 1$, la force nécessaire est **plus petite que le poids** : c’est l’intérêt d’un plan incliné pour charger un camion.

## 5. Équilibre avec frottement
Un solide posé sur un plan incliné rugueux peut rester immobile **sans fil** : il n’est soumis qu’à deux forces, $\vec P$ et la réaction $\vec R$, donc $\vec R$ est **verticale** et $R = P$.

[[frottement]]

La réaction se décompose en :
- une composante **normale** $R_N = P\cos\alpha$ ;
- une force de **frottement** $f = P\sin\alpha$, parallèle au plan, dirigée vers le haut.

Le solide reste en équilibre tant que le rapport $\dfrac{f}{R_N} = \tan\alpha$ ne dépasse pas une limite $\mu$, le **coefficient de frottement**, qui dépend de la nature des surfaces. Au-delà, il glisse.

## 6. Solide suspendu par deux fils
Une lampe de poids $\vec P$ est suspendue par deux fils faisant le même angle $\theta$ avec la **verticale**. Par symétrie, les deux tensions ont la même norme $T$. Sur l’axe vertical : $2T\cos\theta - P = 0$, donc

$$T = \frac{P}{2\cos\theta}$$

Plus les fils sont proches de l’horizontale ($\theta$ proche de 90°), plus la tension est **grande** : un fil à linge trop tendu casse facilement.

## 7. Erreurs fréquentes
- Oublier une force dans le bilan : passer en revue le poids, puis **tous les contacts**.
- Dessiner la réaction verticale sur un plan incliné sans frottement : elle est perpendiculaire au plan.
- Confondre sinus et cosinus : pour $\alpha = 0$ (plan horizontal), on doit trouver $T = 0$ et $R = P$. Ce test permet de vérifier la formule.
- Écrire $R + T = P$ : on ajoute des vecteurs, pas des normes.`,
  figures: {
    dynamique: { titre: 'Trois forces concourantes à gauche ; leur dynamique, un triangle fermé, à droite.', vue: [-4, 10, -3.6, 3.4], l: 460, objets: [['pt', 0, 0, 'O', 'so'], ['vec', 0, 0, 2.4, 1.8, '>F_1', { c: 'b', k: 1, dx: 14 }], ['vec', 0, 0, -1.8, 1.4, '>F_2', { c: 'v', k: 1, dx: -14 }], ['vec', 0, 0, -0.6, -3.2, '>F_3', { c: 'r', k: 0.8, dx: -18 }], ['vec', 5.6, -1.6, 8, 0.2, '>F_1', { c: 'b', dx: 14, dy: 10 }], ['vec', 8, 0.2, 6.2, 1.6, '>F_2', { c: 'v', dx: 12 }], ['vec', 6.2, 1.6, 5.6, -1.6, '>F_3', { c: 'r', dx: -20 }]] },
    incline: { titre: 'Solide retenu par un fil sur un plan incliné sans frottement.', vue: [-0.4, 8, -0.4, 5.6], l: 420, objets: plan(30, true) },
    frottement: { titre: T`Solide immobile sur un plan rugueux : $\vec R_N + \vec f$ équilibre le poids.`, vue: [-0.4, 8, -0.4, 5], l: 420, objets: plan(25, false) },
  },
  essentiel: [
    ['p', 'Deux forces', T`Même droite d’action et $\vec F_1 + \vec F_2 = \vec 0$.`],
    ['p', 'Trois forces non parallèles', T`Coplanaires, concourantes et $\vec F_1 + \vec F_2 + \vec F_3 = \vec 0$.`],
    ['m', 'Méthode', 'Système, bilan des forces, schéma, condition d’équilibre, projection sur deux axes bien choisis.'],
    ['f', 'Plan incliné sans frottement', T`$T = P\sin\alpha$ et $R = P\cos\alpha$.`],
    ['f', 'Deux fils symétriques', T`$T = \dfrac{P}{2\cos\theta}$, $\theta$ étant l’angle avec la verticale.`],
  ],
  exemples: [
    X('Chariot sur une rampe', T`Un chariot de 60 kg est retenu par une corde parallèle à une rampe inclinée de 20°, sans frottement. Calculer la tension de la corde et la réaction de la rampe ($g = 9{,}8$ N/kg).`,
      T`$P = 60 \times 9{,}8 = 588$ N. ¶ $T = P\sin 20° \approx 588 \times 0{,}342 \approx 201$ N. ¶ $R = P\cos 20° \approx 588 \times 0{,}940 \approx 553$ N.`,
      T`$T \approx 201$ N et $R \approx 553$ N. La corde ne supporte qu’un tiers du poids.`),
    X('Pendule écarté par une force horizontale', T`Une boule de poids 4 N est suspendue à un fil. On la tire avec une force horizontale $\vec F$ : le fil fait un angle de 30° avec la verticale. Calculer $F$ et la tension $T$.`,
      T`Bilan : poids, tension, force $\vec F$. ¶ Sur la verticale : $T\cos 30° = P$, donc $T = \dfrac{4}{0{,}866} \approx 4{,}62$ N. ¶ Sur l’horizontale : $F = T\sin 30° \approx 4{,}62 \times 0{,}5 = 2{,}31$ N.`,
      T`$T \approx 4{,}6$ N et $F \approx 2{,}3$ N. On retrouve $F = P\tan 30°$.`,
      { fig: { titre: 'Les trois forces appliquées à la boule.', vue: [-1, 6, -2.6, 5], l: 300, objets: [['seg', 0, 4.8, 3, 4.8, { e: 3 }], ['seg', 1, 4.8, 1, 0.6, { t: 1, c: 'g' }], ['seg', 1, 4.8, 3.2, 1, { c: 'n', e: 1.2 }], ['cer', 3.2, 1, 0.35, { f: 'g' }], ['vec', 3.2, 1, 3.2, -2, '>P', { c: 'r', k: 1, dx: 14, dy: 0 }], ['vec', 3.2, 1, 4.93, 1, '>F', { c: 'v', k: 1, dx: 4 }], ['vec', 3.2, 1, 1.47, 4, '>T', { c: 'b', k: 0.6, dx: -14, dy: 10 }], ['arc', 1, 4.8, 1.6, 270, 300, '30°', { c: 'o', dr: 16 }]] } }),
    X('Angle limite de glissement', T`Une caisse posée sur une planche reste immobile jusqu’à un angle de 22°. Quel est le coefficient de frottement ? La caisse pèse 200 N : quelle est la force de frottement pour un angle de 15° ?`,
      T`À la limite : $\mu = \tan 22° \approx 0{,}40$. ¶ Pour 15°, la caisse est immobile : $f = P\sin 15° \approx 200 \times 0{,}259 \approx 52$ N.`,
      T`$\mu \approx 0{,}40$ et $f \approx 52$ N à 15°.`),
  ],
  exercices: [
    C(1, 'Un solide soumis à deux forces est en équilibre. Les deux forces :', T`ont la même droite d’action et des sens contraires ¶ sont perpendiculaires ¶ ont le même sens ¶ sont parallèles et distinctes`, 0, T`$\vec F_1 = -\vec F_2$ et la droite d’action est commune.`),
    N(1, 'Une lampe de masse 1,5 kg est suspendue au plafond par un fil. Calculer la tension du fil en newtons ($g = 9{,}8$ N/kg).', 14.7, T`Deux forces : $T = P = 1{,}5 \times 9{,}8 = 14{,}7$ N.`, { unite: 'N', calc: () => 1.5 * 9.8, tol: 1e-9 }),
    N(1, T`Un solide de poids 50 N est retenu sur un plan incliné de 30°, sans frottement, par un fil parallèle au plan. Calculer la tension en newtons.`, 25, T`$T = P\sin 30° = 50 \times 0{,}5 = 25$ N.`, { unite: 'N', calc: () => 50 * Math.sin(Math.PI / 6), tol: 1e-9 }),
    C(1, 'Trois forces non parallèles agissent sur un solide en équilibre. Deux droites d’action se coupent en $I$. La troisième :', T`passe par $I$ ¶ est perpendiculaire aux deux autres ¶ est verticale ¶ peut être n’importe où`, 0, 'Les trois droites d’action sont concourantes.'),
    N(2, T`Un tableau de poids 30 N est suspendu à un clou par deux fils qui font chacun un angle de 60° avec la verticale. Calculer la tension de chaque fil en newtons.`, 30, T`$T = \dfrac{30}{2\cos 60°} = \dfrac{30}{2 \times 0{,}5} = 30$ N.`, { unite: 'N', calc: () => 30 / (2 * Math.cos(Math.PI / 3)), tol: 1e-9 }),
    N(2, T`Une caisse de poids 400 N est immobile, sans corde, sur une rampe rugueuse inclinée de 12°. Calculer la force de frottement, au newton près.`, 83, T`$f = P\sin 12° \approx 400 \times 0{,}208 \approx 83$ N.`, { unite: 'N', tol: 0.5, calc: () => 400 * Math.sin(12 * rad) }),
    L(2, T`Une boule homogène de poids 20 N et de rayon 5 cm est accrochée à un mur vertical lisse par un fil fixé à sa surface. Le prolongement du fil passe par le centre de la boule et fait un angle de 25° avec le mur.

1. Faire le bilan des forces. Pourquoi sont-elles concourantes ?
2. Quelle est la direction de la réaction du mur ?
3. Calculer la tension du fil et la réaction du mur.`,
      T`Poids $\vec P$, tension $\vec T$ et réaction $\vec R$ du mur : leurs droites d’action se coupent au **centre** de la boule. ¶ Le mur est lisse : la réaction est **perpendiculaire au mur**, donc horizontale. ¶ Verticale : $T\cos 25° = P$, donc $T = \dfrac{20}{0{,}906} \approx$ **22,1 N**. Horizontale : $R = T\sin 25° \approx 22{,}1 \times 0{,}423 \approx$ **9,3 N**.`,
      { fig: { titre: 'Boule accrochée à un mur lisse.', vue: [-0.6, 5, -2.6, 5.4], l: 260, objets: [['seg', 0, -2.4, 0, 5.3, { e: 3 }], ['cer', 1.2, 1.2, 1.2, { f: 'b', c: 'n' }], ['seg', 0, 3.77, 0.69, 2.29, { c: 'n', e: 1.4 }], ['vec', 1.2, 1.2, 1.2, -1.8, '>P', { c: 'r', k: 1, dx: 14, dy: 0 }], ['vec', 1.2, 1.2, 2.6, 1.2, '>R', { c: 'b', k: 1, dx: 10 }], ['vec', 1.2, 1.2, -0.2, 4.2, '>T', { c: 'v', k: 0.9, dx: 18 }]] } }),
    L(2, T`Une plaque de carton de forme quelconque est suspendue par un point $A$, puis par un point $B$.

1. Quelles forces agissent sur la plaque ? Où se trouve son centre de gravité par rapport au point d’attache ?
2. Décrire une méthode pour déterminer $G$.
3. Comment vérifier le résultat avec la pointe d’un crayon ?`,
      T`Le **poids** et la **force du clou**. À l’équilibre, elles ont la même droite d’action : $G$ est sur la **verticale** du point d’attache. ¶ On accroche un fil à plomb au même clou et on trace la verticale passant par $A$, puis on recommence avec $B$. **$G$ est l’intersection** des deux tracés. ¶ On pose la plaque horizontale sur la pointe placée en $G$ : elle reste en **équilibre**.`),
    N(2, T`Un solide de poids 100 N est tiré, sur un sol horizontal rugueux, par une corde horizontale. Il reste immobile tant que la traction ne dépasse pas 35 N. Quel est le coefficient de frottement ?`, 0.35, T`Équilibre : $R_N = P = 100$ N et $f = 35$ N à la limite. ¶ $\mu = \dfrac{35}{100} = 0{,}35$.`, { calc: () => 35 / 100 }),
    L(3, T`Un anneau $O$ de masse négligeable est en équilibre sous l’action de trois fils. Le premier porte une masse de 500 g. Le deuxième est horizontal. Le troisième est attaché au plafond et fait un angle de 40° avec la verticale ($g = 9{,}8$ N/kg).

1. Calculer les tensions des deux derniers fils par projection.
2. Retrouver ces résultats avec le dynamique des forces.
3. Le fil attaché au plafond casse au-delà de 10 N. Quelle masse maximale peut-on suspendre sans changer les angles ?`,
      T`$P = 0{,}5 \times 9{,}8 = 4{,}9$ N. Verticale : $T_2\cos 40° = 4{,}9$, donc $T_2 = \dfrac{4{,}9}{0{,}766} \approx$ **6,4 N**. Horizontale : $T_1 = T_2\sin 40° \approx 6{,}4 \times 0{,}643 \approx$ **4,1 N**. ¶ Le dynamique est un **triangle rectangle** : côté vertical 4,9 N, côté horizontal $T_1 = 4{,}9\tan 40° \approx 4{,}1$ N, hypoténuse $T_2$. ¶ $P = 10\cos 40° \approx 7{,}66$ N, donc $m = \dfrac{7{,}66}{9{,}8} \approx$ **0,78 kg**.`),
    L(3, T`**Problème : charger un camion.** Pour monter un fût de 120 kg dans une benne à 1,20 m du sol, on utilise une planche de 3,60 m et une corde parallèle à la planche ($g = 9{,}8$ N/kg).

1. Calculer le sinus de l’angle de la planche avec l’horizontale, puis l’angle.
2. On néglige les frottements. Quelle force faut-il exercer pour maintenir le fût ? Une personne peut tirer avec 200 N : combien de personnes faut-il ?
3. En réalité, la planche exerce un frottement dont la valeur maximale est 60 N. Entre quelles valeurs peut varier la traction pour que le fût reste immobile ?
4. Quelle longueur de planche faudrait-il, sans frottement, pour qu’une seule personne suffise ?`,
      T`$\sin\alpha = \dfrac{1{,}20}{3{,}60} \approx 0{,}333$, donc $\alpha \approx$ **19,5°**. ¶ $P = 120 \times 9{,}8 = 1176$ N ; $T = \dfrac{1176}{3} =$ **392 N**. Il faut **2 personnes** (au plus 400 N). ¶ Si le fût tend à descendre, le frottement aide : $T_{min} = 392 - 60 =$ **332 N**. S’il tend à monter, le frottement s’oppose : $T_{max} = 392 + 60 =$ **452 N**. ¶ $\sin\alpha = \dfrac{200}{1176} \approx 0{,}170$, donc $L = \dfrac{1{,}20}{0{,}170} \approx$ **7,1 m**.`),
  ],
  questions: [
    V('Pourquoi écarte-t-on les jambes dans un car qui bouge ?', 'On agrandit la base d’appui : la verticale du centre de gravité a moins de chances d’en sortir.'),
    V('Pourquoi une route de montagne fait-elle des lacets ?', 'La pente est plus faible, donc la composante du poids parallèle à la route est plus petite : le moteur et les freins ont moins d’effort à fournir.'),
    V('Un solide en mouvement rectiligne uniforme vérifie-t-il aussi que la somme des forces est nulle ?', 'Oui. On le démontrera avec le principe de l’inertie : une somme de forces nulle n’implique pas toujours le repos.'),
    V('Pourquoi faut-il laisser un peu de flèche à une ligne électrique entre deux poteaux ?', 'Un câble presque horizontal aurait une tension énorme, et il pourrait casser quand il se contracte la nuit ou sous l’effet du vent.'),
  ],
  quiz: [
    Q('Sur un plan incliné sans frottement, la réaction du support est :', T`verticale ¶ horizontale ¶ perpendiculaire au plan ¶ parallèle au plan`, 2, 'Sans frottement, elle est normale au support.'),
    Q(T`La tension du fil qui retient un solide sur un plan incliné sans frottement est :`, T`$P\cos\alpha$ ¶ $P\sin\alpha$ ¶ $P\tan\alpha$ ¶ $P$`, 1, 'Le fil est parallèle au plan.'),
    Q('Le dynamique de trois forces en équilibre est :', T`une droite ¶ un triangle fermé ¶ un carré ¶ un cercle`, 1, 'Leur somme vectorielle est nulle.'),
    Q('Un objet posé sur une table horizontale est soumis à :', T`son poids seulement ¶ la réaction seulement ¶ son poids et la réaction de la table ¶ aucune force`, 2, 'Les deux forces se compensent.'),
    Q('Quand deux fils symétriques se rapprochent de l’horizontale, leur tension :', T`diminue ¶ augmente ¶ reste égale à P/2 ¶ s’annule`, 1, T`$T = \dfrac{P}{2\cos\theta}$ et $\cos\theta$ tend vers 0.`),
  ],
  controles: [
    ['chariot T', () => [588 * Math.sin(20 * rad), 201, 0.5]],
    ['chariot R', () => [588 * Math.cos(20 * rad), 553, 0.6]],
    ['angle de la planche', () => [Math.asin(1 / 3) / rad, 19.5, 0.05]],
    ['coefficient de frottement', () => [Math.tan(22 * rad), 0.4, 0.005]],
    ['longueur de planche', () => [(1.2 * 1176) / 200, 7.1, 0.05]],
  ],
});
