// Physique Première S, P11 : lentilles minces. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';

/** Lentille mince verticale centrée en O : flèches vers l'extérieur (convergente) ou vers l'intérieur (divergente). */
const lentille = (h, conv = true) => (conv
  ? [['vec', 0, 0, 0, h, '', { c: 'b' }], ['vec', 0, 0, 0, -h, '', { c: 'b' }]]
  : [['seg', 0, -h, 0, h, { c: 'b', e: 2.4 }], ['seg', -0.28, h + 0.28, 0, h, { c: 'b', e: 2.4 }], ['seg', 0.28, h + 0.28, 0, h, { c: 'b', e: 2.4 }], ['seg', -0.28, -h - 0.28, 0, -h, { c: 'b', e: 2.4 }], ['seg', 0.28, -h - 0.28, 0, -h, { c: 'b', e: 2.4 }]]);
const axe = (a, b) => ['vec', a, 0, b, 0, '', { c: 'n', e: 1.2 }];

export default chapitre('pc-1ere-s:P11', {
  source: [],
  objectifs: T`
Reconnaître une lentille convergente et une lentille divergente.
Définir le centre optique, les foyers, la distance focale et la vergence.
Construire l’image d’un objet avec les trois rayons particuliers.
Utiliser les relations de conjugaison et de grandissement.
Expliquer le principe de la loupe, de l’appareil photo et la correction de l’œil.`,
  prerequis: T`
Propagation rectiligne et réfraction de la lumière (Seconde S, chapitres d’optique).
Théorème de Thalès.
Nombres algébriques et inverses.`,
  cours: T`
## 1. Deux familles de lentilles
Une **lentille** est un milieu transparent (verre, plastique) limité par deux surfaces dont une au moins est sphérique. Elle est **mince** si son épaisseur au centre est petite devant les rayons de ces surfaces.

| | Lentille **convergente** | Lentille **divergente** |
|---|---|---|
| Forme | bords **minces** | bords **épais** |
| Effet sur un faisceau parallèle | le resserre vers un point | l’écarte |
| Un texte vu de près | paraît plus grand | paraît plus petit |
| Symbole | flèches vers l’extérieur | flèches vers l’intérieur |

[[familles]]

**Conditions de Gauss.** Les images sont nettes si les rayons traversent la lentille près de son centre et sont peu inclinés sur l’axe. On suppose ces conditions toujours remplies.

## 2. Centre optique, foyers, vergence
- L’**axe optique** est l’axe de symétrie de la lentille ; il est orienté dans le sens de la lumière.
- Le **centre optique** $O$ est le point de la lentille situé sur l’axe : tout rayon qui passe par $O$ **n’est pas dévié**.
- Le **foyer image** $F'$ est le point où convergent (réellement ou en apparence) les rayons arrivés parallèlement à l’axe.
- Le **foyer objet** $F$ est son symétrique par rapport à $O$ : les rayons issus de $F$ ressortent parallèles à l’axe.
- La **distance focale image** est la valeur algébrique $f' = \overline{OF'}$, en mètres : **positive** pour une lentille convergente, **négative** pour une lentille divergente.

**Vergence** : $C = \dfrac{1}{f'}$, en **dioptries** (δ), avec $f'$ en mètres. Une lentille de $+5$ δ a une distance focale de 0,20 m. Plus la vergence est grande, plus la lentille dévie la lumière.

Pour deux lentilles minces **accolées**, les vergences s’ajoutent : $C = C_1 + C_2$.

## 3. Construire une image
Trois rayons particuliers issus d’un point $B$ suffisent (deux seulement sont nécessaires) :
1. le rayon qui passe par $O$ n’est **pas dévié** ;
2. le rayon **parallèle à l’axe** ressort en passant par $F'$ ;
3. le rayon qui passe par $F$ ressort **parallèle à l’axe**.

[[reelle]]

L’image $B'$ est à l’intersection des rayons sortants. L’image $A'$ d’un point $A$ de l’axe est sur l’axe, à la verticale de $B'$.

- L’image est **réelle** si les rayons se croisent vraiment après la lentille : on peut la recueillir sur un **écran**.
- Elle est **virtuelle** si seuls les prolongements se coupent, avant la lentille : on la voit en regardant **à travers** la lentille, mais pas sur un écran.

## 4. Les différents cas
**Lentille convergente**

| Position de l’objet | Image |
|---|---|
| très loin (à l’infini) | dans le plan focal image, en $F'$ |
| au-delà de $2f'$ | réelle, renversée, plus petite |
| à $2f'$ | réelle, renversée, de même taille |
| entre $f'$ et $2f'$ | réelle, renversée, plus grande |
| en $F$ | à l’infini |
| entre $F$ et $O$ | virtuelle, droite, plus grande : c’est la **loupe** |

[[loupe]]

**Lentille divergente** : l’image d’un objet réel est toujours **virtuelle, droite et plus petite**.

[[divergente]]

## 5. Relations de conjugaison et de grandissement
On travaille avec des mesures algébriques : positives dans le sens de la lumière (horizontal) et vers le haut (vertical). Pour un objet réel placé avant la lentille, $\overline{OA}$ est **négatif**.

**Relation de conjugaison (Descartes)** :

$$\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'} = C$$

**Grandissement** :

$$\gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}$$

- $\overline{OA'} > 0$ : image réelle ; $\overline{OA'} < 0$ : image virtuelle.
- $\gamma > 0$ : image droite ; $\gamma < 0$ : image renversée.
- $\lvert \gamma \rvert > 1$ : image agrandie.

La seconde relation vient du théorème de Thalès appliqué au rayon qui passe par $O$.

## 6. Applications
**Appareil photo.** Un objectif convergent forme une image réelle, renversée et plus petite sur le capteur. Mettre au point, c’est régler la distance entre l’objectif et le capteur.

**Loupe.** L’objet est placé entre $F$ et $O$, ou en $F$ pour un œil qui ne se fatigue pas.

**L’œil.** Le cristallin est une lentille convergente dont la distance focale change (**accommodation**) pour former l’image sur la rétine.

| Défaut | Cause | Correction |
|---|---|---|
| **myopie** | l’image d’un objet lointain se forme **avant** la rétine | lentille **divergente** |
| **hypermétropie** | elle se formerait **après** la rétine | lentille **convergente** |
| **presbytie** | le cristallin vieilli n’accommode plus assez | lentille convergente pour lire |

## 7. Mesurer une distance focale
- **Méthode rapide** : former sur un écran l’image d’un arbre éloigné ; la distance lentille–écran vaut presque $f'$.
- **Méthode de Silbermann** : déplacer la lentille et l’écran jusqu’à obtenir une image renversée de même taille que l’objet ; la distance objet–écran vaut alors $4f'$.

> **Sécurité.** Ne jamais regarder le Soleil à travers une lentille, et ne pas laisser une loupe au soleil : au foyer, la température peut enflammer de la paille.

**Erreurs fréquentes** : oublier que $\overline{OA}$ est négatif ; garder $f'$ en centimètres pour calculer la vergence ; croire que cacher la moitié de la lentille supprime la moitié de l’image (elle devient seulement moins lumineuse).`,
  figures: {
    familles: { titre: 'Un faisceau parallèle converge en F′ (à gauche) ou semble venir de F′ (à droite).', vue: [-3.6, 11.4, -2.6, 2.6], l: 470, objets: [axe(-3.4, 3.4), ...lentille(2), ...[-1.2, 1.2].flatMap((y) => [['seg', -3.2, y, 0, y, { c: 'o' }], ['seg', 0, y, 3.4, y - (y * 3.4) / 2, { c: 'o' }]]), ['pt', 0, 0, 'O', 'so'], ['pt', 2, 0, 'F′', 's'], ['vec', 4.2, 0, 11.2, 0, '', { c: 'n', e: 1.2 }], ['seg', 8, -2, 8, 2, { c: 'b', e: 2.4 }], ['seg', 7.72, 2.28, 8, 2, { c: 'b', e: 2.4 }], ['seg', 8.28, 2.28, 8, 2, { c: 'b', e: 2.4 }], ['seg', 7.72, -2.28, 8, -2, { c: 'b', e: 2.4 }], ['seg', 8.28, -2.28, 8, -2, { c: 'b', e: 2.4 }], ...[-0.9, 0.9].flatMap((y) => [['seg', 4.6, y, 8, y, { c: 'o' }], ['seg', 8, y, 10.8, y + (y * 2.8) / 2, { c: 'o' }], ['seg', 6, 0, 8, y, { c: 'o', t: 1 }]]), ['pt', 8, 0, 'O', 'se'], ['pt', 6, 0, 'F′', 's']] },
    reelle: { titre: 'Construction d’une image réelle et renversée avec les trois rayons particuliers.', vue: [-6.6, 6.6, -2.8, 2.8], l: 460, objets: [axe(-6.4, 6.4), ...lentille(2.5), ['vec', -4.5, 0, -4.5, 1.6, '', { c: 'v' }], ['txt', -4.5, 1.95, 'B'], ['txt', -4.5, -0.4, 'A'], ['seg', -4.5, 1.6, 0, 1.6, { c: 'r' }], ['seg', 0, 1.6, 4.4, -1.92, { c: 'r' }], ['seg', -4.5, 1.6, 4.4, -1.564, { c: 'o' }], ['seg', -4.5, 1.6, 0, -1.28, { c: 'b', e: 1.8 }], ['seg', 0, -1.28, 5.2, -1.28, { c: 'b', e: 1.8 }], ['vec', 3.6, 0, 3.6, -1.28, '', { c: 'v' }], ['txt', 3.6, 0.35, 'A′'], ['txt', 3.6, -1.75, 'B′'], ['pt', 0, 0, 'O', 'no'], ['pt', 2, 0, 'F′', 'ne'], ['pt', -2, 0, 'F', 'so']] },
    loupe: { titre: 'La loupe : l’objet est entre F et O, l’image est virtuelle, droite et agrandie.', vue: [-7, 5.6, -1.4, 3.8], l: 450, objets: [axe(-6.8, 5.4), ...lentille(1.2).slice(1), ['vec', 0, 0, 0, 3.6, '', { c: 'b' }], ['vec', -1.8, 0, -1.8, 1, '', { c: 'v' }], ['txt', -1.8, -0.4, 'A'], ['txt', -1.6, 1.3, 'B'], ['seg', -1.8, 1, 0, 1, { c: 'r' }], ['seg', 0, 1, 4.5, -0.5, { c: 'r' }], ['seg', 0, 1, -4.5, 2.5, { c: 'r', t: 1 }], ['seg', -1.8, 1, 2, -1.111, { c: 'o' }], ['seg', -1.8, 1, -4.5, 2.5, { c: 'o', t: 1 }], ['vec', -4.5, 0, -4.5, 2.5, '', { c: 'v', t: 1 }], ['txt', -4.5, -0.4, 'A′'], ['txt', -4.6, 2.9, 'B′'], ['pt', 0, 0, 'O', 'se'], ['pt', 3, 0, 'F′', 'ne'], ['pt', -3, 0, 'F', 's']] },
    divergente: { titre: 'Lentille divergente : l’image est virtuelle, droite et plus petite.', vue: [-6.4, 4.6, -2.6, 3], l: 440, objets: [axe(-6.2, 4.4), ...lentille(2.2, false), ['vec', -5, 0, -5, 1.8, '', { c: 'v' }], ['txt', -5, -0.4, 'A'], ['txt', -5, 2.15, 'B'], ['seg', -5, 1.8, 0, 1.8, { c: 'r' }], ['seg', 0, 1.8, 1.8, 2.88, { c: 'r' }], ['seg', -3, 0, 0, 1.8, { c: 'r', t: 1 }], ['seg', -5, 1.8, 4, -1.44, { c: 'o' }], ['vec', -1.875, 0, -1.875, 0.675, '', { c: 'v', t: 1 }], ['txt', -1.875, -0.4, 'A′'], ['txt', -1.65, 1.1, 'B′', { a: 'start' }], ['pt', 0, 0, 'O', 'se'], ['pt', -3, 0, 'F′', 's'], ['pt', 3, 0, 'F', 'n']] },
  },
  essentiel: [
    ['d', 'Vergence', T`$C = \dfrac{1}{f'}$ en dioptries ($f'$ en mètres) : positive si convergente, négative si divergente.`],
    ['m', 'Trois rayons', T`Par $O$ : non dévié ; parallèle à l’axe : passe par $F'$ ; par $F$ : ressort parallèle à l’axe.`],
    ['f', 'Conjugaison', T`$\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$.`],
    ['f', 'Grandissement', T`$\gamma = \dfrac{\overline{A'B'}}{\overline{AB}} = \dfrac{\overline{OA'}}{\overline{OA}}$.`],
    ['p', 'Loupe', T`Objet entre $F$ et $O$ : image virtuelle, droite, agrandie.`],
    ['p', 'Œil', 'Myopie : lentille divergente ; hypermétropie et presbytie : lentille convergente.'],
  ],
  exemples: [
    X('Image donnée par une lentille convergente', T`Un objet de 3,0 cm est placé 30 cm devant une lentille de distance focale 20 cm. Déterminer la position, la taille et la nature de l’image.`,
      T`$\overline{OA} = -30$ cm. ¶ $\dfrac{1}{\overline{OA'}} = \dfrac{1}{20} + \dfrac{1}{-30} = \dfrac{3 - 2}{60} = \dfrac{1}{60}$, donc $\overline{OA'} = 60$ cm. ¶ $\gamma = \dfrac{60}{-30} = -2$. ¶ $\overline{A'B'} = -2 \times 3{,}0 = -6{,}0$ cm.`,
      'L’image est réelle, à 60 cm après la lentille, renversée et deux fois plus grande (6,0 cm).'),
    X('Lire avec une loupe', T`Une loupe a une vergence de $+10$ δ. On place une lettre de 2,0 mm à 6,0 cm de la loupe. Déterminer l’image.`,
      T`$f' = \dfrac{1}{10} = 0{,}10$ m, soit 10 cm ; $\overline{OA} = -6{,}0$ cm. ¶ $\dfrac{1}{\overline{OA'}} = \dfrac{1}{10} - \dfrac{1}{6{,}0} = \dfrac{3 - 5}{30} = -\dfrac{1}{15}$, donc $\overline{OA'} = -15$ cm. ¶ $\gamma = \dfrac{-15}{-6{,}0} = 2{,}5$.`,
      'Image virtuelle, droite, à 15 cm devant la loupe ; la lettre paraît mesurer 5,0 mm.'),
    X('Corriger une myopie', T`Un élève myope ne voit pas nettement au-delà de 50 cm. Quelle lentille (supposée collée à l’œil) lui permet de voir nettement les objets très éloignés ?`,
      T`L’image d’un objet à l’infini doit se former à 50 cm devant l’œil : c’est le foyer image de la lentille. ¶ $f' = \overline{OF'} = -0{,}50$ m. ¶ $C = \dfrac{1}{-0{,}50} = -2{,}0$ δ.`,
      T`Une lentille divergente de $-2{,}0$ δ.`),
  ],
  exercices: [
    N(1, 'Calculer la vergence, en dioptries, d’une lentille de distance focale 25 cm.', 4, T`$f' = 0{,}25$ m ; $C = \dfrac{1}{0{,}25} = 4$ δ.`, { unite: 'δ', calc: () => 1 / 0.25 }),
    C(1, 'Une lentille à bords minces est :', 'divergente ¶ convergente ¶ opaque ¶ plane', 1, 'Bords minces : convergente ; bords épais : divergente.'),
    C(1, 'Un rayon qui passe par le centre optique :', 'est réfléchi ¶ passe par le foyer image ¶ n’est pas dévié ¶ ressort parallèle à l’axe', 2, 'C’est la définition du centre optique.'),
    N(1, T`Une lentille a une vergence de $-2{,}5$ δ. Calculer sa distance focale en centimètres.`, -40, T`$f' = \dfrac{1}{-2{,}5} = -0{,}40$ m, soit $-40$ cm : elle est divergente.`, { unite: 'cm', calc: () => 100 / -2.5 }),
    N(2, 'Un objet est placé 60 cm devant une lentille convergente de distance focale 20 cm. À quelle distance de la lentille, en cm, se forme l’image ?', 30, T`$\dfrac{1}{\overline{OA'}} = \dfrac{1}{20} - \dfrac{1}{60} = \dfrac{2}{60} = \dfrac{1}{30}$. ¶ $\overline{OA'} = 30$ cm.`, { unite: 'cm', calc: () => 1 / (1 / 20 - 1 / 60), tol: 1e-6 }),
    N(2, 'Un objet est placé 30 cm devant une lentille divergente de distance focale −15 cm. Calculer le grandissement (écrire un nombre décimal arrondi au centième).', 0.33, T`$\dfrac{1}{\overline{OA'}} = -\dfrac{1}{15} - \dfrac{1}{30} = -\dfrac{3}{30}$, donc $\overline{OA'} = -10$ cm. ¶ $\gamma = \dfrac{-10}{-30} = \dfrac13 \approx 0{,}33$ : image droite, trois fois plus petite.`, { tol: 0.005, calc: () => 1 / (-1 / 15 - 1 / 30) / -30 }),
    C(2, T`Un objet est à la distance $2f'$ d’une lentille convergente. Son image est :`, 'virtuelle et droite ¶ réelle, renversée, de même taille ¶ réelle, renversée, plus grande ¶ à l’infini', 1, T`$\overline{OA'} = 2f'$ et $\gamma = -1$.`),
    N(2, 'On accole une lentille de +6 δ et une lentille de −2 δ. Calculer la distance focale de l’ensemble en centimètres.', 25, T`$C = 6 - 2 = 4$ δ. ¶ $f' = \dfrac14 = 0{,}25$ m, soit 25 cm.`, { unite: 'cm', calc: () => 100 / 4 }),
    L(2, T`On place une bougie de 6 cm à 40 cm d’une lentille convergente de distance focale 16 cm.

1. Faire la construction à l’échelle 1/8 (verticalement, échelle 1/2).
2. Calculer la position et la taille de l’image.
3. On cache la moitié supérieure de la lentille avec un carton. Que voit-on sur l’écran ?`,
      T`On trace le rayon passant par $O$ et le rayon parallèle à l’axe qui sort par $F'$ ; ils se coupent en $B'$, au-delà de $F'$, sous l’axe. ¶ $\dfrac{1}{\overline{OA'}} = \dfrac{1}{16} - \dfrac{1}{40} = \dfrac{5 - 2}{80} = \dfrac{3}{80}$, donc $\overline{OA'} \approx$ **26,7 cm** ; $\gamma \approx \dfrac{26{,}7}{-40} \approx -0{,}67$ et la taille est **4 cm**, image renversée. ¶ **L’image est entière**, mais moins lumineuse : chaque point de l’image reçoit encore des rayons par la moitié libre.`),
    L(3, T`Un projecteur forme sur un écran l’image d’une diapositive de 36 mm de large. L’écran est à 6,0 m de l’objectif et l’image a 2,16 m de large.

1. Calculer le grandissement (attention au signe).
2. Calculer la distance entre la diapositive et l’objectif.
3. En déduire la distance focale de l’objectif.
4. On veut une image plus grande sur le même écran : faut-il un objectif de distance focale plus grande ou plus petite ?`,
      T`$\lvert \gamma \rvert = \dfrac{2160}{36} = 60$ ; l’image est réelle, donc renversée : $\gamma =$ **−60**. ¶ $\overline{OA} = \dfrac{6{,}0}{-60} = -0{,}10$ m : la diapositive est à **10 cm** de l’objectif. ¶ $\dfrac{1}{f'} = \dfrac{1}{6{,}0} + \dfrac{1}{0{,}10} \approx 10{,}17$, donc $f' \approx 0{,}098$ m, soit **9,8 cm**. ¶ Il faut $\lvert \overline{OA} \rvert$ plus petite, donc une distance focale **plus petite**.`),
    N(3, T`Un objet et un écran sont distants de 80 cm. Avec la méthode de Silbermann, l’image a la même taille que l’objet. Quelle est la vergence de la lentille, en dioptries ?`, 5, T`$4f' = 80$ cm donc $f' = 20$ cm $= 0{,}20$ m. ¶ $C = \dfrac{1}{0{,}20} = 5$ δ.`, { unite: 'δ', calc: () => 1 / (0.8 / 4), tol: 1e-9 }),
    L(3, T`**Problème : les lunettes de lecture.** Une tailleuse presbyte ne voit nettement que les objets situés à plus de 80 cm. Elle veut voir nettement son ouvrage placé à 25 cm de ses yeux. On suppose les verres collés aux yeux.

1. Où les verres doivent-ils former l’image de l’ouvrage ? Cette image est-elle réelle ou virtuelle ?
2. Calculer la distance focale et la vergence des verres.
3. Calculer le grandissement.
4. Avec ces lunettes, quelle est la plus grande distance à laquelle elle voit nettement, si sans lunettes elle voit nettement jusqu’à l’infini ? Pourquoi les enlève-t-elle pour regarder au loin ?`,
      T`À **80 cm devant** l’œil, du même côté que l’objet : l’image est **virtuelle**. ¶ $\overline{OA} = -0{,}25$ m et $\overline{OA'} = -0{,}80$ m : $C = \dfrac{1}{-0{,}80} - \dfrac{1}{-0{,}25} = -1{,}25 + 4 =$ **+2,75 δ** ; $f' = \dfrac{1}{2{,}75} \approx 0{,}36$ m, soit **36 cm**. ¶ $\gamma = \dfrac{-0{,}80}{-0{,}25} =$ **3,2** : image droite et agrandie. ¶ L’image doit se former au plus loin à l’infini : l’objet est alors au foyer objet, à **36 cm**. Au-delà, les objets sont flous à travers les verres : il faut les enlever.`),
  ],
  questions: [
    V('Comment reconnaître au toucher une lentille convergente ?', 'Elle est plus mince au bord qu’au centre.'),
    V('Pourquoi une image virtuelle ne se voit-elle pas sur un écran ?', 'Aucun rayon lumineux ne passe réellement par ses points ; seuls les prolongements s’y coupent.'),
    V('Comment trouver rapidement la distance focale d’une loupe au village ?', 'Former sur un mur l’image d’un objet très éloigné et mesurer la distance entre la loupe et le mur.'),
    V('Pourquoi une bouteille d’eau peut-elle provoquer un feu de brousse ?', 'Remplie d’eau, elle peut se comporter comme une lentille convergente et concentrer la lumière du Soleil sur l’herbe sèche.'),
  ],
  quiz: [
    Q('La vergence s’exprime en :', 'mètres ¶ dioptries ¶ degrés ¶ watts', 1, T`$C = \dfrac{1}{f'}$, avec $f'$ en mètres.`),
    Q('Un rayon parallèle à l’axe traverse une lentille convergente. Il passe ensuite par :', T`$O$ ¶ $F$ ¶ $F'$ ¶ le point à $2f'$`, 2, 'C’est la définition du foyer image.'),
    Q('Une loupe donne une image :', 'réelle et renversée ¶ virtuelle, droite et agrandie ¶ virtuelle et plus petite ¶ réelle et droite', 1, T`L’objet est entre $F$ et $O$.`),
    Q('Un grandissement de −0,5 signifie que l’image est :', 'droite et deux fois plus grande ¶ renversée et deux fois plus petite ¶ droite et deux fois plus petite ¶ renversée et deux fois plus grande', 1, 'Signe négatif : renversée ; valeur absolue inférieure à 1 : réduite.'),
    Q('On corrige la myopie avec :', 'une lentille convergente ¶ une lentille divergente ¶ un miroir ¶ un prisme', 1, 'L’œil myope est trop convergent.'),
    Q('Pour un objet réel, une lentille divergente donne une image :', 'toujours réelle ¶ toujours virtuelle ¶ toujours agrandie ¶ toujours renversée', 1, 'Elle est virtuelle, droite et réduite.'),
  ],
  controles: [
    ['figure image réelle', () => [1 / (1 / 2 - 1 / 4.5), 3.6, 0.001]],
    ['figure loupe', () => [1 / (1 / 3 - 1 / 1.8), -4.5, 0.001]],
    ['figure divergente', () => [1 / (-1 / 3 - 1 / 5), -1.875, 0.001]],
    ['projecteur', () => [1 / (1 / 6 + 10), 0.098, 0.001]],
  ],
});
