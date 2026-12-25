// Exercices de sciences physiques des sujets blancs n° 3 à 5 du BAC S1 et S2 :
// deux exercices de chimie et trois de physique par sujet, 4 points chacun.
import { bac, md, nombre, ouverte, S1S2 } from './commun.js';
import { figure, graphe } from './figures.js';

const { exp, log10, PI, SQRT2 } = Math;
const pc = bac('pc', S1S2);

/** Dosage d'un acide faible par une base forte : volume versé en fonction du pH (bilan de charge). */
const volumeSoude = (pH, { ca, va, cb, pKa }) => {
  const h = 10 ** -pH;
  const ecart = h - 1e-14 / h;
  return (va * (ca / (1 + 10 ** (pKa - pH)) - ecart)) / (cb + ecart);
};
const VINAIGRE = { ca: 0.102, va: 20, cb: 0.1, pKa: 4.8 };
const COURBE_VINAIGRE = Array.from({ length: 400 }, (_, i) => 2.8 + i * 0.025)
  .map((pH) => [volumeSoude(pH, VINAIGRE), pH]).filter(([v]) => v >= 0 && v <= 30);

/** Intensité efficace (mA) du circuit RLC série étudié : 5 V, 100 Ω, 0,50 H, 2,0 µF. */
const intensiteRLC = (f) => 5000 / Math.hypot(100, 2 * PI * f * 0.5 - 1 / (2 * PI * f * 2e-6));

const fleche = (x1, y1, x2, y2) => ['l', x1, y1, x2, y2, 'fleche'];

