// SVT Première S, L22 : principes et méthodes de datation. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L22', {
  source: programme('Première S2', 'thème 8, principes et méthodes de datation'),
  objectifs: T`
Appliquer les principes de la chronologie relative.
Reconnaître un bon fossile stratigraphique.
Expliquer le principe d’une datation par la radioactivité.
Calculer un âge à partir d’une demi-vie.
Construire et lire une échelle stratigraphique.`,
  prerequis: T`
Carte et coupe géologiques (leçon L16).
Roches sédimentaires (leçon L20).
Puissances de 2 et proportions.`,
  cours: T`
## 1. Deux façons de dater
- **Datation relative** : dire si un événement est **avant** ou **après** un autre.
- **Datation absolue** (ou radiométrique) : donner un âge **chiffré**, en années.

## 2. Les principes de la datation relative
[[superposition]]

| Principe | Énoncé | Limite |
|---|---|---|
| **Superposition** | une couche est plus récente que celle qu’elle recouvre | terrains renversés par un pli, terrasses de rivière |
| **Recoupement** | un filon, une faille ou une érosion est plus récent que ce qu’il coupe | |
| **Inclusion** | un galet est plus ancien que la roche qui le contient | |
| **Continuité** | une même couche a le même âge sur toute son étendue | passages latéraux de faciès |
| **Identité paléontologique** | deux couches qui contiennent les mêmes fossiles stratigraphiques ont le même âge | fossiles déplacés |

**Fossile stratigraphique** : il a vécu **peu de temps**, sur une **grande surface**, et il est **abondant**.

| Ère | Exemples |
|---|---|
| Paléozoïque | trilobites |
| Mésozoïque | ammonites |
| Cénozoïque | nummulites (Éocène) |

Un organisme qui vit très longtemps sans changer, comme la lingule, est un mauvais repère d’âge, mais il peut renseigner sur le milieu.

## 3. L’échelle stratigraphique
Les couches du monde entier, comparées par leurs fossiles, sont rangées en **ères**, **systèmes** (périodes), séries et **étages**. Un étage est défini par un affleurement de référence, le **stratotype**. Exemple : Mésozoïque, Crétacé, Crétacé supérieur, **Maastrichtien** (de 72 à 66 Ma).

## 4. La datation absolue par la radioactivité
Certains noyaux, dits **pères**, se désintègrent en noyaux **fils** à un rythme que rien ne modifie : ni la température, ni la pression.

**Définition.** La **demi-vie** $T$ est la durée au bout de laquelle la **moitié** des noyaux pères présents se sont désintégrés.

[[decroissance]]

Après $n$ demi-vies :

$$N = \frac{N_0}{2^n} \qquad\text{et}\qquad t = n \times T$$

**Loi générale** : $N = N_0\,e^{-\lambda t}$ avec $\lambda = \dfrac{\ln 2}{T}$ (utilisée en Terminale). Si la roche ne contenait pas de fils au départ :

$$t = \frac{T}{\ln 2}\,\ln\left(1 + \frac{F}{P}\right)$$

où $P$ et $F$ sont les nombres de noyaux pères et fils mesurés aujourd’hui.

| Couple | Demi-vie | Domaine d’utilisation | Matériau |
|---|---|---|---|
| Carbone 14 / azote 14 | 5 730 ans | jusqu’à 50 000 ans environ | bois, os, coquilles |
| Potassium 40 / argon 40 | 1 250 Ma | plus de 100 000 ans | roches volcaniques |
| Uranium 238 / plomb 206 | 4 470 Ma | plus de 1 Ma, jusqu’à l’âge de la Terre | zircons |
| Rubidium 87 / strontium 87 | 49 000 Ma | très vieilles roches | granites, gneiss |

**Conditions**

1. Le système est resté **fermé** : ni gain ni perte de père ou de fils.
2. On connaît la quantité de fils au départ.
3. La demi-vie est adaptée à l’âge cherché.

**Le carbone 14.** Un être vivant échange du carbone avec l’air : sa teneur en ¹⁴C reste constante. À sa mort, les échanges cessent et le ¹⁴C diminue. On mesure ce qui reste.

## 5. Que date-t-on ?
Pour une roche **magmatique**, l’âge obtenu est celui de sa **cristallisation**. Pour une roche **sédimentaire**, on ne date presque jamais directement le dépôt : on encadre la couche entre deux niveaux volcaniques.

[[encadrer]]

## 6. Erreurs fréquentes
- Vouloir dater un dinosaure au carbone 14 : il n’en reste plus depuis longtemps.
- Croire qu’après deux demi-vies il ne reste rien : il reste **un quart**.
- Appliquer la superposition à un filon : on utilise le recoupement.`,
  figures: {
    superposition: { titre: 'Une coupe à lire : couches 1 à 4, faille F, filon G, surface d’érosion E.', vue: [-1.4, 14, -0.6, 7.2], l: 470, objets: [['poly', [[0, 0], [7.2, 0], [6.9, 1.4], [0, 1.4]], { f: '#a7f3d0', c: 'n' }], ['poly', [[7.2, 0], [12, 0], [12, 0.7], [7.05, 0.7]], { f: '#a7f3d0', c: 'n' }], ['poly', [[0, 1.4], [6.9, 1.4], [6.6, 2.9], [0, 2.9]], { f: '#fde68a', c: 'n' }], ['poly', [[7.05, 0.7], [12, 0.7], [12, 2.2], [6.75, 2.2]], { f: '#fde68a', c: 'n' }], ['poly', [[0, 2.9], [6.6, 2.9], [6.35, 4.2], [0, 4.2]], { f: '#93c5fd', c: 'n' }], ['poly', [[6.75, 2.2], [12, 2.2], [12, 4.2], [6.35, 4.2]], { f: '#93c5fd', c: 'n' }], ['poly', [[2.6, 0], [3.4, 0], [3.8, 4.2], [3, 4.2]], { f: '#f9a8d4', c: '#9d174d' }], ['rect', 0, 4.2, 12, 1.6, { f: '#fed7aa', c: 'n' }], ['seg', 0, 4.2, 12, 4.2, { c: 'n', e: 3 }], ['seg', 7.2, 0, 6.35, 4.2, { c: 'r', e: 3 }], ['txt', 1.2, 0.6, '1', { s: 16 }], ['txt', 1.2, 2, '2', { s: 16 }], ['txt', 1.2, 3.4, '3', { s: 16 }], ['txt', 1.2, 4.9, '4', { s: 16 }], ['txt', 3.25, 2, 'G', { s: 15, c: '#9d174d' }], ['txt', 7.5, 1.4, 'F', { s: 15, c: 'r' }], ['txt', 12.6, 4.1, 'E', { s: 15 }]] },
    decroissance: { titre: 'Proportion de noyaux pères et fils en fonction du nombre de demi-vies.', vue: [0, 5.6, 0, 116], l: 420, h: 240, axes: { x: 'temps (demi-vies)', y: '% des noyaux', px: 1, py: 25 }, courbes: [[(t) => 100 / 2 ** t, { c: 'b', e: 2.8, nom: 'pères', en: 3.4, dy: -14 }], [(t) => 100 - 100 / 2 ** t, { c: 'r', e: 2.8, nom: 'fils', en: 3.4, dy: 24 }]], objets: [['seg', 1, 0, 1, 50, { t: 1, c: 'g' }], ['seg', 0, 25, 2, 25, { t: 1, c: 'g' }], ['seg', 2, 0, 2, 25, { t: 1, c: 'g' }], ['pt', 1, 50, '', { c: 'n' }], ['pt', 2, 25, '', { c: 'n' }]] },
    encadrer: { titre: 'Une couche à fossiles datée entre deux niveaux de cendres volcaniques.', vue: [-0.6, 14.6, -0.6, 5.4], l: 440, objets: [['rect', 0, 0, 7, 1.2, { f: '#fef3c7', c: 'n' }], ['rect', 0, 1.2, 7, 0.5, { f: '#6b7280', c: 'n' }], ['rect', 0, 1.7, 7, 1.4, { f: '#a7f3d0', c: 'n' }], ['rect', 0, 3.1, 7, 0.5, { f: '#6b7280', c: 'n' }], ['rect', 0, 3.6, 7, 1.2, { f: '#fde68a', c: 'n' }], ['txt', 3.5, 2.25, 'couche à fossiles', { s: 13 }], ['txt', 7.4, 1.3, 'cendres : 1,9 Ma', { s: 13, a: 'start', c: 'r' }], ['txt', 7.4, 3.2, 'cendres : 1,7 Ma', { s: 13, a: 'start', c: 'r' }], ['txt', 7.4, 2.25, 'entre 1,7 et 1,9 Ma', { s: 13, a: 'start', c: 'b' }]] },
  },
  essentiel: [
    ['p', 'Datation relative', 'Superposition, recoupement, inclusion, continuité, identité paléontologique.'],
    ['d', 'Fossile stratigraphique', 'Vie courte à l’échelle géologique, large répartition, abondance.'],
    ['d', 'Demi-vie', 'Durée au bout de laquelle la moitié des noyaux pères se sont désintégrés.'],
    ['f', 'Nombre restant', T`$N = \dfrac{N_0}{2^n}$ après $n$ demi-vies.`],
    ['f', 'Âge', T`$t = \dfrac{T}{\ln 2}\,\ln\left(1 + \dfrac{F}{P}\right)$`],
  ],
  exemples: [
    X('Lire une coupe', T`Donner l’ordre des événements de la première figure du cours.`,
      T`Superposition : 1, puis 2, puis 3. ¶ La faille F et le filon G coupent 1, 2 et 3 : ils sont plus récents. ¶ La surface d’érosion E coupe F et G. ¶ La couche 4 repose sur E et n’est pas coupée. On ne peut pas classer F et G entre eux, car ils ne se croisent pas.`,
      '1, 2, 3, puis F et G dans un ordre inconnu, puis E, puis 4.'),
    X('Dater un charbon de bois', T`Un charbon de bois trouvé sur un site ancien ne contient plus que 12,5 % du ¹⁴C d’un bois vivant. Quel est son âge ?`,
      T`$12{,}5\,\% = \dfrac{1}{8} = \dfrac{1}{2^3}$ : trois demi-vies. ¶ $t = 3 \times 5730 = 17190$ ans.`,
      'Environ 17 200 ans.'),
    X('Dater une lave', T`Dans une lave, on mesure un rapport $\dfrac{F}{P} = 0{,}002$ pour un couple de demi-vie 1 250 Ma (tout le fils vient du père). Calculer l’âge.`,
      T`$t = \dfrac{1250}{\ln 2} \times \ln(1{,}002)$. ¶ $\dfrac{1250}{\ln 2} \approx 1803$ Ma. ¶ $\ln(1{,}002) \approx 0{,}001998$. ¶ $t \approx 1803 \times 0{,}001998 \approx 3{,}6$ Ma.`,
      'La lave a cristallisé il y a environ 3,6 millions d’années.'),
  ],
  exercices: [
    C(1, 'Un filon traverse trois couches. Il est :', 'plus ancien que les trois ¶ plus récent que les trois ¶ du même âge ¶ impossible à dater', 1, 'Principe de recoupement.'),
    C(1, 'Les ammonites caractérisent :', 'le Précambrien ¶ le Mésozoïque ¶ le Quaternaire ¶ l’Éocène', 1, 'Elles disparaissent il y a 66 Ma.'),
    C(1, 'Pour dater un os de 8 000 ans, on utilise :', 'l’uranium-plomb ¶ le carbone 14 ¶ le rubidium-strontium ¶ le potassium-argon', 1, 'Sa demi-vie, 5 730 ans, est du même ordre.'),
    N(1, 'Quel pourcentage de noyaux pères reste-t-il après 2 demi-vies ?', 25, T`$\dfrac{100}{2^2} = 25$.`, { unite: '%', calc: () => 25 }),
    N(1, 'Un échantillon contenait 800 noyaux pères. Combien en reste-t-il après 4 demi-vies ?', 50, T`$\dfrac{800}{2^4} = 50$.`, { calc: () => 800 / 16 }),
    L(2, T`Une coupe montre : un calcaire à trilobites ; au-dessus, un grès contenant des galets de ce calcaire ; un filon de basalte qui traverse les deux ; un sable à nummulites qui recouvre le tout sans être traversé.

1. Classer les événements et citer les principes utilisés.
2. Donner une ère pour le calcaire et une époque pour le sable.
3. Que peut-on dire de l’âge du basalte ?`,
      T`Calcaire, érosion, grès, basalte, sable. **Superposition**, **inclusion** (galets), **recoupement** (filon). ¶ **Paléozoïque** (trilobites) ; **Éocène** (nummulites). ¶ Il est **plus récent que le grès** et **plus ancien que le sable** éocène ; une mesure potassium-argon donnerait sa valeur.`),
    N(2, 'Il reste 25 % du ¹⁴C dans un os. Quel est son âge, en années ?', 11460, T`$25\,\% = \dfrac{1}{2^2}$ : 2 demi-vies, donc $2 \times 5730 = 11460$ ans.`, { unite: 'ans', calc: () => 11460 }),
    N(2, 'Dans un zircon, le nombre de noyaux de plomb 206 est égal au nombre de noyaux d’uranium 238 restants. Quel est son âge, en Ma ? (T = 4 470 Ma)', 4470, T`$F = P$ : la moitié des noyaux d’uranium s’est désintégrée, donc une demi-vie : 4 470 Ma.`, { unite: 'Ma', calc: () => (4470 / Math.log(2)) * Math.log(2) }),
    L(2, T`Voici la répartition dans le temps de quatre fossiles (Ma) : A de 500 à 20 ; B de 95 à 92 ; C de 100 à 85, dans un seul lac ; D de 94 à 70.

1. Lequel est le meilleur fossile stratigraphique ? Pourquoi pas C ?
2. Une couche contient B et D. Donner son âge.
3. Une autre contient A et D. Que peut-on en dire ?`,
      T`**B** : durée très courte (3 Ma). C n’est connu que dans un seul lac : il ne permet pas de comparer des régions. ¶ B et D ont vécu ensemble entre **94 et 92 Ma**. ¶ Seulement entre **94 et 70 Ma** : A n’apporte aucune précision.`),
    N(2, 'Un bois contient 40 % du ¹⁴C d’un bois actuel. Calculer son âge en années avec t = (T/ln 2) × ln(100/40). Arrondir à la centaine.', 7600, T`$t = \dfrac{5730}{\ln 2} \times \ln 2{,}5 \approx 7575$ ans, soit environ 7 600 ans.`, { unite: 'ans', tol: 30, calc: () => (5730 / Math.log(2)) * Math.log(2.5) }),
    N(3, 'Un granite contient un rapport F/P = 0,36 pour l’uranium 238 et le plomb 206 (T = 4 470 Ma). Calculer son âge en Ma, arrondi à la dizaine.', 1980, T`$t = \dfrac{4470}{\ln 2} \times \ln(1{,}36) \approx 6449 \times 0{,}3075 \approx 1983$ Ma, soit environ 1 980 Ma : âge compatible avec les granites birimiens.`, { unite: 'Ma', tol: 6, calc: () => (4470 / Math.log(2)) * Math.log(1.36) }),
    L(3, T`**Dater un site préhistorique.** Une coupe montre de bas en haut : une lave (potassium-argon : 1,85 Ma) ; une couche A de sable avec des outils taillés et des os ; une cendre volcanique (1,62 Ma) ; une couche B avec un foyer. Le charbon du foyer ne contient plus que 0,02 % de ¹⁴C.

1. Donner l’âge de la couche A et la méthode.
2. Peut-on dater les os de A au carbone 14 ? Justifier par un calcul du nombre de demi-vies.
3. Que penser de la mesure du charbon ? Calculer l’âge apparent (T = 5 730 ans) et conclure.
4. Un laboratoire trouve 2,4 Ma pour une seconde mesure de la cendre. Donner deux causes d’erreur possibles.`,
      T`Entre **1,62 et 1,85 Ma** : superposition et datation des roches volcaniques. ¶ $\dfrac{1\,620\,000}{5730} \approx 283$ demi-vies : il ne reste **rien** à mesurer. ¶ $t = \dfrac{5730}{\ln 2} \times \ln(5000) \approx 70\,400$ ans : au-delà de la limite de la méthode ; une trace de carbone récent suffit à donner cette valeur. On peut seulement dire que le foyer a **plus de 50 000 ans**. ¶ Des **cristaux plus anciens** mêlés à la cendre, contenant déjà de l’argon ; un système qui n’est pas resté **fermé** ; une erreur de mesure.`),
  ],
  questions: [
    V('Pourquoi utilise-t-on les zircons ?', 'Ils contiennent de l’uranium mais presque pas de plomb quand ils se forment, et ils résistent très bien à l’altération.'),
    V('Comment sait-on que la Terre a 4,6 milliards d’années ?', 'Par la datation de météorites, formées en même temps que les planètes, avec des couples de très longue demi-vie.'),
    V('Que faire si deux méthodes donnent des âges différents ?', 'On cherche si l’une des conditions n’est pas remplie, on refait la mesure et on compare avec une troisième méthode.'),
    V('Pourquoi la superposition ne suffit-elle pas dans une chaîne de montagnes ?', 'Les plis peuvent renverser les couches : les plus anciennes se trouvent alors au-dessus.'),
  ],
  quiz: [
    Q('La demi-vie d’un élément radioactif dépend :', 'de la température ¶ de la pression ¶ de la nature du noyau seulement ¶ de la masse de l’échantillon', 2, 'C’est ce qui en fait une bonne horloge.'),
    Q('Un galet de granite dans un conglomérat est :', 'plus récent que le conglomérat ¶ plus ancien que le conglomérat ¶ du même âge ¶ un fossile', 1, 'Principe d’inclusion.'),
    Q('Après 3 demi-vies, la proportion de pères restants est :', '1/3 ¶ 1/6 ¶ 1/8 ¶ 0', 2, 'On divise trois fois par 2.'),
    Q('Un bon fossile stratigraphique a :', 'une vie très longue ¶ une grande répartition et une durée courte ¶ une seule localité ¶ toujours des os', 1, 'Il permet de comparer des couches éloignées.'),
    Q('L’âge radiométrique d’un granite est celui :', 'de son érosion ¶ de sa cristallisation ¶ de sa découverte ¶ des couches qui le recouvrent', 1, 'Le système se ferme alors.'),
    Q('Le stratotype est :', 'un fossile ¶ l’affleurement de référence d’un étage ¶ un outil ¶ un isotope', 1, 'Il sert de définition.'),
  ],
  controles: [
    ['potassium', () => [(1250 / Math.log(2)) * Math.log(1.002), 3.6, 0.01]],
    ['charbon 0,02 %', () => [(5730 / Math.log(2)) * Math.log(5000), 70400, 40]],
    ['283', () => [1620000 / 5730, 283, 0.5]],
  ],
});
