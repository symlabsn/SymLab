// SVT Première S, L13 : dépenses et besoins de l'organisme. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L13', {
  source: programme('Première S2', 'thème 5, dépenses et besoins énergétiques et matériels'),
  objectifs: T`
Distinguer besoins énergétiques et besoins matériels.
Calculer une dépense énergétique par calorimétrie directe ou indirecte.
Définir le métabolisme de base et ses conditions de mesure.
Expliquer les facteurs qui font varier la dépense.`,
  prerequis: T`
Respiration cellulaire (leçon L11).
Valeur énergétique des aliments (leçon L8).`,
  cours: T`
## 1. Pourquoi l’organisme dépense-t-il de l’énergie ?
Même au repos, le cœur bat, les muscles respiratoires travaillent, les cellules fabriquent des molécules et le corps reste à 37 °C. L’énergie vient des **nutriments** oxydés. L’organisme a donc deux sortes de besoins :

- **énergétiques** : remplacer l’énergie dépensée ;
- **matériels** : remplacer la matière perdue et construire (croissance, grossesse, cicatrisation).

## 2. Mesurer la dépense : la calorimétrie directe
Au repos, toute l’énergie finit en **chaleur**. On place le sujet dans une **chambre calorimétrique** isolée : l’eau d’un serpentin emporte la chaleur, et on mesure son échauffement.

[[chambre]]

$$Q = m \times c \times (T_s - T_e) + \text{chaleur de l’eau évaporée}$$

avec $c = 4{,}18$ kJ par kg et par °C. La méthode est précise, mais lourde et coûteuse.

## 3. La calorimétrie indirecte
**Méthode respiratoire.** L’énergie vient d’oxydations qui consomment du dioxygène. On mesure donc le **volume de O₂** absorbé.

**Définition.** Le **coefficient thermique du dioxygène** (CT) est l’énergie libérée dans l’organisme quand 1 L de O₂ est utilisé. En moyenne, **CT ≈ 20 kJ par litre**.

| Nutriment | Énergie par gramme (kJ) | CT (kJ par litre de O₂) |
|---|---|---|
| Glucides | 17 | 21 |
| Lipides | 38 | 19,6 |
| Protides | 17 | 18,7 |

$$\text{Dépense} = V(\text{O}_2) \times \text{CT}$$

**Exemple.** Un sujet absorbe 15 L de O₂ en une heure : il dépense $15 \times 20 = 300$ kJ par heure.

**Méthode alimentaire.** Si la masse du corps reste constante, la valeur énergétique des aliments consommés est égale à la dépense.

## 4. Le métabolisme de base
**Définition.** Le **métabolisme de base** (MB) est la dépense **minimale** d’un organisme éveillé. On le mesure chez un sujet :

- au **repos**, allongé et détendu ;
- à **jeun** depuis 12 h au moins ;
- à la **neutralité thermique** (18 à 20 °C habillé, environ 28 °C nu).

Il vaut en moyenne **160 kJ par m² de peau et par heure** chez un jeune homme, un peu moins chez une femme. Pour un adulte de 1,8 m², cela fait $160 \times 1{,}8 \times 24 = 6912$ kJ, soit environ 7 000 kJ par jour.

**Il varie avec** :

- l’**âge** : il est élevé chez l’enfant et diminue ensuite ;
- le **sexe** : la masse de muscles joue un rôle ;
- la **taille** : un petit animal dépense plus, à masse égale, car il a proportionnellement plus de surface ;
- l’état physiologique : grossesse, allaitement, fièvre, hormones de la **thyroïde**.

## 5. Les facteurs qui augmentent la dépense
**a) L’activité musculaire** : c’est le facteur principal.

[[activites]]

**b) La température extérieure**

[[temperature]]

L’être humain est un **homéotherme**. Quand il fait froid, il produit plus de chaleur (frissons) : c’est la **thermogenèse**. Quand il fait très chaud, la transpiration et la circulation dans la peau augmentent : la dépense remonte un peu.

**c) La digestion** : manger augmente la dépense d’environ 10 % : c’est l’**action dynamique** des aliments, surtout forte pour les protides.

**Bilan.** Dépense totale = métabolisme de base + activité + thermorégulation + digestion (+ croissance).

| Situation | Dépense par jour (kJ) |
|---|---|
| Femme adulte, activité moyenne | 9 000 |
| Homme adulte, activité moyenne | 11 500 |
| Adolescent de 16 ans | 12 500 |
| Travailleur de force | 15 000 et plus |

## 6. Les besoins matériels
| Besoin | Origine | Valeur moyenne chez l’adulte |
|---|---|---|
| Eau | urine 1,5 L ; sueur et respiration 0,9 L ; selles 0,1 L | 2,5 L par jour (plus en saison chaude) |
| Protides | azote éliminé dans l’urine (urée) | 1 g par kg et par jour, dont une part de protéines complètes |
| Sels minéraux | urine, sueur | calcium 0,9 g ; fer 10 à 18 mg |
| Vitamines | dégradation | quelques mg |

**Bilan azoté** : azote ingéré moins azote éliminé. Il est **nul** chez l’adulte en bonne santé, **positif** pendant la croissance ou la grossesse, **négatif** en cas de jeûne. Les protéines contiennent 16 % d’azote : 1 g d’azote correspond à **6,25 g** de protéines.

## 7. Erreurs fréquentes
- Dire qu’une personne endormie ne dépense rien.
- Mesurer le métabolisme de base après un repas.
- Confondre kilojoule et kilocalorie : 1 kcal = 4,18 kJ.`,
  figures: {
    chambre: { titre: 'Principe de la chambre calorimétrique (calorimétrie directe).', vue: [-3.4, 15.4, -1.2, 6.6], l: 460, objets: [['rect', 1, 0, 10, 5.4, { f: '#cbd5e1', c: 'n' }], ['rect', 1.5, 0.5, 9, 4.4, { f: '#fff', c: 'n' }], ['poly', [[-0.6, 4.2], [3, 4.2], [3, 3.6], [4, 3.6], [4, 4.2], [5, 4.2], [5, 3.6], [6, 3.6], [6, 4.2], [7, 4.2], [7, 3.6], [8, 3.6], [8, 4.2], [12.6, 4.2]], { ouvert: true, c: 'b', e: 3 }], ['vec', -2.2, 4.2, -0.7, 4.2, '', { c: 'b' }], ['vec', 12.6, 4.2, 14, 4.2, '', { c: 'r' }], ['txt', -1.4, 5, 'eau, T_e', { s: 13, c: 'b' }], ['txt', 13.2, 5, 'eau, T_s', { s: 13, c: 'r' }], ['cer', 4.6, 2.75, 0.32, { f: '#d6a17a', c: 'n' }], ['poly', [[4.6, 2.4], [4.6, 1.5], [5.6, 1.4], [5.6, 0.6]], { ouvert: true, c: 'n', e: 4 }], ['poly', [[4.3, 0.5], [4.3, 1.35], [5.3, 1.35], [5.3, 0.5]], { ouvert: true, c: '#92400e', e: 2 }], ['txt', 8, 2.2, 'sujet au repos', { s: 13 }], ['txt', 6, -0.7, 'parois isolantes', { s: 13, c: 'g' }]] },
    activites: { titre: 'Dépense d’un adulte de 70 kg selon l’activité (kJ par heure).', vue: [-6.4, 17, -0.4, 6.4], l: 480, objets: [...[['sommeil', 280, 'b'], ['assis, étude', 420, 'b'], ['marche', 1000, 'v'], ['travail aux champs', 1500, 'o'], ['course, football', 2500, 'r']].flatMap(([n, v, c], i) => { const y = 5.2 - i * 1.15; return [['rect', 0, y, v / 180, 0.8, { f: c, c }], ['txt', -0.3, y + 0.38, n, { s: 13, a: 'end' }], ['txt', v / 180 + 0.3, y + 0.38, String(v).replace(/^(\d)(\d{3})$/, '$1 $2'), { s: 13, a: 'start' }]]; }), ['seg', 0, 0.2, 0, 6.2, { c: 'n' }]] },
    temperature: { titre: 'Dépense d’un sujet nu et au repos selon la température extérieure.', vue: [0, 44, 0, 640], l: 420, h: 230, axes: { x: 'température (°C)', y: 'dépense (kJ/h)', px: 5, py: 100 }, courbes: [[(t) => 290 + 0.42 * Math.max(0, 28 - t) ** 2 + 0.9 * Math.max(0, t - 32) ** 2, { c: 'r', e: 2.8, a: 41 }]], objets: [['seg', 28, 0, 28, 600, { t: 1, c: '#15803d' }], ['seg', 32, 0, 32, 600, { t: 1, c: '#15803d' }], ['txt', 37.5, 520, 'neutralité', { s: 12, c: '#15803d' }], ['txt', 37.5, 470, 'thermique', { s: 12, c: '#15803d' }], ['txt', 17.5, 520, 'lutte contre le froid', { s: 12, c: 'b' }]] },
  },
  essentiel: [
    ['f', 'Calorimétrie indirecte', T`Dépense $= V(\text{O}_2) \times \text{CT}$, avec CT ≈ 20 kJ par litre.`],
    ['d', 'Métabolisme de base', 'Dépense minimale d’un sujet éveillé, au repos, à jeun et à la neutralité thermique.'],
    ['p', 'Facteurs', 'Activité musculaire, température, digestion, âge, taille, état physiologique.'],
    ['p', 'Besoins matériels', 'Eau 2,5 L, protides 1 g par kg, sels minéraux et vitamines, chaque jour.'],
    ['f', 'Azote', '1 g d’azote éliminé correspond à 6,25 g de protéines dégradées.'],
  ],
  exemples: [
    X('Calorimétrie directe', T`Dans une chambre calorimétrique, 60 kg d’eau traversent le serpentin en une heure et s’échauffent de 0,8 °C. Le sujet évapore 40 g d’eau (2,4 kJ par gramme). Calculer sa dépense.`,
      T`Chaleur prise par l’eau : $60 \times 4{,}18 \times 0{,}8 \approx 200{,}6$ kJ. ¶ Évaporation : $40 \times 2{,}4 = 96$ kJ. ¶ Total : $200{,}6 + 96 = 296{,}6$ kJ.`,
      'Environ 300 kJ par heure : c’est une dépense de repos.'),
    X('Calorimétrie indirecte et effort', T`Un élève consomme 0,3 L de O₂ par minute au repos et 1,8 L par minute en courant. Calculer la dépense due à 20 min de course.`,
      T`Supplément de O₂ : $1{,}8 - 0{,}3 = 1{,}5$ L/min. ¶ En 20 min : $1{,}5 \times 20 = 30$ L. ¶ Énergie : $30 \times 20 = 600$ kJ.`,
      '600 kJ, soit l’énergie de 35 g de glucides environ.'),
    X('Dépense et taille', T`Un âne de 160 kg dépense 24 000 kJ par jour au repos, une souris de 20 g en dépense 14. Comparer les dépenses par kilogramme.`,
      T`Âne : $\dfrac{24000}{160} = 150$ kJ/kg. ¶ Souris : $\dfrac{14}{0{,}02} = 700$ kJ/kg.`,
      'La souris dépense presque cinq fois plus par kilogramme : sa surface est très grande par rapport à sa masse.'),
  ],
  exercices: [
    C(1, 'Le métabolisme de base se mesure :', 'après un repas ¶ pendant une course ¶ à jeun, au repos ¶ dans une pièce à 5 °C', 2, 'Et à la neutralité thermique.'),
    C(1, 'Le facteur qui augmente le plus la dépense énergétique est :', 'la lecture ¶ le travail musculaire ¶ la digestion ¶ la nuit', 1, 'Elle peut être multipliée par 5 et plus.'),
    N(1, 'Un sujet absorbe 18 L de O₂ par heure. Avec CT = 20 kJ/L, quelle est sa dépense en kJ par heure ?', 360, T`$18 \times 20 = 360$ kJ/h.`, { unite: 'kJ/h', calc: () => 360 }),
    C(1, 'Un être homéotherme :', 'a une température qui suit celle de l’air ¶ garde une température interne constante ¶ ne transpire pas ¶ vit dans l’eau', 1, 'Comme les mammifères et les oiseaux.'),
    N(1, 'Convertir 2 400 kcal en kJ (1 kcal = 4,18 kJ).', 10032, T`$2400 \times 4{,}18 = 10032$ kJ.`, { unite: 'kJ', calc: () => 2400 * 4.18, tol: 0.5 }),
    N(2, 'Un homme a une surface de peau de 1,9 m² et un métabolisme de base de 155 kJ par m² et par heure. Calculer sa dépense de base en 24 h, en kJ.', 7068, T`$155 \times 1{,}9 \times 24 = 7068$ kJ.`, { unite: 'kJ', calc: () => 155 * 1.9 * 24, tol: 0.5 }),
    L(2, T`On mesure la dépense d’un même sujet (kJ/h) dans quatre situations.

| | A | B | C | D |
|---|---|---|---|---|
| Température | 28 °C | 10 °C | 28 °C | 28 °C |
| État | allongé, à jeun | allongé, à jeun | allongé, après repas | marche, à jeun |
| Dépense | 290 | 430 | 325 | 980 |

1. Quelle mesure est le métabolisme de base ? Justifier.
2. Calculer l’effet du froid, du repas et de la marche.
3. Pourquoi ne faut-il changer qu’un facteur à la fois ?`,
      T`**A** : repos, à jeun, neutralité thermique. ¶ Froid : $430 - 290 = 140$ kJ/h ; repas : $325 - 290 = 35$ kJ/h ; marche : $980 - 290 = 690$ kJ/h. ¶ Sinon on ne pourrait pas savoir **quel facteur** est responsable de la variation.`),
    N(2, 'Une personne élimine 14 g d’azote par jour. Quelle masse de protéines, en grammes, dégrade-t-elle ?', 87.5, T`$14 \times 6{,}25 = 87{,}5$ g.`, { unite: 'g', calc: () => 14 * 6.25, tol: 1e-6 }),
    L(2, T`Établir le bilan azoté dans les trois cas et conclure : a) enfant : 9 g d’azote ingéré, 7 g éliminé ; b) adulte : 12 g et 12 g ; c) malade : 5 g et 11 g.`,
      T`a) $9 - 7 = 2$ g : bilan **positif**, l’enfant fabrique des tissus. ¶ b) $12 - 12 = 0$ : **équilibre**. ¶ c) $5 - 11 = -6$ g : bilan **négatif**, le malade détruit ses propres protéines, soit environ 37 g par jour : il maigrit.`),
    L(2, T`Expliquer pourquoi : a) les ouvriers qui travaillent dehors en avril à Matam doivent boire bien plus de 2,5 L d’eau par jour ; b) un nouveau-né doit être couvert, même quand un adulte n’a pas froid.`,
      T`a) Par forte chaleur, l’organisme se refroidit surtout par **évaporation de la sueur** : plusieurs litres par jour sont perdus, avec des sels minéraux ; sans apport suffisant, il y a **déshydratation** et risque de coup de chaleur. ¶ b) Il est petit : sa **surface** est grande par rapport à sa masse, il perd vite sa chaleur, et sa thermorégulation est encore imparfaite.`),
    N(3, 'Un marcheur consomme 1,2 L de O₂ par minute pendant 1 h 30 min. Quelle masse de lipides devrait-il oxyder pour fournir cette énergie (CT = 20 kJ/L ; 38 kJ/g) ? Répondre en grammes, arrondi à l’unité.', 57, T`O₂ : $1{,}2 \times 90 = 108$ L. ¶ Énergie : $108 \times 20 = 2160$ kJ. ¶ Lipides : $\dfrac{2160}{38} \approx 57$ g.`, { unite: 'g', tol: 0.5, calc: () => (1.2 * 90 * 20) / 38 }),
    L(3, T`**Journée d’un lycéen.** Awa, 16 ans, 55 kg, a noté ses activités.

| Activité | Durée (h) | Dépense (kJ par kg et par heure) |
|---|---|---|
| Sommeil | 8 | 4 |
| Cours, étude, repas | 11 | 6 |
| Marche | 2 | 14 |
| Travaux ménagers | 2 | 10 |
| Sport | 1 | 30 |

1. Vérifier que la journée est complète, puis calculer sa dépense.
2. Quel pourcentage de la dépense est dû au sport ?
3. Ses repas lui apportent 8 000 kJ. Que va-t-il se passer si cela dure ? Que lui conseiller ?
4. Pourquoi une adolescente a-t-elle besoin de plus de fer qu’un garçon ?`,
      T`$8 + 11 + 2 + 2 + 1 = 24$ h. Par kg : $32 + 66 + 28 + 20 + 30 = 176$ kJ ; pour 55 kg : $176 \times 55 = 9680$ kJ. ¶ $\dfrac{30}{176} \approx 0{,}17$ : environ **17 %**. ¶ Il manque 1 680 kJ par jour : elle puisera dans ses **réserves** et maigrira ; il lui faut un apport plus grand, par exemple un petit-déjeuner et un goûter à base de céréales, d’arachide et de lait. ¶ Les **règles** lui font perdre du sang, donc de l’hémoglobine et du **fer**.`),
  ],
  questions: [
    V('Pourquoi le métabolisme de base n’est-il pas nul ?', 'Le cœur, les poumons, le cerveau, les reins et toutes les cellules travaillent en permanence.'),
    V('Pourquoi mesure-t-on le dioxygène plutôt que la chaleur ?', 'La mesure est plus simple et peut se faire pendant une activité ; la consommation de O₂ est liée aux oxydations qui libèrent l’énergie.'),
    V('Que se passe-t-il si l’on mange plus que l’on ne dépense ?', 'L’excès est mis en réserve, surtout sous forme de lipides : la masse augmente.'),
    V('Pourquoi frissonne-t-on ?', 'Les contractions involontaires des muscles libèrent de la chaleur.'),
  ],
  quiz: [
    Q('L’énergie libérée par l’utilisation d’un litre de O₂ est voisine de :', '2 kJ ¶ 20 kJ ¶ 200 kJ ¶ 2 000 kJ', 1, 'C’est le coefficient thermique du dioxygène.'),
    Q('À masse égale, l’animal qui dépense le plus au repos est :', 'l’éléphant ¶ le mouton ¶ la souris ¶ l’être humain', 2, 'Sa surface est grande par rapport à sa masse.'),
    Q('Un bilan azoté positif se rencontre chez :', 'une personne à jeun ¶ une femme enceinte ¶ un adulte au repos ¶ un malade qui maigrit', 1, 'Elle construit des tissus.'),
    Q('La principale perte d’eau de l’organisme, en climat tempéré, est :', 'la salive ¶ l’urine ¶ les selles ¶ les larmes', 1, 'Environ 1,5 L par jour.'),
    Q('Quand la température extérieure baisse, la dépense d’un être humain :', 'diminue ¶ augmente ¶ ne change pas ¶ devient nulle', 1, 'Il produit plus de chaleur.'),
    Q('La calorimétrie directe mesure :', 'le volume de O₂ ¶ la chaleur dégagée ¶ la masse des repas ¶ l’azote de l’urine', 1, 'Dans une chambre isolée.'),
  ],
  controles: [['journée', () => [(8 * 4 + 11 * 6 + 2 * 14 + 2 * 10 + 30) * 55, 9680, 0]], ['protéines', () => [6 * 6.25, 37.5, 0]]],
});
