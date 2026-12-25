// Physique Première S, P2 : énergie cinétique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-1ere-s:P2', {
  source: physique('chapitre sur l’énergie cinétique'),
  objectifs: T`
Calculer l’énergie cinétique d’un solide en translation, en rotation ou en roulement.
Utiliser les moments d’inertie usuels et, en S1, le théorème de Huygens.
Énoncer et appliquer le théorème de l’énergie cinétique.
Déterminer une vitesse, une distance de freinage ou une force à partir d’un bilan de travaux.`,
  prerequis: T`
Travail d’une force et d’un couple (chapitre P1).
Relation entre vitesse et vitesse angulaire.
Centre d’inertie d’un solide (Seconde S).`,
  cours: T`
## 1. Énergie cinétique d’un solide en translation
Un camion lancé peut enfoncer un mur ; à l’arrêt, il ne le peut pas. Il possède donc de l’énergie **à cause de son mouvement** : c’est l’**énergie cinétique**.

**Point matériel.** Un point de masse $m$ animé d’une vitesse $v$ possède l’énergie cinétique $E_c = \dfrac12 mv^2$.

**Solide en translation.** Tous ses points ont la même vitesse, celle du centre d’inertie $G$. En additionnant les énergies de tous les points :

$$E_c = \frac12 M v_G^2$$

$M$ en kg, $v_G$ en m/s et $E_c$ en joules.

- L’énergie cinétique est toujours positive ou nulle.
- Elle dépend du **référentiel** : un passager assis dans un car est immobile par rapport au car, mais pas par rapport à la route.
- Elle varie comme le **carré** de la vitesse : à vitesse double, énergie quadruple.

| Mobile | Masse | Vitesse | Énergie cinétique |
|---|---|---|---|
| sprinteuse | 60 kg | 9 m/s | 2,4 kJ |
| moto et pilote | 200 kg | 20 m/s | 40 kJ |
| voiture | 1 200 kg | 25 m/s | 375 kJ |
| car chargé | 12 000 kg | 25 m/s | 3,75 MJ |

## 2. Énergie cinétique d’un solide en rotation
Le solide tourne autour d’un axe fixe $\Delta$ avec la vitesse angulaire $\omega$. Un point $M_i$ de masse $m_i$, situé à la distance $r_i$ de l’axe, a la vitesse $v_i = r_i\omega$. Donc :

$$E_c = \sum \frac12 m_i r_i^2\omega^2 = \frac12\left(\sum m_i r_i^2\right)\omega^2$$

[[rotation]]

**Définition.** La grandeur $J_\Delta = \sum m_i r_i^2$ est le **moment d’inertie** du solide par rapport à l’axe $\Delta$, en kg·m². Alors :

$$E_c = \frac12 J_\Delta\,\omega^2$$

Le moment d’inertie dépend de la masse et surtout de sa **répartition** : plus la masse est loin de l’axe, plus il est grand. C’est pourquoi un volant de machine est lourd sur son bord.

| Solide homogène de masse $M$ | Axe | Moment d’inertie |
|---|---|---|
| anneau ou cylindre creux de rayon $R$ | axe de révolution | $MR^2$ |
| disque ou cylindre plein de rayon $R$ | axe de révolution | $\dfrac12 MR^2$ |
| boule de rayon $R$ | un diamètre | $\dfrac25 MR^2$ |
| tige de longueur $L$ | perpendiculaire, au milieu | $\dfrac{1}{12} ML^2$ |

## 3. Axe décalé et roulement
**Théorème de Huygens (S1).** Si $J_G$ est le moment d’inertie par rapport à un axe passant par le centre d’inertie et $d$ la distance entre cet axe et un axe parallèle $\Delta$ :

$$J_\Delta = J_G + Md^2$$

Pour une tige qui tourne autour d’une extrémité, $d = \dfrac L2$ et $J_\Delta = \dfrac{1}{12}ML^2 + M\dfrac{L^2}{4} = \dfrac13 ML^2$.

**Solide qui roule.** Une roue avance et tourne à la fois. Son énergie cinétique est la somme des deux termes :

$$E_c = \frac12 M v_G^2 + \frac12 J_G\,\omega^2$$

Si elle **roule sans glisser**, $v_G = R\omega$. Pour un cylindre plein, $\dfrac12 J_G\omega^2 = \dfrac14 Mv_G^2$ et $E_c = \dfrac34 M v_G^2$.

[[roulement]]

## 4. Théorème de l’énergie cinétique
**Théorème.** Dans un référentiel galiléen, la variation d’énergie cinétique d’un solide entre deux instants est égale à la somme des travaux de **toutes** les forces extérieures appliquées entre ces deux instants :

$$E_{c}(B) - E_{c}(A) = \sum W_{AB}(\vec F_{ext})$$

- En translation : $\dfrac12 mv_B^2 - \dfrac12 mv_A^2 = \sum W_{AB}(\vec F)$.
- En rotation : $\dfrac12 J_\Delta\omega_2^2 - \dfrac12 J_\Delta\omega_1^2 = \sum W$.

Si la somme des travaux est positive, le solide accélère ; si elle est négative, il ralentit ; si elle est nulle, il garde la même valeur de vitesse.

> Le théorème donne la **valeur** de la vitesse, pas sa direction ni la durée du mouvement.

## 5. Exemple important : la distance de freinage
Une voiture de masse $m$ roule à la vitesse $v$. Le conducteur bloque les freins ; le frottement équivaut à une force constante $f$. Le poids et la réaction normale ne travaillent pas sur une route horizontale :

$$0 - \frac12 mv^2 = -f \times d \qquad \text{donc} \qquad d = \frac{mv^2}{2f}$$

[[freinage]]

La distance de freinage est proportionnelle au **carré** de la vitesse. Il faut y ajouter la distance parcourue pendant le temps de réaction, environ une seconde. Sur route mouillée, $f$ diminue et la distance augmente encore.

## 6. Méthode et erreurs fréquentes
1. Préciser le système et le référentiel.
2. Choisir deux instants et écrire l’énergie cinétique à chacun.
3. Faire l’inventaire des forces extérieures et calculer leurs travaux avec leurs signes.
4. Écrire le théorème, isoler l’inconnue, puis remplacer par les nombres.

**À éviter :**
- garder la vitesse en km/h (il faut diviser par 3,6) ;
- écrire « final moins initial » dans le mauvais ordre ;
- oublier le travail d’une force ;
- utiliser $\dfrac12 mv^2$ seul pour un solide qui roule.`,
  figures: {
    rotation: { titre: T`Chaque point tourne avec la même vitesse angulaire, mais sa vitesse $v_i = r_i\omega$ croît avec la distance à l’axe.`, vue: [-3.4, 4.6, -2.8, 3.2], l: 330, objets: [['cer', 0, 0, 2.6, { f: 'g', c: 'n' }], ['pt', 0, 0, 'Δ', 'so'], ['seg', 0, 0, 2.6, 0, { c: 'g', t: 1 }], ['pt', 1.1, 0, ''], ['vec', 1.1, 0, 1.1, 0.9, '', { c: 'b' }], ['pt', 2.2, 0, 'M_i', 'se'], ['vec', 2.2, 0, 2.2, 1.8, '>v_i', { c: 'b', dx: 18, dy: 0 }], ['txt', 0.6, -0.35, 'r_i', { c: 'o' }], ['arc', 0, 0, 1.7, 120, 200, 'ω', { c: 'r', fl: 1 }]] },
    roulement: { titre: T`Roulement sans glissement : $v_G = R\omega$ et le point de contact $I$ a une vitesse nulle.`, vue: [-3, 5.4, -2.5, 2.6], l: 350, objets: [['seg', -3, -2, 5.2, -2, { c: 'g' }], ['cer', 0, 0, 2, { f: 'j', c: 'n' }], ['pt', 0, 0, 'G', 'o'], ['vec', 0, 0, 2.9, 0, '>v_G', { c: 'b', k: 0.85 }], ['seg', 0, 0, 0, -2, { nom: 'R', dx: 12, dy: 4 }], ['pt', 0, -2, 'I', 's'], ['arc', 0, 0, 1.35, 130, 50, 'ω', { c: 'r', fl: 1, dr: 13 }]] },
    freinage: { titre: 'Distance de freinage selon la vitesse, sur route sèche et sur route mouillée.', vue: [0, 130, 0, 170], l: 420, h: 250, axes: { x: 'v (km/h)', y: 'd (m)', px: 20, py: 40 }, courbes: [[(v) => (v / 3.6) ** 2 / 14, { c: 'b', nom: 'sèche', en: 108, dy: 24 }], [(v) => (v / 3.6) ** 2 / 7, { c: 'r', nom: 'mouillée', en: 100, dx: -30, dy: -4 }]] },
  },
  essentiel: [
    ['f', 'Translation', T`$E_c = \dfrac12 Mv_G^2$, en joules avec $M$ en kg et $v_G$ en m/s.`],
    ['f', 'Rotation', T`$E_c = \dfrac12 J_\Delta\omega^2$ avec $J_\Delta = \sum m_i r_i^2$ en kg·m².`],
    ['f', 'Moments d’inertie', T`Anneau $MR^2$ ; disque $\dfrac12 MR^2$ ; boule $\dfrac25 MR^2$ ; tige $\dfrac{1}{12}ML^2$ (axe au milieu).`],
    ['f', 'Roulement', T`$E_c = \dfrac12 Mv_G^2 + \dfrac12 J_G\omega^2$ et $v_G = R\omega$ sans glissement.`],
    ['p', 'Théorème de l’énergie cinétique', T`$E_c(B) - E_c(A) = \sum W_{AB}(\vec F_{ext})$.`],
    ['p', 'Freinage', T`$d = \dfrac{mv^2}{2f}$ : à vitesse double, distance quadruple.`],
  ],
  exemples: [
    X('Vitesse au bas d’une pente', T`Une caisse part sans vitesse du haut d’un plan incliné de 30°, long de 4,0 m. Les frottements sont négligeables et $g = 10$ N/kg. Calculer sa vitesse en bas.`,
      T`Système : la caisse ; référentiel terrestre. Forces : le poids et la réaction normale, qui ne travaille pas. ¶ $W(\vec P) = mg \times 4{,}0 \times \sin 30° = 20m$ (en joules, avec $m$ en kg). ¶ Théorème : $\dfrac12 mv^2 - 0 = 20m$. La masse se simplifie : $v^2 = 40$. ¶ $v = \sqrt{40} \approx 6{,}3$ m/s.`,
      T`$v \approx 6{,}3$ m/s, quelle que soit la masse.`),
    X('Volant d’une machine', T`Un volant est un disque homogène de 60 kg et de rayon 0,50 m, qui tourne à 300 tours par minute. Calculer son énergie cinétique. Un couple de freinage constant l’arrête en 20 tours : quel est son moment ?`,
      T`$J = \dfrac12 \times 60 \times 0{,}50^2 = 7{,}5$ kg·m². ¶ $\omega = \dfrac{2\pi \times 300}{60} = 10\pi \approx 31{,}4$ rad/s. ¶ $E_c = \dfrac12 \times 7{,}5 \times (10\pi)^2 \approx 3701$ J. ¶ Arrêt : $0 - E_c = \mathcal M \times 20 \times 2\pi$, donc $\mathcal M = -\dfrac{3701}{40\pi} \approx -29{,}5$ N·m.`,
      T`$E_c \approx 3{,}7$ kJ ; le couple de freinage a un moment d’environ 29,5 N·m, résistant.`),
    X('Cylindre ou caisse ?', T`Un cylindre plein roule sans glisser du haut du même plan incliné (dénivellation 2,0 m). Calculer sa vitesse en bas et comparer avec la caisse.`,
      T`En roulement sans glissement, la réaction du sol ne travaille pas car le point de contact a une vitesse nulle. ¶ $\dfrac34 Mv^2 = Mgh$ donc $v = \sqrt{\dfrac{4gh}{3}}$. ¶ $v = \sqrt{\dfrac{4 \times 10 \times 2{,}0}{3}} \approx 5{,}2$ m/s. ¶ C’est moins que 6,3 m/s : une partie de l’énergie sert à la rotation.`,
      T`$v \approx 5{,}2$ m/s : le cylindre arrive moins vite que la caisse qui glisse sans frottement.`),
  ],
  exercices: [
    N(1, 'Calculer l’énergie cinétique, en kilojoules, d’une voiture de 900 kg qui roule à 20 m/s.', 180, T`$E_c = \dfrac12 \times 900 \times 20^2 = 180000$ J, soit 180 kJ.`, { unite: 'kJ', calc: () => (0.5 * 900 * 400) / 1000 }),
    C(1, 'La vitesse d’une moto passe de 30 km/h à 90 km/h. Son énergie cinétique est multipliée par :', '3 ¶ 6 ¶ 9 ¶ 27', 2, T`La vitesse est multipliée par 3, son carré par $3^2 = 9$.`),
    N(1, 'Un ballon de 0,40 kg a une énergie cinétique de 45 J. Calculer sa vitesse en m/s.', 15, T`$v^2 = \dfrac{2E_c}{m} = \dfrac{2 \times 45}{0{,}40} = 225$. ¶ $v = \sqrt{225} = 15$ m/s.`, { unite: 'm/s', calc: () => Math.sqrt((2 * 45) / 0.4), tol: 1e-6 }),
    N(1, 'Calculer le moment d’inertie d’un anneau de 2 kg et de rayon 30 cm par rapport à son axe, en kg·m².', 0.18, T`$J = MR^2 = 2 \times 0{,}30^2 = 0{,}18$ kg·m².`, { unite: 'kg·m²', calc: () => 2 * 0.09, tol: 1e-9 }),
    C(1, 'Pour une même masse et un même rayon, le plus grand moment d’inertie est celui :', 'du disque plein ¶ de l’anneau ¶ de la boule ¶ ils sont égaux', 1, 'Dans l’anneau, toute la masse est à la distance maximale de l’axe.'),
    N(2, 'Une voiture de 1 000 kg roulant à 90 km/h s’arrête sous l’action d’une force de freinage de 6 250 N. Calculer la distance de freinage en mètres.', 50, T`90 km/h = 25 m/s. ¶ $d = \dfrac{mv^2}{2f} = \dfrac{1000 \times 625}{2 \times 6250} = 50$ m.`, { unite: 'm', calc: () => (1000 * 25 ** 2) / (2 * 6250) }),
    N(2, 'Un disque de moment d’inertie 0,20 kg·m² est lancé du repos par un couple de moment 4 N·m pendant 5 tours. Calculer sa vitesse angulaire finale en rad/s, arrondie au dixième.', 35.4, T`$W = 4 \times 5 \times 2\pi = 40\pi \approx 125{,}7$ J. ¶ $\dfrac12 J\omega^2 = 40\pi$ donc $\omega^2 = \dfrac{80\pi}{0{,}20} \approx 1257$. ¶ $\omega \approx 35{,}4$ rad/s.`, { unite: 'rad/s', tol: 0.1, calc: () => Math.sqrt((2 * 40 * Math.PI) / 0.2) }),
    L(2, T`Une fillette et son vélo ont une masse totale de 50 kg. Elle aborde à 6,0 m/s une montée de 3,0 m de long inclinée de 10°, sans pédaler. On néglige les frottements ; $g = 10$ N/kg.

1. Calculer l’énergie cinétique au bas de la montée.
2. Calculer le travail du poids pendant la montée.
3. En déduire la vitesse en haut.`,
      T`$E_c = \dfrac12 \times 50 \times 6{,}0^2 =$ **900 J**. ¶ $W(\vec P) = -50 \times 10 \times 3{,}0 \times \sin 10° \approx$ **−260 J**. ¶ $E_c' = 900 - 260 = 640$ J ; $v' = \sqrt{\dfrac{2 \times 640}{50}} \approx$ **5,1 m/s**.`),
    N(2, T`Une tige homogène de masse 0,60 kg et de longueur 1,0 m tourne autour d’un axe perpendiculaire passant par une extrémité. Calculer son moment d’inertie en kg·m² (S1).`, 0.2, T`Huygens : $J = \dfrac{1}{12}ML^2 + M\left(\dfrac L2\right)^2 = \dfrac13 ML^2$. ¶ $J = \dfrac{0{,}60 \times 1{,}0^2}{3} = 0{,}20$ kg·m².`, { unite: 'kg·m²', calc: () => 0.6 / 12 + 0.6 / 4, tol: 1e-9 }),
    L(2, T`Une balle de 20 g arrive à 300 m/s sur une planche de 5,0 cm d’épaisseur et en ressort à 200 m/s.

1. Calculer la variation d’énergie cinétique de la balle.
2. En déduire la valeur, supposée constante, de la force exercée par la planche.
3. Quelle épaisseur de ce bois arrêterait la balle ?`,
      T`$\Delta E_c = \dfrac12 \times 0{,}020 \times (200^2 - 300^2) =$ **−500 J**. ¶ $-F \times 0{,}050 = -500$ donc $F =$ **10 000 N**. ¶ Énergie initiale : $\dfrac12 \times 0{,}020 \times 300^2 = 900$ J ; $e = \dfrac{900}{10000} = 0{,}09$ m, soit **9 cm**.`),
    N(3, T`Une caisse de 10 kg part du repos et glisse de 5,0 m sur un plan incliné de 30°. Elle arrive en bas à 6,0 m/s. Calculer la valeur de la force de frottement en newtons ($g = 10$ N/kg).`, 14, T`$W(\vec P) = 10 \times 10 \times 5{,}0 \times \sin 30° = 250$ J. ¶ $E_c = \dfrac12 \times 10 \times 6{,}0^2 = 180$ J. ¶ $180 - 0 = 250 - f \times 5{,}0$, donc $f = \dfrac{70}{5{,}0} = 14$ N.`, { unite: 'N', calc: () => (10 * 10 * 5 * 0.5 - 0.5 * 10 * 36) / 5, tol: 1e-6 }),
    L(3, T`**Problème : le treuil du puits.** Un seau de masse $m = 12$ kg est suspendu à une corde enroulée sur un cylindre plein de masse $M = 8{,}0$ kg et de rayon $R = 10$ cm, mobile sans frottement autour de son axe. La manivelle est lâchée : le seau part du repos et descend de $h = 6{,}0$ m ($g = 10$ N/kg).

1. Exprimer la vitesse angulaire $\omega$ du cylindre en fonction de la vitesse $v$ du seau.
2. Exprimer l’énergie cinétique du système {seau + cylindre} en fonction de $v$.
3. Calculer la vitesse du seau après 6,0 m de chute.
4. Comparer avec une chute libre de même hauteur et expliquer le danger d’une manivelle lâchée.`,
      T`La corde ne glisse pas : $v = R\omega$, donc $\omega = \dfrac vR$. ¶ $J = \dfrac12 MR^2$, donc $\dfrac12 J\omega^2 = \dfrac14 Mv^2$ et $E_c = \dfrac12 mv^2 + \dfrac14 Mv^2 = (6{,}0 + 2{,}0)v^2 = 8{,}0v^2$. ¶ Seul le poids du seau travaille : $8{,}0v^2 = 12 \times 10 \times 6{,}0 = 720$, donc $v^2 = 90$ et $v \approx$ **9,5 m/s**. ¶ Chute libre : $v = \sqrt{2gh} = \sqrt{120} \approx$ **11 m/s**. Le cylindre freine à peine le seau ; la manivelle tourne à $\dfrac{9{,}5}{0{,}10} = 95$ rad/s, soit environ 15 tours par seconde : elle peut blesser gravement.`),
    L(3, T`**Problème : sécurité routière.** Un taxi de 1 400 kg roule à 72 km/h. Un enfant surgit 45 m devant lui. Le temps de réaction du conducteur est 1,0 s et la force de freinage vaut 7 000 N sur route sèche et 4 000 N sur route mouillée.

1. Calculer la distance parcourue pendant le temps de réaction.
2. Calculer la distance d’arrêt dans chaque cas. L’enfant est-il touché ?
3. Sur route mouillée, à quelle vitesse le taxi atteint-il l’enfant ?
4. Que deviennent les deux distances d’arrêt si le taxi roule à 50 km/h ?`,
      T`72 km/h = 20 m/s : $d_1 =$ **20 m**. ¶ Freinage sur route sèche : $\dfrac{1400 \times 400}{2 \times 7000} = 40$ m, arrêt en **60 m** ; route mouillée : $\dfrac{1400 \times 400}{2 \times 4000} = 70$ m, arrêt en **90 m**. L’enfant est touché dans les deux cas. ¶ Il reste $45 - 20 = 25$ m pour freiner : $\dfrac12 \times 1400 \times (v^2 - 400) = -4000 \times 25$, donc $v^2 = 400 - \dfrac{100000}{700} \approx 257$ et $v \approx$ **16 m/s**, soit environ 58 km/h. ¶ À 50 km/h ($13{,}9$ m/s) : réaction 13,9 m ; freinage $\dfrac{1400 \times 13{,}9^2}{14000} \approx 19{,}3$ m ou $\dfrac{1400 \times 13{,}9^2}{8000} \approx 33{,}8$ m. Arrêt en **33 m** environ sur route sèche : l’enfant est sauvé ; en **48 m** environ sur route mouillée : le choc est presque évité.`),
  ],
  questions: [
    V('L’énergie cinétique peut-elle être négative ?', T`Non : $m$ et $v^2$ sont positifs. En revanche, la **variation** d’énergie cinétique peut être négative : le solide ralentit.`),
    V('Pourquoi un même solide a-t-il plusieurs moments d’inertie ?', 'Le moment d’inertie dépend de l’axe choisi : changer d’axe change les distances des points à l’axe.'),
    V('Le poids travaille-t-il quand une voiture freine sur une route horizontale ?', 'Non : il est perpendiculaire au déplacement. Seuls les frottements travaillent.'),
    V('Pourquoi une patineuse tourne-t-elle plus vite quand elle ramène les bras le long du corps ?', 'Elle diminue son moment d’inertie : la masse se rapproche de l’axe. Le mouvement de rotation devient plus rapide.'),
  ],
  quiz: [
    Q('L’énergie cinétique d’un solide en translation est :', T`$mv$ ¶ $\dfrac12 mv$ ¶ $\dfrac12 mv^2$ ¶ $mv^2$`, 2, T`$E_c = \dfrac12 mv^2$.`),
    Q('L’unité du moment d’inertie est :', 'kg·m² ¶ kg·m ¶ N·m ¶ J/rad', 0, T`$J = \sum m_i r_i^2$ : des kilogrammes multipliés par des mètres carrés.`),
    Q('Le théorème de l’énergie cinétique relie :', 'la force et l’accélération ¶ la variation d’énergie cinétique et les travaux des forces ¶ la puissance et la vitesse ¶ le poids et la masse', 1, T`$\Delta E_c = \sum W(\vec F_{ext})$.`),
    Q('Si la somme des travaux est nulle entre deux instants, alors :', 'le solide est immobile ¶ la vitesse a la même valeur aux deux instants ¶ aucune force n’agit ¶ la vitesse augmente', 1, T`$\Delta E_c = 0$ : la valeur de la vitesse est la même.`),
    Q('Un cylindre plein qui roule sans glisser à la vitesse $v$ a pour énergie cinétique :', T`$\dfrac12 Mv^2$ ¶ $\dfrac34 Mv^2$ ¶ $Mv^2$ ¶ $\dfrac14 Mv^2$`, 1, T`$\dfrac12 Mv^2 + \dfrac12 \times \dfrac12 MR^2 \times \dfrac{v^2}{R^2} = \dfrac34 Mv^2$.`),
    Q('À quoi la distance de freinage est-elle proportionnelle ?', 'à la vitesse ¶ au carré de la vitesse ¶ à la racine carrée de la vitesse ¶ à la force de freinage', 1, T`$d = \dfrac{mv^2}{2f}$.`),
  ],
  controles: [
    ['volant', () => [0.5 * 7.5 * (10 * Math.PI) ** 2, 3701, 1]],
    ['couple de freinage', () => [3701 / (40 * Math.PI), 29.5, 0.05]],
    ['cylindre', () => [Math.sqrt(80 / 3), 5.2, 0.05]],
    ['fillette', () => [Math.sqrt((2 * (900 - 1500 * Math.sin(Math.PI / 18))) / 50), 5.1, 0.05]],
    ['taxi au choc', () => [Math.sqrt(400 - 100000 / 700), 16, 0.1]],
    ['taxi 50 km/h mouillé', () => [13.9 + (1400 * 13.9 ** 2) / 8000, 48, 0.5]],
  ],
});
