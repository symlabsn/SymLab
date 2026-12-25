// Chimie Première S, C10 : l’électrolyse. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

export default chapitre('pc-1ere-s:C10', {
  source: chimie('chapitre sur l’électrolyse et son bilan quantitatif'),
  objectifs: T`
Définir électrolyse, électrolyte, anode et cathode.
Interpréter l’électrolyse de quelques solutions aqueuses.
Prévoir les réactions aux électrodes avec les potentiels standards.
Calculer une masse déposée, un volume de gaz ou une durée.
Citer des applications industrielles.`,
  prerequis: T`
Oxydation, réduction, potentiels standards (chapitres C6 à C9).
Quantité d’électricité Q = I t.`,
  cours: T`
## 1. Une transformation forcée
**Définitions**

- **Électrolyse** : ensemble des réactions chimiques provoquées par le passage d’un courant continu dans une solution ionique ou un solide ionique fondu.
- **Électrolyte** : le liquide conducteur, qui contient des ions mobiles.
- **Électrolyseur** : la cuve avec ses deux électrodes.
- **Anode** : électrode reliée au pôle **positif** du générateur ; il s’y produit une **oxydation**.
- **Cathode** : électrode reliée au pôle **négatif** ; il s’y produit une **réduction**.

[[cuve]]

Dans la solution, les **cations** vont vers la cathode et les **anions** vers l’anode ; dans les fils, ce sont des électrons.

> **À retenir** : **an**ode, **ox**ydation ; **ca**thode, **ré**duction. C’est vrai pour une pile comme pour un électrolyseur. Mais dans une pile, l’anode est le pôle négatif.

**Exemple** : électrolyse du bromure de cuivre(II), électrodes en graphite.

- Cathode : Cu²⁺ + 2e⁻ → Cu (dépôt rouge).
- Anode : 2Br⁻ → Br₂ + 2e⁻ (solution jaune-brun).
- Bilan : $\text{Cu}^{2+} + 2\,\text{Br}^- \rightarrow \text{Cu} + \text{Br}_2$.

C’est l’**inverse** de la réaction naturelle entre le dibrome et le cuivre. Elle est **forcée** : le générateur fournit l’énergie, et la tension doit dépasser une valeur minimale, voisine de la différence des potentiels.

## 2. Prévoir les réactions aux électrodes
Plusieurs réactions peuvent être possibles, car l’**eau** elle-même peut réagir :

- à l’anode : 2H₂O → O₂ + 4H⁺ + 4e⁻ ($E° = 1{,}23$ V) ;
- à la cathode : 2H₂O + 2e⁻ → H₂ + 2HO⁻ (ou 2H⁺ + 2e⁻ → H₂ en milieu acide).

**Règle**

1. Faire l’**inventaire** des espèces : ions, eau, métal des électrodes.
2. À la **cathode**, l’**oxydant le plus fort** est réduit : c’est celui du couple de plus **grand** potentiel.
3. À l’**anode**, le **réducteur le plus fort** est oxydé : c’est celui du couple de plus **petit** potentiel.

Cette règle a des exceptions, car la vitesse des réactions et les concentrations comptent aussi : seule l’expérience tranche.

## 3. Trois électrolyses à connaître
**a) Solution d’acide sulfurique, électrodes en platine.** Cathode : 2H⁺ + 2e⁻ → H₂. Anode : 2H₂O → O₂ + 4H⁺ + 4e⁻. Bilan : $2\,\text{H}_2\text{O} \rightarrow 2\,\text{H}_2 + \text{O}_2$. Il se dégage deux fois plus de dihydrogène que de dioxygène : c’est l’**électrolyse de l’eau**.

**b) Chlorure de sodium en solution concentrée, anode en graphite.** Cathode : 2H₂O + 2e⁻ → H₂ + 2HO⁻ (la phénolphtaléine rosit). Anode : 2Cl⁻ → Cl₂ + 2e⁻ (gaz verdâtre et toxique qui décolore l’indigo). Bilan :

$$2\,\text{Cl}^- + 2\,\text{H}_2\text{O} \rightarrow \text{Cl}_2 + \text{H}_2 + 2\,\text{HO}^-$$

C’est une des exceptions : d’après les potentiels (1,23 V pour l’eau, 1,36 V pour Cl⁻), l’eau devrait être oxydée ; mais son oxydation est très lente sur le graphite.

**c) Sulfate de cuivre, anode en cuivre.** Le réducteur le plus fort à l’anode est le **cuivre** lui-même. Anode : Cu → Cu²⁺ + 2e⁻. Cathode : Cu²⁺ + 2e⁻ → Cu. Le cuivre est **transporté** de l’anode à la cathode et la solution garde sa concentration : c’est une électrolyse à **anode soluble**.

## 4. Bilan quantitatif
La quantité d’électricité $Q = I\,t$ (en coulombs, avec $t$ en secondes) correspond à une quantité d’électrons :

$$n(e^-) = \frac{I\,t}{F} \qquad F = 96500\ \text{C/mol}$$

Pour un métal M déposé selon M$^{z+}$ + $z$e⁻ → M :

$$m = \frac{I\,t}{z\,F}\,M$$

**Méthode** : intensité et durée → charge → moles d’électrons → moles de produit (avec la demi-équation) → masse ou volume.

[[methode]]

Pour un gaz, on utilise $V = n\,V_m$. Il faut 2 électrons pour une molécule de H₂ ou de Cl₂, mais **4** pour une molécule de O₂.

## 5. Applications
- **Préparer** des métaux : l’aluminium est obtenu par électrolyse de l’alumine fondue, extraite de la bauxite (très présente en Guinée) ; le zinc et le sodium aussi.
- **Purifier** le cuivre à 99,99 % par électrolyse à anode soluble : indispensable pour les fils électriques.
- **Recouvrir** un objet, placé à la **cathode**, d’une couche de métal : chromage, nickelage, argenture, zingage.
- **Produire** du dichlore et de la soude à partir de l’eau salée ; du dihydrogène à partir de l’eau.
- **Recharger** une batterie d’accumulateurs : on force la réaction inverse de la décharge.

L’électrolyse consomme beaucoup d’énergie : recycler l’aluminium demande environ 20 fois moins d’énergie que le produire.

## 6. Erreurs fréquentes
- Laisser la durée en minutes ou en heures.
- Oublier de diviser par $z$.
- Placer l’objet à recouvrir à l’anode.
- Oublier que l’eau peut réagir.`,
  figures: {
    cuve: { titre: 'Électrolyse d’une solution de bromure de cuivre(II) : sens du courant, des électrons et des ions.', vue: [-1.6, 12.6, -0.7, 8.4], l: 460, objets: [['rect', 1.4, 0.4, 8.2, 3.4, { f: '#bae6fd', c: 'g', t: 1 }], ['poly', [[1.4, 4.6], [1.4, 0.4], [9.6, 0.4], [9.6, 4.6]], { ouvert: true, c: 'n', e: 2 }], ['rect', 2.5, 0.9, 0.5, 4.2, { f: '#475569', c: 'n' }], ['rect', 8, 0.9, 0.5, 4.2, { f: '#475569', c: 'n' }], ['poly', [[2.75, 5.1], [2.75, 7.2], [5, 7.2]], { ouvert: true }], ['poly', [[8.25, 5.1], [8.25, 7.2], [6, 7.2]], { ouvert: true }], ['cer', 5.5, 7.2, 0.5, { f: 'w', c: 'n' }], ['txt', 5.5, 7.2, 'G', { s: 15 }], ['txt', 4.7, 7.7, '+', { c: 'r', s: 16 }], ['txt', 6.3, 7.7, '−', { c: 'b', s: 16 }], ['vec', 4.4, 7.2, 3.1, 7.2, 'I', { c: 'r', dy: -12 }], ['vec', 6.7, 7.2, 7.9, 7.2, 'e^{−}', { c: 'b', dy: -12 }], ['txt', 0.4, 5.4, 'anode (+)', { c: 'r', s: 14 }], ['txt', 0.4, 4.9, 'oxydation', { c: 'r', s: 13 }], ['txt', 10.7, 5.4, 'cathode (−)', { c: 'b', s: 14 }], ['txt', 10.7, 4.9, 'réduction', { c: 'b', s: 13 }], ['vec', 5.2, 1.4, 3.4, 1.4, 'Br^{−}', { c: 'r', dy: -12 }], ['vec', 5.8, 2.6, 7.6, 2.6, 'Cu^{2+}', { c: 'b', dy: -12 }], ['txt', 5.5, -0.2, 'solution de Cu^{2+} et Br^{−}', { s: 13 }]] },
    methode: { titre: 'De l’intensité du courant à la masse déposée.', vue: [0, 17, 0, 3.4], l: 500, objets: [['bloc', 0.2, 0.9, 2.8, 1.5, 'I et t|(A, s)', { f: 'j' }], ['vec', 3, 1.65, 4.5, 1.65, '×', { c: 'n', dy: -12 }], ['bloc', 4.6, 0.9, 3, 1.5, 'Q = I t|(C)', { f: 'b' }], ['vec', 7.6, 1.65, 9.1, 1.65, '÷ F', { c: 'n', dy: -12 }], ['bloc', 9.2, 0.9, 3, 1.5, 'n(e^{−})|(mol)', { f: 'v' }], ['vec', 12.2, 1.65, 13.7, 1.65, '× M/z', { c: 'n', dy: -12 }], ['bloc', 13.8, 0.9, 2.8, 1.5, 'm|(g)', { f: 'o' }]] },
  },
  essentiel: [
    ['d', 'Électrolyse', 'Réactions forcées par un courant continu dans un liquide contenant des ions.'],
    ['p', 'Électrodes', 'Anode (pôle +) : oxydation. Cathode (pôle −) : réduction.'],
    ['r', 'Prévision', 'Cathode : oxydant le plus fort. Anode : réducteur le plus fort. L’eau et l’électrode peuvent réagir.'],
    ['f', 'Bilan', T`$n(e^-) = \dfrac{I\,t}{F}$ et $m = \dfrac{I\,t}{z\,F}\,M$, avec $F = 96500$ C/mol.`],
    ['p', 'Anode soluble', 'Le métal de l’anode passe en solution et se dépose à la cathode : purification, dépôts.'],
  ],
  exemples: [
    X('Déposer de l’argent', T`On veut argenter une bague : elle est plongée dans une solution d’ions Ag⁺ avec une intensité de 0,20 A pendant 30 min. Où la placer ? Quelle masse d’argent se dépose ? (Ag : 108 g/mol)`,
      T`L’argent se forme par réduction : Ag⁺ + e⁻ → Ag. La bague est la cathode, reliée au pôle négatif. ¶ $Q = 0{,}20 \times 30 \times 60 = 360$ C. ¶ $n(e^-) = \dfrac{360}{96500} \approx 0{,}00373$ mol $= n(\text{Ag})$. ¶ $m \approx 0{,}00373 \times 108 \approx 0{,}40$ g.`,
      'La bague, à la cathode, reçoit environ 0,40 g d’argent.'),
    X('Électrolyse de l’eau', T`On électrolyse de l’eau acidifiée avec un courant de 0,50 A pendant 1 h 20 min. Calculer les volumes de gaz obtenus (volume molaire 24 L/mol).`,
      T`$t = 80 \times 60 = 4800$ s ; $Q = 0{,}50 \times 4800 = 2400$ C ; $n(e^-) = \dfrac{2400}{96500} \approx 0{,}02487$ mol. ¶ Deux électrons par H₂ : $n(\text{H}_2) \approx 0{,}01244$ mol ; $V \approx 0{,}01244 \times 24 \approx 0{,}30$ L. ¶ Quatre électrons par O₂ : moitié moins, 0,15 L.`,
      'Environ 0,30 L de dihydrogène et 0,15 L de dioxygène.'),
    X('Prévoir une électrolyse', T`On électrolyse une solution de sulfate de zinc avec des électrodes en graphite. On observe un dépôt gris à la cathode et un gaz à l’anode. Interpréter.`,
      T`Espèces : Zn²⁺, SO₄²⁻, H₂O. ¶ Cathode : le dépôt gris est du zinc, Zn²⁺ + 2e⁻ → Zn (la réduction de l’eau, possible, est lente). ¶ Anode : les ions sulfate sont très difficiles à oxyder, c’est l’eau qui l’est : 2H₂O → O₂ + 4H⁺ + 4e⁻.`,
      T`Bilan : $2\,\text{Zn}^{2+} + 2\,\text{H}_2\text{O} \rightarrow 2\,\text{Zn} + \text{O}_2 + 4\,\text{H}^+$.`),
  ],
  exercices: [
    C(1, 'À l’anode d’un électrolyseur se produit :', 'une réduction ¶ une oxydation ¶ une neutralisation ¶ rien', 1, 'L’anode est reliée au pôle positif, qui aspire les électrons.'),
    N(1, 'Quelle quantité d’électricité, en coulombs, traverse un électrolyseur parcouru par 2,0 A pendant 5,0 min ?', 600, T`$Q = I\,t = 2{,}0 \times 300 = 600$ C.`, { unite: 'C', calc: () => 2 * 300 }),
    C(1, 'Pour recouvrir une clé de nickel par électrolyse, on place la clé :', 'à l’anode ¶ à la cathode ¶ entre les électrodes ¶ hors de la solution', 1, 'Les ions Ni²⁺ y sont réduits en nickel.'),
    N(1, 'Combien d’électrons faut-il pour former une molécule de dioxygène à partir de l’eau ?', 4, T`2H₂O → O₂ + 4H⁺ + 4e⁻.`, { calc: () => 4 }),
    C(1, 'Pendant l’électrolyse du sulfate de cuivre avec une anode en cuivre, la concentration des ions Cu²⁺ :', 'augmente ¶ diminue ¶ reste constante ¶ devient nulle', 2, 'Il s’en forme autant à l’anode qu’il en disparaît à la cathode.'),
    N(2, 'Quelle masse de cuivre, en grammes, se dépose quand 9 650 C traversent une solution de sulfate de cuivre ? (Cu : 63,5 g/mol)', 3.175, T`$n(e^-) = \dfrac{9650}{96500} = 0{,}100$ mol ; $n(\text{Cu}) = 0{,}0500$ mol. ¶ $m = 0{,}0500 \times 63{,}5 = 3{,}175$ g.`, { unite: 'g', tol: 0.03, calc: () => (9650 / 96500 / 2) * 63.5 }),
    L(2, T`On électrolyse une solution de chlorure d’étain(II) SnCl₂ avec des électrodes en graphite. Il se dépose un métal à la cathode et un gaz qui décolore l’indigo à l’anode.

1. Écrire les réactions aux électrodes et le bilan.
2. Calculer la masse d’étain et le volume de gaz obtenus avec un courant de 1,0 A pendant 32 min 10 s. (Sn : 118,7 g/mol ; volume molaire 24 L/mol)`,
      T`Cathode : Sn²⁺ + 2e⁻ → Sn ; anode : 2Cl⁻ → Cl₂ + 2e⁻ ; bilan : $\text{Sn}^{2+} + 2\,\text{Cl}^- \rightarrow \text{Sn} + \text{Cl}_2$. ¶ $t = 1930$ s ; $n(e^-) = \dfrac{1930}{96500} = 0{,}0200$ mol ; $n(\text{Sn}) = n(\text{Cl}_2) = 0{,}0100$ mol. ¶ $m = 0{,}0100 \times 118{,}7 \approx$ **1,19 g** ; $V = 0{,}0100 \times 24 =$ **0,24 L**.`),
    N(2, 'On veut déposer 1,08 g d’argent (108 g/mol) avec un courant de 0,50 A. Pendant combien de secondes faut-il faire passer le courant ?', 1930, T`$n(e^-) = n(\text{Ag}) = \dfrac{1{,}08}{108} = 0{,}0100$ mol. ¶ $Q = 0{,}0100 \times 96500 = 965$ C ; $t = \dfrac{965}{0{,}50} = 1930$ s.`, { unite: 's', calc: () => ((1.08 / 108) * 96500) / 0.5, tol: 1e-3 }),
    N(2, 'Au cours d’une électrolyse, 0,010 mol d’un métal M se dépose quand 2 895 C traversent la solution. Quelle est la charge z de l’ion Mᶻ⁺ ?', 3, T`$n(e^-) = \dfrac{2895}{96500} = 0{,}030$ mol. ¶ $z = \dfrac{0{,}030}{0{,}010} = 3$.`, { calc: () => 2895 / 96500 / 0.01, tol: 1e-6 }),
    L(2, T`On électrolyse une solution de nitrate d’argent avec des électrodes en platine. ($E°(\text{Ag}^+/\text{Ag}) = 0{,}80$ V ; $E°(\text{O}_2/\text{H}_2\text{O}) = 1{,}23$ V ; les ions nitrate ne réagissent pas.)

1. Prévoir les réactions aux électrodes.
2. Écrire le bilan. Comment évolue l’acidité de la solution ?
3. Quelle tension minimale théorique faut-il appliquer ?`,
      T`Cathode : l’oxydant le plus fort est Ag⁺ : Ag⁺ + e⁻ → Ag. Anode : seule l’eau peut être oxydée : 2H₂O → O₂ + 4H⁺ + 4e⁻. ¶ $4\,\text{Ag}^+ + 2\,\text{H}_2\text{O} \rightarrow 4\,\text{Ag} + \text{O}_2 + 4\,\text{H}^+$ ; la solution devient plus **acide**. ¶ $1{,}23 - 0{,}80 =$ **0,43 V**.`),
    N(3, 'Une pièce d’acier de surface 200 cm² doit être recouverte d’une couche de nickel de 0,020 mm. Masse volumique du nickel : 8,9 g/cm³ ; Ni : 58,7 g/mol ; intensité 5,0 A. Calculer la durée de l’électrolyse en minutes, arrondie à l’unité.', 39, T`Volume : $200 \times 0{,}0020 = 0{,}40$ cm³ ; masse : $0{,}40 \times 8{,}9 = 3{,}56$ g ; $n(\text{Ni}) = \dfrac{3{,}56}{58{,}7} \approx 0{,}06065$ mol. ¶ $n(e^-) \approx 0{,}1213$ mol ; $Q \approx 0{,}1213 \times 96500 \approx 11705$ C. ¶ $t \approx \dfrac{11705}{5{,}0} \approx 2341$ s, soit environ 39 min.`, { unite: 'min', tol: 0.5, calc: () => ((3.56 / 58.7) * 2 * 96500) / 5 / 60 }),
    L(3, T`**Problème : produire de l’aluminium.** Une cuve industrielle fonctionne sous 4,2 V avec une intensité de 100 000 A. La réaction à la cathode est Al³⁺ + 3e⁻ → Al. (Al : 27 g/mol)

1. Quelle masse d’aluminium la cuve produit-elle en 24 h si toute l’électricité est utilisée ?
2. La production réelle est 740 kg par jour. Calculer le rendement.
3. Calculer l’énergie électrique consommée en un jour, en kWh, puis par kilogramme d’aluminium produit.
4. Un foyer consomme 150 kWh par mois. À combien de kilogrammes d’aluminium cela correspond-il ? Conclure sur l’intérêt du recyclage.`,
      T`$Q = 100000 \times 86400 = 8{,}64 \times 10^9$ C ; $n(\text{Al}) = \dfrac{8{,}64 \times 10^9}{3 \times 96500} \approx 29845$ mol ; $m \approx 29845 \times 27 \approx 806000$ g, soit **806 kg**. ¶ $\dfrac{740}{806} \approx 0{,}92$, soit **92 %**. ¶ $4{,}2 \times 100000 = 420000$ W, soit 420 kW ; $420 \times 24 = 10080$ kWh ; $\dfrac{10080}{740} \approx$ **13,6 kWh par kilogramme**. ¶ $\dfrac{150}{13{,}6} \approx$ **11 kg** seulement : recycler l’aluminium économise beaucoup d’électricité.`),
  ],
  questions: [
    V('Pourquoi utilise-t-on un courant continu et non alternatif ?', 'Avec un courant alternatif, chaque électrode serait tour à tour anode et cathode : les produits se mélangeraient ou se détruiraient.'),
    V('Pourquoi ne peut-on pas préparer du sodium par électrolyse d’eau salée ?', 'L’eau est réduite plus facilement que les ions Na⁺ ; il faut électrolyser le chlorure de sodium fondu, sans eau.'),
    V('Quelle est la différence entre une pile et un électrolyseur ?', 'La pile transforme de l’énergie chimique en énergie électrique grâce à une réaction naturelle ; l’électrolyseur fait l’inverse, avec une réaction forcée.'),
    V('Pourquoi l’eau pure s’électrolyse-t-elle très mal ?', 'Elle contient très peu d’ions et conduit très mal le courant : on y ajoute un acide, une base ou un sel.'),
  ],
  quiz: [
    Q('La cathode est reliée :', 'au pôle positif ¶ au pôle négatif ¶ à la terre ¶ à l’anode', 1, 'Elle reçoit les électrons du générateur.'),
    Q('Dans la solution, le courant est dû au déplacement :', 'des électrons ¶ des ions ¶ des atomes ¶ des molécules d’eau', 1, 'Cations vers la cathode, anions vers l’anode.'),
    Q('Le faraday est la charge :', 'd’un électron ¶ d’une mole d’électrons ¶ d’un ion ¶ d’une pile', 1, '96 500 C/mol.'),
    Q('Lors de l’électrolyse de l’eau, le volume de dihydrogène est :', 'égal à celui de dioxygène ¶ double de celui de dioxygène ¶ la moitié de celui de dioxygène ¶ nul', 1, '2 H₂O → 2 H₂ + O₂.'),
    Q('Une électrolyse à anode soluble permet :', 'de purifier un métal ¶ de produire du dihydrogène ¶ de dessaler l’eau ¶ de produire du courant', 0, 'Exemple : le raffinage du cuivre.'),
    Q('Si on double l’intensité et la durée, la masse déposée est multipliée par :', '2 ¶ 3 ¶ 4 ¶ 8', 2, T`$m$ est proportionnelle à $I \times t$.`),
  ],
  controles: [
    ['argent', () => [(360 / 96500) * 108, 0.4, 0.005]],
    ['H2', () => [(2400 / 96500 / 2) * 24, 0.3, 0.002]],
    ['Al', () => [(8.64e9 / (3 * 96500)) * 0.027, 806, 1]],
  ],
});