export const BAC_PC_SUJETS = [
  // ---------- Sujet n° 3 ----------
  pc('alcool-inconnu', 'Identifier un alcool', ['C1'], {
    duree: 45,
    statement: md`Le flacon d’un alcool saturé $A$, à chaîne ouverte et ne portant qu’un groupe hydroxyle, a perdu son étiquette. L’analyse montre qu’il contient 64,9 % de carbone en masse.

Masses molaires : $C = 12$ ; $H = 1$ ; $O = 16$ g/mol.`,
    questions: [
      nombre('1', 0.75, md`La formule brute de $A$ est de la forme $C_nH_{2n+2}O$. Déterminer $n$.`, [4, null, 0, 'n'],
        md`$M = 14n + 18$ et $\dfrac{12n}{14n + 18} = 0{,}649$, d’où $n \approx 4$. La formule brute est $C_4H_{10}O$ ($M = 74$ g/mol).`),
      ouverte('2', 1, md`Écrire les formules semi-développées des quatre alcools possibles. Donner leur nom et leur classe.`,
        md`| Formule | Nom | Classe |
|---|---|---|
| $CH_3-CH_2-CH_2-CH_2OH$ | butan-1-ol | primaire |
| $CH_3-CH(CH_3)-CH_2OH$ | 2-méthylpropan-1-ol | primaire |
| $CH_3-CHOH-CH_2-CH_3$ | butan-2-ol | secondaire |
| $(CH_3)_3C-OH$ | 2-méthylpropan-2-ol | tertiaire |`),
      ouverte('3', 0.75, md`On oxyde $A$ par une solution de permanganate de potassium en milieu acide, en défaut. Le produit $B$ donne un précipité jaune avec la 2,4-DNPH et ne réagit pas avec la liqueur de Fehling. En déduire la fonction de $B$, puis les noms de $B$ et de $A$.`,
        md`Le test à la 2,4-DNPH montre un groupe carbonyle ; le test négatif à la liqueur de Fehling élimine l’aldéhyde. $B$ est une **cétone** : la butanone $CH_3-CO-CH_2-CH_3$. $A$ est donc l’alcool secondaire : le **butan-2-ol**.`),
      ouverte('4', 0.5, md`La molécule $A$ est-elle chirale ? Justifier.`,
        md`Oui. Le carbone 2 est asymétrique : il porte quatre groupes différents, $H$, $OH$, $CH_3$ et $C_2H_5$. $A$ existe sous la forme de deux énantiomères.`),
      nombre('5', 1, md`Écrire l’équation-bilan de l’oxydation de $A$ par les ions permanganate, puis calculer le volume de solution de permanganate de potassium à 0,20 mol/L nécessaire pour oxyder 3,7 g de $A$.`, [100, 'mL'],
        md`$5\,C_4H_{10}O + 2\,MnO_4^- + 6\,H_3O^+ \longrightarrow 5\,C_4H_8O + 2\,Mn^{2+} + 14\,H_2O$

$n(A) = \dfrac{3{,}7}{74} = 0{,}050$ mol, donc $n(MnO_4^-) = \dfrac25 \times 0{,}050 = 0{,}020$ mol et $V = \dfrac{0{,}020}{0{,}20} = 0{,}10$ L $= 100$ mL.`),
    ],
  }),

  pc('dosage-detartrant', 'Contrôle d’un détartrant', ['C5', 'C6'], {
    duree: 45,
    statement: md`Un détartrant pour évier est une solution $S_0$ d’acide chlorhydrique. On la dilue 100 fois pour obtenir une solution $S$. On dose $V_A = 20{,}0$ mL de $S$ par une solution d’hydroxyde de sodium de concentration $C_B = 0{,}050$ mol/L et on relève le pH à 25 °C.

| $V_B$ (mL) | 0 | 4 | 8 | 12 | 14 | 15 | 16 | 17 | 18 | 20 | 24 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| pH | 1,4 | 1,6 | 1,8 | 2,2 | 2,5 | 2,8 | 7,0 | 11,1 | 11,4 | 11,7 | 12,0 |

Masse molaire du chlorure d’hydrogène : 36,5 g/mol.`,
    questions: [
      ouverte('1', 0.5, md`Écrire l’équation-bilan de la réaction de dosage. Quelles sont ses caractéristiques ?`,
        md`$H_3O^+ + HO^- \longrightarrow 2\,H_2O$. Elle est totale, rapide et exothermique.`),
      ouverte('2', 1, md`Tracer la courbe $pH = f(V_B)$ (1 cm pour 2 mL ; 1 cm pour 1 unité de pH).`,
        md`La courbe présente un saut de pH très important autour de $V_B = 16$ mL.`,
        { figureCorrige: graphe('Courbe de dosage d’un acide fort par une base forte : le pH monte lentement de 1,4 à 2,8, saute autour de 16 mL, puis tend vers 12', {
          x: { min: 0, max: 24, pas: 2, nom: 'volume de soude (mL)' }, y: { min: 0, max: 14, pas: 2, nom: 'pH' }, h: 320,
          series: [
            { pts: Array.from({ length: 241 }, (_, i) => i / 10).map((v) => { const c = (0.04 * 20 - 0.05 * v) / (20 + v); return [v, Math.abs(c) < 1e-9 ? 7 : c > 0 ? -log10(c) : 14 + log10(-c)]; }), style: 'a' },
            { pts: [[0, 1.4], [4, 1.6], [8, 1.8], [12, 2.2], [14, 2.5], [15, 2.8], [17, 11.1], [18, 11.4], [20, 11.7], [24, 12]], nuage: true, style: 'a' },
          ],
          reperes: [{ x: 16, y: 7 }], points: [{ x: 16, y: 7, nom: 'E' }],
        }) }),
      nombre('3', 0.75, md`Donner les coordonnées du point d’équivalence $E$ et en déduire la concentration $C_A$ de la solution $S$.`, [0.04, 'mol/L', 0, 'Concentration'],
        md`$E(16\ \text{mL}\,;\,7{,}0)$ : pour un acide fort et une base forte, le pH à l’équivalence est égal à 7 à 25 °C.

$C_AV_A = C_BV_{BE}$ donne $C_A = \dfrac{0{,}050 \times 16}{20{,}0} = 0{,}040$ mol/L.`),
      ouverte('4', 0.5, md`Montrer que la valeur initiale du pH confirme que l’acide chlorhydrique est un acide fort.`,
        md`$-\log C_A = -\log 0{,}040 \approx 1{,}4$ : c’est le pH mesuré pour $V_B = 0$. L’acide est donc totalement ionisé dans l’eau : c’est un acide **fort**.`),
      nombre('5', 0.75, md`Calculer la concentration $C_0$ du détartrant, puis la masse de chlorure d’hydrogène dissoute dans un litre de détartrant.`, [146, 'g', 0, 'Masse'],
        md`$C_0 = 100\,C_A = 4{,}0$ mol/L, et $m = 4{,}0 \times 1 \times 36{,}5 = 146$ g.`),
      ouverte('6', 0.5, md`On veut préparer 500 mL de solution $S$. Quel volume de $S_0$ faut-il prélever, avec quelle verrerie ? Citer une précaution à prendre.`,
        md`Il faut prélever $\dfrac{500}{100} = 5{,}0$ mL avec une **pipette jaugée**, les verser dans une **fiole jaugée** de 500 mL contenant déjà de l’eau, puis compléter jusqu’au trait de jauge. Le détartrant est corrosif : on porte des gants et des lunettes, et on verse l’acide dans l’eau.`),
    ],
  }),

  pc('plan-incline-caisse', 'Charger un camion', ['P1', 'P2'], {
    duree: 45,
    statement: md`Un treuil hisse une caisse de masse $m = 50$ kg sur une rampe rectiligne inclinée de $\alpha = 20°$ sur l’horizontale. Le câble, parallèle à la rampe, exerce une force constante $\vec F$. Les frottements équivalent à une force constante $\vec f$, opposée au mouvement, d’intensité $f = 100$ N. La caisse part du repos en $A$ ; après un parcours $AB = 1{,}5$ m, sa vitesse vaut $1{,}2$ m/s. On prend $g = 9{,}8$ m/s².`,
    questions: [
      nombre('1', 0.75, md`Quelle est la nature du mouvement entre $A$ et $B$ ? Calculer l’accélération de la caisse.`, [0.48, 'm/s²'],
        md`Les forces sont constantes : l’accélération est constante et le mouvement est **rectiligne uniformément accéléré**.

$v_B^2 - v_A^2 = 2a \cdot AB$, donc $a = \dfrac{1{,}2^2}{2 \times 1{,}5} = 0{,}48$ m/s².`),
      ouverte('2', 0.75, md`Faire le bilan des forces qui s’exercent sur la caisse et les représenter.`,
        md`Le poids $\vec P$, la réaction normale $\vec R$ de la rampe, la force de frottement $\vec f$, dirigée vers le bas de la rampe, et la force $\vec F$ du câble, dirigée vers le haut de la rampe. (Le schéma n’est pas à l’échelle.)`,
        { figureCorrige: figure('Caisse sur une rampe inclinée avec quatre flèches : poids vertical vers le bas, réaction perpendiculaire à la rampe, force du câble vers le haut de la rampe, frottement vers le bas de la rampe', 420, 250, [
          ['z', [[30, 215], [400, 215], [400, 80.3]], 'plein-gris'], ['l', 30, 215, 400, 80.3, 'trait'], ['l', 30, 215, 400, 215, 'fin'],
          ['z', [[182.4, 159.5], [229.4, 142.4], [217.1, 108.6], [170.1, 125.7]], 'zone-c'],
          fleche(200, 134, 200, 232), ['t', 208, 230, 'P', 'start', 'fort'], fleche(200, 134, 168.5, 47.5), ['t', 146, 46, 'R', 'start', 'fort'],
          fleche(200, 134, 303, 96.5), ['t', 306, 92, 'F', 'start', 'fort'], fleche(200, 134, 143.6, 154.5), ['t', 128, 150, 'f', 'start', 'fort'],
          ['t', 82, 210, 'α', 'middle', 'fort'],
        ]) }),
      nombre('3', 1, md`En appliquant le théorème du centre d’inertie, calculer l’intensité de $\vec F$ (arrondie à l’unité).`, [292, 'N', 0.6],
        md`$\vec P + \vec R + \vec f + \vec F = m\vec a$. En projection sur la rampe, orientée vers le haut : $F - f - mg\sin\alpha = ma$.

$F = m(a + g\sin\alpha) + f = 50 \times (0{,}48 + 9{,}8 \times \sin 20°) + 100 \approx 292$ N.`),
      nombre('4', 0.75, md`En $B$, le câble se casse. Quelle distance la caisse parcourt-elle encore vers le haut avant de s’arrêter (en cm, arrondie à l’unité) ?`, [13, 'cm', 0.6],
        md`$F = 0$ : $a' = -\left(g\sin\alpha + \dfrac fm\right) = -(3{,}35 + 2{,}0) = -5{,}35$ m/s².

$0 - v_B^2 = 2a'd$, donc $d = \dfrac{1{,}2^2}{2 \times 5{,}35} \approx 0{,}13$ m $= 13$ cm.`),
      nombre('5', 0.75, md`La caisse redescend ensuite. Avec quelle vitesse repasse-t-elle en $A$ (arrondie au dixième) ?`, [2.1, 'm/s', 0.06],
        md`Les frottements sont maintenant dirigés vers le haut : $a'' = g\sin\alpha - \dfrac fm = 3{,}35 - 2{,}0 = 1{,}35$ m/s².

Distance parcourue : $1{,}5 + 0{,}13 = 1{,}63$ m. $v_A = \sqrt{2 \times 1{,}35 \times 1{,}63} \approx 2{,}1$ m/s. Il ne faut jamais rester derrière une charge que l’on hisse.`),
    ],
  }),

  pc('resonance-rlc', 'Résonance d’un circuit RLC', ['P10'], {
    duree: 45,
    statement: md`Un générateur basse fréquence applique une tension sinusoïdale de valeur efficace $U = 5{,}0$ V à un circuit série formé d’une résistance $R = 100\ \Omega$, d’une bobine d’inductance $L = 0{,}50$ H et de résistance négligeable, et d’un condensateur de capacité $C = 2{,}0\ \mu F$. On fait varier la fréquence $f$ et on relève l’intensité efficace $I$. La droite en pointillés correspond à $I = \dfrac{I_0}{\sqrt2}$, où $I_0$ est l’intensité maximale.`,
    figure: graphe('Courbe de résonance : l’intensité efficace passe par un maximum de 50 mA vers 159 Hz et vaut 35 mA à 144 Hz et à 176 Hz', {
      x: { min: 100, max: 220, pas: 10, nom: 'f (Hz)' }, y: { min: 0, max: 60, pas: 10, nom: 'I (mA)' },
      series: [{ f: intensiteRLC, style: 'a' }], reperes: [{ y: 50 / SQRT2, nom: 'I₀/√2' }],
    }),
    questions: [
      nombre('1', 0.75, md`Calculer la fréquence propre $f_0$ du circuit et comparer avec le document.`, [159, 'Hz', 0.6],
        md`$f_0 = \dfrac{1}{2\pi\sqrt{LC}} = \dfrac{1}{2\pi\sqrt{0{,}50 \times 2{,}0 \times 10^{-6}}} \approx 159$ Hz. C’est la fréquence du maximum de la courbe : à la **résonance d’intensité**, $f = f_0$.`),
      nombre('2', 1, md`Pour $f = 200$ Hz, calculer l’impédance $Z$ du circuit (en ohms, arrondie à l’unité), puis l’intensité efficace.`, [251, 'Ω', 1, 'Z'],
        md`$L\omega = 0{,}50 \times 400\pi \approx 628\ \Omega$ et $\dfrac{1}{C\omega} \approx 398\ \Omega$.

$Z = \sqrt{R^2 + \left(L\omega - \dfrac{1}{C\omega}\right)^2} = \sqrt{100^2 + 230^2} \approx 251\ \Omega$, donc $I = \dfrac UZ \approx 20$ mA, comme sur la courbe.`),
      ouverte('3', 0.75, md`Pour cette fréquence, calculer la phase $\varphi$ de la tension $u$ par rapport à l’intensité $i$. Laquelle est en avance ?`,
        md`$\tan\varphi = \dfrac{L\omega - \frac{1}{C\omega}}{R} \approx 2{,}30$, donc $\varphi \approx 66{,}5°$ (1,16 rad). $\varphi > 0$ : la **tension est en avance** sur l’intensité. Le circuit est inductif.`),
      nombre('4', 1, md`À la résonance, calculer la tension efficace $U_C$ aux bornes du condensateur. Comparer à $U$ et conclure.`, [25, 'V', 0.1, 'Tension'],
        md`À la résonance, $Z = R$ et $I_0 = \dfrac UR = 50$ mA. $U_C = \dfrac{I_0}{C\omega_0} = \dfrac{0{,}050}{2{,}0 \times 10^{-6} \times 1\,000} = 25$ V.

$U_C = 5\,U$ : il y a **surtension**. Le condensateur doit être choisi pour supporter cette tension.`),
      nombre('5', 0.5, md`Lire sur le document les limites de la bande passante et en déduire le facteur de qualité $Q$.`, [5, null, 0.4, 'Q'],
        md`On lit $f_1 \approx 144$ Hz et $f_2 \approx 176$ Hz : $\Delta f \approx 32$ Hz et $Q = \dfrac{f_0}{\Delta f} \approx 5$. On retrouve le rapport $\dfrac{U_C}{U}$.`),
    ],
  }),

  pc('cellule-photoelectrique', 'Cellule photoélectrique au césium', ['P13'], {
    duree: 45,
    statement: md`La cathode d’une cellule photoélectrique est recouverte de césium, dont le travail d’extraction vaut $W_0 = 1{,}90$ eV. On l’éclaire avec une radiation de longueur d’onde $\lambda = 450$ nm.

Données : $h = 6{,}63 \times 10^{-34}$ J·s ; $c = 3{,}00 \times 10^8$ m/s ; $e = 1{,}60 \times 10^{-19}$ C ; masse de l’électron $m = 9{,}11 \times 10^{-31}$ kg ; $1$ eV $= 1{,}60 \times 10^{-19}$ J.`,
    questions: [
      nombre('1', 0.75, md`Définir la longueur d’onde seuil $\lambda_0$ et la calculer en nm (arrondie à l’unité). Y a-t-il effet photoélectrique ?`, [654, 'nm', 1, 'λ₀'],
        md`C’est la plus grande longueur d’onde capable d’extraire un électron du métal. $\lambda_0 = \dfrac{hc}{W_0} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{1{,}90 \times 1{,}60 \times 10^{-19}} \approx 6{,}54 \times 10^{-7}$ m $= 654$ nm.

$450$ nm $< 654$ nm : l’effet photoélectrique se produit.`),
      nombre('2', 0.75, md`Calculer l’énergie d’un photon incident, en eV (arrondie au centième).`, [2.76, 'eV', 0.006],
        md`$E = \dfrac{hc}{\lambda} = \dfrac{1{,}989 \times 10^{-25}}{450 \times 10^{-9}} = 4{,}42 \times 10^{-19}$ J $\approx 2{,}76$ eV.`),
      nombre('3', 0.5, md`En déduire l’énergie cinétique maximale des électrons émis et la valeur absolue du potentiel d’arrêt (arrondie au centième).`, [0.86, 'V', 0.006, '|U₀|'],
        md`$E_{c\,max} = E - W_0 = 2{,}76 - 1{,}90 = 0{,}86$ eV. Comme $e|U_0| = E_{c\,max}$, on a $|U_0| \approx 0{,}86$ V.`),
      nombre('4', 0.75, md`Calculer la vitesse maximale des électrons à la sortie de la cathode, en km/s (à 5 km/s près).`, [550, 'km/s', 6],
        md`$v = \sqrt{\dfrac{2E_{c\,max}}{m}} = \sqrt{\dfrac{2 \times 0{,}86 \times 1{,}60 \times 10^{-19}}{9{,}11 \times 10^{-31}}} \approx 5{,}5 \times 10^5$ m/s, soit environ $550$ km/s.`),
      nombre('5', 0.75, md`La cathode reçoit une puissance lumineuse de $2{,}0$ mW et l’intensité de saturation est de $7{,}2\ \mu A$. Calculer le rendement quantique, en pourcentage (arrondi au dixième).`, [1, '%', 0.06],
        md`Photons reçus par seconde : $\dfrac{2{,}0 \times 10^{-3}}{4{,}42 \times 10^{-19}} \approx 4{,}5 \times 10^{15}$. Électrons émis par seconde : $\dfrac{7{,}2 \times 10^{-6}}{1{,}60 \times 10^{-19}} = 4{,}5 \times 10^{13}$.

Rendement : $\dfrac{4{,}5 \times 10^{13}}{4{,}5 \times 10^{15}} = 1{,}0$ %.`),
      ouverte('6', 0.5, md`On double la puissance de la lampe sans changer sa longueur d’onde. Que deviennent l’intensité de saturation et le potentiel d’arrêt ?`,
        md`Il arrive deux fois plus de photons par seconde : l’intensité de saturation **double**. Chaque photon garde la même énergie : le potentiel d’arrêt **ne change pas**.`),
    ],
  }),

  // ---------- Sujet n° 4 ----------
  pc('savon-arachide', 'Du savon avec l’huile d’arachide', ['C3'], {
    duree: 45,
    statement: md`Une coopérative de femmes de Kaolack fabrique du savon à partir d’huile d’arachide. On admet que l’huile est constituée d’oléine, le triester du glycérol $CH_2OH-CHOH-CH_2OH$ et de l’acide oléique $C_{17}H_{33}-COOH$.

Masses molaires : oléine 884 g/mol ; oléate de sodium 304 g/mol ; hydroxyde de sodium 40 g/mol.`,
    questions: [
      ouverte('1', 0.75, md`Écrire la formule semi-développée de l’oléine.`,
        md`Les trois fonctions alcool du glycérol sont estérifiées :

$C_{17}H_{33}-COO-CH_2$

$C_{17}H_{33}-COO-CH$

$C_{17}H_{33}-COO-CH_2$

Les trois carbones de droite sont liés entre eux : c’est la chaîne du glycérol.`),
      ouverte('2', 0.75, md`On chauffe l’huile avec une solution concentrée d’hydroxyde de sodium. Nommer cette réaction, donner ses caractéristiques et écrire son équation-bilan.`,
        md`C’est une **saponification** : lente à froid, accélérée par le chauffage, et **totale**.

$(C_{17}H_{33}COO)_3C_3H_5 + 3\,(Na^+ + HO^-) \longrightarrow 3\,(C_{17}H_{33}COO^- + Na^+) + C_3H_5(OH)_3$

On obtient l’oléate de sodium, qui est le savon, et le glycérol.`),
      nombre('3', 1, md`La coopérative utilise 4,42 kg d’huile. Le rendement est de 80 %. Calculer la masse de savon obtenue, en kg (arrondie au centième).`, [3.65, 'kg', 0.006],
        md`$n(\text{oléine}) = \dfrac{4\,420}{884} = 5{,}00$ mol, donc au plus $15{,}0$ mol de savon.

$m = 0{,}80 \times 15{,}0 \times 304 = 3\,648$ g $\approx 3{,}65$ kg.`),
      nombre('4', 0.75, md`Calculer la masse minimale d’hydroxyde de sodium nécessaire. Pourquoi ne faut-il pas en mettre trop ?`, [600, 'g'],
        md`Il faut trois moles de soude par mole d’oléine : $m = 3 \times 5{,}00 \times 40 = 600$ g.

La soude est corrosive : un excès resterait dans le savon et irriterait la peau.`),
      ouverte('5', 0.75, md`On verse ensuite le mélange dans de l’eau très salée. Pourquoi ? Pourquoi le savon lave-t-il mal avec l’eau de mer ?`,
        md`Le savon est très peu soluble dans l’eau salée : il précipite et on le récupère par filtration. C’est le **relargage**.

Dans l’eau de mer, le savon précipite aussi, à cause du sel et des ions calcium et magnésium : il mousse peu et lave mal.`),
    ],
  }),

  pc('acide-lactique', 'L’acide du lait caillé', ['C7'], {
    duree: 45,
    statement: md`L’acide lactique $CH_3-CHOH-COOH$ se forme quand le lait caille. On le notera $AH$. Une solution aqueuse $S$ d’acide lactique de concentration $C = 1{,}0 \times 10^{-2}$ mol/L a un pH égal à 2,97 à 25 °C ($K_e = 10^{-14}$).`,
    questions: [
      ouverte('1', 0.5, md`Montrer que l’acide lactique est un acide faible. Écrire l’équation de sa réaction avec l’eau.`,
        md`Un acide fort donnerait $pH = -\log C = 2$. Or $2{,}97 > 2$ : l’acide n’est que partiellement ionisé, il est **faible**.

$AH + H_2O \rightleftharpoons A^- + H_3O^+$`),
      ouverte('2', 1.25, md`Faire l’inventaire des espèces chimiques présentes dans $S$ (en dehors de l’eau) et calculer leurs concentrations.`,
        md`$[H_3O^+] = 10^{-2{,}97} \approx 1{,}07 \times 10^{-3}$ mol/L ; $[HO^-] = \dfrac{10^{-14}}{1{,}07 \times 10^{-3}} \approx 9{,}3 \times 10^{-12}$ mol/L.

Électroneutralité : $[A^-] = [H_3O^+] - [HO^-] \approx 1{,}07 \times 10^{-3}$ mol/L.

Conservation de la matière : $[AH] = C - [A^-] \approx 8{,}93 \times 10^{-3}$ mol/L.`),
      nombre('3', 0.75, md`Calculer le $pK_a$ du couple acide lactique / ion lactate (arrondi au dixième).`, [3.9, null, 0.05, 'pKa'],
        md`$pK_a = pH - \log\dfrac{[A^-]}{[AH]} = 2{,}97 - \log\dfrac{1{,}07 \times 10^{-3}}{8{,}93 \times 10^{-3}} \approx 2{,}97 + 0{,}92 \approx 3{,}9$.`),
      nombre('4', 0.5, md`Calculer le coefficient d’ionisation de l’acide dans $S$, en pourcentage (arrondi au dixième).`, [10.7, '%', 0.06],
        md`$\alpha = \dfrac{[A^-]}{C} = \dfrac{1{,}07 \times 10^{-3}}{1{,}0 \times 10^{-2}} \approx 10{,}7$ %.`),
      nombre('5', 1, md`On dilue $S$ dix fois : le pH devient 3,52. Calculer le nouveau coefficient d’ionisation (en %, arrondi à l’unité) et conclure sur l’effet de la dilution.`, [30, '%', 0.6],
        md`$C' = 1{,}0 \times 10^{-3}$ mol/L et $[H_3O^+] = 10^{-3{,}52} \approx 3{,}0 \times 10^{-4}$ mol/L, donc $\alpha' \approx 30$ %.

La dilution **augmente l’ionisation** d’un acide faible. La solution diluée est pourtant moins acide : son pH a augmenté.`),
    ],
  }),

  pc('cyclotron-protons', 'Un cyclotron pour l’hôpital', ['P6'], {
    duree: 45,
    statement: md`Un cyclotron accélère des protons destinés à la fabrication de produits pour l’imagerie médicale. Dans les deux demi-cylindres creux, les « dés », règne un champ magnétique uniforme $\vec B$ perpendiculaire à la figure, d’intensité $B = 1{,}0$ T. Entre les dés, une tension alternative $U = 40$ kV accélère les protons à chaque passage. Les protons partent du centre $O$ avec une vitesse négligeable et sortent quand le rayon de leur trajectoire vaut $R = 0{,}50$ m.

Données : $e = 1{,}60 \times 10^{-19}$ C ; $m = 1{,}67 \times 10^{-27}$ kg. Le poids est négligeable.`,
    figure: figure('Cyclotron vu de dessus : deux demi-disques séparés par un espace étroit, et la trajectoire du proton faite de demi-cercles de plus en plus grands', 380, 270, [
      ['d', 'M178 25 A110 110 0 0 0 178 245 z', 'zone-a'], ['d', 'M202 25 A110 110 0 0 1 202 245 z', 'zone-a'],
      ['d', 'M202 135 A20 20 0 0 1 202 175 M202 175 L178 175 A34 34 0 0 1 178 107 L202 107 A46 46 0 0 1 202 199 L178 199 A57 57 0 0 1 178 85 L202 85 A67 67 0 0 1 202 219 L178 219 A77 77 0 0 1 178 65 L202 65', 'b'],
      ['l', 202, 65, 262, 65, 'fleche'], ['t', 252, 58, 'v', 'middle', 'fort'], ['c', 190, 135, 3, 'plein'], ['t', 184, 130, 'O', 'end', 'fort'],
      ['t', 60, 50, 'dé 1', 'middle', 'petit'], ['t', 318, 235, 'dé 2', 'middle', 'petit'], ['c', 340, 40, 8, 'trait'], ['c', 340, 40, 2, 'plein'], ['t', 354, 45, 'B', 'start', 'fort'],
      ['t', 190, 18, 'U', 'middle', 'fort'],
    ]),
    questions: [
      ouverte('1', 1, md`Montrer que, dans un dé, le mouvement d’un proton est circulaire uniforme. Exprimer son rayon $r$ en fonction de $m$, $v$, $e$ et $B$.`,
        md`La force magnétique $\vec F = e\,\vec v \wedge \vec B$ est perpendiculaire à $\vec v$ : elle ne travaille pas, donc la vitesse est constante.

$\vec F = m\vec a$ : l’accélération est centripète et $evB = \dfrac{mv^2}{r}$. Le rayon $r = \dfrac{mv}{eB}$ est constant : le mouvement est **circulaire uniforme**.`),
      nombre('2', 0.75, md`Montrer que la durée d’un demi-tour ne dépend pas de la vitesse. En déduire la fréquence de la tension alternative, en MHz (arrondie au dixième).`, [15.2, 'MHz', 0.06],
        md`$t = \dfrac{\pi r}{v} = \dfrac{\pi m}{eB}$ : ni $v$ ni $r$ n’interviennent.

La tension doit changer de signe à chaque demi-tour : $f = \dfrac{1}{2t} = \dfrac{eB}{2\pi m} \approx 1{,}52 \times 10^7$ Hz $= 15{,}2$ MHz.`),
      nombre('3', 1, md`Calculer la vitesse des protons à la sortie, puis leur énergie cinétique en MeV (à l’unité).`, [12, 'MeV', 0.1, 'Énergie'],
        md`$v = \dfrac{eBR}{m} = \dfrac{1{,}60 \times 10^{-19} \times 1{,}0 \times 0{,}50}{1{,}67 \times 10^{-27}} \approx 4{,}8 \times 10^7$ m/s.

$E_c = \dfrac12 mv^2 \approx 1{,}92 \times 10^{-12}$ J $\approx 12$ MeV.`),
      nombre('4', 0.5, md`Quelle énergie, en keV, un proton gagne-t-il à chaque passage entre les dés ?`, [40, 'keV'],
        md`D’après le théorème de l’énergie cinétique, $\Delta E_c = eU = 40$ keV.`),
      nombre('5', 0.75, md`Combien de tours le proton fait-il environ avant de sortir ?`, [150, 'tours', 1],
        md`Il y a deux passages par tour, soit $80$ keV par tour. Nombre de tours : $\dfrac{12 \times 10^6}{80 \times 10^3} \approx 150$.`),
    ],
  }),

  pc('bobine-rl', 'Établissement du courant dans une bobine', ['P8'], {
    duree: 45,
    statement: md`On branche en série un générateur de tension constante $E = 12$ V, un conducteur ohmique de résistance $R = 50\ \Omega$ et une bobine d’inductance $L$ et de résistance $r$. On ferme l’interrupteur à $t = 0$. Un ordinateur enregistre l’intensité $i(t)$ ; la tangente à l’origine est tracée.`,
    figure: graphe('Intensité dans la bobine : elle croît de 0 vers 0,20 A ; la tangente à l’origine coupe l’asymptote à 5 ms', {
      x: { min: 0, max: 30, pas: 5, nom: 't (ms)' }, y: { min: 0, max: 0.25, pas: 0.05, nom: 'i (A)' },
      series: [{ f: (t) => 0.2 * (1 - exp(-t / 5)), style: 'a' }, { f: (t) => 0.04 * t, de: 0, a: 5.6, style: 'b' }], reperes: [{ y: 0.2 }],
    }),
    questions: [
      ouverte('1', 0.75, md`Établir l’équation différentielle vérifiée par $i(t)$.`,
        md`Loi des mailles : $E = u_R + u_{bobine} = Ri + ri + L\dfrac{di}{dt}$, soit $L\dfrac{di}{dt} + (R + r)\,i = E$.`),
      ouverte('2', 0.75, md`Vérifier que $i(t) = I_0\left(1 - e^{-t/\tau}\right)$ est solution, avec $I_0 = \dfrac{E}{R + r}$ et $\tau = \dfrac{L}{R + r}$.`,
        md`$L\dfrac{di}{dt} = \dfrac{LI_0}{\tau}e^{-t/\tau} = (R + r)I_0\,e^{-t/\tau}$. La somme avec $(R + r)\,i$ vaut $(R + r)I_0 = E$. De plus $i(0) = 0$ : la bobine s’oppose à la variation brusque du courant.`),
      nombre('3', 0.75, md`Lire $I_0$ sur le document et en déduire $r$.`, [10, 'Ω', 0, 'r'],
        md`$I_0 = 0{,}20$ A, donc $R + r = \dfrac{12}{0{,}20} = 60\ \Omega$ et $r = 10\ \Omega$.`),
      nombre('4', 0.75, md`Lire la constante de temps $\tau$ et en déduire $L$.`, [0.3, 'H', 0, 'L'],
        md`La tangente à l’origine coupe l’asymptote $i = I_0$ à $\tau = 5$ ms. $L = \tau(R + r) = 5 \times 10^{-3} \times 60 = 0{,}30$ H.`),
      nombre('5', 0.5, md`Calculer l’énergie emmagasinée par la bobine en régime permanent, en mJ.`, [6, 'mJ'],
        md`$\mathcal E = \dfrac12 LI_0^2 = 0{,}5 \times 0{,}30 \times 0{,}20^2 = 6{,}0 \times 10^{-3}$ J $= 6{,}0$ mJ.`),
      ouverte('6', 0.5, md`Quand on ouvre l’interrupteur, une étincelle apparaît entre ses bornes. Expliquer, et proposer une protection.`,
        md`Le courant s’annule très vite : $L\left|\dfrac{di}{dt}\right|$ devient très grand et la bobine crée une forte tension aux bornes de l’interrupteur. On branche une **diode** en dérivation sur la bobine : le courant s’y annule progressivement.`),
    ],
  }),

  pc('fentes-young', 'Mesurer la longueur d’onde d’un laser', ['P12'], {
    duree: 45,
    statement: md`La lumière d’un laser rouge éclaire deux fentes fines et parallèles $S_1$ et $S_2$, distantes de $a = 0{,}40$ mm. On observe des franges sur un écran placé à $D = 2{,}00$ m des fentes. On admet que la différence de marche au point $M$ d’abscisse $x$ est $\delta = \dfrac{ax}{D}$.`,
    figure: figure('Laser éclairant deux fentes S1 et S2 distantes de a ; sur l’écran à la distance D, un point M à la hauteur x au-dessus du centre O', 440, 220, [
      ['r', 14, 96, 62, 28, 'zone-d'], ['t', 45, 115, 'laser', 'middle', 'petit'], fleche(78, 110, 134, 110),
      ['l', 142, 30, 142, 88, 'trait'], ['l', 142, 96, 142, 124, 'trait'], ['l', 142, 132, 142, 190, 'trait'], ['t', 134, 86, 'S₁', 'end', 'fort'], ['t', 134, 146, 'S₂', 'end', 'fort'],
      ['l', 142, 92, 390, 62, 'b'], ['l', 142, 128, 390, 62, 'b'], ['l', 142, 110, 390, 110, 'tiret'], ['l', 390, 25, 390, 195, 'trait'],
      ['c', 390, 62, 3, 'plein'], ['t', 398, 58, 'M', 'start', 'fort'], ['t', 398, 114, 'O', 'start', 'fort'], ['l', 382, 106, 382, 66, 'fin'], ['t', 376, 92, 'x', 'end', 'fort'],
      ['l', 142, 206, 390, 206, 'fin'], ['t', 266, 201, 'D', 'middle', 'fort'], ['l', 158, 92, 158, 128, 'fin'], ['t', 164, 106, 'a', 'start', 'fort'], ['t', 398, 40, 'écran', 'start', 'petit'],
    ]),
    questions: [
      ouverte('1', 0.5, md`Pourquoi observe-t-on des franges ? Pourquoi dit-on que les deux sources $S_1$ et $S_2$ sont cohérentes ?`,
        md`Les ondes issues des deux fentes se superposent et **interfèrent** dans la zone commune aux deux faisceaux. Les deux sources sont éclairées par le même laser : elles ont la même fréquence et un déphasage constant.`),
      ouverte('2', 1, md`Donner la condition pour qu’une frange soit brillante. En déduire l’abscisse des franges brillantes et l’expression de l’interfrange $i$.`,
        md`Une frange est brillante si $\delta = k\lambda$, avec $k \in \mathbb Z$. Donc $x_k = k\dfrac{\lambda D}{a}$.

L’interfrange est la distance entre deux franges brillantes voisines : $i = x_{k+1} - x_k = \dfrac{\lambda D}{a}$.`),
      nombre('3', 0.75, md`La distance entre les milieux des franges brillantes d’ordre $-5$ et $+5$ est de 31,6 mm. Calculer la longueur d’onde du laser, en nm.`, [632, 'nm', 1],
        md`Il y a 10 interfranges : $i = 3{,}16$ mm. $\lambda = \dfrac{ai}{D} = \dfrac{0{,}40 \times 10^{-3} \times 3{,}16 \times 10^{-3}}{2{,}00} = 6{,}32 \times 10^{-7}$ m $= 632$ nm.`),
      ouverte('4', 0.75, md`Le point $M$ d’abscisse $x = 7{,}9$ mm est-il sur une frange brillante ou sur une frange sombre ?`,
        md`$\dfrac xi = \dfrac{7{,}9}{3{,}16} = 2{,}5$, donc $\delta = 2{,}5\,\lambda$ : c’est un nombre impair de demi-longueurs d’onde. Le point $M$ est au milieu d’une **frange sombre**.`),
      nombre('5', 0.5, md`On remplace le laser rouge par un laser vert de longueur d’onde 532 nm. Calculer le nouvel interfrange, en mm (arrondi au centième).`, [2.66, 'mm', 0.005],
        md`$i' = \dfrac{\lambda' D}{a} = \dfrac{532 \times 10^{-9} \times 2{,}00}{0{,}40 \times 10^{-3}} = 2{,}66 \times 10^{-3}$ m. Les franges sont plus serrées.`),
      ouverte('6', 0.5, md`Qu’observerait-on au centre $O$ et loin du centre avec une source de lumière blanche ?`,
        md`En $O$, $\delta = 0$ pour toutes les couleurs : la frange centrale est **blanche**. De part et d’autre, les franges sont irisées, car l’interfrange dépend de la couleur ; plus loin, tout se mélange en un blanc d’ordre supérieur.`),
    ],
  }),

  // ---------- Sujet n° 5 ----------
  pc('amine-composition', 'Une amine et son amide', ['C2', 'C3'], {
    duree: 45,
    statement: md`Une amine $A$, saturée et à chaîne carbonée ouverte, contient 19,2 % d’azote en masse.

Masses molaires : $C = 12$ ; $H = 1$ ; $N = 14$ ; $O = 16$ g/mol.`,
    questions: [
      nombre('1', 0.75, md`Calculer la masse molaire de $A$ (arrondie à l’unité) et montrer que sa formule brute est $C_4H_{11}N$.`, [73, 'g/mol', 0.5],
        md`La molécule contient un atome d’azote : $M = \dfrac{14}{0{,}192} \approx 73$ g/mol. La formule générale $C_nH_{2n+3}N$ donne $14n + 17 = 73$, donc $n = 4$ : $C_4H_{11}N$.`),
      ouverte('2', 0.75, md`Écrire les formules semi-développées et les noms des amines **secondaires** de formule $C_4H_{11}N$.`,
        md`- $CH_3-NH-CH_2-CH_2-CH_3$ : N-méthylpropan-1-amine ;
- $CH_3-NH-CH(CH_3)_2$ : N-méthylpropan-2-amine ;
- $CH_3-CH_2-NH-CH_2-CH_3$ : N-éthyléthanamine (diéthylamine).`),
      ouverte('3', 0.5, md`$A$ est en réalité une amine **primaire** dont la molécule est chirale. Donner sa formule et son nom.`,
        md`$CH_3-CH(NH_2)-CH_2-CH_3$ : la **butan-2-amine**. Son carbone 2 porte $H$, $NH_2$, $CH_3$ et $C_2H_5$.`),
      ouverte('4', 0.5, md`Une solution aqueuse de $A$ fait virer le bleu de bromothymol au bleu. Expliquer par une équation.`,
        md`$A$ est une **base** : l’azote porte un doublet non liant qui capte un proton de l’eau.

$C_4H_9NH_2 + H_2O \rightleftharpoons C_4H_9NH_3^+ + HO^-$. La solution contient des ions $HO^-$ : elle est basique.`),
      nombre('5', 1.5, md`On fait réagir 7,3 g de $A$, en solution dans l’éther, avec du chlorure d’éthanoyle $CH_3-COCl$ en quantité suffisante. L’amine joue aussi le rôle de base et capte le chlorure d’hydrogène formé. Écrire l’équation-bilan, nommer les produits et calculer la masse d’amide obtenue (arrondie au dixième).`, [5.75, 'g', 0.06, 'Masse'],
        md`$2\,C_4H_9NH_2 + CH_3-COCl \longrightarrow CH_3-CO-NH-C_4H_9 + (C_4H_9NH_3^+ + Cl^-)$

On obtient le **N-(butan-2-yl)éthanamide** et le chlorure de butan-2-ylammonium.

$n(A) = \dfrac{7{,}3}{73} = 0{,}10$ mol, donc $0{,}050$ mol d’amide, de masse molaire $115$ g/mol : $m = 0{,}050 \times 115 = 5{,}75$ g $\approx 5{,}8$ g.`),
    ],
  }),

  pc('vinaigre-tampon', 'Vinaigre et solution tampon', ['C8', 'C7'], {
    duree: 45,
    statement: md`Un vinaigre porte l’indication « 6° » : 100 mL de ce vinaigre contiennent environ 6 g d’acide éthanoïque. On le dilue 10 fois. On dose $V_A = 20{,}0$ mL de la solution diluée par une solution d’hydroxyde de sodium à $C_B = 0{,}10$ mol/L. L’équivalence $E$ est obtenue pour $V_{BE} = 20{,}4$ mL.

Masse molaire de l’acide éthanoïque : 60 g/mol.`,
    figure: graphe('Courbe de dosage du vinaigre dilué : pH initial 2,9 ; pH 4,8 à la demi-équivalence ; point E à 20,4 mL et pH 8,8', {
      x: { min: 0, max: 30, pas: 2, nom: 'volume de soude (mL)' }, y: { min: 0, max: 14, pas: 2, nom: 'pH' }, h: 310,
      series: [{ pts: COURBE_VINAIGRE, style: 'a' }], reperes: [{ x: 10.2, y: 4.8 }, { x: 20.4, y: 8.75 }],
      points: [{ x: 10.2, y: 4.8, nom: 'E½', dy: -9, dx: -8 }, { x: 20.4, y: 8.75, nom: 'E', dx: 9, dy: 4 }],
    }),
    questions: [
      ouverte('1', 0.5, md`Écrire l’équation-bilan de la réaction de dosage. Pourquoi le pH à l’équivalence est-il supérieur à 7 ?`,
        md`$CH_3COOH + HO^- \longrightarrow CH_3COO^- + H_2O$. À l’équivalence, il ne reste que l’ion éthanoate, qui est une **base faible**.`),
      nombre('2', 1, md`Calculer la concentration de la solution diluée, puis celle du vinaigre.`, [1.02, 'mol/L', 0, 'C₀'],
        md`$C_A = \dfrac{C_BV_{BE}}{V_A} = \dfrac{0{,}10 \times 20{,}4}{20{,}0} = 0{,}102$ mol/L. Pour le vinaigre, $C_0 = 10\,C_A = 1{,}02$ mol/L.`),
      nombre('3', 0.75, md`Calculer la masse d’acide éthanoïque contenue dans 100 mL de vinaigre (arrondie au dixième). L’étiquette est-elle correcte ?`, [6.1, 'g', 0.05],
        md`$m = 1{,}02 \times 0{,}100 \times 60 = 6{,}12$ g $\approx 6{,}1$ g. L’indication « 6° » est correcte.`),
      ouverte('4', 0.75, md`À l’aide du document, déterminer le $pK_a$ du couple $CH_3COOH/CH_3COO^-$. Quelles sont les propriétés de la solution obtenue à la demi-équivalence ?`,
        md`À la demi-équivalence ($V_B = 10{,}2$ mL), $[CH_3COOH] = [CH_3COO^-]$ et $pH = pK_a \approx 4{,}8$.

C’est une **solution tampon** : son pH varie très peu quand on ajoute un peu d’acide ou de base, ou quand on la dilue modérément.`),
      nombre('5', 1, md`On dispose de solutions d’acide éthanoïque et d’éthanoate de sodium, toutes deux à 0,10 mol/L. Quel volume de la solution d’éthanoate faut-il pour préparer 100 mL de solution tampon de pH 5,1 (arrondi à l’unité) ?`, [67, 'mL', 0.5],
        md`$\log\dfrac{[CH_3COO^-]}{[CH_3COOH]} = 5{,}1 - 4{,}8 = 0{,}3$, donc $\dfrac{V_{base}}{V_{acide}} = 10^{0{,}3} \approx 2$.

Avec $V_{acide} + V_{base} = 100$ mL : $V_{base} \approx 67$ mL d’éthanoate et $33$ mL d’acide.`),
    ],
  }),

  pc('barreau-laplace', 'Un barreau sur des rails', ['P5', 'P7', 'P8'], {
    duree: 45,
    statement: md`Un barreau de cuivre $MN$, de masse $m = 50$ g, est posé perpendiculairement à deux rails conducteurs horizontaux distants de $\ell = 10$ cm. L’ensemble est placé dans le champ magnétique uniforme d’un aimant, vertical, dirigé vers le haut, d’intensité $B = 0{,}50$ T. Un générateur fait circuler un courant $I = 4{,}0$ A de $M$ vers $N$. On néglige les frottements. $g = 9{,}8$ m/s².`,
    figure: figure('Vue de dessus : deux rails horizontaux reliés à un générateur, barreau MN perpendiculaire aux rails, courant de M (en haut) vers N (en bas), champ B sortant du plan', 420, 200, [
      ['l', 60, 50, 390, 50, 'trait'], ['l', 60, 150, 390, 150, 'trait'], ['l', 60, 50, 60, 84, 'trait'], ['l', 60, 116, 60, 150, 'trait'], ['c', 60, 100, 16, 'zone-c'], ['t', 60, 105, 'G', 'middle', 'fort'],
      ['r', 214, 40, 12, 120, 'zone-b'], ['t', 220, 32, 'M', 'middle', 'fort'], ['t', 220, 178, 'N', 'middle', 'fort'], fleche(242, 74, 242, 126), ['t', 250, 105, 'I', 'start', 'fort'],
      ['c', 340, 100, 9, 'trait'], ['c', 340, 100, 2.5, 'plein'], ['t', 356, 105, 'B', 'start', 'fort'],
      ['l', 130, 54, 130, 146, 'fin'], ['t', 124, 104, 'ℓ', 'end', 'fort'],
    ], 'Vue de dessus. Le point dans un cercle indique un vecteur dirigé vers l’observateur.'),
    questions: [
      ouverte('1', 0.75, md`Donner la direction et le sens de la force de Laplace $\vec F$ qui s’exerce sur le barreau. Indiquer la règle utilisée.`,
        md`$\vec F = I\,\overrightarrow{MN} \wedge \vec B$ est perpendiculaire au barreau et au champ : elle est **horizontale et parallèle aux rails**.

Le trièdre $(\overrightarrow{MN},\,\vec B,\,\vec F)$ est direct. Avec la règle des trois doigts de la main droite, on trouve une force dirigée vers la **gauche** de la figure, c’est-à-dire vers le générateur.`),
      nombre('2', 0.5, md`Calculer l’intensité de $\vec F$.`, [0.2, 'N'],
        md`$F = BI\ell = 0{,}50 \times 4{,}0 \times 0{,}10 = 0{,}20$ N.`),
      nombre('3', 0.5, md`En déduire l’accélération du barreau.`, [4, 'm/s²'],
        md`Le poids et la réaction des rails se compensent : $a = \dfrac Fm = \dfrac{0{,}20}{0{,}050} = 4{,}0$ m/s².`),
      nombre('4', 1, md`On incline les rails d’un angle $\alpha$ sur l’horizontale, le champ restant vertical, pour que le barreau reste en équilibre. Calculer $\alpha$ en degrés (arrondi à l’unité).`, [22, '°', 0.6],
        md`$\vec P + \vec R + \vec F = \vec 0$, avec $\vec F$ toujours horizontale. En projection sur les rails : $mg\sin\alpha = F\cos\alpha$.

$\tan\alpha = \dfrac{F}{mg} = \dfrac{0{,}20}{0{,}050 \times 9{,}8} \approx 0{,}41$, donc $\alpha \approx 22°$.`),
      nombre('5', 0.75, md`On envisage de remplacer l’aimant par un long solénoïde de 1 000 spires par mètre. Quel courant faudrait-il pour créer un champ de 0,50 T (à l’unité, $\mu_0 = 4\pi \times 10^{-7}$ SI) ? Conclure.`, [398, 'A', 1],
        md`$B = \mu_0 nI'$, donc $I' = \dfrac{0{,}50}{4\pi \times 10^{-7} \times 1\,000} \approx 398$ A. Un tel courant ferait fondre le fil : l’aimant est bien plus pratique.`),
      nombre('6', 0.5, md`Les rails sont de nouveau horizontaux. On remplace le générateur par un voltmètre et on déplace le barreau à la vitesse $v = 2{,}0$ m/s le long des rails. Quelle tension lit-on ?`, [0.1, 'V'],
        md`Le flux magnétique à travers le circuit varie : une f.é.m. d’induction apparaît. $|e| = B\ell v = 0{,}50 \times 0{,}10 \times 2{,}0 = 0{,}10$ V.`),
    ],
  }),

  pc('atome-hydrogene', 'Les couleurs de l’hydrogène', ['P14'], {
    duree: 45,
    statement: md`Les niveaux d’énergie de l’atome d’hydrogène sont donnés par $E_n = -\dfrac{13{,}6}{n^2}$, en électronvolts, avec $n$ entier non nul.

Données : $h = 6{,}63 \times 10^{-34}$ J·s ; $c = 3{,}00 \times 10^8$ m/s ; $1$ eV $= 1{,}60 \times 10^{-19}$ J.`,
    figure: (() => {
      const y = (E) => 30 + (-E / 13.6) * 210;
      const niveaux = [[1, '−13,6'], [2, '−3,40'], [3, '−1,51'], [4, '−0,85']];
      return figure('Diagramme des niveaux d’énergie de l’hydrogène : −13,6 eV pour n = 1, −3,40 pour n = 2, −1,51 pour n = 3, −0,85 pour n = 4, 0 pour n infini', 380, 270, [
        fleche(70, 258, 70, 8), ['t', 78, 16, 'E (eV)', 'start', 'petit'],
        ...niveaux.flatMap(([k, t]) => [['l', 90, y(-13.6 / k ** 2), 290, y(-13.6 / k ** 2), 'a'], ['t', 62, y(-13.6 / k ** 2) + (k === 4 ? 2 : k === 3 ? 7 : 4), t, 'end', 'petit'], ['t', 298, y(-13.6 / k ** 2) + (k === 4 ? 2 : k === 3 ? 7 : 4), `n = ${k}`, 'start', 'petit']]),
        ['l', 90, y(0), 290, y(0), 'tiret'], ['t', 62, y(0) - 2, '0', 'end', 'petit'], ['t', 298, y(0) - 2, 'n = ∞', 'start', 'petit'],
      ]);
    })(),
    questions: [
      nombre('1', 0.5, md`Qu’appelle-t-on état fondamental ? Donner l’énergie d’ionisation de l’atome pris dans cet état, en eV.`, [13.6, 'eV'],
        md`C’est l’état de plus basse énergie, $n = 1$. L’ionisation fait passer l’atome de $E_1$ à $E_\infty = 0$ : il faut fournir $13{,}6$ eV.`),
      nombre('2', 1, md`Calculer la longueur d’onde de la radiation émise lors de la transition du niveau 3 au niveau 2, en nm (à 1 nm près). De quelle couleur est-elle ?`, [658, 'nm', 2.5],
        md`$E_3 - E_2 = 13{,}6\left(\dfrac14 - \dfrac19\right) \approx 1{,}89$ eV $= 3{,}02 \times 10^{-19}$ J.

$\lambda = \dfrac{hc}{E_3 - E_2} \approx 6{,}58 \times 10^{-7}$ m $= 658$ nm : c’est une radiation **rouge**.`),
      nombre('3', 0.75, md`Les transitions qui aboutissent au niveau 2 forment la série de Balmer. Calculer la plus petite longueur d’onde de cette série, en nm (à 1 nm près).`, [366, 'nm', 1.5],
        md`Elle correspond à la plus grande énergie, donc à la transition $\infty \to 2$ : $\Delta E = 3{,}40$ eV et $\lambda = \dfrac{1{,}989 \times 10^{-25}}{3{,}40 \times 1{,}60 \times 10^{-19}} \approx 3{,}66 \times 10^{-7}$ m. La série s’arrête dans l’ultraviolet proche.`),
      ouverte('4', 0.75, md`Un atome dans l’état fondamental reçoit un photon de 12,75 eV. Que se passe-t-il ?`,
        md`$-13{,}6 + 12{,}75 = -0{,}85$ eV $= E_4$. Le photon est **absorbé** et l’atome passe au niveau $n = 4$.`),
      ouverte('5', 0.5, md`Même question avec un photon de 11,0 eV.`,
        md`$-13{,}6 + 11{,}0 = -2{,}6$ eV n’est pas un niveau d’énergie de l’atome : le photon **n’est pas absorbé**. L’énergie de l’atome est quantifiée.`),
      nombre('6', 0.5, md`Même question avec un photon de 15,0 eV. Donner l’énergie cinétique de l’électron, en eV.`, [1.4, 'eV'],
        md`$15{,}0 > 13{,}6$ : l’atome est **ionisé** et l’électron part avec l’énergie cinétique $15{,}0 - 13{,}6 = 1{,}4$ eV.`),
    ],
  }),

  pc('iode-131', 'L’iode 131 en médecine', ['P15'], {
    duree: 45,
    statement: md`L’iode $^{131}_{\ 53}\text{I}$ est radioactif $\beta^-$. On l’utilise à l’hôpital pour soigner la thyroïde, car cette glande fixe l’iode. Sa période radioactive est $T = 8{,}0$ jours.

Extrait de la classification : $_{52}\text{Te}$, $_{53}\text{I}$, $_{54}\text{Xe}$, $_{55}\text{Cs}$. Constante d’Avogadro : $N_A = 6{,}02 \times 10^{23}$ mol⁻¹.`,
    questions: [
      ouverte('1', 1, md`Donner la composition du noyau d’iode 131. Écrire l’équation de sa désintégration en précisant les lois utilisées.`,
        md`Il contient 53 protons et $131 - 53 = 78$ neutrons.

$^{131}_{\ 53}\text{I} \longrightarrow\ ^{131}_{\ 54}\text{Xe} +\ ^{\ 0}_{-1}\text{e} +\ ^0_0\bar\nu$

On utilise la conservation du nombre de charge ($53 = 54 - 1$) et celle du nombre de masse ($131 = 131 + 0$).`),
      nombre('2', 0.5, md`Calculer la constante radioactive $\lambda$ de l’iode 131, en s⁻¹.`, [1e-6, 's⁻¹', 1e-8],
        md`$\lambda = \dfrac{\ln 2}{T} = \dfrac{0{,}693}{8{,}0 \times 24 \times 3\,600} \approx 1{,}0 \times 10^{-6}$ s⁻¹.`),
      nombre('3', 1, md`Un patient reçoit une dose d’activité $A_0 = 1{,}0 \times 10^9$ Bq. Calculer le nombre de noyaux d’iode 131 reçus, puis leur masse en microgrammes (arrondie au centième).`, [0.22, 'µg', 0.006, 'Masse'],
        md`$A_0 = \lambda N_0$, donc $N_0 = \dfrac{1{,}0 \times 10^9}{1{,}0 \times 10^{-6}} \approx 1{,}0 \times 10^{15}$ noyaux.

$m = \dfrac{N_0}{N_A} \times 131 \approx 2{,}2 \times 10^{-7}$ g $= 0{,}22\ \mu g$.`),
      nombre('4', 1, md`Au bout de combien de jours l’activité de l’iode est-elle tombée à 1 % de sa valeur initiale (arrondi à l’unité) ?`, [53, 'jours', 0.6],
        md`$A = A_0\,e^{-\lambda t} = 0{,}01\,A_0$ donne $t = \dfrac{\ln 100}{\lambda} = T\,\dfrac{\ln 100}{\ln 2} \approx 53$ jours. En réalité, le corps élimine aussi une partie de l’iode : la baisse est plus rapide.`),
      ouverte('5', 0.5, md`Pourquoi le patient est-il isolé pendant les premiers jours du traitement ?`,
        md`Son corps émet des rayonnements et ses urines contiennent de l’iode radioactif. L’isolement protège sa famille et le personnel pendant que l’activité est forte.`),
    ],
  }),
];
