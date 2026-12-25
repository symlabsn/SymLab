// Chimie Première S, C9 : généralisation de l’oxydoréduction en solution aqueuse. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

export default chapitre('pc-1ere-s:C9', {
  source: chimie('chapitre sur la généralisation de l’oxydoréduction et les dosages rédox'),
  objectifs: T`
Étendre la notion de couple rédox aux ions et aux molécules.
Équilibrer une demi-équation en milieu acide.
Écrire l’équation-bilan d’une réaction entre deux couples quelconques.
Décrire un dosage rédox et définir l’équivalence.
Exploiter un dosage pour calculer une concentration.`,
  prerequis: T`
Couples ion métallique/métal et potentiels standards (chapitres C6 à C8).
Concentration molaire, dilution.`,
  cours: T`
## 1. D’autres couples que ceux des métaux
**Expérience.** On verse goutte à goutte une solution **violette** de permanganate de potassium dans une solution acidifiée contenant des ions fer(II), vert pâle. La couleur violette **disparaît** à chaque goutte. La soude ajoutée ensuite donne un précipité **rouille** : les ions Fe²⁺ sont devenus des ions **Fe³⁺**.

Chaque ion Fe²⁺ a **perdu un électron** ; l’ion permanganate les a captés. C’est une réaction d’oxydoréduction, alors qu’aucun métal n’intervient.

**Généralisation.** Un couple oxydant/réducteur peut être formé d’ions ou de molécules. Il existe toujours une demi-équation Ox + $n$ e⁻ ⇌ Red.

| Couple | Demi-équation en milieu acide | $E°$ (V) | Couleurs |
|---|---|---|---|
| MnO₄⁻/Mn²⁺ | MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O | 1,51 | violet / incolore |
| Cr₂O₇²⁻/Cr³⁺ | Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O | 1,33 | orange / vert |
| Fe³⁺/Fe²⁺ | Fe³⁺ + e⁻ ⇌ Fe²⁺ | 0,77 | rouille / vert pâle |
| O₂/H₂O₂ | O₂ + 2H⁺ + 2e⁻ ⇌ H₂O₂ | 0,68 | incolores |
| I₂/I⁻ | I₂ + 2e⁻ ⇌ 2I⁻ | 0,54 | brun / incolore |
| SO₄²⁻/SO₂ | SO₄²⁻ + 4H⁺ + 2e⁻ ⇌ SO₂ + 2H₂O | 0,17 | incolores |
| S₄O₆²⁻/S₂O₃²⁻ | S₄O₆²⁻ + 2e⁻ ⇌ 2S₂O₃²⁻ | 0,08 | incolores |

La règle du gamma et la comparaison des potentiels s’appliquent de la même façon.

## 2. Équilibrer une demi-équation en milieu acide
Exemple : MnO₄⁻/Mn²⁺.

1. L’élément principal : un Mn de chaque côté.
2. L’**oxygène**, avec des molécules d’eau : MnO₄⁻ ⇌ Mn²⁺ + **4H₂O**.
3. L’**hydrogène**, avec des ions H⁺ : MnO₄⁻ + **8H⁺** ⇌ Mn²⁺ + 4H₂O.
4. Les **charges**, avec des électrons : à gauche $-1 + 8 = +7$, à droite $+2$. Il faut **5e⁻** à gauche.

$$\text{MnO}_4^- + 8\,\text{H}^+ + 5\,e^- \rightleftharpoons \text{Mn}^{2+} + 4\,\text{H}_2\text{O}$$

Pour écrire avec H₃O⁺, on remplace chaque H⁺ par H₃O⁺ et on ajoute autant de molécules d’eau de l’autre côté.

## 3. L’équation-bilan
On multiplie les demi-équations pour échanger le même nombre d’électrons, on additionne, puis on **simplifie** H⁺ et H₂O.

(Fe²⁺ → Fe³⁺ + e⁻) × 5 et MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O donnent :

$$5\,\text{Fe}^{2+} + \text{MnO}_4^- + 8\,\text{H}^+ \rightarrow 5\,\text{Fe}^{3+} + \text{Mn}^{2+} + 4\,\text{H}_2\text{O}$$

Vérification des charges : $5 \times 2 - 1 + 8 = 17$ à gauche et $5 \times 3 + 2 = 17$ à droite.

## 4. Principe d’un dosage
**Doser** (ou titrer) une espèce en solution, c’est déterminer sa **concentration** en la faisant réagir avec une solution de concentration connue.

[[montage]]

La réaction de dosage doit être **totale**, **rapide** et **unique** ; il faut aussi un moyen de **voir** sa fin.

**Équivalence.** C’est le moment où les deux réactifs ont été introduits dans les **proportions de l’équation** : l’un et l’autre sont entièrement consommés.

## 5. Dosage des ions fer(II) par le permanganate
On place dans l’erlenmeyer un volume $V_1$ de solution d’ions Fe²⁺, acidifiée par de l’acide sulfurique. On verse la solution de permanganate de concentration $C_2$.

- **Avant** l’équivalence : le permanganate versé disparaît, la solution reste presque incolore.
- **À** l’équivalence, au volume $V_{2}$ : la première goutte en excès donne une **teinte rose persistante**.

D’après l’équation, il faut 5 fois plus d’ions Fe²⁺ que d’ions MnO₄⁻ :

$$\frac{n(\text{Fe}^{2+})}{5} = n(\text{MnO}_4^-) \qquad \text{donc} \qquad C_1 V_1 = 5\,C_2 V_2$$

**Pourquoi l’acide sulfurique ?** Il fournit les ions H⁺ nécessaires. On n’utilise pas l’acide chlorhydrique, car les ions Cl⁻ seraient eux aussi oxydés par le permanganate, ni l’acide nitrique, car les ions NO₃⁻ oxyderaient le fer(II).

## 6. Dosage du diiode par le thiosulfate
$$\text{I}_2 + 2\,\text{S}_2\text{O}_3^{2-} \rightarrow 2\,\text{I}^- + \text{S}_4\text{O}_6^{2-}$$

La solution brune de diiode pâlit. Près de la fin, on ajoute de l’**empois d’amidon**, qui devient **bleu foncé** avec le diiode. L’équivalence est la **disparition** de la couleur bleue : $n(\text{I}_2) = \dfrac{n(\text{S}_2\text{O}_3^{2-})}{2}$.

**Dosage en retour (ou par différence).** Quand la réaction est lente, on introduit un **excès connu** de réactif, puis on dose ce qui reste. C’est ainsi que l’on dose la vitamine C d’un jus de citron ou de bissap avec le diiode.

## 7. Erreurs fréquentes
- Équilibrer l’hydrogène avant l’oxygène.
- Oublier le coefficient 5 et écrire $C_1V_1 = C_2V_2$.
- Écrire « 2I₂ » pour le couple I₂/I⁻ : il faut **un** I₂ et **deux** I⁻.
- Dire que l’équivalence est « quand la solution devient violette foncée » : c’est la première teinte rose qui persiste.`,
  figures: {
    montage: { titre: 'Dosage des ions fer(II) par une solution de permanganate de potassium.', vue: [-0.5, 13, -0.6, 11], l: 420, h: 380, objets: [['seg', 1, 0, 1, 10.4, { e: 4, c: 'g' }], ['rect', 0, -0.2, 7, 0.3, { f: 'g', c: 'g' }], ['seg', 1, 7.6, 4, 7.6, { e: 3, c: 'g' }], ['rect', 4, 5.4, 0.7, 5, { f: '#e2e8f0', c: 'n' }], ['rect', 4, 5.4, 0.7, 4.1, { f: '#7e22ce', c: 'n' }], ['poly', [[4.15, 5.4], [4.3, 4.4], [4.4, 4.4], [4.55, 5.4]], { f: '#7e22ce', c: 'n' }], ['rect', 3.85, 5, 1, 0.35, { f: 'n', c: 'n' }], ['poly', [[3.95, 3.9], [3.95, 2.9], [2.5, 0.5], [6.2, 0.5], [4.75, 2.9], [4.75, 3.9]], { ouvert: true, c: 'n', e: 2 }], ['poly', [[3.28, 1.8], [2.5, 0.5], [6.2, 0.5], [5.42, 1.8]], { f: '#dcfce7', c: 'v' }], ['seg', 5, 8.4, 6.2, 8.4, { c: 'g' }], ['txt', 6.4, 8.7, 'burette graduée :', { a: 'start', s: 13 }], ['txt', 6.4, 8, 'MnO_4^{−}, concentration C_2', { a: 'start', s: 13, c: '#7e22ce' }], ['seg', 5.3, 2.2, 6.6, 2.7, { c: 'g' }], ['txt', 6.8, 3, 'erlenmeyer : volume V_1', { a: 'start', s: 13 }], ['txt', 6.8, 2.3, 'de solution de Fe^{2+}', { a: 'start', s: 13, c: 'v' }], ['txt', 6.8, 1.6, '+ acide sulfurique', { a: 'start', s: 13 }], ['ell', 4.35, 0.75, 0.6, 0.12, { f: 'n', c: 'n' }], ['txt', 7.6, -0.1, 'agitateur', { a: 'start', s: 12, c: 'g' }]] },
  },
  essentiel: [
    ['m', 'Demi-équation en milieu acide', 'Élément principal ; O avec H₂O ; H avec H⁺ ; charges avec e⁻.'],
    ['f', 'Permanganate', T`$\text{MnO}_4^- + 8\,\text{H}^+ + 5\,e^- \rightleftharpoons \text{Mn}^{2+} + 4\,\text{H}_2\text{O}$ (violet → incolore).`],
    ['d', 'Équivalence', 'Les réactifs ont été mélangés dans les proportions de l’équation ; ils sont tous deux entièrement consommés.'],
    ['f', 'Fe²⁺ et MnO₄⁻', T`$C_1 V_1 = 5\,C_2 V_2$ à l’équivalence.`],
    ['f', 'I₂ et S₂O₃²⁻', T`$n(\text{S}_2\text{O}_3^{2-}) = 2\,n(\text{I}_2)$ à l’équivalence ; indicateur : empois d’amidon.`],
  ],
  exemples: [
    X('Équilibrer avec le dichromate', T`Écrire l’équation de l’oxydation des ions Fe²⁺ par les ions dichromate Cr₂O₇²⁻ en milieu acide.`,
      T`Cr₂O₇²⁻ → 2Cr³⁺ ; oxygène : + 7H₂O à droite ; hydrogène : + 14H⁺ à gauche ; charges : gauche $-2 + 14 = 12$, droite $6$, donc 6e⁻ à gauche. ¶ (Fe²⁺ → Fe³⁺ + e⁻) × 6. ¶ $\text{Cr}_2\text{O}_7^{2-} + 6\,\text{Fe}^{2+} + 14\,\text{H}^+ \rightarrow 2\,\text{Cr}^{3+} + 6\,\text{Fe}^{3+} + 7\,\text{H}_2\text{O}$. ¶ Charges : $-2 + 12 + 14 = 24$ et $6 + 18 = 24$.`,
      'L’équation est équilibrée : 24 charges positives de chaque côté.'),
    X('Exploiter un dosage', T`On dose 20,0 mL d’une solution d’ions Fe²⁺ par du permanganate à 0,0200 mol/L. L’équivalence est obtenue pour 12,5 mL. Calculer la concentration des ions Fe²⁺.`,
      T`À l’équivalence, $C_1 V_1 = 5\,C_2 V_2$. ¶ $C_1 = \dfrac{5 \times 0{,}0200 \times 12{,}5}{20{,}0} = 0{,}0625$ mol/L.`,
      'La concentration en ions Fe²⁺ est 0,0625 mol/L.'),
    X('Dosage du diiode', T`On dose 25,0 mL de solution de diiode par du thiosulfate de sodium à 0,100 mol/L ; il en faut 15,0 mL. Calculer la concentration en diiode.`,
      T`$n(\text{S}_2\text{O}_3^{2-}) = 0{,}100 \times 0{,}0150 = 0{,}00150$ mol. ¶ $n(\text{I}_2) = \dfrac{0{,}00150}{2} = 0{,}000750$ mol. ¶ $C = \dfrac{0{,}000750}{0{,}0250} = 0{,}0300$ mol/L.`,
      'La concentration en diiode est 0,0300 mol/L.'),
  ],
  exercices: [
    C(1, 'Pour équilibrer l’élément oxygène d’une demi-équation en milieu acide, on ajoute :', 'O₂ ¶ H₂O ¶ HO⁻ ¶ des électrons', 1, 'Puis on équilibre H avec H⁺.'),
    N(1, 'Combien d’électrons l’ion permanganate MnO₄⁻ capte-t-il pour donner Mn²⁺ ?', 5, T`Charges : $-1 + 8 = 7$ à gauche et $2$ à droite ; $7 - 2 = 5$.`, { calc: () => 7 - 2 }),
    C(1, 'À l’équivalence du dosage de Fe²⁺ par MnO₄⁻, on observe :', 'un précipité bleu ¶ une teinte rose persistante ¶ un dégagement de gaz ¶ une couleur verte', 1, 'La première goutte de permanganate en excès colore la solution.'),
    C(1, 'L’espèce oxydée dans la réaction I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻ est :', 'I₂ ¶ S₂O₃²⁻ ¶ I⁻ ¶ S₄O₆²⁻', 1, 'Deux ions thiosulfate perdent deux électrons.'),
    N(1, 'Combien d’ions H⁺ faut-il pour équilibrer SO₄²⁻ + … H⁺ + 2e⁻ ⇌ SO₂ + 2H₂O ?', 4, T`Deux molécules d’eau contiennent $2 \times 2 = 4$ atomes d’hydrogène.`, { calc: () => 4 }),
    L(2, T`Écrire les demi-équations en milieu acide des couples :

a) ClO⁻/Cl⁻ ; b) H₂O₂/H₂O ; c) NO₃⁻/NO ; d) CO₂/H₂C₂O₄ (acide oxalique).`,
      T`a) $\text{ClO}^- + 2\,\text{H}^+ + 2\,e^- \rightleftharpoons \text{Cl}^- + \text{H}_2\text{O}$ ¶ b) $\text{H}_2\text{O}_2 + 2\,\text{H}^+ + 2\,e^- \rightleftharpoons 2\,\text{H}_2\text{O}$ ¶ c) $\text{NO}_3^- + 4\,\text{H}^+ + 3\,e^- \rightleftharpoons \text{NO} + 2\,\text{H}_2\text{O}$ ¶ d) $2\,\text{CO}_2 + 2\,\text{H}^+ + 2\,e^- \rightleftharpoons \text{H}_2\text{C}_2\text{O}_4$`),
    N(2, 'On dose 10,0 mL d’une solution d’ions Fe²⁺ par du permanganate à 0,010 mol/L. Volume à l’équivalence : 16,0 mL. Calculer la concentration des ions Fe²⁺ en mol/L.', 0.08, T`$C_1 = \dfrac{5 \times 0{,}010 \times 16{,}0}{10{,}0} = 0{,}080$ mol/L.`, { unite: 'mol/L', tol: 1e-6, calc: () => (5 * 0.01 * 16) / 10 }),
    L(2, T`Le cuivre est attaqué par l’acide nitrique dilué ; il se forme des ions Cu²⁺ et du monoxyde d’azote NO.

1. Écrire les deux demi-équations puis le bilan.
2. Pourquoi l’acide chlorhydrique n’attaque-t-il pas le cuivre ? ($E°(\text{NO}_3^-/\text{NO}) = 0{,}96$ V ; $E°(\text{Cu}^{2+}/\text{Cu}) = 0{,}34$ V)
3. Au contact de l’air, NO donne un gaz roux toxique, NO₂. Écrire l’équation. Quelle précaution faut-il prendre ?`,
      T`(Cu → Cu²⁺ + 2e⁻) × 3 et (NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O) × 2 : $3\,\text{Cu} + 2\,\text{NO}_3^- + 8\,\text{H}^+ \rightarrow 3\,\text{Cu}^{2+} + 2\,\text{NO} + 4\,\text{H}_2\text{O}$. ¶ Son oxydant est H⁺, de potentiel 0 V, plus petit que 0,34 V ; celui de l’acide nitrique est NO₃⁻, de potentiel 0,96 V. ¶ $2\,\text{NO} + \text{O}_2 \rightarrow 2\,\text{NO}_2$ ; travailler sous une **hotte**, en petite quantité.`),
    N(2, 'Quel volume, en millilitres, de permanganate à 0,020 mol/L faut-il pour oxyder les ions Fe²⁺ de 50 mL de solution à 0,040 mol/L ?', 20, T`$n(\text{Fe}^{2+}) = 0{,}050 \times 0{,}040 = 0{,}0020$ mol ; $n(\text{MnO}_4^-) = \dfrac{0{,}0020}{5} = 0{,}00040$ mol. ¶ $V = \dfrac{0{,}00040}{0{,}020} = 0{,}020$ L, soit 20 mL.`, { unite: 'mL', tol: 1e-6, calc: () => ((0.05 * 0.04) / 5 / 0.02) * 1000 }),
    L(2, T`L’eau oxygénée peut réduire le permanganate : couple O₂/H₂O₂.

1. Écrire la demi-équation d’oxydation de H₂O₂.
2. Écrire l’équation de la réaction avec MnO₄⁻ en milieu acide.
3. On dose 10,0 mL d’eau oxygénée diluée par du permanganate à 0,020 mol/L ; il en faut 18,0 mL. Calculer la concentration de H₂O₂.`,
      T`H₂O₂ → O₂ + 2H⁺ + 2e⁻. ¶ On multiplie par 5 et par 2 et on simplifie les H⁺ ($16 - 10 = 6$) : $2\,\text{MnO}_4^- + 5\,\text{H}_2\text{O}_2 + 6\,\text{H}^+ \rightarrow 2\,\text{Mn}^{2+} + 5\,\text{O}_2 + 8\,\text{H}_2\text{O}$. ¶ $n(\text{H}_2\text{O}_2) = \dfrac52 \times 0{,}020 \times 18{,}0 = 0{,}90$ mmol dans 10,0 mL, donc $C =$ **0,090 mol/L**.`),
    N(3, T`Un comprimé contre l’anémie contient des ions Fe²⁺. On le dissout dans l’acide sulfurique et on complète à 100 mL. On dose 20,0 mL de cette solution par du permanganate à 0,0050 mol/L : 11,4 mL sont versés à l’équivalence. Quelle masse de fer, en milligrammes, contient le comprimé ? (Fe : 56 g/mol). Arrondir à l’unité.`, 80, T`$n(\text{Fe}^{2+}) = 5 \times 0{,}0050 \times 11{,}4 = 0{,}285$ mmol dans 20,0 mL. ¶ Dans 100 mL : $5 \times 0{,}285 = 1{,}425$ mmol. ¶ $m = 1{,}425 \times 56 = 79{,}8$ mg.`, { unite: 'mg', tol: 0.5, calc: () => 5 * 0.005 * 11.4 * 5 * 56 }),
    L(3, T`**Problème : la vitamine C du jus de bissap.** On prélève 20,0 mL de jus et on y ajoute 10,0 mL de diiode à 0,0050 mol/L (excès). On dose le diiode restant par du thiosulfate à 0,0050 mol/L : il en faut 12,0 mL. Couple de la vitamine C : C₆H₆O₆/C₆H₈O₆ ; $M(\text{C}_6\text{H}_8\text{O}_6) = 176$ g/mol.

1. Écrire l’équation de la réaction entre le diiode et la vitamine C, puis celle du dosage.
2. Calculer la quantité initiale de diiode et la quantité restante.
3. En déduire la quantité, puis la masse de vitamine C dans les 20,0 mL de jus.
4. Quelle masse trouve-t-on dans un verre de 200 mL ? L’apport conseillé est d’environ 110 mg par jour. Commenter. Pourquoi ne faut-il pas trop chauffer le jus ?`,
      T`$\text{C}_6\text{H}_8\text{O}_6 + \text{I}_2 \rightarrow \text{C}_6\text{H}_6\text{O}_6 + 2\,\text{H}^+ + 2\,\text{I}^-$ ; $\text{I}_2 + 2\,\text{S}_2\text{O}_3^{2-} \rightarrow 2\,\text{I}^- + \text{S}_4\text{O}_6^{2-}$. ¶ Initiale : $10{,}0 \times 0{,}0050 = 0{,}050$ mmol ; restante : $\dfrac{12{,}0 \times 0{,}0050}{2} = 0{,}030$ mmol. ¶ $0{,}050 - 0{,}030 = 0{,}020$ mmol, et $0{,}020 \times 176 \approx 3{,}5$ : environ **3,5 mg**. ¶ Dix fois plus, environ **35 mg**, soit à peu près le tiers de l’apport conseillé ; la vitamine C est détruite par la chaleur et par le dioxygène de l’air.`),
  ],
  questions: [
    V('Pourquoi acidifie-t-on la solution avant un dosage au permanganate ?', 'La réduction de MnO₄⁻ en Mn²⁺ consomme des ions H⁺ ; sans acide, il se forme un solide brun, MnO₂.'),
    V('Pourquoi n’a-t-on pas besoin d’indicateur coloré avec le permanganate ?', 'Il est lui-même très coloré alors que l’ion Mn²⁺ est incolore : la fin du dosage se voit directement.'),
    V('Pourquoi ajoute-t-on l’empois d’amidon seulement vers la fin ?', 'Avec beaucoup de diiode, il forme un composé qui se détruit mal et la fin serait difficile à voir.'),
    V('Que signifie « réaction totale » dans un dosage ?', 'Elle se poursuit jusqu’à la disparition complète d’un des réactifs.'),
  ],
  quiz: [
    Q('La couleur de l’ion permanganate est :', 'orange ¶ violette ¶ bleue ¶ verte', 1, 'L’ion dichromate, lui, est orange.'),
    Q('Dans une demi-équation, les charges s’équilibrent avec :', 'de l’eau ¶ des ions H⁺ ¶ des électrons ¶ du dioxygène', 2, 'C’est la dernière étape.'),
    Q('À l’équivalence d’un dosage :', 'les volumes sont égaux ¶ les réactifs sont dans les proportions de l’équation ¶ les concentrations sont égales ¶ la burette est vide', 1, 'Les volumes dépendent des concentrations.'),
    Q('Le diiode oxyde les ions thiosulfate car :', 'son potentiel est plus grand ¶ son potentiel est plus petit ¶ il est brun ¶ il est solide', 0, '0,54 V contre 0,08 V.'),
    Q('Pour une mole de MnO₄⁻, on oxyde :', '1 mole de Fe²⁺ ¶ 2 moles de Fe²⁺ ¶ 5 moles de Fe²⁺ ¶ 8 moles de Fe²⁺', 2, 'Cinq électrons sont échangés.'),
    Q('La verrerie qui sert à verser la solution titrante est :', 'la pipette ¶ la burette graduée ¶ l’éprouvette ¶ la fiole jaugée', 1, 'On y lit le volume versé.'),
  ],
  controles: [
    ['bissap', () => [0.02 * 176, 3.5, 0.05]],
    ['eau oxygénée', () => [(2.5 * 0.02 * 18) / 10, 0.09, 1e-9]],
  ],
});
