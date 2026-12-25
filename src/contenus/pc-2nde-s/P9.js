// Physique Seconde S, P9 : généralités sur les forces. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P9', {
  source: physique('chapitre sur les généralités sur les forces'),
  objectifs: T`
Reconnaître une force par ses effets et la modéliser par un vecteur.
Classer les forces : contact ou distance, localisées ou réparties, intérieures ou extérieures.
Énoncer et appliquer le principe des interactions.
Calculer la poussée d’Archimède et la tension d’un ressort.
Déterminer la résultante de plusieurs forces, par construction et par projection.`,
  prerequis: T`
Vecteurs, somme et coordonnées (maths, chapitre M1).
Cosinus et sinus d’un angle aigu.
Masse volumique.`,
  cours: T`
## 1. Une force et ses effets
**Définition.** Une **force** est une action mécanique capable de :
- mettre un corps en mouvement ou **modifier son mouvement** (effet dynamique) ;
- **déformer** un corps, ou participer à son équilibre (effet statique).

Une force est toujours exercée **par** un objet (l’auteur) **sur** un autre (le receveur).

## 2. Le vecteur force
On modélise une force par un vecteur $\vec F$ qui a quatre caractéristiques :
1. le **point d’application** : point où la force agit ;
2. la **direction** ou droite d’action ;
3. le **sens** ;
4. la **norme**, ou intensité, en **newtons** (N), mesurée avec un **dynamomètre**.

[[force]]

On représente $\vec F$ par une flèche dont la longueur est proportionnelle à la norme.

## 3. Classer les forces
| Forces de **contact** | Forces à **distance** |
|---|---|
| tension d’un fil ou d’un ressort, réaction d’un support, frottements, poussée d’un liquide, action du vent | poids, force électrique, force magnétique |

- Une force est **localisée** si elle agit en un point (traction d’un fil).
- Elle est **répartie** en surface (vent sur une voile, réaction d’une table) ou en volume (poids). On la représente par un seul vecteur, appliqué au centre de la zone d’action.

**Système.** Avant toute étude, on choisit le **système** : l’objet ou l’ensemble d’objets étudié. Tout le reste est l’extérieur.
- Une force est **extérieure** si son auteur n’appartient pas au système.
- Elle est **intérieure** si son auteur et son receveur appartiennent tous les deux au système.

**Exemple.** Une charrette tirée par un cheval : la traction du cheval est extérieure au système {charrette}, mais intérieure au système {cheval, charrette}.

## 4. Quelques forces à connaître
**Tension d’un fil** $\vec T$ : appliquée au point d’attache, dirigée le long du fil, du corps vers le fil. Un fil tire, il ne pousse jamais.

**Tension d’un ressort** (loi de Hooke) : si le ressort est allongé ou raccourci de $x = \lvert\ell - \ell_0\rvert$,

$$T = k\,x$$

où $k$ est la **raideur** du ressort en N/m, $\ell_0$ sa longueur à vide et $\ell$ sa longueur.

**Réaction d’un support** $\vec R$ : sans frottement, elle est **perpendiculaire** au support. Avec frottement, elle est **inclinée** du côté opposé au mouvement : elle a une composante normale $\vec R_N$ et une composante de frottement $\vec f$, parallèle au support.

**Poussée d’Archimède** $\vec{\Pi}$ : tout corps plongé dans un fluide subit une force verticale, dirigée **vers le haut**, égale au poids du fluide déplacé :

$$\Pi = \rho_{\text{fluide}} \times V_{\text{immergé}} \times g$$

avec $\rho$ en kg/m³, $V$ en m³ et $g = 9{,}8$ N/kg (10 N/kg pour un calcul simple). Un corps flotte si la poussée peut équilibrer son poids.

## 5. Principe des interactions
**Énoncé.** Quand un corps $A$ exerce sur un corps $B$ une force $\vec F_{A/B}$, le corps $B$ exerce en même temps sur $A$ une force $\vec F_{B/A}$ de **même droite d’action**, de **même norme** et de **sens contraire** :

$$\vec F_{A/B} = -\vec F_{B/A}$$

Ce principe est vrai au repos comme en mouvement. Pour marcher, on pousse le sol vers l’arrière : le sol nous pousse vers l’avant. Une pirogue avance parce que la pagaie pousse l’eau vers l’arrière.

[[interaction]]

> Les deux forces s’exercent sur des corps **différents** : elles ne se « compensent » donc pas.

## 6. Résultante de plusieurs forces
La **résultante** de forces appliquées à un même système est leur somme vectorielle : $\vec R = \vec F_1 + \vec F_2 + \dots$

**Méthode graphique.** On trace les vecteurs bout à bout avec une échelle, ou on construit un parallélogramme, puis on mesure.

**Cas simples.**
- Même direction et même sens : $R = F_1 + F_2$.
- Même direction et sens contraires : $R = \lvert F_1 - F_2\rvert$.
- Directions perpendiculaires : $R = \sqrt{F_1^2 + F_2^2}$.
- Cas général, avec un angle $\alpha$ entre les deux forces : $R = \sqrt{F_1^2 + F_2^2 + 2F_1F_2\cos\alpha}$.

**Méthode par projection.** On choisit un repère orthonormé $(O, x, y)$. Une force de norme $F$ qui fait un angle $\alpha$ avec l’axe $(Ox)$ a pour coordonnées

$$F_x = F\cos\alpha \qquad F_y = F\sin\alpha$$

On ajoute les coordonnées : $R_x = \sum F_x$ et $R_y = \sum F_y$, puis $R = \sqrt{R_x^2 + R_y^2}$.

[[projection]]

## 7. Erreurs fréquentes
- Écrire $R = F_1 + F_2$ pour des forces qui n’ont pas la même direction.
- Oublier les signes des coordonnées.
- Confondre la longueur $\ell$ d’un ressort et son allongement $\ell - \ell_0$.
- Croire que le corps le plus lourd exerce la force la plus grande : dans une interaction, les deux forces ont la même norme.`,
  figures: {
    force: { titre: 'Une force : point d’application, direction, sens et norme.', vue: [-1, 9, -0.6, 4], l: 420, objets: [['rect', 0.4, 0.4, 3, 2, { f: 'g', c: 'n' }], ['dr', 3.4, 1.4, 7, 2.6, { c: 'g', t: 1, e: 1.2 }], ['vec', 3.4, 1.4, 6.7, 2.5, '>F', { c: 'r', dy: -12 }], ['pt', 3.4, 1.4, 'A', 'so'], ['seg', -1, 0.4, 9, 0.4, { c: 'g' }], ['txt', 7.3, 1.5, 'droite d’action', { c: 'g', s: 13 }]] },
    interaction: { titre: 'Deux aimants qui se repoussent : les deux forces ont la même norme.', vue: [0, 12, 0, 3], l: 440, objets: [['rect', 3, 0.8, 2.2, 1, { f: 'r', c: 'r', nom: 'A' }], ['rect', 6.8, 0.8, 2.2, 1, { f: 'b', c: 'b', nom: 'B' }], ['vec', 3, 1.3, 0.8, 1.3, '>F_{B/A}', { c: 'v' }], ['vec', 9, 1.3, 11.2, 1.3, '>F_{A/B}', { c: 'v' }]] },
    projection: { titre: T`Coordonnées d’une force : $F_x = F\cos\alpha$ et $F_y = F\sin\alpha$.`, vue: [-0.8, 6.4, -0.8, 4.4], l: 380, objets: [['vec', -0.6, 0, 6.2, 0, 'x', { c: 'n', e: 1.4, k: 1, dy: 18, dx: -6 }], ['vec', 0, -0.6, 0, 4.2, 'y', { c: 'n', e: 1.4, k: 1, dx: -12, dy: 8 }], ['vec', 0, 0, 4.6, 3, '>F', { c: 'r', dy: -12 }], ['seg', 4.6, 3, 4.6, 0, { t: 1, c: 'g' }], ['seg', 4.6, 3, 0, 3, { t: 1, c: 'g' }], ['vec', 0, 0, 4.6, 0, 'F_x', { c: 'b', dy: 20 }], ['vec', 0, 0, 0, 3, 'F_y', { c: 'b', dx: -15, dy: 5 }], ['arc', 0, 0, 1.2, 0, 33.1, 'α', { c: 'o' }]] },
  },
  essentiel: [
    ['d', 'Force', 'Action capable de modifier un mouvement ou de déformer un corps ; vecteur exprimé en newtons.'],
    ['r', 'Principe des interactions', T`$\vec F_{A/B} = -\vec F_{B/A}$.`],
    ['f', 'Ressort', T`$T = k\,\lvert\ell - \ell_0\rvert$, avec $k$ en N/m.`],
    ['f', 'Poussée d’Archimède', T`$\Pi = \rho_{\text{fluide}}\,V_{\text{immergé}}\,g$, verticale vers le haut.`],
    ['m', 'Résultante', T`Somme vectorielle : $R_x = \sum F_x$, $R_y = \sum F_y$, $R = \sqrt{R_x^2 + R_y^2}$.`],
  ],
  exemples: [
    X('Résultante de deux forces perpendiculaires', T`Deux pêcheurs tirent une pirogue avec des forces perpendiculaires de 300 N et 400 N. Déterminer la norme et la direction de la résultante.`,
      T`$R = \sqrt{300^2 + 400^2} = \sqrt{250000} = 500$ N. ¶ Angle $\theta$ avec la force de 400 N : $\tan\theta = \dfrac{300}{400} = 0{,}75$, donc $\theta \approx 37°$.`,
      T`$R = 500$ N, à environ 37° de la force de 400 N.`),
    X('Résultante par projection', T`Trois forces sont appliquées à un anneau : $F_1 = 5$ N selon $(Ox)$, $F_2 = 4$ N à 60° de $(Ox)$ et $F_3 = 3$ N selon $-(Oy)$. Calculer la résultante.`,
      T`$R_x = 5 + 4 \times 0{,}5 + 0 = 7$ N. ¶ $R_y = 0 + 4\sin 60° - 3 \approx 3{,}46 - 3 = 0{,}46$ N. ¶ $R = \sqrt{7^2 + 0{,}46^2} \approx 7{,}0$ N.`,
      T`$R \approx 7{,}0$ N, presque dans la direction de $(Ox)$ (angle d’environ 4°).`),
    X('Poussée d’Archimède', T`Un cube d’arête 10 cm est entièrement plongé dans l’eau de mer ($\rho = 1030$ kg/m³). Calculer la poussée ($g = 10$ N/kg). Son poids est de 27 N : quelle force faut-il exercer pour le tenir dans l’eau ?`,
      T`$V = 0{,}1^3 = 0{,}001$ m³. ¶ $\Pi = 1030 \times 0{,}001 \times 10 = 10{,}3$ N. ¶ Force nécessaire : $27 - 10{,}3 = 16{,}7$ N.`,
      T`$\Pi = 10{,}3$ N ; il suffit de 16,7 N, au lieu de 27 N dans l’air.`),
  ],
  exercices: [
    C(1, 'Laquelle de ces forces agit à distance ?', T`la tension d’un fil ¶ la réaction du sol ¶ le poids ¶ la force du vent sur une voile`, 2, 'La Terre attire le corps sans le toucher.'),
    N(1, 'Un ressort de raideur 40 N/m est allongé de 15 cm. Calculer sa tension en newtons.', 6, T`$T = 40 \times 0{,}15 = 6$ N.`, { unite: 'N', calc: () => 40 * 0.15, tol: 1e-9 }),
    N(1, 'Deux forces de même direction et de sens contraires ont pour normes 12 N et 7,5 N. Calculer la norme de leur résultante.', 4.5, T`$R = 12 - 7{,}5 = 4{,}5$ N, dans le sens de la plus grande.`, { unite: 'N', calc: () => 12 - 7.5 }),
    C(1, 'Un camion et un vélo entrent en collision. Pendant le choc :', T`le camion exerce la force la plus grande ¶ le vélo exerce la force la plus grande ¶ les deux forces ont la même norme ¶ seul le camion exerce une force`, 2, 'C’est le principe des interactions. ¶ Les effets sont différents, car les masses sont différentes.'),
    N(2, T`Un ressort a une longueur à vide de 20 cm. Il mesure 26 cm quand on lui suspend un objet de poids 3 N. Quelle est sa raideur en N/m ?`, 50, T`Allongement : $26 - 20 = 6$ cm $= 0{,}06$ m. ¶ $k = \dfrac{3}{0{,}06} = 50$ N/m.`, { unite: 'N/m', calc: () => 3 / 0.06, tol: 1e-6 }),
    N(2, T`Deux forces de 10 N font entre elles un angle de 60°. Calculer la norme de leur résultante, au dixième de newton.`, 17.3, T`$R = \sqrt{10^2 + 10^2 + 2 \times 10 \times 10 \times \cos 60°} = \sqrt{300} \approx 17{,}3$ N.`, { unite: 'N', tol: 0.05, calc: () => Math.sqrt(300) }),
    L(2, T`Un livre est posé sur une table, posée sur le sol.

1. Faire l’inventaire des forces extérieures au système {livre}, puis au système {livre, table}.
2. La force exercée par le livre sur la table est-elle intérieure ou extérieure au système {livre, table} ?
3. Donner les deux forces de l’interaction entre le livre et la table.`,
      T`Système {livre} : le **poids du livre** et la **réaction de la table**. Système {livre, table} : le **poids du livre**, le **poids de la table** et la **réaction du sol**. ¶ Le livre et la table appartiennent au système : cette force est **intérieure**. ¶ La force du livre sur la table et la force de la table sur le livre : même droite d’action (verticale), même norme, **sens contraires**.`),
    N(2, T`Un iceberg flotte. Sa masse volumique est 920 kg/m³ et celle de l’eau de mer 1 030 kg/m³. Quel pourcentage de son volume est immergé ? Arrondir à l’unité.`, 89, T`À l’équilibre, le poids est égal à la poussée : $920 \times V \times g = 1030 \times V_i \times g$. ¶ $\dfrac{V_i}{V} = \dfrac{920}{1030} \approx 0{,}89$, soit 89 %.`, { unite: '%', tol: 0.5, calc: () => (920 / 1030) * 100 }),
    L(3, T`Trois forces sont appliquées en un point $O$ : $\vec F_1$ (6 N, selon $(Ox)$), $\vec F_2$ (6 N, à 120° de $(Ox)$) et $\vec F_3$ (6 N, à 240° de $(Ox)$).

1. Calculer les coordonnées de chaque force.
2. Calculer la résultante. Interpréter.
3. On supprime $\vec F_3$. Que vaut la nouvelle résultante ? Aurait-on pu le prévoir sans calcul ?`,
      T`$\vec F_1(6 ; 0)$ ; $\vec F_2(6\cos 120° ; 6\sin 120°)$, soit $(-3 ; 5{,}2)$ ; $\vec F_3(-3 ; -5{,}2)$. ¶ $R_x = 6 - 3 - 3 = 0$ et $R_y = 0 + 5{,}2 - 5{,}2 = 0$ : la résultante est **nulle**. Le point $O$ peut rester en équilibre. ¶ $\vec F_1 + \vec F_2 = (3 ; 5{,}2)$, de norme $\sqrt{9 + 27} =$ **6 N**. Oui : comme la somme des trois forces est nulle, $\vec F_1 + \vec F_2 = -\vec F_3$, de norme 6 N.`),
    L(3, T`**Problème : la pirogue.** Une pirogue en bois a une masse de 180 kg. La surface de la coque au niveau de l’eau est assimilée à un rectangle de 6 m sur 0,9 m, avec des bords verticaux. On prend $g = 10$ N/kg et $\rho = 1030$ kg/m³ pour l’eau de mer.

1. Calculer la hauteur $h$ de coque enfoncée quand la pirogue est vide.
2. On embarque cinq personnes de 70 kg et 250 kg de poisson. Calculer la nouvelle hauteur.
3. La coque a une hauteur totale de 45 cm. Par sécurité, il faut garder au moins 20 cm hors de l’eau. Quelle masse totale peut-on embarquer ?
4. La pirogue remonte un fleuve ($\rho = 1000$ kg/m³). S’enfonce-t-elle plus ou moins ?`,
      T`Équilibre : $\rho \times 5{,}4\,h \times g = 180 \times g$, donc $h = \dfrac{180}{1030 \times 5{,}4} = \dfrac{180}{5562} \approx$ **0,032 m** (3,2 cm). ¶ Masse totale : $180 + 350 + 250 = 780$ kg. $h = \dfrac{780}{5562} \approx$ **0,14 m**. ¶ Hauteur maximale enfoncée : 25 cm. Masse totale : $5562 \times 0{,}25 \approx 1390$ kg, soit une charge de $1390 - 180 \approx$ **1 210 kg**. ¶ L’eau douce est moins dense : il faut déplacer un volume plus grand, la pirogue **s’enfonce un peu plus**.`),
    L(3, T`Un remorqueur tire un bateau avec un câble incliné de 25° au-dessus de l’horizontale. La tension du câble est de 8 kN.

1. Calculer les composantes horizontale et verticale de la tension.
2. L’eau exerce une force de frottement horizontale de 7,25 kN. Que vaut la résultante des forces horizontales ?
3. Pourquoi utilise-t-on un câble long ?`,
      T`$T_x = 8\cos 25° \approx$ **7,25 kN** et $T_y = 8\sin 25° \approx$ **3,38 kN**. ¶ $7{,}25 - 7{,}25 = 0$ : la résultante horizontale est **nulle** ; on verra que le bateau avance alors à vitesse constante. ¶ Avec un câble long, l’angle avec l’horizontale est plus petit : la composante **horizontale**, la seule utile, est plus grande.`),
  ],
  questions: [
    V('Pourquoi est-il plus facile de soulever une pierre dans l’eau ?', 'L’eau exerce une poussée d’Archimède vers le haut, qui aide à la porter.'),
    V('Si le sol nous pousse avec la même force que nous le poussons, pourquoi avançons-nous ?', 'Les deux forces s’exercent sur des corps différents. Celle qui agit sur nous nous fait avancer ; celle qui agit sur la Terre n’a pas d’effet visible, car la Terre a une masse énorme.'),
    V('Pourquoi un fil tendu entre deux poteaux ne peut-il jamais être parfaitement horizontal ?', 'Son poids doit être équilibré par les tensions, qui doivent donc avoir une composante verticale vers le haut.'),
    V('Un dynamomètre peut-il mesurer toutes les forces ?', 'Il mesure la force qui déforme son ressort. On l’utilise pour des tractions ; on déduit les autres forces par des calculs d’équilibre.'),
  ],
  quiz: [
    Q('L’unité de force est :', T`le kilogramme ¶ le newton ¶ le joule ¶ le pascal`, 1, 'Le kilogramme est une unité de masse.'),
    Q('La poussée d’Archimède dépend :', T`de la masse du corps ¶ du volume immergé et du fluide ¶ de la forme du corps seulement ¶ de la profondeur`, 1, T`$\Pi = \rho Vg$, avec la masse volumique du fluide.`),
    Q('La tension d’un ressort est proportionnelle :', T`à sa longueur ¶ à son allongement ¶ à sa masse ¶ à sa longueur à vide`, 1, T`$T = k\,(\ell - \ell_0)$.`),
    Q('Deux forces de 3 N et 4 N ne peuvent pas avoir une résultante de :', T`1 N ¶ 5 N ¶ 7 N ¶ 8 N`, 3, 'La résultante est comprise entre 1 N et 7 N.'),
    Q('Une force intérieure au système :', T`est exercée par un objet du système sur un autre objet du système ¶ est toujours nulle ¶ est exercée par la Terre ¶ est toujours à distance`, 0, 'L’auteur et le receveur appartiennent au système.'),
  ],
  controles: [
    ['résultante par projection', () => [Math.hypot(5 + 4 * Math.cos(Math.PI / 3), 4 * Math.sin(Math.PI / 3) - 3), 7.0, 0.05]],
    ['remorqueur', () => [8 * Math.cos((25 * Math.PI) / 180), 7.25, 0.005]],
    ['pirogue chargée', () => [780 / 5562, 0.14, 0.005]],
  ],
});
