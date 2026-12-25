// SVT Première S, L12 : la fermentation. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L12', {
  source: programme('Première S1 et S2', 'thème 4, libération d’énergie : fermentation'),
  objectifs: T`
Mettre en évidence une fermentation.
Distinguer fermentation alcoolique et fermentation lactique.
Écrire les bilans et comparer les rendements avec la respiration.
Citer des applications et expliquer les conditions à respecter.`,
  prerequis: T`
Respiration cellulaire et glycolyse (leçon L11).
Équations bilans et masses molaires (chimie).`,
  cours: T`
## 1. Vivre sans dioxygène
**Expérience.** On met des levures dans une solution de glucose, dans un flacon **plein et fermé** (sans air), relié à un tube d’eau de chaux.

[[montage]]

**Observations.** Des bulles se dégagent ; l’eau de chaux se trouble ; le mélange tiédit à peine ; le glucose diminue ; le liquide sent l’**alcool**.

**Interprétation.** Sans dioxygène, les levures transforment le glucose en **éthanol** et en **dioxyde de carbone** : c’est la **fermentation alcoolique**.

**Définition.** Une **fermentation** est une dégradation **incomplète** d’un nutriment, **sans dioxygène**, qui laisse un **déchet organique** encore riche en énergie.

## 2. La fermentation alcoolique
$$\text{C}_6\text{H}_{12}\text{O}_6 \rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 + \text{énergie}\quad(2\ \text{ATP})$$

Elle est réalisée par les **levures**. **Applications** : le **pain** (le CO₂ fait lever la pâte, l’alcool s’évapore à la cuisson), les boissons fermentées, le bioéthanol.

## 3. La fermentation lactique
$$\text{C}_6\text{H}_{12}\text{O}_6 \rightarrow 2\,\text{CH}_3\text{CHOHCOOH} + \text{énergie}\quad(2\ \text{ATP})$$

Elle ne dégage **pas de gaz**. Elle est réalisée par des **bactéries lactiques** : le lactose du lait donne de l’**acide lactique**, le pH baisse et la caséine coagule. **Applications** : lait caillé (sow), yaourt, pâte de mil fermentée.

Les **cellules musculaires** la font aussi lors d’un effort bref et intense : le dioxygène n’arrive pas assez vite, et le muscle produit du **lactate**.

## 4. Pourquoi la cellule fermente-t-elle ?
Les deux fermentations commencent par la **glycolyse** : elle donne 2 ATP, 2 pyruvates et des **transporteurs réduits**. Sans dioxygène, la chaîne respiratoire ne peut pas les réoxyder. La fermentation le fait à sa place : le pyruvate est réduit en éthanol ou en lactate, les transporteurs sont de nouveau disponibles et la glycolyse continue.

[[bilan]]

## 5. Comparer respiration et fermentation
| | Respiration | Fermentation alcoolique |
|---|---|---|
| Dioxygène | nécessaire | inutile |
| Lieu | hyaloplasme puis mitochondrie | hyaloplasme |
| Dégradation du glucose | complète | incomplète |
| Produits | CO₂ et H₂O | éthanol et CO₂ |
| ATP par glucose | 36 | 2 |
| Rendement | environ 38 % | environ 2 % |

**Rendement de la fermentation** : $\dfrac{2 \times 30{,}5}{2860} \approx 0{,}021$.

L’essentiel de l’énergie reste dans l’éthanol, qui peut brûler.

**Effet Pasteur.** Des levures placées à l’air consomment **moins** de glucose et se multiplient **davantage** qu’à l’abri de l’air : la respiration est plus efficace.

[[levures]]

## 6. Conditions, conservation et santé
- **Température** : 25 à 45 °C selon les microorganismes ; le froid ralentit la fermentation, la chaleur tue les microorganismes (pasteurisation).
- **Hygiène** : un lait mal conservé peut contenir des bactéries dangereuses. On utilise des récipients propres, du lait bouilli puis refroidi, et un ferment sain.
- L’éthanol est **toxique** : il altère les réflexes, le foie et le cerveau, crée une **dépendance**, et il est dangereux au volant et pendant la grossesse.

## 7. Autres fermentations
La **fermentation butyrique** (beurre rance) et la **méthanisation** : des bactéries transforment des déchets organiques en **biogaz**, riche en méthane, utilisé pour la cuisine ou l’électricité. Dans la vinification ratée, la transformation de l’alcool en **vinaigre** n’est pas une vraie fermentation : elle demande du dioxygène.`,
  figures: {
    montage: { titre: 'Fermentation alcoolique de levures à l’abri de l’air.', vue: [-1.4, 13.4, -1.4, 6.8], l: 440, objets: [['rect', 0.6, 0.02, 3.8, 3.9, { f: '#fde68a', c: '#fde68a' }], ['poly', [[1.6, 5.4], [1.6, 4.4], [0.5, 3.8], [0.5, 0], [4.5, 0], [4.5, 3.8], [3.4, 4.4], [3.4, 5.4]], { ouvert: true, c: 'n', e: 2.4 }], ['rect', 1.6, 4.9, 1.8, 0.6, { f: '#92400e', c: 'n' }], ['poly', [[2.5, 4.4], [2.5, 6.2], [9.2, 6.2], [9.2, 1]], { ouvert: true, c: 'b', e: 3 }], ...[[1.3, 1], [2, 2.2], [3.1, 1.6], [3.7, 2.9], [1.5, 3.1], [2.8, 0.7]].map(([x, y]) => ['cer', x, y, 0.12, { f: '#fff', c: 'b' }]), ['rect', 8.4, 0.35, 1.6, 2.4, { f: '#cbd5e1', c: '#cbd5e1' }], ['poly', [[8.35, 4], [8.35, 0.3], [10.05, 0.3], [10.05, 4]], { ouvert: true, c: 'n', e: 2.4 }], ['txt', 2.5, -0.7, 'levures + glucose, sans air', { s: 13 }], ['txt', 9.2, -0.7, 'eau de chaux troublée', { s: 13 }], ['txt', 5.9, 5.7, 'CO_2', { s: 13, c: 'b' }]] },
    bilan: { titre: 'Du glucose au pyruvate, puis trois voies possibles.', vue: [-0.4, 17.6, -0.4, 6.6], l: 500, objets: [['bloc', 0, 2.4, 2.8, 1.4, 'glucose', { f: 'j', s: 14 }], ['vec', 2.9, 3.1, 5.9, 3.1, 'glycolyse', { c: 'n', dy: -12 }], ['txt', 4.4, 2.45, '2 ATP', { s: 13, c: 'r' }], ['bloc', 6, 2.4, 2.8, 1.4, '2 pyruvates', { f: 'o', s: 12 }], ['vec', 8.9, 3.6, 11.9, 5.4, 'avec O_2', { c: 'b', dx: -26, dy: -12 }], ['vec', 8.9, 3.1, 11.9, 3.1, 'levures', { c: 'v', dy: -11 }], ['vec', 8.9, 2.6, 11.9, 0.8, 'bactéries', { c: 'r', dx: -30, dy: 16 }], ['bloc', 12, 4.7, 5.2, 1.4, 'CO_2 + H_2O|34 ATP de plus', { f: 'b', s: 13 }], ['bloc', 12, 2.4, 5.2, 1.4, 'éthanol + CO_2', { f: 'v', s: 13 }], ['bloc', 12, 0.1, 5.2, 1.4, 'acide lactique', { f: 'r', s: 13 }]] },
    levures: { titre: 'Croissance de levures avec et sans dioxygène, à partir de la même masse de glucose.', vue: [0, 11.4, 0, 92], l: 420, h: 230, axes: { x: 'temps (h)', y: 'levures (mg)', px: 2, py: 20 }, courbes: [[(t) => 4 + 72 / (1 + Math.exp(-1.1 * (t - 5))), { c: 'b', e: 2.8, nom: 'avec O_2', en: 7, dx: -36, dy: -4 }], [(t) => 4 + 9 / (1 + Math.exp(-0.9 * (t - 5))), { c: 'r', e: 2.8, nom: 'sans O_2', en: 9.4, dy: -14 }]] },
  },
  essentiel: [
    ['d', 'Fermentation', 'Dégradation incomplète d’un nutriment, sans dioxygène, avec un déchet organique.'],
    ['f', 'Alcoolique', T`$\text{C}_6\text{H}_{12}\text{O}_6 \rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2$, par les levures.`],
    ['f', 'Lactique', T`$\text{C}_6\text{H}_{12}\text{O}_6 \rightarrow 2\,\text{CH}_3\text{CHOHCOOH}$, sans dégagement de gaz.`],
    ['p', 'Énergie', '2 ATP par glucose, contre 36 pour la respiration.'],
    ['p', 'Rôle', 'Elle réoxyde les transporteurs : la glycolyse peut continuer.'],
  ],
  exemples: [
    X('Reconnaître un métabolisme', T`Des levures absorbent 10 mL de O₂ et rejettent 30 mL de CO₂ en présence de glucose. Font-elles la respiration, la fermentation ou les deux ?`,
      T`La respiration de glucose rejette autant de CO₂ qu’elle absorbe de O₂ : 10 mL. ¶ Il reste $30 - 10 = 20$ mL de CO₂ produits sans O₂. ¶ Ces 20 mL viennent de la fermentation alcoolique.`,
      'Les deux à la fois. Un quotient CO₂/O₂ supérieur à 1 signale une fermentation.'),
    X('Quantité de glucose consommée', T`Reprendre les données précédentes et comparer le glucose utilisé par chaque voie.`,
      T`Respiration : 6 CO₂ par glucose ; 10 mL correspondent à $\dfrac{10}{6} \approx 1{,}67$ unité de glucose. ¶ Fermentation : 2 CO₂ par glucose ; 20 mL correspondent à $\dfrac{20}{2} = 10$ unités. ¶ Rapport : $\dfrac{10}{1{,}67} \approx 6$.`,
      'La fermentation a consommé six fois plus de glucose, pour bien moins d’ATP.'),
    X('Le sprinteur', T`Pendant un 100 m, la concentration de lactate dans le sang d’un athlète passe de 1 à 10 mmol/L, alors que sa consommation de O₂ change peu. Expliquer.`,
      T`L’effort est si bref que le dioxygène n’arrive pas assez vite aux muscles. ¶ Les cellules musculaires utilisent la glycolyse et la fermentation lactique. ¶ Le lactate passe dans le sang ; il sera ensuite réutilisé par le foie et le cœur.`,
      'L’énergie vient surtout de réserves d’ATP et de la fermentation lactique.'),
  ],
  exercices: [
    C(1, 'La fermentation alcoolique produit :', 'de l’eau et du CO₂ ¶ de l’éthanol et du CO₂ ¶ de l’acide lactique seul ¶ du dioxygène', 1, 'Elle est faite par les levures.'),
    C(1, 'Une fermentation se déroule dans :', 'la mitochondrie ¶ le hyaloplasme ¶ le noyau ¶ l’appareil de Golgi', 1, 'Comme la glycolyse.'),
    C(1, 'Le lait caille parce que :', 'il refroidit ¶ l’acide lactique fait coaguler la caséine ¶ l’alcool détruit la crème ¶ l’eau s’évapore', 1, 'Le pH baisse.'),
    N(1, 'Combien de molécules d’ATP une levure obtient-elle en faisant fermenter 10 molécules de glucose ?', 20, T`$10 \times 2 = 20$.`, { calc: () => 20 }),
    C(1, 'La pâte à pain lève grâce :', 'à l’éthanol ¶ au dioxyde de carbone ¶ au dioxygène ¶ à la vapeur d’eau seule', 1, 'Les bulles de gaz gonflent la pâte.'),
    N(2, 'Quelle masse d’éthanol, en grammes, obtient-on par fermentation complète de 90 g de glucose ? (glucose : 180 g/mol ; éthanol : 46 g/mol)', 46, T`$n = \dfrac{90}{180} = 0{,}5$ mol de glucose, donc 1 mol d’éthanol : $1 \times 46 = 46$ g.`, { unite: 'g', calc: () => (90 / 180) * 2 * 46, tol: 1e-6 }),
    N(2, 'Dans la même transformation (90 g de glucose), quel volume de CO₂, en litres, se dégage-t-il ? (24 L/mol)', 24, T`Il se forme $2 \times 0{,}5 = 1$ mol de CO₂, soit 24 L.`, { unite: 'L', calc: () => (90 / 180) * 2 * 24, tol: 1e-6 }),
    L(2, T`On prépare trois pâtes identiques : A à 5 °C, B à 30 °C, C à 30 °C sans levure. Après une heure, B a doublé de volume, A et C n’ont pas changé.

1. Que montre la comparaison de B et C ? de A et B ?
2. Que deviendra la pâte A si on la place ensuite à 30 °C ? Pourquoi ?
3. Pourquoi ne sent-on pas l’alcool dans le pain cuit ?`,
      T`B et C : la **levure** est responsable du gonflement. A et B : la fermentation demande une **température** convenable. ¶ Elle **lèvera** : le froid ralentit les enzymes sans les détruire. ¶ L’éthanol, très volatil, s’**évapore** pendant la cuisson.`),
    L(2, T`On suit la préparation du lait caillé à 40 °C.

| Temps (h) | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| Lactose (g/L) | 50 | 47 | 42 | 37 | 35 |
| pH | 6,6 | 6,2 | 5,2 | 4,5 | 4,3 |

1. Décrire l’évolution des deux grandeurs et les relier.
2. Le lait coagule quand le pH descend sous 4,6. À quel moment ?
3. Pourquoi la réaction ralentit-elle à la fin, alors qu’il reste du lactose ?`,
      T`Le lactose **diminue**, le pH **baisse** : le lactose devient de l’**acide lactique**. ¶ Entre 4 et 6 h, vers **6 h**. ¶ Le milieu devenu trop **acide** gêne les bactéries et leurs enzymes ; c’est aussi pourquoi le lait caillé se conserve mieux que le lait.`),
    N(2, 'Une cellule a besoin de 720 molécules d’ATP. Combien de molécules de glucose de plus consomme-t-elle si elle fermente (2 ATP) au lieu de respirer (36 ATP) ?', 340, T`Fermentation : $\dfrac{720}{2} = 360$ ; respiration : $\dfrac{720}{36} = 20$. ¶ Différence : $360 - 20 = 340$.`, { calc: () => 720 / 2 - 720 / 36 }),
    N(3, 'Des levures absorbent 12 mL de O₂ et rejettent 36 mL de CO₂. Quel pourcentage du glucose consommé est utilisé par la fermentation ? Arrondir à l’unité.', 86, T`Respiration : 12 mL de CO₂, soit $\dfrac{12}{6} = 2$ unités de glucose. ¶ Fermentation : $36 - 12 = 24$ mL, soit $\dfrac{24}{2} = 12$ unités. ¶ Part : $\dfrac{12}{14} \approx 0{,}857$ : environ 86 %.`, { unite: '%', tol: 0.5, calc: () => (100 * 12) / 14 }),
    L(3, T`**L’effet Pasteur.** On cultive des levures avec 1 g de glucose dans deux conditions.

| | Avec air | Sans air |
|---|---|---|
| Glucose consommé (g) | 1 | 1 |
| Levures formées (g) | 0,6 | 0,02 |
| Éthanol formé (g) | 0 | 0,46 |
| Mitochondries | nombreuses | rares, petites |

1. Calculer le rapport des masses de levures formées. Expliquer la différence par les bilans en ATP.
2. La masse d’éthanol est-elle en accord avec l’équation de la fermentation (glucose 180, éthanol 46 g/mol) ? Que peut-on dire de la masse de glucose servant à construire des levures ?
3. Pour produire de la levure de boulangerie, puis de l’éthanol, quelles conditions choisir ?`,
      T`$\dfrac{0{,}6}{0{,}02} = 30$. La respiration donne 36 ATP par glucose, la fermentation 2, soit **18 fois plus** d’énergie : les synthèses et les divisions sont bien plus nombreuses. ¶ Maximum théorique : $\dfrac{2 \times 46}{180} \approx 0{,}511$ g pour 1 g. On trouve 0,46 g, soit 90 % : la plus grande partie du glucose a fermenté, le reste (environ 0,1 g) a servi à d’autres produits et aux **synthèses**. ¶ Levure : milieu **aéré** et sucré ; éthanol : cuve **fermée**, sans air, à température modérée.`),
  ],
  questions: [
    V('Pourquoi ne faut-il pas fermer complètement une bouteille où un jus fermente ?', 'Le CO₂ produit augmente la pression : la bouteille peut éclater.'),
    V('Pourquoi un muscle fatigué brûle-t-il pendant l’effort ?', 'L’effort intense s’accompagne d’une acidification du muscle. Les courbatures du lendemain ont une autre cause : de petites lésions des fibres.'),
    V('Tous les êtres vivants peuvent-ils vivre sans dioxygène ?', 'Non : certaines bactéries y vivent toujours, les levures s’adaptent, mais les animaux ont besoin de dioxygène.'),
    V('Pourquoi l’éthanol brûle-t-il ?', 'Il contient encore la plus grande partie de l’énergie du glucose : son oxydation n’est pas terminée.'),
  ],
  quiz: [
    Q('La fermentation lactique ne dégage pas :', 'd’énergie ¶ de dioxyde de carbone ¶ d’acide ¶ de chaleur', 1, 'Une molécule de glucose donne deux molécules d’acide lactique.'),
    Q('Une fermentation est une dégradation :', 'complète ¶ incomplète ¶ impossible sans mitochondrie ¶ qui consomme du dioxygène', 1, 'Le déchet est encore organique.'),
    Q('Les microorganismes du yaourt sont :', 'des virus ¶ des bactéries lactiques ¶ des levures ¶ des algues', 1, 'Elles transforment le lactose.'),
    Q('Par rapport à la respiration, la fermentation fournit, par glucose :', 'autant d’ATP ¶ 18 fois moins d’ATP ¶ 2 fois moins d’ATP ¶ plus d’ATP', 1, '2 au lieu de 36.'),
    Q('À l’air, les levures :', 'meurent ¶ respirent et se multiplient beaucoup ¶ produisent seulement de l’alcool ¶ cessent de consommer du glucose', 1, 'C’est l’effet Pasteur.'),
    Q('Le biogaz est riche en :', 'dioxygène ¶ méthane ¶ diazote ¶ éthanol', 1, 'Il est produit par des bactéries sans dioxygène.'),
  ],
  controles: [['rendement', () => [(2 * 30.5) / 2860, 0.021, 0.001]], ['92/180', () => [92 / 180, 0.511, 0.001]]],
});
