// Exercices de sciences physiques de Terminale S1 et S2 préparant le BAC. Format et règles : docs/EXERCICES.md.
import { md, nouveau, reprise, S1S2 } from './commun.js';

export const BAC_PC = [
  {
    id: 'bac-pc-projectile',
    ...reprise('Reprise de la page Examens : valeur de g et équation numérique de la trajectoire ajoutées.'),
    title: 'Mouvement d’un ballon dans le champ de pesanteur',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:P3'],
    statement: md`Un joueur frappe un ballon posé au point $O$ ; le ballon part avec une vitesse $V_0 = 15$ m/s faisant un angle $\alpha = 45°$ avec l’horizontale. On néglige les frottements et on prend $g = 10$ m/s². Repère : $(O ; \vec i, \vec k)$, $\vec k$ vertical vers le haut.`,
    questions: [
      { id: '1', points: 1, text: md`Établir les équations horaires $x(t)$ et $z(t)$ du mouvement.`,
        solution: md`Seul le poids agit : $\vec a = \vec g$, donc $a_x = 0$ et $a_z = -g$.

$x(t) = (V_0\cos\alpha)\,t$ et $z(t) = -\tfrac12 g t^2 + (V_0 \sin\alpha)\,t$.` },
      { id: '2', points: 1, text: md`En déduire l’équation de la trajectoire.`,
        solution: md`$z = -\dfrac{g}{2V_0^2\cos^2\alpha}x^2 + (\tan\alpha)\,x$, soit numériquement $z = -\dfrac{x^2}{22{,}5} + x$ : une parabole.` },
      { id: '3', points: 1, text: md`Calculer la portée du tir.`, answer: { value: 22.5, unit: 'm' },
        solution: md`$z = 0$ pour $x = \dfrac{V_0^2 \sin 2\alpha}{g} = \dfrac{225 \times 1}{10} = 22{,}5$ m.` },
      { id: '4', points: 1, text: md`Calculer l’altitude maximale atteinte (la flèche), au centième.`, answer: { value: 5.625, unit: 'm', tolerance: 0.0051 },
        solution: md`$h = \dfrac{V_0^2 \sin^2\alpha}{2g} = \dfrac{225 \times 0{,}5}{20} = 5{,}625$ m, atteinte pour $x = 11{,}25$ m.` },
    ],
  },
  {
    id: 'bac-pc-satellite-geostationnaire',
    ...reprise('Reprise de la page Examens : données numériques ajoutées à l’énoncé, troisième loi de Kepler démontrée.'),
    title: 'Satellite géostationnaire',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:P4'],
    statement: md`Un satellite de télécommunication, assimilé à un point matériel, décrit une orbite circulaire de rayon $r$ autour de la Terre, dans le référentiel géocentrique.

Données : $G = 6{,}67 \times 10^{-11}$ SI ; masse de la Terre $M = 5{,}98 \times 10^{24}$ kg ; rayon de la Terre $R = 6\,370$ km ; période de rotation de la Terre sur elle-même $T = 86\,164$ s.`,
    questions: [
      { id: '1', points: 0.5, text: md`Énoncer la deuxième loi de Newton appliquée au satellite.`,
        solution: md`$\vec F = m\vec a$, où $\vec F$ est la force de gravitation exercée par la Terre, dirigée vers son centre, d’intensité $\dfrac{GMm}{r^2}$.` },
      { id: '2', points: 1, text: md`Montrer que le mouvement est uniforme et exprimer la vitesse $v$ et la période $T$ du satellite.`,
        solution: md`L’accélération est centripète : sa composante tangentielle $\dfrac{dv}{dt}$ est nulle, $v$ est constante.

$\dfrac{v^2}{r} = \dfrac{GM}{r^2}$ donne $v = \sqrt{\dfrac{GM}{r}}$, et $T = \dfrac{2\pi r}{v}$.` },
      { id: '3', points: 1, text: md`En déduire la troisième loi de Kepler : $\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{GM}$.`,
        solution: md`$T^2 = \dfrac{4\pi^2 r^2}{v^2} = \dfrac{4\pi^2 r^2}{GM/r} = \dfrac{4\pi^2 r^3}{GM}$.` },
      { id: '4', points: 1, text: md`Un satellite géostationnaire a la même période que la rotation de la Terre. Calculer le rayon de son orbite, en km.`, answer: { value: 42170, unit: 'km', tolerance: 50 },
        solution: md`$r = \left(\dfrac{GMT^2}{4\pi^2}\right)^{1/3} \approx 4{,}217 \times 10^7$ m $\approx 42\,170$ km.` },
      { id: '5', points: 0.5, text: md`En déduire son altitude, en km.`, answer: { value: 35800, unit: 'km', tolerance: 50 },
        solution: md`$h = r - R \approx 42\,170 - 6\,370 \approx 35\,800$ km.` },
    ],
  },
  {
    id: 'bac-pc-pendule-simple',
    ...reprise('Reprise de la page Examens : valeurs numériques de ω₀ et T₀ ajoutées.'),
    title: 'Oscillations d’un pendule simple',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 1, duration: 40,
    refs: ['pc-tle-s:P11'],
    statement: md`Un pendule simple est formé d’une bille de masse $m = 100$ g suspendue à un fil inextensible de longueur $L = 1{,}00$ m. On prend $g = 9{,}8$ m/s² et on néglige les frottements. Le pendule est repéré par l’angle $\theta$ du fil avec la verticale.

Tu peux réaliser cette expérience dans le labo SymLab (investigation « Le pendule simple »).`,
    questions: [
      { id: '1', points: 1.5, text: md`Établir l’équation différentielle du mouvement dans le cas des oscillations de faible amplitude.`,
        solution: md`Théorème de l’accélération angulaire (ou deuxième loi de Newton projetée sur la tangente) : $mL\ddot\theta = -mg\sin\theta$.

Pour $\theta$ petit, $\sin\theta \approx \theta$ : $\ddot\theta + \dfrac{g}{L}\theta = 0$.` },
      { id: '2', points: 1, text: md`Vérifier que $\theta(t) = \theta_m\cos(\omega_0 t + \varphi)$ est solution et calculer la pulsation propre $\omega_0$ (au centième).`, answer: { value: 3.13, unit: 'rad/s', tolerance: 0.005 },
        solution: md`$\ddot\theta = -\omega_0^2\theta$ : c’est solution si $\omega_0 = \sqrt{\dfrac{g}{L}} = \sqrt{9{,}8} \approx 3{,}13$ rad/s.` },
      { id: '3', points: 1, text: md`Calculer la période propre $T_0$ (au centième).`, answer: { value: 2.01, unit: 's', tolerance: 0.005 },
        solution: md`$T_0 = 2\pi\sqrt{\dfrac{L}{g}} \approx 2{,}01$ s.` },
      { id: '4', points: 0.5, text: md`L’amplitude vaut maintenant 60°. La période est-elle la même ?`,
        solution: md`Non : l’approximation $\sin\theta \approx \theta$ n’est plus valable. La période augmente (d’environ 7 % à 60°) : l’isochronisme n’est vrai que pour les petites oscillations.` },
    ],
  },
  {
    id: 'bac-pc-cinetique-pression',
    ...reprise('Reprise de la page Examens : données numériques ajoutées (surpression, volume, température).'),
    title: 'Cinétique chimique suivie par la pression',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:C4'],
    statement: md`On étudie la réaction $Zn_{(s)} + 2H^+_{(aq)} \longrightarrow Zn^{2+}_{(aq)} + H_{2(g)}$, le zinc étant en excès. Le dihydrogène formé occupe un volume constant $V = 1{,}0$ L à la température $T = 298$ K ; un capteur mesure la surpression $\Delta P(t)$ qu’il crée. On assimile le gaz à un gaz parfait ($R = 8{,}31$ SI).`,
    questions: [
      { id: '1', points: 1.5, text: md`Établir la relation entre l’avancement $x(t)$ et la surpression $\Delta P(t)$.`,
        solution: md`D’après l’équation, $n(H_2) = x$. Loi des gaz parfaits : $\Delta P \cdot V = x\,RT$, donc $x(t) = \dfrac{\Delta P(t)\,V}{RT}$.` },
      { id: '2', points: 1, text: md`À $t = 10$ min, $\Delta P = 4{,}0$ kPa. Calculer l’avancement, en mmol (au centième).`, answer: { value: 1.62, unit: 'mmol', tolerance: 0.005 },
        solution: md`$x = \dfrac{4{,}0 \times 10^3 \times 1{,}0 \times 10^{-3}}{8{,}31 \times 298} \approx 1{,}62 \times 10^{-3}$ mol $= 1{,}62$ mmol.` },
      { id: '3', points: 1, text: md`Définir la vitesse de la réaction. Comment évolue-t-elle au cours du temps ? Pourquoi ?`,
        solution: md`$v(t) = \dfrac{dx}{dt}$, proportionnelle à la pente de la courbe $\Delta P(t)$. Elle diminue au cours du temps car la concentration en ions $H^+$ (réactif) diminue.` },
      { id: '4', points: 0.5, text: md`Définir le temps de demi-réaction et dire comment le lire sur la courbe $\Delta P(t)$.`,
        solution: md`C’est la durée au bout de laquelle $x = \dfrac{x_f}{2}$ : on lit l’abscisse du point où $\Delta P = \dfrac{\Delta P_{\max}}{2}$.` },
    ],
  },
  {
    id: 'bac-pc-dosage-acide-methanoique',
    ...reprise('Reprise de la page Examens : choix de l’indicateur coloré ajouté.'),
    title: 'Dosage de l’acide méthanoïque',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 1, duration: 40,
    refs: ['pc-tle-s:C8'],
    statement: md`On dose $V_A = 20$ mL d’une solution d’acide méthanoïque $HCOOH$ par une solution d’hydroxyde de sodium de concentration $C_B = 0{,}10$ mol/L. L’équivalence est obtenue pour $V_{BE} = 10$ mL.`,
    questions: [
      { id: '1', points: 0.5, text: md`Écrire l’équation de la réaction de dosage.`,
        solution: md`$HCOOH + HO^- \longrightarrow HCOO^- + H_2O$` },
      { id: '2', points: 1, text: md`Calculer la concentration $C_A$ de la solution d’acide.`, answer: { value: 0.05, unit: 'mol/L' },
        solution: md`À l’équivalence, $C_A V_A = C_B V_{BE}$ : $C_A = \dfrac{0{,}10 \times 10}{20} = 0{,}050$ mol/L.` },
      { id: '3', points: 1, text: md`Le pH à l’équivalence est-il égal à 7 ? Justifier.`,
        solution: md`Non : à l’équivalence, la solution contient la base faible $HCOO^-$, le milieu est basique ($pH \approx 8{,}2$).` },
      { id: '4', points: 1, text: md`À la demi-équivalence, $pH = 3{,}8$. En déduire le $pK_a$ du couple $HCOOH/HCOO^-$.`, answer: { value: 3.8 },
        solution: md`À la demi-équivalence, $[HCOOH] = [HCOO^-]$, donc $pH = pK_a = 3{,}8$.` },
      { id: '5', points: 0.5, text: md`Quel indicateur coloré choisir : hélianthine (3,1 – 4,4), bleu de bromothymol (6,0 – 7,6) ou phénolphtaléine (8,2 – 10) ?`,
        solution: md`La zone de virage doit contenir le pH à l’équivalence (environ 8,2) : la **phénolphtaléine**.` },
    ],
  },
  {
    id: 'bac-pc-esterification',
    ...reprise('Reprise de la page Examens.'),
    title: 'Estérification et rendement',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 1, duration: 40,
    refs: ['pc-tle-s:C3', 'pc-tle-s:C1'],
    statement: md`On chauffe à reflux un mélange de 0,50 mol d’acide éthanoïque et de 0,50 mol d’éthanol, avec quelques gouttes d’acide sulfurique. Au bout de 2 h, on dose l’acide restant : il en reste 0,17 mol.`,
    questions: [
      { id: '1', points: 1, text: md`Écrire l’équation de la réaction et nommer l’ester formé.`,
        solution: md`$CH_3COOH + CH_3CH_2OH \rightleftharpoons CH_3COOCH_2CH_3 + H_2O$ : éthanoate d’éthyle.` },
      { id: '2', points: 0.5, text: md`Quel est le rôle du chauffage à reflux ?`,
        solution: md`Le chauffage accélère la réaction ; le réfrigérant condense les vapeurs, qui retombent dans le ballon : on ne perd pas de matière.` },
      { id: '3', points: 1.5, text: md`Calculer le rendement de la réaction, en %.`, answer: { value: 66, unit: '%', tolerance: 0.5 },
        solution: md`Acide consommé : $0{,}50 - 0{,}17 = 0{,}33$ mol, donc 0,33 mol d’ester. Rendement : $\dfrac{0{,}33}{0{,}50} = 66\ \%$, proche de la limite de 67 % pour un alcool primaire en mélange équimolaire.` },
      { id: '4', points: 1, text: md`Proposer deux moyens d’augmenter ce rendement.`,
        solution: md`Utiliser un réactif en excès, ou éliminer l’eau (ou l’ester) au fur et à mesure de sa formation. On peut aussi remplacer l’acide par son anhydride : la réaction devient totale.` },
    ],
  },
  {
    id: 'bac-pc-acides-amines',
    ...nouveau(),
    title: 'Acides α-aminés et dipeptide',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:C9'],
    statement: md`La glycine a pour formule $H_2N-CH_2-COOH$ et l’alanine $H_2N-CH(CH_3)-COOH$.

Masses molaires atomiques : $C = 12$ ; $H = 1$ ; $N = 14$ ; $O = 16$ g/mol.`,
    questions: [
      { id: '1', points: 1, text: md`Pourquoi ces molécules sont-elles des acides α-aminés ? Laquelle est chirale ? Justifier.`,
        solution: md`Les groupes amine et carboxyle sont portés par le même carbone (carbone α).

L’alanine est chirale : son carbone α porte quatre groupes différents ($H$, $CH_3$, $NH_2$, $COOH$). Celui de la glycine porte deux $H$ : elle n’est pas chirale.` },
      { id: '2', points: 1, text: md`Représenter les deux énantiomères de l’alanine en projection de Fischer et nommer la configuration L.`,
        solution: md`Chaîne carbonée verticale, $COOH$ en haut, $CH_3$ en bas. Si $NH_2$ est à gauche, c’est la **L-alanine** ; à droite, la D-alanine.` },
      { id: '3', points: 0.75, text: md`Calculer la masse molaire de l’alanine.`, answer: { value: 89, unit: 'g/mol' },
        solution: md`$C_3H_7NO_2$ : $3 \times 12 + 7 \times 1 + 14 + 2 \times 16 = 89$ g/mol.` },
      { id: '4', points: 1.25, text: md`Écrire l’équation de formation du dipeptide Gly-Ala (glycine en tête) et calculer sa masse molaire (glycine : 75 g/mol).`, answer: { value: 146, unit: 'g/mol' },
        solution: md`$H_2N-CH_2-COOH + H_2N-CH(CH_3)-COOH \longrightarrow H_2N-CH_2-CO-NH-CH(CH_3)-COOH + H_2O$.

La liaison peptidique $-CO-NH-$ se forme avec élimination d’une molécule d’eau : $M = 75 + 89 - 18 = 146$ g/mol.` },
    ],
  },
  {
    id: 'bac-pc-dipole-rc',
    ...reprise('Reprise de la page Examens : valeur de R ajoutée pour calculer τ ; vérification de la solution détaillée.'),
    title: 'Charge d’un condensateur (dipôle RC)',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 1, duration: 45,
    refs: ['pc-tle-s:P9'],
    statement: md`Un condensateur de capacité $C = 10\ \mu F$, initialement déchargé, est chargé à travers un conducteur ohmique de résistance $R = 10$ k$\Omega$ par un générateur de tension constante $E = 10$ V.`,
    questions: [
      { id: '1', points: 1, text: md`Établir l’équation différentielle vérifiée par la tension $u_C(t)$.`,
        solution: md`Loi des mailles : $u_R + u_C = E$, avec $u_R = Ri$ et $i = C\dfrac{du_C}{dt}$ : $RC\dfrac{du_C}{dt} + u_C = E$.` },
      { id: '2', points: 1, text: md`Vérifier que $u_C(t) = E(1 - e^{-t/\tau})$ est solution, et calculer $\tau$.`, answer: { value: 0.1, unit: 's' },
        solution: md`$\dfrac{du_C}{dt} = \dfrac{E}{\tau}e^{-t/\tau}$ ; en remplaçant : $\dfrac{RC}{\tau}Ee^{-t/\tau} + E - Ee^{-t/\tau} = E$ si $\tau = RC$, et $u_C(0) = 0$.

$\tau = 10^4 \times 10^{-5} = 0{,}1$ s.` },
      { id: '3', points: 1, text: md`Quelle est la valeur de $u_C$ à la date $t = \tau$ ? (au dixième)`, answer: { value: 6.3, unit: 'V', tolerance: 0.05 },
        solution: md`$u_C(\tau) = E(1 - e^{-1}) \approx 0{,}63\,E = 6{,}3$ V. C’est une méthode pour lire $\tau$ sur la courbe (l’autre : la tangente à l’origine coupe l’asymptote $u = E$ en $t = \tau$).` },
      { id: '4', points: 1, text: md`Calculer l’énergie emmagasinée dans le condensateur en fin de charge.`, answer: { value: 5e-4, unit: 'J' },
        solution: md`$\mathcal{E} = \tfrac12 C E^2 = 0{,}5 \times 10^{-5} \times 100 = 5 \times 10^{-4}$ J.` },
    ],
  },
  {
    id: 'bac-pc-circuit-lc-rlc',
    ...reprise('Reprise de la page Examens, corrigée : avec une résistance, le régime n’est pseudo-périodique que si R est inférieure à la résistance critique ; valeurs numériques ajoutées.'),
    title: 'Oscillations électriques libres (LC puis RLC)',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:P10'],
    statement: md`Un condensateur de capacité $C = 10\ \mu F$, chargé sous la tension $E = 10$ V, est relié à $t = 0$ à une bobine d’inductance $L = 0{,}10$ H et de résistance négligeable.`,
    questions: [
      { id: '1', points: 1, text: md`Établir l’équation différentielle vérifiée par $u_C(t)$.`,
        solution: md`$u_L + u_C = 0$ avec $u_L = L\dfrac{di}{dt}$ et $i = C\dfrac{du_C}{dt}$ : $LC\,\ddot u_C + u_C = 0$.` },
      { id: '2', points: 1, text: md`Donner $u_C(t)$ et calculer la période propre $T_0$, en ms (au centième).`, answer: { value: 6.28, unit: 'ms', tolerance: 0.005 },
        solution: md`$u_C(t) = E\cos(\omega_0 t)$ avec $\omega_0 = \dfrac{1}{\sqrt{LC}} = 1\,000$ rad/s.

$T_0 = 2\pi\sqrt{LC} = 2\pi \times 10^{-3}$ s $\approx 6{,}28$ ms.` },
      { id: '3', points: 1, text: md`Montrer que l’énergie totale se conserve et en déduire l’intensité maximale du courant.`, answer: { value: 0.1, unit: 'A' },
        solution: md`$\mathcal{E} = \tfrac12 Cu_C^2 + \tfrac12 Li^2$ et $\dfrac{d\mathcal{E}}{dt} = i\,(u_C + u_L) = 0$.

$\tfrac12 LI_m^2 = \tfrac12 CE^2$ : $I_m = E\sqrt{\dfrac{C}{L}} = 10 \times 10^{-2} = 0{,}1$ A.` },
      { id: '4', points: 1, text: md`On ajoute une résistance $R$ en série. Décrire les régimes possibles et calculer la résistance critique $R_c = 2\sqrt{L/C}$.`, answer: { value: 200, unit: 'Ω' },
        solution: md`L’énergie est dissipée par effet Joule. Si $R < R_c$, le régime est **pseudo-périodique** (oscillations amorties) ; si $R \ge R_c$, il est **apériodique** (critique pour $R = R_c$).

$R_c = 2\sqrt{\dfrac{0{,}10}{10^{-5}}} = 200\ \Omega$.` },
    ],
  },
  {
    id: 'bac-pc-fission-uranium',
    ...reprise('Reprise de la page Examens : énergie libérée calculée (le corrigé s’arrêtait à la perte de masse).'),
    title: 'Fission de l’uranium 235',
    subject: 'pc', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:P15'],
    statement: md`On considère la réaction : $^{235}_{92}U + {}^1_0n \longrightarrow {}^{94}_{38}Sr + {}^{140}_{54}Xe + x\,{}^1_0n$.

Masses : $m(U) = 235{,}04$ u ; $m(Sr) = 93{,}92$ u ; $m(Xe) = 139{,}92$ u ; $m(n) = 1{,}0087$ u. $1$ u $= 931{,}5$ MeV/c² ; $1$ MeV $= 1{,}602 \times 10^{-13}$ J ; $N_A = 6{,}02 \times 10^{23}$ mol⁻¹.`,
    questions: [
      { id: '1', points: 0.5, text: md`Définir l’énergie de liaison par nucléon. Pourquoi la fission d’un noyau lourd libère-t-elle de l’énergie ?`,
        solution: md`$\dfrac{E_\ell}{A}$ : énergie qu’il faut fournir, par nucléon, pour séparer les nucléons du noyau. Sur la courbe d’Aston, les noyaux moyens ($A \approx 60$ à $140$) sont plus stables que l’uranium : en se cassant, le noyau lourd donne des noyaux plus liés et libère de l’énergie.` },
      { id: '2', points: 1, text: md`Déterminer $x$.`, answer: { value: 2, label: 'x' },
        solution: md`Conservation du nombre de masse : $235 + 1 = 94 + 140 + x$, donc $x = 2$. (Charge : $92 = 38 + 54$.)` },
      { id: '3', points: 1.5, text: md`Calculer l’énergie libérée par la fission d’un noyau, en MeV.`, answer: { value: 178, unit: 'MeV', tolerance: 1 },
        solution: md`$\Delta m = (93{,}92 + 139{,}92 + 2 \times 1{,}0087) - (235{,}04 + 1{,}0087) \approx -0{,}191$ u.

$E = |\Delta m|\,c^2 \approx 0{,}1913 \times 931{,}5 \approx 178$ MeV.` },
      { id: '4', points: 1, text: md`Calculer l’énergie libérée par la fission de 1 kg d’uranium 235, en joules.`, answer: { value: 7.31e13, unit: 'J', tolerance: 0.02e13 },
        solution: md`$N = \dfrac{1\,000}{235{,}04} \times 6{,}02 \times 10^{23} \approx 2{,}56 \times 10^{24}$ noyaux.

$E \approx 2{,}56 \times 10^{24} \times 178 \times 1{,}602 \times 10^{-13} \approx 7{,}3 \times 10^{13}$ J.` },
    ],
  },
];
