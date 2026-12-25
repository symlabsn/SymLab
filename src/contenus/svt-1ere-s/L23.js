// SVT Première S, L23 : reconstitution des milieux anciens. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L23', {
  source: programme('Première S2', 'thème 8, reconstitution des anciens milieux, stratigraphie et paléogéographie'),
  objectifs: T`
Définir un faciès et l’interpréter grâce au principe d’actualisme.
Utiliser fossiles, roches et figures sédimentaires.
Reconnaître une transgression et une régression.
Lire une carte paléogéographique et reconstituer une histoire.`,
  prerequis: T`
Roches sédimentaires (leçon L20).
Principes de datation (leçon L22).`,
  cours: T`
## 1. Le faciès, une fiche d’identité
**Définition.** Le **faciès** d’une couche est l’ensemble de ses caractères : nature de la roche (**lithofaciès**) et fossiles (**biofaciès**). Il renseigne sur le **milieu de dépôt**.

Deux couches de même âge peuvent avoir des faciès différents : aujourd’hui, du sable se dépose sur la plage de Mbour pendant que de la vase se dépose au large.

## 2. La méthode : l’actualisme
On compare avec les milieux actuels.

[[milieux]]

| Milieu | Roches | Êtres vivants | Figures |
|---|---|---|---|
| **Désert** | grès à grains ronds mats, rouges | rares | grandes stratifications obliques |
| **Fleuve** | conglomérats, sables, argiles | plantes, poissons d’eau douce | chenaux |
| **Lac, marais** | argiles, tourbe, charbon | feuilles, mollusques d’eau douce | lits fins |
| **Lagune** | gypse, sel, argile | peu d’espèces, très nombreuses | fentes de dessèchement |
| **Plage** | sable bien trié, galets | coquilles brisées, terriers | rides, trous de vers |
| **Plateau continental** (0 à 200 m) | calcaires, marnes, sables | huîtres, oursins, coraux | |
| **Grand fond** | boues fines, argiles rouges | plancton | lits réguliers |

## 3. Les fossiles, témoins du milieu
**Formation d’un fossile.** Il faut un enfouissement **rapide**, à l’abri de l’air, et des parties dures (coquille, os, dent). La matière est souvent remplacée par des minéraux. On peut aussi trouver des **moulages**, des **empreintes** et des traces d’activité.

**Fossile de faciès** : il vit dans un milieu précis. Les **coraux** constructeurs demandent une eau chaude (plus de 20 °C), claire, salée et peu profonde (moins de 50 m environ).

> Ne pas confondre : le fossile **stratigraphique** donne l’**âge**, le fossile **de faciès** donne le **milieu**.

**Associations.** Un fossile seul peut avoir été transporté ; plusieurs espèces en position de vie sont plus sûres.

**Indices de climat** : pollens (végétation), cernes des arbres, rapport ¹⁸O/¹⁶O des coquilles et des glaces (température).

## 4. Les variations du niveau de la mer
[[transgression]]

- **Transgression** : la mer **avance** sur le continent. De bas en haut, les dépôts sont de plus en plus **profonds** : conglomérat, sable, calcaire, marne.
- **Régression** : la mer se **retire** ; l’ordre est inversé, et l’érosion peut enlever des couches.

**Causes** : fonte ou formation de grandes glaces ; mouvements verticaux du sol ; volume des dorsales océaniques.

## 5. La carte paléogéographique
En reportant sur une carte les faciès **d’une même époque**, on dessine les terres, les rivages et les mers. C’est une hypothèse, améliorée à chaque forage.

**Exemple : le Sénégal à l’Éocène.** Une mer chaude recouvrait l’ouest et le centre du pays. Preuves : calcaires et marnes à micro-organismes marins, **nummulites**, dents de requins, phosphates. Vers l’est, les dépôts s’amincissent : le rivage n’était pas loin.

## 6. Démarche pour reconstituer une histoire
1. Décrire chaque couche, de la plus ancienne à la plus récente.
2. Déterminer le faciès, puis le milieu.
3. Dater (fossiles, niveaux volcaniques).
4. Repérer les changements : transgression, régression, lacune, discordance.
5. Rédiger l’histoire dans l’ordre.

Une **lacune** est l’absence d’une couche d’un âge donné : il n’y a pas eu de dépôt, ou il a été érodé.

## 7. Erreurs fréquentes
- Dire « fossile marin, donc mer profonde » : beaucoup vivent près du rivage.
- Oublier que le climat et la position des continents ont changé.
- Conclure à partir d’un seul fossile usé.`,
  figures: {
    milieux: { titre: 'Des milieux de dépôt, du continent au grand fond.', vue: [-0.6, 19, -2.4, 6], l: 520, objets: [['poly', [[0, 0], [0, 4.6], [2, 4.2], [4.4, 3.4], [6.8, 3], [8, 2.75], [12.5, 2.1], [14, 0.8], [18.4, 0.5], [18.4, 0]], { f: '#e7d8bd', c: '#78350f', e: 2 }], ['poly', [[7.4, 3], [18.4, 3], [18.4, 0.5], [14, 0.8], [12.5, 2.1], [8, 2.75]], { f: '#bfdbfe', c: '#2563eb' }], ...[[1.2, 4.75, 'dunes'], [3.6, 4.2, 'fleuve'], [5.8, 3.6, 'lagune'], [7.6, 3.35, 'plage']].map(([x, y, t], i) => ['txt', x, y + (i === 3 ? 0.35 : 0.1), t, { s: 12 }]), ['txt', 10.6, 3.35, 'plateau continental', { s: 12, c: 'b' }], ['txt', 16.2, 3.35, 'grand fond', { s: 12, c: 'b' }], ...[[1.2, 4.3, 'grès rouge'], [4.2, 3.4, 'conglomérat'], [7.4, 2.8, 'sable'], [10.4, 2.35, 'calcaire, marne'], [16.4, 0.6, 'boue fine']].map(([x, y, t], i) => ['txt', x, i % 2 ? -1.4 : -0.7, t, { s: 12, c: '#92400e' }])] },
    transgression: { titre: 'Une transgression : la mer avance, les dépôts deviennent plus profonds.', vue: [-0.6, 17.4, -1.4, 5.8], l: 500, objets: [['rect', 0, 0, 3.6, 0.9, { f: '#d6d3d1', c: 'n' }], ['rect', 0, 0.9, 3.6, 0.9, { f: '#fdba74', c: 'n' }], ['rect', 0, 1.8, 3.6, 0.9, { f: '#fde68a', c: 'n' }], ['rect', 0, 2.7, 3.6, 0.9, { f: '#93c5fd', c: 'n' }], ['rect', 0, 3.6, 3.6, 0.9, { f: '#c4b5fd', c: 'n' }], ...['socle', 'conglomérat', 'sable', 'calcaire', 'marne'].map((t, i) => ['txt', 1.8, 0.33 + i * 0.9, t, { s: 12 }]), ['vec', 4.3, 0.9, 4.3, 4.5, '', { c: 'b' }], ['txt', 4.7, 2.7, 'plus profond', { s: 12, c: 'b', a: 'start' }], ['poly', [[9, 0], [9, 3.6], [16.8, 0.6], [16.8, 0]], { f: '#d6d3d1', c: 'n' }], ['poly', [[14.2, 1.6], [16.8, 1.6], [16.8, 0.6]], { f: '#bfdbfe', c: '#2563eb' }], ['seg', 11.1, 2.8, 16.8, 2.8, { c: 'b', t: 1, e: 2.4 }], ['vec', 13.8, 1.95, 11.6, 2.65, '', { c: 'r' }], ['txt', 15.2, 1.95, 'mer au début', { s: 12, c: 'b' }], ['txt', 14.4, 3.15, 'mer à la fin', { s: 12, c: 'b' }], ['txt', 12.8, 4.3, 'le rivage recule vers les terres', { s: 12, c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Faciès', 'Ensemble des caractères d’une couche, roche et fossiles ; il indique le milieu de dépôt.'],
    ['p', 'Actualisme', 'On interprète les dépôts anciens d’après les milieux actuels.'],
    ['d', 'Fossile de faciès', 'Fossile qui vit dans un milieu précis : par exemple, un corail.'],
    ['p', 'Transgression', 'La mer avance : dépôts de plus en plus profonds vers le haut.'],
    ['p', 'Régression', 'La mer se retire : dépôts de moins en moins profonds.'],
  ],
  exemples: [
    X('Interpréter un faciès', T`Une couche contient un calcaire avec des coraux en position de vie et des coquilles épaisses. Décrire le milieu.`,
      T`Les coraux constructeurs actuels vivent dans une eau chaude, claire et peu profonde. ¶ Les coquilles épaisses résistent aux vagues. ¶ La position de vie montre qu’ils n’ont pas été transportés.`,
      'Un récif, dans une mer tropicale agitée et peu profonde.'),
    X('Reconnaître un cycle', T`De bas en haut : grès de plage, calcaire à oursins, marne à plancton, calcaire à oursins, gypse, argile rouge à racines. Interpréter.`,
      T`Du grès à la marne : la profondeur augmente, c’est une transgression. ¶ De la marne au gypse : elle diminue, c’est une régression. ¶ L’argile à racines s’est déposée sur la terre ferme.`,
      'Un cycle complet : la mer est venue, puis s’est retirée.'),
    X('Utiliser l’oxygène 18', T`Dans des coquilles, l’écart isotopique δ¹⁸O passe de 1 ‰ à −1 ‰. On admet que δ¹⁸O diminue de 1 ‰ quand la température augmente de 4 °C. Quelle est la variation de température ?`,
      T`Variation de δ¹⁸O : $-1 - 1 = -2$ ‰. ¶ Variation de température : $2 \times 4 = 8$ °C.`,
      'L’eau s’est réchauffée d’environ 8 °C, si l’on néglige le rôle des glaces.'),
  ],
  exercices: [
    C(1, 'Les coraux constructeurs indiquent une mer :', 'froide et profonde ¶ chaude et peu profonde ¶ sans sel ¶ glacée', 1, 'Avec une eau claire.'),
    C(1, 'Le gypse et le sel indiquent :', 'un glacier ¶ une lagune qui s’évapore ¶ un fleuve rapide ¶ un grand fond', 1, 'Climat chaud et sec.'),
    C(1, 'Une transgression est :', 'une avancée de la mer ¶ un retrait de la mer ¶ un séisme ¶ une éruption', 0, 'Les dépôts deviennent plus profonds.'),
    C(1, 'Pour devenir un fossile, un animal doit être :', 'mangé rapidement ¶ enfoui rapidement ¶ exposé au soleil ¶ brûlé', 1, 'À l’abri de l’air et des mangeurs de cadavres.'),
    N(1, 'Une vase se dépose à raison de 0,5 mm par an. Quelle épaisseur, en mètres, obtient-on en 40 000 ans ?', 20, T`$0{,}5 \times 40\,000 = 20\,000$ mm, soit 20 m.`, { unite: 'm', calc: () => (0.5 * 40000) / 1000 }),
    L(2, T`Associer chaque indice à une information (milieu, climat, âge ou énergie du courant) et préciser laquelle : a) nummulites ; b) grains de sable ronds et mats ; c) galets de 10 cm ; d) pollens de palmiers ; e) fentes de dessèchement ; f) dents de requins.`,
      T`a) **Âge** : Éocène, et mer peu profonde. ¶ b) **Milieu** : dunes, vent. ¶ c) **Énergie** : courant très fort. ¶ d) **Climat** chaud. ¶ e) **Milieu** : vasière qui sèche à l’air. ¶ f) **Milieu** marin.`),
    L(2, T`Un forage près de Kaolack montre, de bas en haut : sable de dune ; tourbe avec racines ; vase à palétuviers ; sable à coquilles d’*Anadara* ; vase à palétuviers ; sol salé (tanne).

1. Donner les milieux successifs.
2. Placer la transgression et la régression.
3. La couche à *Anadara* a 5 500 ans. La relier à l’histoire du Sénégal.`,
      T`Désert de dunes ; marais d’eau douce ; **mangrove** ; plage ou fond marin peu profond ; mangrove ; terre salée émergée. ¶ **Transgression** jusqu’aux *Anadara*, puis **régression**. ¶ C’est le haut niveau marin d’il y a 5 500 ans : la mer entrait profondément dans le **Saloum**.`),
    N(2, 'Une couche de calcaire a 36 m d’épaisseur à l’ouest et 0 m à 90 km à l’est. En supposant qu’elle s’amincit régulièrement, quelle est son épaisseur à 30 km de l’ouest, en mètres ?', 24, T`Perte : $\dfrac{36}{90} = 0{,}4$ m par km. ¶ À 30 km : $36 - 0{,}4 \times 30 = 24$ m.`, { unite: 'm', calc: () => 36 - (36 / 90) * 30 }),
    L(2, T`Trois puits distants de 10 km montrent, pour la même époque : A, conglomérat et sable ; B, sable à coquilles brisées ; C, marne à plancton.

1. Placer le continent, le rivage et le large.
2. Un quatrième puits, D, à 10 km au-delà de A, ne contient aucune couche de cette époque. Donner deux explications.
3. Dans B, la couche suivante est une marne. Que s’est-il passé ?`,
      T`Continent du côté de **A**, rivage près de **B**, large vers **C**. ¶ D était émergé et n’a pas reçu de dépôt ; ou la couche a été **érodée** ensuite : c’est une **lacune**. ¶ La profondeur a augmenté : **transgression**.`),
    N(2, 'Des carottes de glace montrent que la température était inférieure de 6 °C il y a 20 000 ans, puis qu’elle a remonté en 10 000 ans. Quelle est la vitesse moyenne de réchauffement, en °C par siècle ?', 0.06, T`10 000 ans font 100 siècles : $\dfrac{6}{100} = 0{,}06$ °C par siècle. Le réchauffement actuel est bien plus rapide.`, { unite: '°C/siècle', calc: () => 6 / 100, tol: 1e-9 }),
    N(3, 'Le niveau de la mer est monté de 120 m entre -20 000 et -6 000 ans. Sur un plateau continental de pente 0,3 %, de combien de mètres par an le rivage a-t-il reculé en moyenne ? Arrondir au dixième.', 2.9, T`Recul total : $\dfrac{120}{0{,}003} = 40\,000$ m. ¶ Durée : 14 000 ans. ¶ $\dfrac{40\,000}{14\,000} \approx 2{,}9$ m par an.`, { unite: 'm/an', tol: 0.06, calc: () => 120 / 0.003 / 14000 }),
    L(3, T`**L’ouest du Sénégal, de la fin du Crétacé au Quaternaire.** Une coupe simplifiée montre, de bas en haut :

| Couche | Roche | Fossiles |
|---|---|---|
| 6 | sable de dune rouge | aucun |
| 5 | cuirasse latéritique | aucun |
| 4 | grès argileux rouge | troncs d’arbres |
| 3 | marnes et phosphates | dents de requins, nummulites |
| 2 | calcaire | coquilles d’huîtres, algues |
| 1 | sable et grès | lignite, quelques coquilles |

1. Donner le milieu de chaque couche.
2. Identifier la transgression, la régression et leur maximum.
3. Que s’est-il passé entre les couches 3 et 4 ? Pourquoi peut-on supposer une lacune ?
4. Quels changements de climat les couches 5 et 6 indiquent-elles ?
5. Rédiger en cinq lignes l’histoire de la région.`,
      T`1 : **delta** ou littoral avec des marais ; 2 : mer peu profonde et claire ; 3 : mer ouverte, riche en plancton ; 4 : **fleuves** et plaines ; 5 : altération sur un continent ; 6 : désert. ¶ Transgression de 1 à **3** (maximum), régression ensuite. ¶ La mer s’est **retirée** ; la région, émergée, a été érodée : des couches de l’Oligocène peuvent manquer. ¶ 5 : **chaud et humide**, avec saison sèche ; 6 : **sec et venteux**. ¶ À la fin du Crétacé, un delta occupe la région. La mer s’avance au Paléocène puis à l’Éocène et dépose calcaires et phosphates. Elle se retire ; des rivières étalent des sables argileux. Le sol s’altère en latérite sous un climat humide. Au Quaternaire, un climat sec permet l’avancée des dunes.`),
  ],
  questions: [
    V('Pourquoi trouve-t-on peu de fossiles de méduses ?', 'Elles n’ont pas de parties dures et se décomposent très vite.'),
    V('Un os trouvé dans une rivière date-t-il du lit actuel ?', 'Pas forcément : il a pu être arraché à une couche plus ancienne et transporté.'),
    V('À quoi sert la paléogéographie aujourd’hui ?', 'À comprendre les climats passés et à chercher l’eau, les phosphates ou le pétrole, qui se forment dans des milieux précis.'),
    V('Comment sait-on que le Sahara a été vert ?', 'On y trouve des pollens, des restes de poissons et d’hippopotames, et des dépôts de lacs datés de 11 000 à 5 000 ans environ.'),
  ],
  quiz: [
    Q('Un fossile de faciès renseigne surtout sur :', 'l’âge ¶ le milieu ¶ la profondeur du noyau ¶ le magnétisme', 1, 'Il vit dans des conditions précises.'),
    Q('Une série conglomérat, sable, marne, de bas en haut, traduit :', 'une régression ¶ une transgression ¶ une éruption ¶ un métamorphisme', 1, 'La profondeur augmente.'),
    Q('La tourbe et le charbon indiquent :', 'un désert ¶ un marais couvert de végétation ¶ un grand fond ¶ un volcan', 1, 'La matière organique s’est conservée sous l’eau, sans air.'),
    Q('Une absence de couche d’un âge donné s’appelle :', 'une faille ¶ une lacune ¶ un faciès ¶ un filon', 1, 'Pas de dépôt, ou dépôt érodé.'),
    Q('Une carte paléogéographique représente :', 'les routes anciennes ¶ les terres et les mers à une époque passée ¶ les volcans actuels ¶ les frontières', 1, 'Elle est construite à partir des faciès.'),
    Q('Les rides de sable symétriques se forment :', 'dans une lave ¶ sous l’action des vagues ¶ dans un gneiss ¶ sous un glacier', 1, 'Le va-et-vient de l’eau les façonne.'),
  ],
  controles: [],
});
