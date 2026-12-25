// SVT Première S, L10 : absorption et devenir des nutriments. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { legende, programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L10', {
  source: programme('Première S2', 'thème 3, absorption et devenir des nutriments'),
  objectifs: T`
Décrire l’adaptation de l’intestin grêle à l’absorption.
Distinguer la voie sanguine et la voie lymphatique.
Expliquer le rôle du foie dans la distribution des nutriments.
Définir assimilation, anabolisme et catabolisme.
Utiliser des données chiffrées : surface d’échange, variations de la glycémie.`,
  prerequis: T`
Digestion et nutriments (leçon L9).
Échanges cellulaires (leçon L4).`,
  cours: T`
## 1. Où passent les nutriments ?
**Mise en évidence.** On mesure la quantité de glucose le long du tube digestif après un repas : elle est nulle dans la bouche et l’estomac, forte au début de l’intestin grêle, puis elle **diminue** jusqu’à disparaître avant le gros intestin. Dans le même temps, le sang qui sort de l’intestin s’**enrichit** en glucose.

**Conclusion.** Les nutriments passent de l’intestin grêle dans le sang (et la lymphe) : c’est l’**absorption intestinale**.

## 2. Une surface d’échange exceptionnelle
L’intestin grêle mesure 5 à 7 m de long. Sa paroi interne présente des **replis**, couverts de millions de **villosités** de 1 mm de haut ; chaque cellule qui les recouvre porte des **microvillosités**.

[[villosite]]

| Niveau | Surface approximative |
|---|---|
| Tube lisse | 0,5 m² |
| Avec replis et villosités | 15 m² |
| Avec microvillosités | 200 m² |

**Trois adaptations** : une **grande surface**, une paroi **très mince** (une seule couche de cellules entre l’intestin et le sang), une **irrigation** très riche.

## 3. Les mécanismes et les deux voies
- **Glucose et acides aminés** : transport **actif**, avec des ions Na⁺ ; fructose : diffusion facilitée.
- **Acides gras, vitamines liposolubles** : ils traversent les lipides des membranes.
- **Eau** : osmose ; **sels minéraux** : transports variés.

[[voies]]

| Voie | Nutriments | Trajet |
|---|---|---|
| **Sanguine** | eau, sels minéraux, oses, acides aminés, vitamines B et C, une partie du glycérol | capillaires des villosités → **veine porte** → **foie** → cœur |
| **Lymphatique** | triglycérides reconstitués à partir des acides gras, vitamines A, D, E et K | **chylifère** → canal thoracique → sang, près du cœur |

Dans la cellule intestinale, les acides gras et le glycérol se réunissent en triglycérides ; enveloppés de protéines, ils passent dans la lymphe, qui prend un aspect laiteux.

## 4. Le rôle du foie
Tout le sang venu de l’intestin traverse d’abord le **foie**. Il régule la distribution.

**Expérience de Claude Bernard (1855).** On lave un foie, juste après la mort de l’animal, par un courant d’eau jusqu’à ce que l’eau ne contienne plus de glucose. Le lendemain, un nouveau lavage donne encore du glucose. Le foie contenait donc une réserve capable de libérer du glucose : le **glycogène**.

- Après un repas, le foie met du glucose **en réserve** sous forme de glycogène (**glycogénogenèse**).
- À jeun, il **libère** du glucose (**glycogénolyse**).

La **glycémie** (concentration du glucose dans le sang) reste ainsi voisine de **1 g/L**. Le foie transforme aussi l’excès de glucides en lipides, dégrade les acides aminés en excès en produisant de l’**urée**, et neutralise des substances toxiques comme l’alcool.

[[glycemie]]

## 5. Le devenir dans les cellules
Le sang et la lymphe distribuent les nutriments à toutes les cellules, qui les **assimilent** : elles les utilisent pour leur propre compte.

1. **Énergie** : glucose et acides gras sont dégradés, avec du dioxygène, par la **respiration** (leçon L11). C’est le **catabolisme**.
2. **Construction** : les acides aminés servent à fabriquer les protéines de la cellule. C’est l’**anabolisme**.
3. **Réserves** : glycogène (foie, muscles), lipides (tissu **adipeux**).

| Réserve d’un adulte de 70 kg | Masse | Énergie approximative |
|---|---|---|
| Glycogène du foie | 100 g | 1 700 kJ |
| Glycogène des muscles | 400 g | 6 800 kJ |
| Lipides du tissu adipeux | 10 kg | 380 000 kJ |

L’organisme ne met **pas de protéines en réserve** : lors d’un jeûne long, il utilise celles de ses muscles.

L’ensemble des transformations chimiques de l’organisme s’appelle le **métabolisme**.

## 6. Erreurs fréquentes
- Confondre **absorption** (passage dans le sang) et **assimilation** (utilisation par les cellules).
- Dire que tous les nutriments passent par le foie en premier : les lipides suivent la lymphe.
- Croire que les acides aminés en excès sont stockés.`,
  figures: {
    villosite: { titre: 'Une villosité intestinale en coupe.', vue: [-5.4, 13, -0.6, 8.8], l: 420, h: 310, objets: [['poly', [[0.6, 0.6], [0.6, 6], [1.2, 7.4], [2.5, 8], [3.8, 7.4], [4.4, 6], [4.4, 0.6]], { f: '#fecaca', c: '#be185d', e: 2.4, ouvert: true }], ['poly', [[1.2, 0.6], [1.2, 5.9], [1.7, 6.9], [2.5, 7.3], [3.3, 6.9], [3.8, 5.9], [3.8, 0.6]], { f: '#fff1f2', c: '#be185d', ouvert: true }], ...[1.2, 2, 2.8, 3.6, 4.4, 5.2, 6].flatMap((y) => [['seg', 0.6, y, 1.2, y, { c: '#be185d' }], ['seg', 3.8, y, 4.4, y, { c: '#be185d' }], ['cer', 0.9, y - 0.35, 0.1, { f: '#6366f1', c: '#4338ca' }], ['cer', 4.1, y - 0.35, 0.1, { f: '#6366f1', c: '#4338ca' }]]), ['poly', [[2.5, 0.2], [2.5, 6]], { ouvert: true, c: '#eab308', e: 8 }], ['poly', [[1.6, 0.2], [1.6, 5.6], [2.1, 6.5]], { ouvert: true, c: 'r', e: 4 }], ['poly', [[3.4, 0.2], [3.4, 5.6], [2.1, 6.5]], { ouvert: true, c: 'b', e: 4 }], ...[1.6, 2.8, 4, 5.2].map((y) => ['poly', [[1.6, y], [2.5, y + 0.35], [3.4, y]], { ouvert: true, c: '#a855f7' }]), ['seg', -0.4, 0.6, 5.4, 0.6, { c: 'g' }], ...legende([[4.4, 5.4, 6, 7, 'cellule de l’épithélium'], [2.6, 3.6, 6, 5, 'chylifère (lymphe)'], [3.4, 2.3, 6, 3.2, 'capillaires sanguins'], [0.9, 2.45, -0.4, 3, 'noyau', 'end'], [0.6, 4.6, -0.4, 5.2, 'microvillosités', 'end']], 13), ['txt', -1.6, 8, 'cavité de l’intestin', { s: 13, c: 'g' }]] },
    voies: { titre: 'Les deux voies de l’absorption.', vue: [-0.4, 16.4, -0.4, 5.8], l: 500, objets: [['bloc', 0, 2, 3.4, 1.6, 'intestin grêle|nutriments', { f: 'o', s: 13 }], ['bloc', 6.2, 3.7, 3, 1.5, 'foie', { f: '#fed7aa', s: 14 }], ['bloc', 12.8, 2, 3.2, 1.6, 'cœur|puis organes', { f: 'r', s: 13 }], ['vec', 3.5, 3.2, 6.1, 4.4, 'veine porte', { c: 'r', dx: -10, dy: -14 }], ['vec', 9.3, 4.4, 12.7, 3.2, 'voie sanguine', { c: 'r', dx: 14, dy: -14 }], ['par', (t) => [3.4 + 9.4 * t, 2.2 - 1.6 * Math.sin(Math.PI * t)], 0, 1, { c: '#ca8a04', e: 2.6, fl: 1 }], ['txt', 8.1, 0.05, 'voie lymphatique : lipides', { s: 13, c: '#a16207' }], ['txt', 7.7, 3.2, 'oses, acides aminés, eau', { s: 12, c: 'r' }]] },
    glycemie: { titre: 'Glycémie dans deux vaisseaux après un repas : la veine porte arrive au foie, la veine sus-hépatique en sort.', vue: [0, 8.4, 0, 2.9], l: 430, h: 240, axes: { x: 'temps (h)', y: 'glycémie (g/L)', px: 1, py: 0.5 }, courbes: [[(t) => 0.8 + 1.7 * (t / 1.3) * Math.exp(1 - t / 1.3), { c: 'r', e: 2.6, nom: 'veine porte', en: 2.6, dx: 40, dy: -8 }], [(t) => 1 + 0.25 * (t / 1.5) * Math.exp(1 - t / 1.5), { c: 'b', e: 2.6, nom: 'veine sus-hépatique', en: 5.6, dy: 28 }]] },
  },
  essentiel: [
    ['d', 'Absorption intestinale', 'Passage des nutriments de l’intestin grêle vers le sang et la lymphe.'],
    ['p', 'Surface d’échange', 'Replis, villosités et microvillosités : grande surface, paroi mince, riche irrigation.'],
    ['p', 'Deux voies', 'Sanguine : oses, acides aminés, eau, sels, par le foie. Lymphatique : lipides.'],
    ['p', 'Foie', 'Stocke le glucose en glycogène et le libère : la glycémie reste proche de 1 g/L.'],
    ['d', 'Assimilation', 'Utilisation des nutriments par les cellules : énergie, construction, réserves.'],
  ],
  exemples: [
    X('Calculer une surface', T`Assimilons l’intestin grêle à un cylindre de 6 m de long et 3 cm de diamètre. Calculer sa surface interne lisse et la comparer à la surface réelle de 200 m².`,
      T`$S = \pi \times d \times L = \pi \times 0{,}03 \times 6 \approx 0{,}565$ m². ¶ $\dfrac{200}{0{,}565} \approx 354$.`,
      'Les replis, villosités et microvillosités multiplient la surface par environ 350.'),
    X('Lire un graphique', T`Après un repas riche en riz, la glycémie atteint 2,5 g/L dans la veine porte, mais seulement 1,3 g/L à la sortie du foie. Que devient la différence ? Pendant un jeûne, c’est l’inverse : 0,8 g/L à l’entrée et 1 g/L à la sortie. Interpréter.`,
      T`Après le repas, le foie retient du glucose : il le stocke sous forme de glycogène. ¶ À jeun, le sang sort plus riche qu’il n’est entré : le foie libère du glucose à partir de ses réserves.`,
      'Le foie amortit les variations de la glycémie.'),
    X('Durée d’une réserve', T`Une personne dépense 10 000 kJ par jour. Combien de temps dureraient ses réserves totales de glycogène (500 g) ? de lipides (10 kg) ?`,
      T`Glycogène : $500 \times 17 = 8500$ kJ, soit $\dfrac{8500}{10000} = 0{,}85$ jour. ¶ Lipides : $10000 \times 38 = 380000$ kJ, soit 38 jours.`,
      'Moins d’un jour pour le glycogène, plus d’un mois pour les lipides.'),
  ],
  exercices: [
    C(1, 'L’absorption des nutriments a lieu surtout dans :', 'l’estomac ¶ l’intestin grêle ¶ le gros intestin ¶ l’œsophage', 1, 'Sa surface d’échange est immense.'),
    C(1, 'Les lipides absorbés empruntent d’abord :', 'la veine porte ¶ la voie lymphatique ¶ l’artère pulmonaire ¶ le foie', 1, 'Ils passent dans les chylifères.'),
    C(1, 'Le glucose est stocké dans le foie sous forme :', 'd’amidon ¶ de cellulose ¶ de glycogène ¶ de lactose', 2, 'Un polyoside animal.'),
    N(1, 'Le sang d’un adulte (5 L) contient 1 g/L de glucose. Quelle masse de glucose, en grammes, circule dans son sang ?', 5, T`$5 \times 1 = 5$ g.`, { unite: 'g', calc: () => 5 }),
    C(1, 'L’utilisation des acides aminés pour fabriquer des protéines est :', 'une absorption ¶ une digestion ¶ un anabolisme ¶ un catabolisme', 2, 'C’est une synthèse.'),
    N(2, 'Un repas apporte 90 g de glucose à un adulte qui a 5 L de sang. Si tout restait dans le sang, de combien la glycémie augmenterait-elle, en g/L ?', 18, T`$\dfrac{90}{5} = 18$ g/L : la mise en réserve par le foie et les muscles est indispensable.`, { unite: 'g/L', calc: () => 90 / 5 }),
    L(2, T`On mesure le glucose (g) restant dans l’intestin d’un animal, à différentes distances de l’estomac.

| Distance (m) | 0 | 0,5 | 1 | 1,5 | 2 | 3 |
|---|---|---|---|---|---|---|
| Glucose (g) | 20 | 32 | 24 | 10 | 3 | 0 |

1. Pourquoi la quantité augmente-t-elle d’abord ?
2. Pourquoi diminue-t-elle ensuite ?
3. Quelle masse a été absorbée entre 0,5 m et 2 m, si la digestion est alors terminée ?`,
      T`L’amidon continue d’être **digéré** : du glucose se forme. ¶ Le glucose est **absorbé** par la paroi et passe dans le sang. ¶ $32 - 3 =$ **29 g**.`),
    L(2, T`Suivre le trajet : a) d’une molécule de glucose, du pain jusqu’à un muscle de la jambe ; b) d’un acide gras, de l’huile jusqu’au tissu adipeux.`,
      T`a) Amidon digéré en **glucose** dans l’intestin grêle → capillaire d’une villosité → **veine porte** → **foie** → veine cave → cœur → poumons → cœur → aorte → artère de la jambe → muscle. ¶ b) Lipase → acide gras → cellule intestinale (triglycéride) → **chylifère** → canal thoracique → sang → tissu **adipeux**. Le foie n’est pas traversé en premier.`),
    N(2, 'Une villosité a une hauteur de 1 mm et un diamètre de 0,1 mm. En l’assimilant à la surface latérale d’un cylindre, calculer sa surface en mm², arrondie au centième.', 0.31, T`$S = \pi \times 0{,}1 \times 1 \approx 0{,}31$ mm².`, { unite: 'mm²', tol: 0.006, calc: () => Math.PI * 0.1 }),
    L(2, T`Une maladie de l’intestin fait disparaître les villosités chez certains enfants intolérants au gluten (une protéine du blé).

1. Quelle est la conséquence sur l’absorption ?
2. Pourquoi ces enfants maigrissent-ils et grandissent-ils mal alors qu’ils mangent normalement ?
3. Quelles céréales locales sans gluten peut-on leur donner ?`,
      T`La **surface d’échange** est très réduite : l’absorption est faible. ¶ Les nutriments restent dans l’intestin et sont éliminés ; les cellules manquent d’**énergie** et d’**acides aminés**. ¶ **Mil, maïs, riz, sorgho, fonio** ; il faut supprimer le blé (pain, pâtes, couscous de blé).`),
    N(3, 'Pendant une nuit de jeûne de 12 h, une personne au repos consomme 8 g de glucose par heure, fournis par le foie dont le glycogène est de 100 g au départ. Quel pourcentage de cette réserve reste-t-il le matin ?', 4, T`Consommation : $8 \times 12 = 96$ g. ¶ Reste : $100 - 96 = 4$ g, soit 4 % : le petit-déjeuner est utile.`, { unite: '%', calc: () => 100 - 96 }),
    L(3, T`**L’expérience du foie lavé.** On injecte de l’eau dans la veine porte d’un foie que l’on vient de prélever et on dose le glucose dans l’eau qui sort.

| Temps | 0 min | 20 min | 40 min | 24 h (foie gardé à 37 °C) | 24 h (foie bouilli après 40 min) |
|---|---|---|---|---|---|
| Glucose (g/L) | 2 | 0,5 | 0 | 1,2 | 0 |

1. Pourquoi la concentration baisse-t-elle au début ?
2. Comment expliquer le glucose trouvé après 24 h ?
3. Que montre le foie bouilli ?
4. L’eau iodée donne avec un morceau de foie frais une couleur brun acajou, caractéristique du glycogène. Rédiger une conclusion sur la fonction du foie.`,
      T`L’eau **entraîne** le glucose libre du foie. ¶ Du glucose s’est formé à partir d’une **réserve** insoluble. ¶ La transformation est due à des **enzymes**, détruites par la chaleur. ¶ Le foie stocke du **glycogène** ; des enzymes l’hydrolysent en **glucose**, qui est libéré dans le sang : le foie aide à maintenir la glycémie entre les repas.`),
  ],
  questions: [
    V('Pourquoi l’alcool passe-t-il si vite dans le sang ?', 'C’est une petite molécule, déjà soluble, qui n’a pas besoin d’être digérée ; une partie est absorbée dès l’estomac.'),
    V('Quelle différence y a-t-il entre digestion et absorption ?', 'La digestion transforme les aliments en nutriments ; l’absorption fait passer ces nutriments dans le sang ou la lymphe.'),
    V('Pourquoi grossit-on si l’on mange trop de sucre ?', 'Quand les réserves de glycogène sont pleines, l’excès de glucides est transformé en lipides stockés dans le tissu adipeux.'),
    V('Que devient l’azote des acides aminés en excès ?', 'Le foie en fait de l’urée, éliminée par les reins dans l’urine.'),
  ],
  quiz: [
    Q('La veine porte relie :', 'le cœur aux poumons ¶ l’intestin au foie ¶ le foie au rein ¶ l’estomac à la bouche', 1, 'Elle transporte les nutriments absorbés.'),
    Q('Les microvillosités servent à :', 'broyer les aliments ¶ augmenter la surface d’absorption ¶ produire la bile ¶ stocker les graisses', 1, 'Elles bordent les cellules de l’intestin.'),
    Q('La glycémie normale à jeun est voisine de :', '0,1 g/L ¶ 1 g/L ¶ 5 g/L ¶ 10 g/L', 1, 'Entre 0,7 et 1,1 g/L.'),
    Q('Le catabolisme est l’ensemble des réactions :', 'de construction ¶ de dégradation qui libèrent de l’énergie ¶ de digestion ¶ d’absorption', 1, 'La respiration cellulaire en fait partie.'),
    Q('Les plus grosses réserves d’énergie de l’organisme sont :', 'le glucose du sang ¶ le glycogène du foie ¶ les lipides du tissu adipeux ¶ les vitamines', 2, 'Environ 380 000 kJ pour 10 kg.'),
    Q('L’excès d’acides aminés est :', 'stocké dans les muscles ¶ dégradé, avec production d’urée ¶ transformé en cellulose ¶ éliminé par les poumons', 1, 'Il n’existe pas de réserve de protéines.'),
  ],
  controles: [
    ['surface', () => [200 / (Math.PI * 0.03 * 6), 354, 1]],
  ],
});
