// Physique Seconde S, P8 : généralités sur le mouvement. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

const pts = (xs, y, noms) => xs.map((x, i) => ['pt', x, y, noms ? `M_${i}` : '', 'n', { c: 'b' }]);

export default chapitre('pc-2nde-s:P8', {
  source: physique('chapitre sur les généralités sur le mouvement'),
  objectifs: T`
Expliquer la relativité du mouvement et choisir un référentiel.
Calculer une vitesse moyenne et une vitesse instantanée à partir d’un enregistrement.
Tracer un vecteur vitesse.
Reconnaître et étudier les mouvements rectiligne uniforme, rectiligne varié et circulaire uniforme.
Distinguer translation et rotation d’un solide.`,
  prerequis: T`
Vitesse moyenne et conversions km/h et m/s (collège).
Vecteurs et repères du plan (maths, chapitre M1).
Longueur d’un cercle.`,
  cours: T`
## 1. Relativité du mouvement
Un passager assis dans un car qui roule entre Dakar et Thiès est immobile par rapport au car et en mouvement par rapport à la route. **Le mouvement dépend de l’objet choisi comme référence.**

**Définition.** Un **référentiel** est un solide de référence, muni d’une horloge, par rapport auquel on étudie le mouvement.
- Le **référentiel terrestre** est lié au sol : laboratoire, route.
- Le **référentiel géocentrique** est lié au centre de la Terre et à trois étoiles lointaines : il sert à étudier les satellites.
- Le **référentiel héliocentrique** est lié au centre du Soleil : il sert à étudier les planètes.

On étudie souvent un seul point du système, noté $M$ : le **mobile**. On repère sa position par ses coordonnées dans un repère lié au référentiel, et le temps à partir d’un instant origine.

## 2. Trajectoire
**Définition.** La **trajectoire** d’un point est l’ensemble des positions qu’il occupe au cours du temps.

Elle peut être **rectiligne** (une droite), **circulaire** (un cercle) ou **curviligne** (une courbe quelconque). Elle dépend du référentiel : la valve d’une roue de vélo décrit un cercle par rapport au vélo, et une suite d’arches par rapport à la route.

[[valve]]

## 3. Vitesse moyenne et vitesse instantanée
**Vitesse moyenne.** Si un mobile parcourt la distance $d$ pendant la durée $\Delta t$ :

$$v_m = \frac{d}{\Delta t}$$

$d$ est en mètres, $\Delta t$ en secondes et $v_m$ en m/s. **Conversion** : 1 m/s correspond à 3,6 km/h.

**Vitesse instantanée.** C’est la vitesse à un instant donné : celle qu’indique le compteur. Sur un enregistrement où les positions $M_0, M_1, M_2, \ldots$ sont marquées à intervalles de temps égaux $\tau$, on la calcule en encadrant le point par ses deux voisins :

$$v_i = \frac{M_{i-1}M_{i+1}}{2\tau}$$

**Vecteur vitesse.** Le vecteur $\vec{v}_i$ a :
- pour **origine** la position $M_i$ ;
- pour **direction** la **tangente** à la trajectoire en $M_i$ ;
- pour **sens** celui du mouvement ;
- pour **norme** la vitesse $v_i$, représentée avec une échelle (par exemple 1 cm pour 0,5 m/s).

## 4. Mouvement rectiligne uniforme
**Définition.** Un mouvement est **rectiligne uniforme** (MRU) si le **vecteur vitesse est constant** : même direction, même sens, même norme. En des durées égales, le mobile parcourt des distances égales.

[[enregistrements]]

**Équation horaire.** Sur un axe orienté dans le sens du mouvement, si le mobile est en $x_0$ à la date $t = 0$ :

$$x = v\,t + x_0$$

La courbe de $x$ en fonction de $t$ est une **droite** dont le coefficient directeur est la vitesse. Si le mobile va en sens contraire de l’axe, $v$ est négative.

**Rencontre de deux mobiles.** Ils se rencontrent quand ils ont la **même abscisse** : on résout l’équation $x_1 = x_2$.

[[rencontre]]

## 5. Mouvement rectiligne varié
La trajectoire est une droite, mais la vitesse change.
- **Accéléré** : la norme de la vitesse augmente, les points de l’enregistrement s’écartent.
- **Retardé** (ralenti) : la norme diminue, les points se rapprochent.

**Exemple.** Une bille lâchée sans vitesse a un mouvement rectiligne accéléré. Une balle lancée vers le haut a un mouvement retardé jusqu’au sommet, puis accéléré vers le bas.

## 6. Mouvement circulaire uniforme
**Définition.** La trajectoire est un cercle et la **norme** de la vitesse est constante. Le vecteur vitesse n’est **pas** constant, car sa **direction** change : il est toujours tangent au cercle, donc perpendiculaire au rayon.

[[circulaire]]

- **Période** $T$ : durée d’un tour, en secondes.
- **Fréquence** $N$ : nombre de tours par seconde, en hertz (tr/s) : $N = \dfrac1T$.
- **Vitesse linéaire** : en un tour, le mobile parcourt $2\pi R$, donc $v = \dfrac{2\pi R}{T} = 2\pi R N$.
- **Vitesse angulaire** : $\omega = \dfrac{2\pi}{T} = 2\pi N$, en radians par seconde (rad/s), et

$$v = R\,\omega$$

## 7. Mouvements d’un solide
**Translation.** Un solide est en translation si tout segment du solide garde une **direction constante**. Tous ses points ont, au même instant, le **même vecteur vitesse** : il suffit d’en étudier un. La translation peut être rectiligne (tiroir), circulaire (nacelle d’une grande roue) ou curviligne.

**Rotation autour d’un axe fixe.** Chaque point du solide décrit un cercle centré sur l’axe. Tous les points ont la **même vitesse angulaire**, mais leur vitesse linéaire est proportionnelle à leur distance à l’axe.

## 8. Erreurs fréquentes
- Parler d’un mouvement sans préciser le référentiel.
- Faire la moyenne des vitesses : si l’on fait l’aller à 40 km/h et le retour à 60 km/h, la vitesse moyenne n’est **pas** 50 km/h (voir l’exemple 1).
- Oublier que $\tau$ est l’intervalle entre deux points : entre $M_{i-1}$ et $M_{i+1}$, il s’écoule $2\tau$.
- Confondre « vitesse constante » et « vecteur vitesse constant ».`,
  figures: {
    valve: { titre: 'Trajectoire de la valve d’une roue par rapport à la route.', vue: [-1.2, 13.8, -0.6, 2.6], l: 480, objets: [['seg', -1.2, 0, 13.8, 0, { c: 'g' }], ['cer', 0, 1, 1, { c: 'g' }], ['cer', Math.PI * 2, 1, 1, { c: 'g', t: 1 }], ['par', (t) => [t - Math.sin(t), 1 - Math.cos(t)], 0, 4 * Math.PI, { c: 'r' }], ['pt', 0, 0, 'valve', 's', { c: 'r' }], ['pt', Math.PI, 2, '', 'n', { c: 'r' }], ['pt', 4 * Math.PI, 0, '', 'n', { c: 'r' }], ['vec', 0, 1, 1.5, 1, '', { c: 'b' }]] },
    enregistrements: { titre: 'Trois enregistrements réalisés avec le même intervalle de temps.', vue: [-0.4, 13.4, -0.4, 6.4], l: 480, objets: [['seg', 0, 5, 13, 5, { c: 'g', e: 1 }], ...pts([0.5, 2.5, 4.5, 6.5, 8.5, 10.5, 12.5], 5, 1), ['txt', 6.5, 4.3, 'uniforme', { c: 'v', s: 13 }], ['seg', 0, 2.9, 13, 2.9, { c: 'g', e: 1 }], ...pts([0.5, 0.85, 1.85, 3.5, 5.85, 8.85, 12.5], 2.9), ['txt', 6.5, 2.2, 'accéléré', { c: 'v', s: 13 }], ['seg', 0, 0.8, 13, 0.8, { c: 'g', e: 1 }], ...pts([0.5, 4.15, 7.15, 9.5, 11.15, 12.15, 12.5], 0.8), ['txt', 6.5, 0.1, 'retardé', { c: 'v', s: 13 }]] },
    rencontre: { titre: T`Deux mobiles : $x_1 = 15t$ et $x_2 = -10t + 100$. Ils se croisent en $R$.`, vue: [0, 10.5, 0, 125], l: 420, h: 280, axes: { x: 't (s)', y: 'x (m)', px: 2, py: 20 }, courbes: [[(x) => 15 * x, { c: 'b', nom: 'x_1', en: 6.5, dx: -16 }], [(x) => -10 * x + 100, { c: 'r', nom: 'x_2', en: 7.5, dy: -10 }]], objets: [['pt', 4, 60, 'R', 'e', { c: 'v' }], ['seg', 4, 0, 4, 60, { t: 1, c: 'g' }], ['seg', 0, 60, 4, 60, { t: 1, c: 'g' }]] },
    circulaire: { titre: 'Mouvement circulaire uniforme : la norme de la vitesse est constante, sa direction change.', vue: [-3.2, 3.2, -2.9, 2.9], l: 330, objets: [['cer', 0, 0, 2, { c: 'g' }], ['pt', 0, 0, 'O', 'so'], ...[20, 140, 260].flatMap((a) => { const r = (a * Math.PI) / 180; const [x, y] = [2 * Math.cos(r), 2 * Math.sin(r)]; return [['seg', 0, 0, x, y, { t: 1, c: 'g' }], ['vec', x, y, x - 1.1 * Math.sin(r), y + 1.1 * Math.cos(r), '>v', { c: 'r', k: 1, dx: a === 140 ? -12 : 13, dy: a === 260 ? 0 : 0 }], ['pt', x, y, '', 'n', { c: 'b' }]]; }), ['txt', 1.05, 0.05, 'R', { c: 'g' }]] },
  },
  essentiel: [
    ['d', 'Référentiel', 'Solide de référence, muni d’une horloge, par rapport auquel on étudie un mouvement.'],
    ['f', 'Vitesse instantanée', T`$v_i = \dfrac{M_{i-1}M_{i+1}}{2\tau}$ ; le vecteur $\vec v_i$ est tangent à la trajectoire.`],
    ['p', 'Mouvement rectiligne uniforme', T`$\vec v$ constant ; $x = vt + x_0$.`],
    ['f', 'Mouvement circulaire uniforme', T`$v = \dfrac{2\pi R}{T} = R\omega$ ; $\omega = 2\pi N$ ; $N = \dfrac1T$.`],
    ['v', 'Solide', 'Translation : tous les points ont le même vecteur vitesse. Rotation : tous les points ont la même vitesse angulaire.'],
  ],
  exemples: [
    X('Une moyenne qui n’en est pas une', T`Un taxi parcourt les 60 km qui séparent deux villes à 40 km/h, puis revient à 60 km/h. Quelle est sa vitesse moyenne sur l’aller-retour ?`,
      T`Aller : $\dfrac{60}{40} = 1{,}5$ h. Retour : $\dfrac{60}{60} = 1$ h. ¶ Distance totale : 120 km, durée totale : 2,5 h. ¶ $v_m = \dfrac{120}{2{,}5} = 48$ km/h.`,
      T`48 km/h, et non 50 km/h : le taxi roule plus **longtemps** à la petite vitesse.`),
    X('Exploiter un enregistrement', T`Un mobile est photographié toutes les 40 ms. On mesure $M_2M_4 = 6{,}4$ cm. Calculer sa vitesse en $M_3$ et la longueur du vecteur vitesse à l’échelle 1 cm pour 0,2 m/s.`,
      T`$2\tau = 0{,}080$ s et $M_2M_4 = 0{,}064$ m. ¶ $v_3 = \dfrac{0{,}064}{0{,}080} = 0{,}8$ m/s. ¶ Longueur : $\dfrac{0{,}8}{0{,}2} = 4$ cm.`,
      T`$v_3 = 0{,}8$ m/s ; on trace un vecteur de 4 cm, tangent à la trajectoire en $M_3$.`),
    X('Date et lieu d’une rencontre', T`Un cycliste part d’un village à 8 h à 5 m/s. Une moto part du même village à 8 h 10 min à 15 m/s dans la même direction. Quand et où le rattrape-t-elle ?`,
      T`On prend l’origine des temps à 8 h 10 min. Le cycliste a déjà parcouru $5 \times 600 = 3000$ m : $x_1 = 5t + 3000$. ¶ Moto : $x_2 = 15t$. ¶ $15t = 5t + 3000$ donne $t = 300$ s.`,
      T`Elle le rattrape 5 min plus tard, à 8 h 15 min, à $15 \times 300 = 4500$ m du village.`),
  ],
  exercices: [
    N(1, 'Convertir 108 km/h en m/s.', 30, T`$108 \div 3{,}6 = 30$ m/s.`, { unite: 'm/s', calc: () => 108 / 3.6, tol: 1e-9 }),
    C(1, 'Un passager marche vers l’arrière d’un bus à 1 m/s ; le bus roule à 10 m/s. Par rapport à la route, le passager :', T`recule à 1 m/s ¶ avance à 9 m/s ¶ avance à 11 m/s ¶ est immobile`, 1, T`Il avance avec le bus à 10 m/s et recule de 1 m/s dans le bus : $10 - 1 = 9$ m/s vers l’avant.`),
    N(1, 'Une roue fait 300 tours par minute. Calculer sa fréquence en tours par seconde.', 5, T`$\dfrac{300}{60} = 5$ tr/s, soit 5 Hz.`, { unite: 'tr/s', calc: () => 300 / 60 }),
    C(1, 'Dans un mouvement circulaire uniforme, le vecteur vitesse :', T`est constant ¶ a une norme constante et une direction qui change ¶ est dirigé vers le centre ¶ est nul`, 1, 'Il est tangent au cercle en chaque point.'),
    N(2, T`Une centrifugeuse a un rayon de 10 cm et tourne à 50 tr/s. Calculer la vitesse d’un point de sa circonférence en m/s, au dixième.`, 31.4, T`$v = 2\pi RN = 2\pi \times 0{,}10 \times 50 \approx 31{,}4$ m/s.`, { unite: 'm/s', tol: 0.05, calc: () => 2 * Math.PI * 0.1 * 50 }),
    N(2, T`Un mobile est en $x = 12$ m à la date $t = 0$ et en $x = 3$ m à la date $t = 6$ s. Son mouvement est rectiligne uniforme. À quelle date, en secondes, passe-t-il par l’origine ?`, 8, T`$v = \dfrac{3 - 12}{6} = -1{,}5$ m/s, donc $x = -1{,}5t + 12$. ¶ $x = 0$ pour $t = \dfrac{12}{1{,}5} = 8$ s.`, { unite: 's', calc: () => 12 / 1.5 }),
    L(2, T`On a relevé les positions d’un mobile sur un axe, toutes les 0,1 s :

| Point | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ |
|---|---|---|---|---|---|---|
| $x$ (cm) | 0 | 1 | 4 | 9 | 16 | 25 |

1. Calculer les vitesses en $M_1$, $M_2$, $M_3$ et $M_4$.
2. Quelle est la nature du mouvement ?
3. Prévoir la vitesse en $M_5$ et la position de $M_6$.`,
      T`$2\tau = 0{,}2$ s. $v_1 = \dfrac{4 - 0}{0{,}2} = 20$ cm/s ; $v_2 = \dfrac{9 - 1}{0{,}2} = 40$ cm/s ; $v_3 = \dfrac{16 - 4}{0{,}2} = 60$ cm/s ; $v_4 = \dfrac{25 - 9}{0{,}2} = 80$ cm/s, soit **0,2 ; 0,4 ; 0,6 et 0,8 m/s**. ¶ Trajectoire rectiligne et vitesse qui augmente : mouvement **rectiligne accéléré**. La vitesse augmente de 0,2 m/s tous les dixièmes de seconde. ¶ On prévoit **$v_5 = 1$ m/s** ; alors $M_4M_6 = 100 \times 0{,}2 = 20$ cm et $x_6 = 16 + 20 =$ **36 cm**.`),
    L(2, T`La Terre tourne autour de l’axe des pôles en 24 h (référentiel géocentrique, durée arrondie). Son rayon est de 6 400 km.

1. Calculer la vitesse angulaire de la Terre.
2. Calculer la vitesse d’un point de l’équateur en km/h.
3. Dakar est à la distance $r = 6\,190$ km de l’axe des pôles. Calculer sa vitesse et comparer.`,
      T`$\omega = \dfrac{2\pi}{24 \times 3600} \approx$ **$7{,}27 \times 10^{-5}$ rad/s**. ¶ $v = \dfrac{2\pi \times 6400}{24} \approx$ **1 676 km/h**. ¶ $v = \dfrac{2\pi \times 6190}{24} \approx$ **1 621 km/h**. Même vitesse angulaire, mais vitesse linéaire plus petite, car Dakar est plus près de l’axe.`),
    N(2, T`Deux villes sont distantes de 90 km. Deux voitures partent au même instant de chacune, l’une vers l’autre, à 70 km/h et 110 km/h. Au bout de combien de minutes se croisent-elles ?`, 30, T`Elles se rapprochent de $70 + 110 = 180$ km par heure. ¶ $\dfrac{90}{180} = 0{,}5$ h, soit 30 min.`, { unite: 'min', calc: () => (90 / 180) * 60 }),
    L(3, T`**Problème : la poulie et la courroie.** Un moteur entraîne une poulie de rayon $R_1 = 5$ cm qui tourne à 1 200 tr/min. Une courroie, qui ne glisse pas, la relie à une poulie de rayon $R_2 = 20$ cm fixée sur l’axe d’un moulin à mil.

1. Calculer la vitesse d’un point de la courroie.
2. Calculer la vitesse angulaire et la fréquence de la grande poulie.
3. Les meules du moulin ont un rayon de 30 cm. Quelle est la vitesse d’un point de leur bord ?
4. Comment faire tourner le moulin plus vite sans changer le moteur ?`,
      T`$N_1 = \dfrac{1200}{60} = 20$ tr/s ; $v = 2\pi \times 0{,}05 \times 20 = 2\pi \approx$ **6,28 m/s**. ¶ Même vitesse sur le bord de la grande poulie : $\omega_2 = \dfrac{6{,}28}{0{,}20} \approx$ **31,4 rad/s**, donc $N_2 = \dfrac{31{,}4}{2\pi} \approx$ **5 tr/s** (300 tr/min) : 4 fois moins, car le rayon est 4 fois plus grand. ¶ $v = 0{,}30 \times 31{,}4 \approx$ **9,4 m/s**. ¶ Prendre une **plus grande poulie sur le moteur** ou une **plus petite sur le moulin**.`),
    L(3, T`**Problème : dépassement sur une route.** Une voiture de longueur 4 m roule à 90 km/h derrière un camion de longueur 16 m qui roule à 72 km/h. Le dépassement commence quand l’avant de la voiture est à 30 m derrière l’arrière du camion, et finit quand l’arrière de la voiture est à 30 m devant l’avant du camion.

1. Convertir les vitesses en m/s.
2. Écrire les équations horaires de l’avant de la voiture et de l’arrière du camion.
3. Calculer la durée du dépassement et la distance parcourue par la voiture.
4. Une moto arrive en face à 90 km/h. À quelle distance minimale doit-elle être au début du dépassement ?`,
      T`Voiture : $90 \div 3{,}6 =$ **25 m/s** ; camion : $72 \div 3{,}6 =$ **20 m/s**. ¶ Origine à l’avant de la voiture à $t = 0$ : $x_V = 25t$ et $x_C = 20t + 30$. ¶ À la fin, l’avant de la voiture est à $16 + 30 + 4 = 50$ m devant l’arrière du camion : $25t = 20t + 30 + 50$, donc $5t = 80$ et **$t = 16$ s**. La voiture parcourt $25 \times 16 =$ **400 m**. ¶ Pendant ces 16 s, la moto parcourt aussi $25 \times 16 = 400$ m : elle doit être à plus de **800 m**. Un dépassement avec un si petit écart de vitesse est dangereux.`),
  ],
  questions: [
    V('Peut-on dire « le Soleil tourne autour de la Terre » ?', 'Oui, dans le référentiel terrestre, on observe ce mouvement chaque jour. Dans le référentiel héliocentrique, c’est la Terre qui tourne. Le mouvement dépend du référentiel.'),
    V('Un mouvement à vitesse constante est-il toujours rectiligne uniforme ?', 'Non. Si la trajectoire est une courbe, la direction du vecteur vitesse change : le mouvement est uniforme, mais pas rectiligne.'),
    V('Les nacelles d’une grande roue sont-elles en rotation ou en translation ?', 'En translation circulaire : elles restent droites. C’est la roue qui est en rotation.'),
    V('Deux points d’un disque qui tourne ont-ils la même vitesse ?', 'Ils ont la même vitesse angulaire, mais le point le plus éloigné de l’axe a la plus grande vitesse linéaire.'),
  ],
  quiz: [
    Q('La trajectoire d’un point :', T`est la même dans tous les référentiels ¶ dépend du référentiel ¶ est toujours rectiligne ¶ dépend de la masse du point`, 1, 'La valve d’une roue le montre bien.'),
    Q('20 m/s correspond à :', T`5,6 km/h ¶ 36 km/h ¶ 72 km/h ¶ 200 km/h`, 2, T`$20 \times 3{,}6 = 72$.`),
    Q('Sur un enregistrement, les points se rapprochent. Le mouvement est :', T`uniforme ¶ accéléré ¶ retardé ¶ circulaire`, 2, 'Le mobile parcourt des distances de plus en plus petites pendant des durées égales.'),
    Q(T`L’équation $x = -4t + 10$ (en m et s) décrit un mobile :`, T`qui part de l’origine ¶ de vitesse 10 m/s ¶ qui se déplace en sens contraire de l’axe ¶ immobile`, 2, 'Le coefficient de $t$ est négatif.'),
    Q(T`Un point situé à 0,5 m de l’axe tourne à 4 rad/s. Sa vitesse est :`, T`8 m/s ¶ 2 m/s ¶ 0,125 m/s ¶ 4,5 m/s`, 1, T`$v = R\omega = 0{,}5 \times 4 = 2$ m/s.`),
  ],
  controles: [
    ['vitesse angulaire de la Terre', () => [(2 * Math.PI) / 86400, 7.27e-5, 0.01e-5]],
    ['équateur', () => [(2 * Math.PI * 6400) / 24, 1676, 1]],
    ['Dakar', () => [(2 * Math.PI * 6190) / 24, 1621, 1]],
    ['distance de Dakar à l’axe', () => [6400 * Math.cos((14.7 * Math.PI) / 180), 6190, 5]],
    ['rencontre de la figure', () => [100 / 25, 4, 1e-9]],
  ],
});
