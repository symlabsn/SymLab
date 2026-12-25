// SVT Seconde S, L1 : structure d'un écosystème. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-2nde-s:L1', {
  source: programme('Seconde S', 'leçon 1'),
  objectifs: T`
Définir écosystème, biotope, biocénose, population et peuplement.
Classer les facteurs écologiques d’un milieu.
Décrire l’organisation verticale et horizontale d’un peuplement végétal.
Utiliser la méthode des relevés : aire minimale, densité, fréquence.
Estimer l’effectif d’une population animale par capture et recapture.
Relier la répartition des êtres vivants aux caractères du milieu.`,
  prerequis: T`
Chaînes et réseaux alimentaires (collège).
Producteurs, consommateurs, décomposeurs.
Proportions et pourcentages.`,
  cours: T`
## 1. Qu’est-ce qu’un écosystème ?
Au bord d’une mare du Ferlo, des nénuphars flottent, des grenouilles chassent des insectes, un troupeau vient boire et des bactéries décomposent les débris du fond. Tous ces êtres vivants dépendent les uns des autres et dépendent de l’eau, du sol et du climat.

**Définition.** Un **écosystème** est un ensemble formé par un milieu de vie, le **biotope**, et par les êtres vivants qui l’occupent, la **biocénose**, avec toutes les **relations** qui les unissent.

$$\text{écosystème} = \text{biotope} + \text{biocénose} + \text{relations}$$

Un écosystème n’a pas de taille fixée : une flaque, un tronc mort, une mangrove, le Sahel entier sont des écosystèmes. L’ensemble des écosystèmes de la planète forme la **biosphère**.

[[niveaux]]

**Les niveaux d’organisation du vivant dans un milieu.**
- **Individu** : un acacia.
- **Population** : tous les individus d’**une même espèce** qui vivent dans un même lieu : les acacias d’un bosquet.
- **Peuplement** : les populations d’un même groupe dans un même lieu : le peuplement d’oiseaux du Djoudj, le peuplement végétal d’une niaye.
- **Biocénose** : **toutes** les populations du milieu.
- **Écosystème** : la biocénose et son biotope.

## 2. Le biotope et les facteurs écologiques
Un **facteur écologique** est un élément du milieu qui agit sur les êtres vivants. On distingue :

| Famille | Exemples | Instrument de mesure |
|---|---|---|
| Facteurs **climatiques** | température, pluie, lumière, vent, humidité de l’air | thermomètre, pluviomètre, luxmètre, anémomètre, hygromètre |
| Facteurs **édaphiques** (du sol) | texture, eau, pH, sels, profondeur | tamis, papier pH, balance et étuve |
| Facteurs **topographiques** | altitude, pente, exposition | carte, altimètre |
| Facteurs **biotiques** (dus aux êtres vivants) | prédation, compétition, parasitisme, action de l’homme | comptages, observations |

Les trois premières familles forment les facteurs **abiotiques**. À l’échelle d’un arbre, il existe des **microclimats** : l’ombre d’un kadd garde le sol plus frais et plus humide que le plein soleil.

## 3. La biocénose
- Les **producteurs** sont les végétaux chlorophylliens et certaines bactéries : ils fabriquent leur matière organique à partir de matière minérale et de lumière. Ils sont **autotrophes**.
- Les **consommateurs** se nourrissent d’autres êtres vivants. Ils sont **hétérotrophes** : herbivores (premier ordre), carnivores (deuxième ordre et plus), omnivores.
- Les **décomposeurs** (bactéries, champignons) et les **détritivores** (vers de terre, termites) transforment la matière morte en matière minérale.

## 4. Le peuplement végétal
### Organisation verticale : la stratification
Les plantes d’un milieu n’ont pas toutes la même hauteur. Elles forment des **strates** :

[[strates]]

- strate **arborée** : plus de 8 m environ (fromager, baobab, caïlcédrat) ;
- strate **arbustive** : de 1 à 8 m (guiera, combretum) ;
- strate **herbacée** : jusqu’à 1 m environ (graminées) ;
- strate **muscinale** : au ras du sol (mousses, lichens).

La lumière diminue de haut en bas ; les racines sont elles aussi étagées, ce qui répartit les besoins en eau.

### Organisation horizontale : la répartition
Vues d’en haut, les plantes peuvent être réparties **au hasard**, de manière **régulière** (champ d’arachide), ou **en groupes** (bosquets du Ferlo). La distribution reflète la nature du sol, l’eau, le mode de dispersion des graines ou l’action de l’homme.

### Méthode des relevés
On ne peut pas compter toutes les plantes d’une savane. On étudie des surfaces délimitées, les **quadrats**, placées au hasard ou le long d’une corde tendue, le **transect**.

**Aire minimale.** On compte les espèces sur 1 m², puis on double la surface plusieurs fois. Le nombre d’espèces augmente, puis se stabilise : la plus petite surface qui contient presque toutes les espèces est l’**aire minimale**.

[[aire]]

**Mesures utiles.**

$$\text{densité} = \frac{\text{nombre d’individus}}{\text{surface}} \qquad \text{fréquence} = \frac{\text{nombre de relevés contenant l’espèce}}{\text{nombre total de relevés}} \times 100$$

Une espèce présente dans plus de 50 % des relevés est dite **constante**, de 25 à 50 % **accessoire**, moins de 25 % **accidentelle**.

## 5. Le peuplement animal
Les animaux se déplacent et se cachent. On les étudie par observation directe, par leurs **traces** (empreintes, crottes, pelotes), par **piégeage** ou par photographie.

**Capture, marquage et recapture.** On capture $M$ individus, on les marque sans les blesser et on les relâche. Quelques jours plus tard, on capture $C$ individus, parmi lesquels $R$ sont marqués. Si les animaux marqués se sont bien mélangés aux autres, la proportion de marqués est la même dans la seconde capture et dans la population $P$ :

$$\frac RC = \frac MP \quad\text{donc}\quad P = \frac{M \times C}{R}$$

La méthode suppose que la population ne change pas entre les deux captures et que la marque ne gêne pas l’animal.

## 6. Un exemple : la mangrove
La mangrove borde les estuaires du Saloum et de la Casamance. C’est une forêt de palétuviers dont le sol est recouvert par l’eau salée à marée haute.

[[mangrove]]

- **Biotope** : eau saumâtre, vase pauvre en dioxygène, marées, soleil intense.
- **Biocénose** : palétuviers, algues, huîtres fixées aux racines, crabes, crevettes, poissons, hérons, bactéries.
- **Zonation** : le palétuvier rouge (*Rhizophora*), porté par des racines échasses, est au bord de l’eau. Derrière lui pousse le palétuvier blanc (*Avicennia*), dont les racines dressées captent l’air. Plus loin s’étend le **tanne**, sol trop salé pour la plupart des plantes.

La zonation s’explique par un facteur dominant : la **salinité** et la durée de submersion.

## 7. Erreurs fréquentes
- Confondre **population** (une seule espèce) et **peuplement** (plusieurs espèces d’un groupe).
- Oublier les relations dans la définition de l’écosystème.
- Oublier les décomposeurs, invisibles mais indispensables.
- Placer les quadrats là où il y a le plus de plantes : le choix doit être fait au hasard.`,
  figures: {
    niveaux: { titre: 'Les niveaux d’organisation s’emboîtent.', vue: [0, 16, 0, 8.4], l: 460, objets: [['ell', 8, 4.2, 7.9, 4.1, { f: 'c', c: 'c' }], ['ell', 8, 3.7, 6.3, 3.2, { f: 'v', c: 'v' }], ['ell', 8, 3.2, 4.6, 2.3, { f: 'j', c: 'o' }], ['ell', 8, 2.6, 2.9, 1.35, { f: 'w', c: 'r' }], ['txt', 8, 7.6, 'écosystème (avec le biotope)', { s: 12, c: 'c' }], ['txt', 8, 6.2, 'biocénose', { s: 12, c: 'v' }], ['txt', 8, 4.7, 'peuplement', { s: 12, c: 'o' }], ['txt', 8, 3.1, 'population', { s: 12, c: 'r' }], ['txt', 8, 2.1, 'individu', { s: 11 }]] },
    strates: { titre: 'Stratification d’un bosquet et de ses racines. La lumière diminue vers le sol.', vue: [0, 18, -4, 11.4], l: 500, objets: [['seg', 0.4, 0, 15, 0, { e: 2.4 }], ['rect', 0.4, -4, 14.6, 4, { f: 'o', c: null }], ...[[3, 9.6], [9.4, 8.9]].flatMap(([x, h]) => [['rect', x - 0.22, 0, 0.44, h * 0.68, { f: 'o', c: 'o' }], ['ell', x, h * 0.84, 2, h * 0.2, { f: 'v', c: 'v' }], ['seg', x, 0, x, -3.6, { c: 'o', e: 2.4 }], ['seg', x, -1, x - 1.2, -2.6, { c: 'o' }], ['seg', x, -1.4, x + 1.2, -3, { c: 'o' }]]), ...[6.3, 12.8].flatMap((x) => [['ell', x, 2.6, 1.1, 1.5, { f: 'v', c: 'v' }], ['seg', x, 0, x, 1.2, { c: 'o', e: 2.6 }], ['seg', x, 0, x - 0.5, -1.9, { c: 'o' }], ['seg', x, 0, x + 0.6, -1.7, { c: 'o' }]]), ...[1, 1.5, 4.4, 4.9, 5.2, 7.7, 8.2, 10.6, 11.1, 14, 14.4].flatMap((x) => [['seg', x, 0, x - 0.15, 0.9, { c: 'v' }], ['seg', x, 0, x + 0.2, 1, { c: 'v' }], ['seg', x, 0, x, -0.7, { c: 'o', e: 1.2 }]]), ['txt', 15.2, 8, 'arborée', { a: 'start', s: 12 }], ['txt', 15.2, 3, 'arbustive', { a: 'start', s: 12 }], ['txt', 15.2, 0.9, 'herbacée', { a: 'start', s: 12 }], ['txt', 15.2, -2, 'racines', { a: 'start', s: 12, c: 'o' }]] },
    aire: { titre: 'Courbe « nombre d’espèces – surface » : l’aire minimale est voisine de 32 m².', vue: [0, 130, 0, 28], l: 420, h: 250, axes: { x: 'surface (m²)', y: 'nombre d’espèces', px: 20, py: 5 }, objets: [['poly', [[1, 5], [2, 8], [4, 12], [8, 16], [16, 20], [32, 23], [64, 24], [128, 24]], { ouvert: true, c: 'v', e: 2.4 }], ...[[1, 5], [2, 8], [4, 12], [8, 16], [16, 20], [32, 23], [64, 24], [128, 24]].map(([x, y]) => ['pt', x, y, '', 'n', { c: 'v' }]), ['seg', 32, 0, 32, 23, { t: 1, c: 'r' }], ['txt', 36, 3, 'aire minimale', { c: 'r', s: 12, a: 'start' }]] },
    mangrove: { titre: 'Zonation d’une mangrove, de l’eau vers la terre ferme.', vue: [0, 20, -1.6, 7.4], l: 520, objets: [['poly', [[0, 0.2], [6, 0.2], [6.5, 0.9], [13, 1.4], [20, 2.2], [20, -1.6], [0, -1.6]], { f: 'o', c: 'o' }], ['poly', [[0, 1.3], [6.8, 1.3], [6.5, 0.9], [6, 0.2], [0, 0.2]], { f: 'c', c: 'c' }], ...[5.4, 7.6].flatMap((x) => { return [['par', (t) => [x + 1.1 * t, 2.8 - 2.6 * t * t * (x < 6 ? 1 : 0.7)], -1, 1, { c: 'r' }], ['par', (t) => [x + 0.6 * t, 2.9 - 2.4 * t * t * (x < 6 ? 1 : 0.7)], -1, 1, { c: 'r' }], ['seg', x, 2.75, x, 4.6, { c: 'r', e: 3 }], ['ell', x, 5.3, 1.05, 1.1, { f: 'v', c: 'v' }]]; }), ...[10.4, 12.6].flatMap((x) => [['seg', x, 1.2, x, 3.6, { c: 'o', e: 3 }], ['ell', x, 4.4, 1, 1.1, { f: 'v', c: 'v' }], ...[-0.9, -0.6, -0.3, 0.3, 0.6, 0.9].map((d) => ['seg', x + d, 1.2, x + d, 1.9, { c: 'o', e: 1.6 }])]), ...[18.4, 19.3].map((x) => ['seg', x, 2.1, x, 3, { c: 'v', e: 1.6 }]), ['txt', 2.2, 0.75, 'eau salée', { s: 11, c: 'c' }], ['txt', 6.4, 7, 'palétuvier rouge', { s: 11 }], ['txt', 11.6, 6.1, 'palétuvier blanc', { s: 11 }], ['txt', 16.2, 2.6, 'tanne', { s: 11 }], ['txt', 10, -0.9, 'vase', { s: 11, c: 'o' }]] },
  },
  essentiel: [
    ['d', 'Écosystème', 'Ensemble formé par un biotope, une biocénose et leurs relations.'],
    ['v', 'Population et peuplement', 'Population : individus d’une même espèce dans un lieu. Peuplement : ensemble de populations d’un même groupe dans un lieu.'],
    ['p', 'Facteurs écologiques', 'Abiotiques (climat, sol, relief) et biotiques (dus aux êtres vivants, l’homme compris).'],
    ['r', 'Stratification', 'Strates muscinale, herbacée, arbustive et arborée ; les racines sont étagées elles aussi.'],
    ['f', 'Capture et recapture', T`$P = \dfrac{M \times C}{R}$.`],
  ],
  exemples: [
    X('Exploiter des relevés de végétation', T`Dans une savane, on place 20 quadrats de 4 m². Une graminée est présente dans 13 quadrats, avec 312 pieds au total. Calculer sa fréquence et sa densité. Que conclure ?`,
      T`Fréquence : $\dfrac{13}{20} \times 100 = 65\ \%$. ¶ Surface étudiée : $20 \times 4 = 80$ m². ¶ Densité : $\dfrac{312}{80} = 3{,}9$ pieds par m².`,
      'L’espèce est constante (fréquence supérieure à 50 %) : elle est bien adaptée à ce milieu.'),
    X('Estimer une population de tilapias', T`Dans un étang, on capture 80 tilapias, on les marque et on les relâche. Une semaine plus tard, on en capture 100, dont 16 sont marqués. Estimer la population.`,
      T`$M = 80$, $C = 100$, $R = 16$. ¶ $P = \dfrac{80 \times 100}{16} = 500$.`,
      'L’étang contient environ 500 tilapias. C’est une estimation, pas un comptage exact.'),
    X('Analyser une zonation', T`Sur un transect de mangrove, on mesure la salinité de l’eau du sol : 35 g/L près du palétuvier rouge, 55 g/L près du palétuvier blanc, 110 g/L dans le tanne. Expliquer la répartition.`,
      T`La salinité augmente quand on s’éloigne de l’eau : la mer s’évapore dans les parties rarement inondées et laisse son sel. ¶ Le palétuvier blanc supporte une salinité plus forte : ses feuilles rejettent du sel. ¶ Au-delà d’un seuil, aucun arbre ne survit.`,
      'La salinité est le facteur qui détermine la zonation ; chaque espèce occupe la zone qu’elle tolère.'),
  ],
  exercices: [
    C(1, 'L’ensemble des baobabs d’une commune forme :', T`un écosystème ¶ une biocénose ¶ une population ¶ un biotope`, 2, 'Ce sont des individus d’une même espèce vivant dans un même lieu.'),
    C(1, 'Lequel de ces facteurs est édaphique ?', T`la durée du jour ¶ la vitesse du vent ¶ la prédation ¶ le pH du sol`, 3, '« Édaphique » signifie « relatif au sol ».'),
    N(1, 'Une espèce est présente dans 9 relevés sur 25. Calculer sa fréquence, en pourcentage.', 36, T`$\dfrac{9}{25} \times 100 = 36\ \%$ : l’espèce est accessoire.`, { unite: '%', calc: () => 36 }),
    N(1, 'On compte 450 pieds de mil sur une parcelle de 300 m². Quelle est la densité, en pieds par mètre carré ?', 1.5, T`$\dfrac{450}{300} = 1{,}5$ pied par m².`, { unite: 'pieds/m²', calc: () => 450 / 300 }),
    L(1, T`Classer ces éléments d’une mare en « biotope » et « biocénose » : eau, nénuphar, vase, grenouille, température, bactéries, dioxygène dissous, moustiques, lumière, aigrette.`,
      T`**Biotope** : eau, vase, température, dioxygène dissous, lumière. ¶ **Biocénose** : nénuphar, grenouille, bactéries, moustiques, aigrette.`),
    N(2, 'On marque 60 crabes d’une vasière. Une seconde capture de 90 crabes en contient 12 marqués. Estimer l’effectif de la population.', 450, T`$P = \dfrac{60 \times 90}{12} = 450$ crabes.`, { unite: 'crabes', calc: () => (60 * 90) / 12 }),
    L(2, T`On compte les espèces végétales sur des surfaces croissantes.

| Surface (m²) | 1 | 2 | 4 | 8 | 16 | 32 | 64 |
|---|---|---|---|---|---|---|---|
| Espèces | 4 | 7 | 10 | 13 | 15 | 16 | 16 |

1. Tracer la courbe du nombre d’espèces en fonction de la surface.
2. Déterminer l’aire minimale.
3. Pourquoi est-il inutile de faire des relevés de 64 m² ?`,
      T`La courbe monte vite, puis devient presque horizontale. ¶ L’aire minimale est voisine de **16 à 32 m²** : au-delà, on ne trouve presque plus d’espèce nouvelle. ¶ On passerait **plus de temps** pour la même information. Il vaut mieux multiplier les relevés de 32 m².`),
    L(2, T`On compare un sol nu et le sol sous un kadd, à midi, en saison sèche.

| | Plein soleil | Sous l’arbre |
|---|---|---|
| Éclairement (lux) | 95 000 | 28 000 |
| Température du sol en surface (°C) | 52 | 34 |
| Eau du sol (%) | 1,5 | 4,2 |

1. Quels facteurs l’arbre modifie-t-il ? À quelle famille appartiennent-ils ?
2. L’arbre est-il ici un facteur biotique ou abiotique ? Justifier.
3. Prévoir une conséquence sur les herbes et les petits animaux.`,
      T`L’éclairement et la température (facteurs **climatiques**) et l’eau du sol (facteur **édaphique**). ¶ C’est un être vivant qui agit sur le milieu : facteur **biotique**, qui modifie des facteurs abiotiques. ¶ Les plantes et les animaux sensibles à la chaleur et à la sécheresse se **concentrent sous l’arbre** : le microclimat y est plus favorable.`),
    L(2, T`Citer quatre causes d’erreur possibles dans la méthode de capture et recapture, et dire pour chacune si l’effectif calculé est trop grand ou trop petit.`,
      T`Des animaux marqués **meurent** ou **perdent leur marque** : $R$ est trop petit, l’effectif est **surestimé**. ¶ Des animaux marqués **évitent** le piège : même effet, **surestimation**. ¶ Des animaux marqués, attirés par l’appât, **reviennent plus souvent** : $R$ trop grand, **sous-estimation**. ¶ Le mélange n’a pas eu le temps de se faire et on repêche au **même endroit** : $R$ trop grand, **sous-estimation**.`),
    N(2, 'Dans un bosquet, on compte 12 arbres, 48 arbustes et 540 herbes. Quel pourcentage des plantes représentent les arbres ?', 2, T`Total : $12 + 48 + 540 = 600$. ¶ $\dfrac{12}{600} \times 100 = 2\ \%$.`, { unite: '%', calc: () => (12 / 600) * 100, tol: 1e-9 }),
    L(3, T`**Étude d’une niaye.** Les Niayes sont des dépressions humides situées entre les dunes, le long de la côte entre Dakar et Saint-Louis. Un transect va du sommet de la dune (A) au centre de la dépression (C).

| Station | A (dune) | B (pente) | C (centre) |
|---|---|---|---|
| Profondeur de la nappe (m) | 8 | 2,5 | 0,3 |
| Matière organique du sol (%) | 0,3 | 1,2 | 7 |
| Espèces dominantes | filao | arbustes, palmiers à huile | typha, roseaux |

1. Quel facteur semble déterminer la répartition des plantes ? Justifier avec les données.
2. Expliquer pourquoi le sol du centre est plus riche en matière organique.
3. Pourquoi les maraîchers s’installent-ils surtout entre B et C ?
4. Quelle conséquence aurait une baisse de la nappe de 2 m sur la biocénose de C ?`,
      T`La **profondeur de la nappe**, donc l’eau disponible : 8 m sous la dune, 0,3 m au centre ; les plantes de milieu humide n’existent qu’en C. ¶ La végétation y est dense, et le sol gorgé d’eau manque de dioxygène : la **décomposition est lente** et les débris s’accumulent. ¶ L’eau est proche, le sol plus **fertile**, sans être inondé. ¶ Le typha et les roseaux, qui ont besoin d’un sol saturé, **disparaîtraient** au profit des arbustes ; les animaux liés à l’eau partiraient aussi.`),
    L(3, T`**Construire un protocole.** Une classe veut comparer la végétation d’une parcelle mise en défens (clôturée, sans bétail) et celle d’une parcelle pâturée voisine.

1. Quel est le facteur étudié ? Quels facteurs doivent être identiques dans les deux parcelles ?
2. Décrire un protocole de relevés en cinq étapes.
3. Les élèves trouvent 21 espèces et 640 g de matière sèche par m² dans la parcelle clôturée, 13 espèces et 180 g par m² dans l’autre. Calculer le rapport des masses et conclure.
4. Peut-on généraliser le résultat à tout le Ferlo ? Expliquer.`,
      T`Facteur étudié : le **pâturage** (biotique). Doivent être identiques : climat, sol, pente, date des relevés, surface des quadrats. ¶ Déterminer l’aire minimale ; tirer au sort au moins dix quadrats dans chaque parcelle ; identifier et compter les espèces ; couper, sécher et peser l’herbe ; comparer les moyennes. ¶ $\dfrac{640}{180} \approx$ **3,6** : la parcelle clôturée porte 3,6 fois plus de matière et 8 espèces de plus. Le pâturage intense **appauvrit** la végétation. ¶ **Non** : une seule paire de parcelles ne suffit pas. Il faut répéter l’étude dans plusieurs lieux et plusieurs années.`),
  ],
  questions: [
    V('Un aquarium est-il un écosystème ?', 'Oui, s’il contient un milieu, des êtres vivants et des échanges. Mais il est artificiel : il dépend de l’homme pour la nourriture et le nettoyage.'),
    V('Pourquoi les animaux sont-ils plus difficiles à compter que les plantes ?', 'Ils bougent, se cachent, sont parfois nocturnes et peuvent fuir l’observateur.'),
    V('Que deviendrait une forêt sans décomposeurs ?', 'Les débris s’accumuleraient et les sels minéraux ne reviendraient pas au sol : les plantes finiraient par en manquer.'),
    V('Pourquoi les strates permettent-elles à plus d’espèces de vivre au même endroit ?', 'Chaque strate offre une lumière, une température et des abris différents, ce qui multiplie les milieux de vie.'),
  ],
  quiz: [
    Q('La biocénose est :', T`le milieu physique ¶ l’ensemble des êtres vivants d’un milieu ¶ une seule espèce ¶ le climat`, 1, 'Avec le biotope, elle forme l’écosystème.'),
    Q('Les facteurs biotiques sont dus :', T`au climat ¶ au sol ¶ aux êtres vivants ¶ au relief`, 2, 'Prédation, compétition, parasitisme, action humaine.'),
    Q('L’aire minimale est :', T`la surface de l’écosystème ¶ la plus petite surface qui contient presque toutes les espèces ¶ la surface d’un arbre ¶ la surface d’un champ`, 1, 'On la lit sur la courbe espèces-surface.'),
    Q('La strate la plus proche du sol est :', T`arborée ¶ arbustive ¶ herbacée ¶ muscinale`, 3, 'Elle est formée de mousses et de lichens.'),
    Q('Dans la formule de recapture, R désigne :', T`le nombre total de captures ¶ le nombre d’animaux marqués repris ¶ la population ¶ le nombre de pièges`, 1, T`$P = \dfrac{M \times C}{R}$.`),
  ],
});
