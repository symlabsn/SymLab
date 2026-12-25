// Physique Seconde S, P14 : réflexion de la lumière. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';

const rad = Math.PI / 180;
export default chapitre('pc-2nde-s:P14', {
  source: { titre: 'Programme de sciences physiques de Seconde S, chapitre P14 (référentiel SymLab)', auteur: 'Programme sénégalais', droits: 'lien seulement', note: 'Le document SAWD fourni ne traite pas ce chapitre : les notions suivent la liste du programme.' },
  objectifs: T`
Distinguer réflexion spéculaire et diffusion.
Énoncer et appliquer les lois de la réflexion.
Construire l’image d’un point et d’un objet donnée par un miroir plan.
Déterminer le champ d’un miroir plan.
Calculer la rotation d’un rayon réfléchi quand le miroir tourne.`,
  prerequis: T`
Propagation rectiligne de la lumière (chapitre P13).
Symétrie orthogonale par rapport à une droite.
Angles.`,
  cours: T`
## 1. Réflexion et diffusion
Quand la lumière arrive sur une surface, une partie est renvoyée.
- **Réflexion spéculaire** : sur une surface **polie** (miroir, eau calme, métal poli), la lumière est renvoyée dans **une seule direction**.
- **Diffusion** : sur une surface **irrégulière** (papier, mur, sable), la lumière est renvoyée dans **toutes les directions**. C’est grâce à la diffusion que nous voyons les objets.

Une surface qui réfléchit la lumière de façon régulière est un **miroir**. S’il est plan, c’est un **miroir plan**.

## 2. Vocabulaire
[[lois]]

- $SI$ est le **rayon incident** ; $I$ est le **point d’incidence** ; $IR$ est le **rayon réfléchi**.
- La **normale** $(IN)$ est la perpendiculaire au miroir en $I$.
- L’**angle d’incidence** $i$ est l’angle entre le rayon incident et la **normale** ; l’**angle de réflexion** $r$ est l’angle entre la **normale** et le rayon réfléchi.
- Le **plan d’incidence** contient le rayon incident et la normale.

## 3. Lois de Descartes pour la réflexion
**Première loi.** Le rayon réfléchi est dans le **plan d’incidence**.

**Deuxième loi.** L’angle de réflexion est **égal** à l’angle d’incidence :

$$r = i$$

**Principe du retour inverse de la lumière.** Si la lumière suit un trajet de $S$ vers $R$, elle peut suivre le même trajet de $R$ vers $S$. Si je vois tes yeux dans un miroir, tu vois aussi les miens.

**Cas particulier.** Un rayon qui arrive perpendiculairement au miroir ($i = 0$) revient sur lui-même.

## 4. Image d’un point donnée par un miroir plan
Un point lumineux $A$ envoie des rayons vers le miroir. Après réflexion, ils **semblent provenir** d’un point $A'$ situé derrière le miroir.

**Propriété.** $A'$ est le **symétrique** de $A$ par rapport au plan du miroir. La position de $A'$ ne dépend pas de celle de l’observateur.

[[image]]

- $A$ est un point objet **réel** : les rayons partent vraiment de lui.
- $A'$ est une image **virtuelle** : aucun rayon ne passe par $A'$ ; on ne peut pas la recueillir sur un écran.

**Construire un rayon allant de $A$ à l’œil $O$ :**
1. Placer $A'$, symétrique de $A$.
2. Tracer la droite $(A'O)$ : elle coupe le miroir en $I$.
3. Tracer $[AI]$, puis $[IO]$ ; dessiner $[A'I]$ en pointillés.

## 5. Image d’un objet étendu
L’image d’un objet est formée des images de tous ses points. Elle a la **même taille** que l’objet, elle est droite et située à la même distance du miroir.

L’image et l’objet sont symétriques, mais pas toujours **superposables** : l’image d’une main droite est une main gauche. C’est pourquoi on écrit parfois le mot AMBULANCE à l’envers sur l’avant du véhicule : le conducteur qui précède le lit à l’endroit dans son rétroviseur.

## 6. Champ d’un miroir plan
Le **champ** d’un miroir est la région de l’espace que l’œil peut voir par réflexion. Pour le construire, on place le symétrique $O'$ de l’œil $O$ : le champ est limité par les droites qui joignent $O'$ aux bords du miroir.

[[champ]]

Le champ est d’autant plus grand que le miroir est grand et que l’œil est **proche** du miroir.

## 7. Rotation d’un miroir
Si un miroir plan tourne d’un angle $\alpha$ autour d’un axe perpendiculaire au plan d’incidence, le rayon incident restant fixe, le **rayon réfléchi tourne de $2\alpha$** dans le même sens.

**Justification.** La normale tourne de $\alpha$ : l’angle d’incidence passe de $i$ à $i + \alpha$. L’angle entre le rayon incident et le rayon réfléchi, qui vaut $2i$, devient $2(i + \alpha) = 2i + 2\alpha$.

Cette propriété sert à mesurer de très petits angles de rotation : on observe un faisceau réfléchi sur une règle éloignée.

## 8. Applications et erreurs fréquentes
Applications : rétroviseur, périscope (deux miroirs parallèles inclinés à 45°), catadioptre (deux ou trois miroirs perpendiculaires qui renvoient la lumière vers sa source), four solaire (nombreux miroirs orientés vers un même point).

- Les angles se mesurent par rapport à la **normale**, et non par rapport au miroir.
- L’image n’est pas « sur » le miroir : elle est derrière, à la même distance que l’objet.
- Si l’objet s’approche du miroir de 1 m, la distance entre l’objet et l’image diminue de **2 m**.`,
  figures: {
    lois: { titre: T`Lois de la réflexion : $r = i$.`, vue: [-4.4, 4.4, -0.8, 4], l: 420, objets: [['seg', -4, 0, 4, 0, { e: 3 }], ...[-3.6, -2.8, -2, -1.2, -0.4, 0.4, 1.2, 2, 2.8, 3.6].map((x) => ['seg', x, 0, x - 0.35, -0.4, { c: 'g', e: 1.2 }]), ['seg', 0, 0, 0, 3.7, { t: 1, c: 'g' }], ['txt', 0.3, 3.6, 'N', { c: 'g' }], ['vec', -3.2, 3, 0, 0, '', { mi: 1, c: 'o' }], ['vec', 0, 0, 3.2, 3, '', { mi: 1, c: 'r' }], ['txt', -3.4, 3.4, 'S', { c: 'o' }], ['txt', 3.4, 3.4, 'R', { c: 'r' }], ['pt', 0, 0, 'I', 'so'], ['arc', 0, 0, 1.3, 90, 137, 'i', { c: 'o' }], ['arc', 0, 0, 1.3, 43, 90, 'r', { c: 'r' }]] },
    image: { titre: T`L’image $A'$ est le symétrique de $A$ ; l’œil $O$ la voit dans la direction $OI$.`, vue: [-4, 4.4, -0.6, 4.6], l: 400, objets: [['seg', 0, -0.4, 0, 4.4, { e: 3 }], ['pt', -3, 1, 'A', 'so', { c: 'o' }], ['pt', 3, 1, 'A′', 'e', { c: 'm' }], ['seg', -3, 1, 3, 1, { t: 1, c: 'g' }], ['droit', 0, 1, 90, { c: 'g' }], ['pt', -2, 4, 'O', 'n', { c: 'b' }], ['pt', 0, 2.8, 'I', 'ne'], ['vec', -3, 1, 0, 2.8, '', { mi: 1, c: 'o' }], ['vec', 0, 2.8, -2, 4, '', { mi: 1, c: 'o' }], ['seg', 0, 2.8, 3, 1, { t: 1, c: 'm' }], ['txt', 0.35, 4.2, 'miroir', { a: 'start', s: 13 }]] },
    champ: { titre: T`Champ du miroir $[M_1M_2]$ pour l’œil $O$.`, vue: [-6, 2.6, -3.4, 3.4], l: 400, objets: [['poly', [[0, 1], [-6, 3], [-6, -3], [0, -1]], { f: 'j', c: null }], ['seg', 0, -1, 0, 1, { e: 5 }], ['pt', 0, 1, 'M_1', 'ne'], ['pt', 0, -1, 'M_2', 'se'], ['pt', -3, 0, 'O', 'n', { c: 'b' }], ['pt', 3 - 0.6, 0, '', 'n', { c: 'm' }], ['txt', 2.35, -0.5, 'O′', { c: 'm' }], ['seg', 2.4, 0, 0, 1, { t: 1, c: 'm' }], ['seg', 2.4, 0, 0, -1, { t: 1, c: 'm' }], ['seg', 0, 1, -6, 3, { c: 'o' }], ['seg', 0, -1, -6, -3, { c: 'o' }], ['txt', -4.4, -1.4, 'champ', { c: 'o' }]] },
  },
  essentiel: [
    ['r', 'Lois de la réflexion', T`Rayon réfléchi dans le plan d’incidence ; $r = i$, angles mesurés par rapport à la normale.`],
    ['p', 'Image', T`$A'$ est le symétrique de $A$ par rapport au miroir : image virtuelle, de même taille que l’objet.`],
    ['m', 'Champ', T`Région limitée par les droites issues de $O'$, symétrique de l’œil, qui passent par les bords du miroir.`],
    ['p', 'Rotation du miroir', T`Quand le miroir tourne de $\alpha$, le rayon réfléchi tourne de $2\alpha$.`],
  ],
  exemples: [
    X('Calculer des angles', T`Un rayon arrive sur un miroir plan horizontal en faisant un angle de 35° avec le **miroir**. Calculer l’angle d’incidence, l’angle de réflexion et l’angle entre le rayon incident et le rayon réfléchi.`,
      T`La normale est perpendiculaire au miroir : $i = 90° - 35° = 55°$. ¶ $r = i = 55°$. ¶ Angle entre les deux rayons : $i + r = 110°$.`,
      T`$i = r = 55°$ ; les deux rayons font un angle de 110°.`),
    X('Hauteur minimale d’un miroir', T`Une personne de 1,76 m a les yeux à 1,64 m du sol. Quelle hauteur minimale doit avoir un miroir mural pour qu’elle se voie entièrement ? À quelle hauteur doit être son bord inférieur ?`,
      T`L’image est symétrique : le rayon venu des pieds se réfléchit à mi-hauteur entre les pieds et les yeux, soit $\dfrac{1{,}64}{2} = 0{,}82$ m du sol. ¶ Le rayon venu du haut de la tête se réfléchit à $\dfrac{1{,}76 + 1{,}64}{2} = 1{,}70$ m. ¶ Hauteur du miroir : $1{,}70 - 0{,}82 = 0{,}88$ m.`,
      'Il faut un miroir de 88 cm, la moitié de la taille, dont le bord inférieur est à 82 cm du sol. Ce résultat ne dépend pas de la distance au miroir.'),
    X('Miroir tournant', T`Un faisceau laser se réfléchit sur un petit miroir et forme une tache sur un mur situé à 5 m. Le miroir tourne de 1°. De combien se déplace la tache, si le faisceau réfléchi était perpendiculaire au mur ?`,
      T`Le rayon réfléchi tourne de $2 \times 1° = 2°$. ¶ Déplacement : $5 \times \tan 2° \approx 5 \times 0{,}0349 \approx 0{,}175$ m.`,
      'La tache se déplace d’environ 17,5 cm : une petite rotation devient facile à mesurer.'),
  ],
  exercices: [
    N(1, 'Un rayon arrive sur un miroir avec un angle d’incidence de 28°. Quel est l’angle, en degrés, entre le rayon incident et le rayon réfléchi ?', 56, T`$r = i = 28°$. ¶ $i + r = 56°$.`, { unite: '°', calc: () => 2 * 28 }),
    C(1, 'Une feuille de papier blanc :', T`réfléchit la lumière dans une seule direction ¶ diffuse la lumière dans toutes les directions ¶ ne renvoie pas la lumière ¶ produit de la lumière`, 1, 'Sa surface est irrégulière.'),
    C(1, 'L’image d’un objet donnée par un miroir plan est :', T`réelle et plus petite ¶ virtuelle et de même taille ¶ réelle et renversée ¶ virtuelle et plus grande`, 1, 'Elle est symétrique de l’objet, derrière le miroir.'),
    N(1, 'Awa est à 1,2 m d’un miroir plan. À quelle distance, en mètres, se trouve-t-elle de son image ?', 2.4, T`L’image est à 1,2 m derrière le miroir. ¶ $2 \times 1{,}2 = 2{,}4$ m.`, { unite: 'm', calc: () => 2 * 1.2 }),
    N(2, 'Un rayon incident est fixe. On fait tourner un miroir de 12°. L’angle d’incidence initial était de 20°. Quel est le plus grand angle, en degrés, entre le rayon incident et le nouveau rayon réfléchi ?', 64, T`Le nouvel angle d’incidence est au plus $20 + 12 = 32°$. ¶ L’angle entre les rayons est $2 \times 32 = 64°$.`, { unite: '°', calc: () => 2 * (20 + 12) }),
    L(2, T`Deux miroirs plans $M_1$ et $M_2$ sont perpendiculaires. Un rayon arrive sur $M_1$ avec un angle d’incidence de 30°, se réfléchit, puis arrive sur $M_2$.

1. Calculer l’angle d’incidence sur $M_2$.
2. Montrer que le rayon final est parallèle au rayon initial.
3. Ce résultat dépend-il de l’angle de départ ? Citer une application.`,
      T`Le rayon réfléchi par $M_1$ fait $90° - 30° = 60°$ avec $M_1$. Dans le triangle rectangle formé avec les deux miroirs, il fait $90° - 60° = 30°$ avec $M_2$ : l’angle d’incidence sur $M_2$ est $90° - 30° =$ **60°**. ¶ Les déviations sont $180° - 2 \times 30° = 120°$ et $180° - 2 \times 60° = 60°$. Total : **180°**, le rayon repart en sens inverse, parallèlement. ¶ **Non** : pour un angle $i$, la somme est $(180° - 2i) + (180° - 2(90° - i)) = 180°$. Application : les **catadioptres** des vélos et des panneaux.`),
    N(2, T`Dans l’exemple d’un miroir mural, quelle est la hauteur minimale, en centimètres, d’un miroir dans lequel un enfant de 1,30 m se voit entièrement ?`, 65, T`La hauteur minimale est la moitié de la taille. ¶ $\dfrac{130}{2} = 65$ cm.`, { unite: 'cm', calc: () => 130 / 2 }),
    L(2, T`Dans un repère où l’unité est le mètre, un miroir plan occupe le segment de l’axe des ordonnées qui joint $(0 ; 1)$ à $(0 ; 3)$. Un œil est en $O(-2 ; 2)$ et un objet en $B(-4 ; 5)$.

1. Déterminer les coordonnées de $O'$, symétrique de $O$.
2. Le point $B$ est-il dans le champ du miroir ?
3. À quelle hauteur maximale pourrait se trouver un objet d’abscisse −4 pour être visible ?`,
      T`Symétrie par rapport à l’axe des ordonnées : **$O'(2 ; 2)$**. ¶ La droite $(O'B)$ a pour coefficient directeur $\dfrac{5 - 2}{-4 - 2} = -0{,}5$. Elle coupe le miroir en $y = 2 + 0{,}5 \times 2 = 3$ : c’est le bord du miroir. **$B$ est juste à la limite du champ.** ¶ D’après la question 2, la hauteur maximale est **5 m**.`),
    L(3, T`**Le trajet le plus court.** Un point $A$ est à 3 m d’un miroir plan et un point $B$, du même côté, à 5 m du miroir. Les pieds $H$ et $K$ des perpendiculaires au miroir sont distants de 6 m.

1. Construire le rayon qui va de $A$ à $B$ en se réfléchissant sur le miroir. À quelle distance de $H$ se trouve le point d’incidence $I$ ?
2. Calculer la longueur $AI + IB$.
3. Montrer que tout autre trajet $AJ + JB$, avec $J$ sur le miroir, est plus long.`,
      T`On trace $(A'B)$. Les triangles $A'HI$ et $BKI$ sont semblables : $\dfrac{HI}{IK} = \dfrac35$ et $HI + IK = 6$, donc $HI = 6 \times \dfrac38 =$ **2,25 m**. ¶ $AI + IB = A'I + IB = A'B$. Or $A'B = \sqrt{6^2 + (3 + 5)^2} = \sqrt{100} =$ **10 m**. ¶ $AJ + JB = A'J + JB \geqslant A'B$ par l’inégalité triangulaire : la lumière suit le **trajet le plus court**.`,
      { fig: { titre: 'Construction du rayon réfléchi.', vue: [-1, 7.4, -3.6, 5.6], l: 360, objets: [['seg', -0.8, 0, 7, 0, { e: 3 }], ['pt', 0, 3, 'A', 'o', { c: 'o' }], ['pt', 0, -3, 'A′', 'o', { c: 'm' }], ['pt', 6, 5, 'B', 'e', { c: 'b' }], ['seg', 0, 3, 0, -3, { t: 1, c: 'g' }], ['seg', 6, 0, 6, 5, { t: 1, c: 'g' }], ['pt', 0, 0, 'H', 'so'], ['pt', 6, 0, 'K', 's'], ['pt', 2.25, 0, 'I', 'se'], ['vec', 0, 3, 2.25, 0, '', { mi: 1, c: 'o' }], ['vec', 2.25, 0, 6, 5, '', { mi: 1, c: 'o' }], ['seg', 0, -3, 2.25, 0, { t: 1, c: 'm' }]] } }),
    L(3, T`**Problème : un périscope.** On veut observer un oiseau par-dessus un mur sans être vu. On fabrique un périscope avec un tube vertical et deux petits miroirs plans.

1. Faire un schéma et préciser l’inclinaison des miroirs.
2. Suivre un rayon horizontal qui arrive sur le miroir du haut : donner les angles d’incidence et la direction du rayon après chaque réflexion.
3. L’image est-elle droite ou renversée ? Justifier.
4. Les deux miroirs sont distants de 60 cm. L’oiseau est à 10 m du miroir du haut et l’œil à 5 cm du miroir du bas. À quelle distance de l’œil se trouve l’image de l’oiseau ?`,
      T`Les deux miroirs sont **parallèles** et inclinés à **45°** par rapport à l’horizontale, face à face. ¶ Sur le premier miroir, $i = 45°$ : le rayon tourne de 90° et devient **vertical**, vers le bas. Sur le second, $i = 45°$ : il redevient **horizontal**, dans le sens de départ. ¶ **Droite** : le premier miroir renverse l’image, le second la redresse. ¶ Les symétries conservent les distances : $10 + 0{,}60 + 0{,}05 =$ **10,65 m**.`),
  ],
  questions: [
    V('Pourquoi ne se voit-on pas dans un mur blanc bien éclairé ?', 'Le mur diffuse la lumière dans toutes les directions : les rayons issus d’un point de notre visage ne semblent plus provenir d’un seul point.'),
    V('Peut-on photographier une image virtuelle ?', 'Oui. L’objectif de l’appareil, comme l’œil, reçoit les rayons réfléchis et forme lui-même une image réelle sur le capteur.'),
    V('Pourquoi voit-on parfois deux images dans une vitre épaisse ?', 'La lumière se réfléchit sur les deux faces de la vitre : chacune donne une image.'),
    V('Pourquoi la nuit voit-on son reflet dans une fenêtre, alors qu’on ne le voit pas le jour ?', 'La vitre réfléchit toujours un peu de lumière. Le jour, la lumière venue de dehors est beaucoup plus forte et masque ce reflet.'),
  ],
  quiz: [
    Q('L’angle d’incidence est l’angle entre :', T`le rayon incident et le miroir ¶ le rayon incident et la normale ¶ les deux rayons ¶ le rayon réfléchi et le miroir`, 1, 'On mesure les angles à partir de la normale.'),
    Q('Un rayon qui arrive perpendiculairement au miroir :', T`est absorbé ¶ repart à 45° ¶ revient sur lui-même ¶ longe le miroir`, 2, T`$i = 0$, donc $r = 0$.`),
    Q('Si l’on recule de 50 cm devant un miroir, l’image :', T`avance de 50 cm ¶ recule aussi de 50 cm par rapport au miroir ¶ reste fixe ¶ devient plus grande`, 1, 'La distance entre la personne et son image augmente donc de 1 m.'),
    Q('Le miroir tourne de 5°. Le rayon réfléchi tourne de :', T`2,5° ¶ 5° ¶ 10° ¶ 25°`, 2, T`$2\alpha$.`),
    Q('Une image virtuelle :', T`se forme sur un écran ¶ ne peut pas être vue ¶ ne peut pas être recueillie sur un écran ¶ est toujours renversée`, 2, 'Les rayons ne passent pas réellement par l’image.'),
  ],
  controles: [
    ['tache déplacée', () => [5 * Math.tan(2 * rad), 0.175, 0.001]],
    ['point I de la figure « image »', () => [1 + (3 * 3) / 5, 2.8, 1e-9]],
  ],
});
