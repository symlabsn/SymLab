// Chimie Seconde S, C10 : caractérisation de quelques ions. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { PROGRAMME } from './C6.js';

export default chapitre('pc-2nde-s:C10', {
  source: PROGRAMME('C10'),
  objectifs: T`
Réaliser et interpréter un test de précipitation.
Reconnaître les principaux cations métalliques avec la soude.
Reconnaître les ions chlorure, sulfate, carbonate et quelques autres anions.
Utiliser le test de flamme.
Construire une démarche d’identification d’une solution inconnue.`,
  prerequis: T`
Composés ioniques et équations de dissolution (chapitres C3 et C6).
Solution acide et solution basique (chapitres C7 et C8).`,
  cours: T`
## 1. Principe d’un test
**Caractériser** un ion, c’est prouver sa présence par une réaction dont le résultat est visible : apparition d’un **précipité** (solide qui se forme dans la solution), changement de couleur, dégagement d’un gaz, coloration d’une flamme.

**Précautions.**
- Utiliser de petits volumes (1 à 2 mL) dans un tube à essai propre, rincé à l’**eau distillée** : l’eau du robinet contient des ions chlorure, calcium et carbonate.
- Ajouter le réactif **goutte à goutte** et observer à chaque goutte.
- Faire un **témoin** avec de l’eau distillée.
- Porter des lunettes et des gants, récupérer les solutions de métaux lourds dans un bidon, jamais à l’évier.

## 2. Couleur de la solution
La couleur donne un premier indice :

| Ion | $\text{Cu}^{2+}$ | $\text{Fe}^{2+}$ | $\text{Fe}^{3+}$ | $\text{MnO}_4^-$ | $\text{Na}^+$, $\text{K}^+$, $\text{Cl}^-$, $\text{Zn}^{2+}$, $\text{Al}^{3+}$ |
|---|---|---|---|---|---|
| Couleur | bleu | vert pâle | jaune orangé | violet | incolore |

## 3. Reconnaître des cations avec la soude
On ajoute quelques gouttes de solution d’hydroxyde de sodium :

| Cation | Précipité | Formule |
|---|---|---|
| Cuivre II $\text{Cu}^{2+}$ | bleu | $\text{Cu(OH)}_2$ |
| Fer II $\text{Fe}^{2+}$ | vert | $\text{Fe(OH)}_2$ |
| Fer III $\text{Fe}^{3+}$ | rouille | $\text{Fe(OH)}_3$ |
| Zinc $\text{Zn}^{2+}$ | blanc, disparaît dans un excès de soude | $\text{Zn(OH)}_2$ |
| Aluminium $\text{Al}^{3+}$ | blanc, disparaît dans un excès de soude | $\text{Al(OH)}_3$ |
| Magnésium $\text{Mg}^{2+}$ | blanc, ne disparaît pas | $\text{Mg(OH)}_2$ |

[[precipites]]

**Distinguer le zinc et l’aluminium.** On utilise une solution d’**ammoniaque** : le précipité d’hydroxyde de zinc se dissout dans un excès d’ammoniaque, celui d’aluminium ne se dissout pas.

**Équations de précipitation.** Elles s’écrivent avec les seuls ions qui réagissent :

$$\text{Al}^{3+} + 3\,\text{OH}^- \rightarrow \text{Al(OH)}_3$$

## 4. Autres cations
- **Calcium** $\text{Ca}^{2+}$ : précipité **blanc** d’oxalate de calcium avec une solution d’oxalate d’ammonium : $\text{Ca}^{2+} + \text{C}_2\text{O}_4^{2-} \rightarrow \text{CaC}_2\text{O}_4$.
- **Argent** $\text{Ag}^+$ : précipité **blanc** qui noircit à la lumière avec une solution de chlorure de sodium.
- **Ammonium** $\text{NH}_4^+$ : chauffé avec de la soude, il dégage de l’**ammoniac**, gaz d’odeur piquante qui bleuit un papier indicateur humide : $\text{NH}_4^+ + \text{OH}^- \rightarrow \text{NH}_3 + \text{H}_2\text{O}$.

**Test de flamme.** On trempe un fil propre dans la solution, puis on le porte dans la flamme d’un bec Bunsen.

| Ion | Sodium | Potassium | Calcium | Cuivre | Baryum |
|---|---|---|---|---|---|
| Flamme | jaune orangé | violet pâle | rouge orangé | verte | vert pâle |

## 5. Reconnaître des anions
- **Chlorure** $\text{Cl}^-$ : avec le nitrate d’argent, précipité **blanc** qui noircit à la lumière : $\text{Ag}^+ + \text{Cl}^- \rightarrow \text{AgCl}$.
- **Sulfate** $\text{SO}_4^{2-}$ : avec le chlorure de baryum, précipité **blanc** de sulfate de baryum, insoluble dans l’acide chlorhydrique : $\text{Ba}^{2+} + \text{SO}_4^{2-} \rightarrow \text{BaSO}_4$.
- **Carbonate** $\text{CO}_3^{2-}$ : avec un acide, **effervescence** ; le gaz trouble l’eau de chaux : $\text{CO}_3^{2-} + 2\,\text{H}_3\text{O}^+ \rightarrow \text{CO}_2 + 3\,\text{H}_2\text{O}$.

**Pourquoi acidifier ?** Les ions carbonate donnent aussi des précipités blancs avec les ions argent et baryum. On ajoute donc d’abord quelques gouttes d’**acide nitrique** : s’il y a des carbonates, ils disparaissent en donnant du gaz et ne faussent plus le test suivant.

## 6. Démarche d’identification
[[demarche]]

1. **Observer** : couleur, odeur, pH.
2. Tester les **cations** sur un échantillon : soude, puis flamme.
3. Tester les **anions** sur d’autres échantillons : acide, puis nitrate d’argent, puis chlorure de baryum.
4. **Conclure** en vérifiant l’électroneutralité de la formule proposée : une solution qui contient $\text{Fe}^{3+}$ et $\text{Cl}^-$ est une solution de $\text{FeCl}_3$.

On prend toujours un **nouvel échantillon** pour chaque test : les réactifs apportent eux-mêmes des ions.

## 7. Erreurs fréquentes
- Tester les ions chlorure après avoir ajouté de l’acide **chlorhydrique** ou du chlorure de baryum : on a apporté soi-même des ions chlorure.
- Conclure « zinc » dès qu’on voit un précipité blanc avec la soude : il faut continuer avec un excès de soude, puis l’ammoniaque.
- Écrire $\text{Cu}^{2+} + \text{OH}^- \rightarrow \text{CuOH}$ : les charges doivent s’équilibrer.`,
  figures: {
    precipites: { titre: 'Précipités obtenus avec quelques gouttes de soude.', vue: [0, 15, -1.6, 5.4], l: 480, objets: [['Cu^{2+}', 'b', 'bleu'], ['Fe^{2+}', 'v', 'vert'], ['Fe^{3+}', 'o', 'rouille'], ['Zn^{2+}', 'w', 'blanc'], ['Al^{3+}', 'w', 'blanc']].flatMap(([ion, f, nom], i) => { const x = 1.5 + 3 * i; return [['poly', [[x - 0.55, 4.6], [x - 0.55, 0.5], [x - 0.3, 0.1], [x + 0.3, 0.1], [x + 0.55, 0.5], [x + 0.55, 4.6]], { ouvert: true, c: 'n' }], ['rect', x - 0.5, 1.4, 1, 1.7, { f: 'c', c: null }], ['poly', [[x - 0.5, 1.4], [x - 0.5, 0.5], [x - 0.28, 0.15], [x + 0.28, 0.15], [x + 0.5, 0.5], [x + 0.5, 1.4]], { f, c: f === 'w' ? 'g' : f }], ['txt', x, 4.9, ion, { s: 13 }], ['txt', x, -0.7, nom, { s: 12 }]]; }) },
    demarche: { titre: 'Un échantillon neuf pour chaque test.', vue: [0, 16, 0, 8.2], l: 500, objets: [['rect', 5.4, 6.8, 5.2, 1.1, { f: 'g', nom: 'solution inconnue', s: 12 }], ['vec', 6.4, 6.8, 3.2, 5.7, ''], ['vec', 9.6, 6.8, 12.8, 5.7, ''], ['rect', 0.6, 4.5, 5.2, 1.1, { f: 'b', nom: 'cations', s: 13 }], ['rect', 10.2, 4.5, 5.2, 1.1, { f: 'r', nom: 'anions', s: 13 }], ['vec', 2, 4.5, 1.6, 3.4, ''], ['vec', 4.4, 4.5, 5, 3.4, ''], ['txt', 1.6, 2.8, 'soude :', { s: 11 }], ['txt', 1.6, 2, 'précipité', { s: 11 }], ['txt', 5, 2.8, 'flamme :', { s: 11 }], ['txt', 5, 2, 'couleur', { s: 11 }], ['vec', 11, 4.5, 9, 3.4, ''], ['vec', 12.6, 4.5, 11.9, 3.4, ''], ['vec', 14.4, 4.5, 14.7, 3.4, ''], ['txt', 8.6, 2.8, 'acide :', { s: 11 }], ['txt', 8.6, 2, 'gaz ?', { s: 11 }], ['txt', 11.6, 2.8, 'AgNO_3 :', { s: 11 }], ['txt', 11.6, 2, 'AgCl ?', { s: 11 }], ['txt', 14.7, 2.8, 'BaCl_2 :', { s: 11 }], ['txt', 14.7, 2, 'BaSO_4 ?', { s: 11 }], ['txt', 8, 0.7, 'conclure : formule neutre', { s: 12, c: 'v' }]] },
  },
  essentiel: [
    ['r', 'Soude', T`Bleu : $\text{Cu}^{2+}$ ; vert : $\text{Fe}^{2+}$ ; rouille : $\text{Fe}^{3+}$ ; blanc : $\text{Zn}^{2+}$, $\text{Al}^{3+}$ ou $\text{Mg}^{2+}$.`],
    ['r', 'Nitrate d’argent', T`Précipité blanc qui noircit à la lumière : ions $\text{Cl}^-$.`],
    ['r', 'Chlorure de baryum', T`Précipité blanc insoluble dans l’acide : ions $\text{SO}_4^{2-}$.`],
    ['r', 'Acide', T`Effervescence et gaz qui trouble l’eau de chaux : ions $\text{CO}_3^{2-}$.`],
    ['m', 'Méthode', 'Un échantillon neuf pour chaque test, un témoin à l’eau distillée, puis une formule électriquement neutre.'],
  ],
  exemples: [
    X('Identifier une solution verte', T`Une solution vert pâle donne un précipité vert avec la soude, un précipité blanc avec le chlorure de baryum et rien avec le nitrate d’argent en milieu acide. Quelle est cette solution ?`,
      T`Précipité vert avec la soude : ions $\text{Fe}^{2+}$. ¶ Précipité blanc avec le chlorure de baryum : ions $\text{SO}_4^{2-}$. ¶ Pas d’ions chlorure. ¶ Neutralité : un ion $\text{Fe}^{2+}$ pour un ion $\text{SO}_4^{2-}$.`,
      T`C’est une solution de sulfate de fer II, $\text{FeSO}_4$, utilisée en agriculture contre le jaunissement des feuilles.`),
    X('Doser des ions par pesée du précipité', T`À 100 mL d’une solution de sulfate de cuivre, on ajoute un excès de chlorure de baryum. On récupère 2,33 g de sulfate de baryum ($M = 233$ g/mol). Calculer la concentration de la solution.`,
      T`$n(\text{BaSO}_4) = \dfrac{2{,}33}{233} = 0{,}01$ mol. ¶ $\text{Ba}^{2+} + \text{SO}_4^{2-} \rightarrow \text{BaSO}_4$ : $n(\text{SO}_4^{2-}) = 0{,}01$ mol. ¶ $C = \dfrac{0{,}01}{0{,}1} = 0{,}1$ mol/L.`,
      'La solution de sulfate de cuivre a une concentration de 0,1 mol/L.'),
    X('Zinc ou aluminium ?', T`Une solution incolore donne avec la soude un précipité blanc qui disparaît dans un excès de soude. Avec l’ammoniaque, le précipité blanc persiste. Quel est le cation ?`,
      T`Précipité blanc soluble dans un excès de soude : zinc ou aluminium. ¶ Il ne se dissout pas dans l’ammoniaque : ce n’est pas du zinc.`,
      T`C’est l’ion aluminium $\text{Al}^{3+}$.`),
  ],
  exercices: [
    C(1, T`Un précipité bleu avec la soude indique la présence d’ions :`, T`$\text{Fe}^{3+}$ ¶ $\text{Cu}^{2+}$ ¶ $\text{Zn}^{2+}$ ¶ $\text{Na}^+$`, 1, T`Il s’est formé de l’hydroxyde de cuivre II.`),
    C(1, 'Le réactif des ions sulfate est :', T`la soude ¶ le nitrate d’argent ¶ le chlorure de baryum ¶ l’eau de chaux`, 2, 'Il se forme un précipité blanc de sulfate de baryum.'),
    C(1, 'Une solution colore la flamme en jaune orangé. Elle contient des ions :', T`potassium ¶ sodium ¶ cuivre ¶ calcium`, 1, 'C’est le test des ions sodium.'),
    C(1, 'Pour rincer les tubes avant un test d’ions, on utilise :', T`l’eau du robinet ¶ l’eau de mer ¶ l’eau distillée ¶ l’eau savonneuse`, 2, 'Elle ne contient pas d’ions qui fausseraient le test.'),
    L(2, T`Écrire les équations-bilans des réactions suivantes :

1. ions fer III et ions hydroxyde ;
2. ions magnésium et ions hydroxyde ;
3. ions argent et ions chlorure ;
4. ions carbonate et acide.`,
      T`$\text{Fe}^{3+} + 3\,\text{OH}^- \rightarrow \text{Fe(OH)}_3$ ¶ $\text{Mg}^{2+} + 2\,\text{OH}^- \rightarrow \text{Mg(OH)}_2$ ¶ $\text{Ag}^+ + \text{Cl}^- \rightarrow \text{AgCl}$ ¶ $\text{CO}_3^{2-} + 2\,\text{H}_3\text{O}^+ \rightarrow \text{CO}_2 + 3\,\text{H}_2\text{O}$`),
    N(2, T`À 50 mL d’une eau salée, on ajoute un excès de nitrate d’argent. On obtient 2,87 g de chlorure d’argent ($M = 143{,}5$ g/mol). Calculer la concentration des ions chlorure en mol/L.`, 0.4, T`$n(\text{AgCl}) = \dfrac{2{,}87}{143{,}5} = 0{,}02$ mol $= n(\text{Cl}^-)$. ¶ $[\text{Cl}^-] = \dfrac{0{,}02}{0{,}05} = 0{,}4$ mol/L.`, { unite: 'mol/L', calc: () => 2.87 / 143.5 / 0.05, tol: 1e-6 }),
    L(2, T`Trois flacons contiennent : chlorure de fer III, sulfate de cuivre II, chlorure de sodium. Les étiquettes sont perdues.

1. Peut-on les identifier par la couleur seule ?
2. Proposer un test pour confirmer chaque identification, avec l’observation attendue.`,
      T`La solution de **sulfate de cuivre** est bleue, celle de **chlorure de fer III** jaune orangé, celle de **chlorure de sodium** incolore : c’est possible, mais il faut confirmer. ¶ Soude : précipité **bleu** pour le cuivre II, **rouille** pour le fer III, **rien** pour le sodium. Chlorure de baryum : précipité blanc pour le sulfate. Nitrate d’argent : précipité blanc pour les deux chlorures. Flamme jaune pour le sodium.`),
    L(2, T`Un élève veut tester les ions chlorure et sulfate dans la même solution. Il ajoute d’abord du chlorure de baryum, puis, dans le même tube, du nitrate d’argent. Il obtient chaque fois un précipité blanc et conclut que les deux ions étaient présents.

1. Pourquoi la seconde conclusion n’est-elle pas valable ?
2. Comment aurait-il dû procéder ?`,
      T`Le chlorure de baryum a **apporté des ions chlorure** : le nitrate d’argent précipite de toute façon. ¶ Il fallait prendre **deux échantillons** différents, un pour chaque test, et un tube témoin.`),
    L(2, T`On a analysé une eau de puits près de la côte : elle donne un précipité blanc abondant avec le nitrate d’argent et une flamme jaune orangé. L’eau d’un puits situé à 5 km à l’intérieur ne donne qu’un léger trouble.

1. Quels ions sont abondants dans l’eau du premier puits ?
2. Proposer une origine à ces ions.
3. Quelles conséquences pour l’irrigation ?`,
      T`Les ions **chlorure** et **sodium**. ¶ L’eau de mer s’infiltre dans la nappe, surtout si l’on pompe trop : c’est l’**intrusion saline**. ¶ L’eau salée **stérilise le sol** et fait dépérir la plupart des cultures maraîchères.`),
    L(3, T`On dissout 5,0 g d’un sulfate de cuivre hydraté impur dans l’eau. On ajoute un excès de soude : on récupère, après filtration et séchage, 1,755 g d’hydroxyde de cuivre II ($M = 97{,}5$ g/mol).

1. Écrire l’équation-bilan.
2. Calculer la quantité d’ions cuivre II.
3. Le sulfate de cuivre hydraté a pour formule $\text{CuSO}_4,5\text{H}_2\text{O}$. Calculer sa masse molaire ($\text{Cu} = 63{,}5$).
4. Quelle masse de produit pur contenait l’échantillon ? En déduire sa pureté.`,
      T`$\text{Cu}^{2+} + 2\,\text{OH}^- \rightarrow \text{Cu(OH)}_2$. ¶ $n = \dfrac{1{,}755}{97{,}5} =$ **0,018 mol**. ¶ $M = 63{,}5 + 32 + 4 \times 16 + 5 \times 18 =$ **249,5 g/mol**. ¶ $m = 0{,}018 \times 249{,}5 \approx 4{,}49$ g ; pureté : $\dfrac{4{,}49}{5} \times 100 \approx$ **90 %**.`),
    L(3, T`**Une solution inconnue.** Une solution S est incolore. On réalise les tests suivants, chacun sur un échantillon neuf.

- Soude : précipité blanc, qui disparaît quand on ajoute plus de soude.
- Ammoniaque : précipité blanc, qui disparaît dans un excès.
- Acide nitrique : rien.
- Nitrate d’argent : rien.
- Chlorure de baryum : précipité blanc.

1. Quels ions sont mis en évidence ? Quels ions sont exclus ?
2. Donner le nom et la formule du composé dissous.
3. On prélève 20 mL de S. Il faut 40 mL de soude à 0,1 mol/L pour que tous les cations aient précipité, sans redissolution. Calculer la concentration de S.
4. Quelle masse du composé ($M = 161{,}4$ g/mol) faudrait-il pour préparer 1 L de S ?`,
      T`Présents : $\text{Zn}^{2+}$ (soluble dans l’ammoniaque) et $\text{SO}_4^{2-}$. Exclus : $\text{Al}^{3+}$, $\text{CO}_3^{2-}$ et $\text{Cl}^-$. ¶ **Sulfate de zinc**, $\text{ZnSO}_4$. ¶ $n(\text{OH}^-) = 0{,}04 \times 0{,}1 = 0{,}004$ mol ; $\text{Zn}^{2+} + 2\,\text{OH}^- \rightarrow \text{Zn(OH)}_2$ donne $n(\text{Zn}^{2+}) = 0{,}002$ mol, donc $C = \dfrac{0{,}002}{0{,}02} =$ **0,1 mol/L**. ¶ $0{,}1 \times 161{,}4 =$ **16,14 g**.`),
  ],
  questions: [
    V('Pourquoi faut-il un tube témoin ?', 'Il montre que le réactif seul et l’eau distillée ne donnent rien : l’observation vient bien de l’ion cherché.'),
    V('Les ions sodium et nitrate ne précipitent presque jamais. Quel intérêt pour les tests ?', 'On les utilise comme ions accompagnateurs : le nitrate d’argent ou l’hydroxyde de sodium n’apportent pas d’ion gênant.'),
    V('Pourquoi récupère-t-on les solutions qui contiennent du cuivre, du baryum ou de l’argent ?', 'Ces ions sont toxiques pour les êtres vivants et pour le milieu.'),
    V('L’eau du robinet donne un léger trouble avec le nitrate d’argent. Est-elle polluée ?', 'Non. Elle contient naturellement un peu d’ions chlorure.'),
  ],
  quiz: [
    Q('Un précipité est :', T`un gaz qui se dégage ¶ un solide qui se forme dans une solution ¶ un liquide coloré ¶ une flamme colorée`, 1, 'Il finit par se déposer au fond du tube.'),
    Q('Le chlorure d’argent :', T`est bleu ¶ noircit à la lumière ¶ est un gaz ¶ est soluble dans l’eau`, 1, 'C’est le principe des anciennes photographies.'),
    Q('Pour distinguer le fer II du fer III, on utilise :', T`le nitrate d’argent ¶ la soude ¶ le chlorure de baryum ¶ l’eau distillée`, 1, 'Précipité vert pour le fer II, rouille pour le fer III.'),
    Q('Les ions carbonate en milieu acide donnent :', T`un précipité bleu ¶ du dihydrogène ¶ du dioxyde de carbone ¶ une flamme verte`, 2, 'Il y a effervescence.'),
    Q('Une solution contient les ions $\\text{Al}^{3+}$ et $\\text{SO}_4^{2-}$. Le composé dissous est :', T`$\text{AlSO}_4$ ¶ $\text{Al}_2\text{SO}_4$ ¶ $\text{Al}_2(\text{SO}_4)_3$ ¶ $\text{Al}_3(\text{SO}_4)_2$`, 2, T`$2 \times 3 = 3 \times 2$ : la formule est neutre.`),
  ],
});
