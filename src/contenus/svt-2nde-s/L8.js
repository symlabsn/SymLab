// SVT Seconde S, L8 : l'espèce et sa diversité. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-2nde-s:L8', {
  source: programme('Seconde S', 'leçon 8'),
  objectifs: T`
Définir l’espèce et appliquer ses critères de reconnaissance.
Discuter les limites de la notion d’espèce.
Écrire un nom scientifique selon la nomenclature binominale.
Situer une espèce dans les grands groupes de la classification.
Utiliser une clé de détermination et un tableau de caractères.
Décrire les trois niveaux de la biodiversité.`,
  prerequis: T`
Reproduction sexuée : gamètes, fécondation (collège).
Chromosomes et information génétique (3e).
Population (leçon L1).`,
  cours: T`
## 1. La notion d’espèce
Un âne et un cheval se ressemblent, un caniche et un berger allemand beaucoup moins. Pourtant, les deux chiens sont de la même espèce, et pas l’âne et le cheval. La ressemblance ne suffit donc pas.

### Les critères de reconnaissance
1. **Critère morphologique** : les individus d’une espèce se ressemblent plus entre eux qu’ils ne ressemblent à d’autres. C’est le critère le plus simple, mais il peut tromper.
2. **Critère d’interfécondité** : dans la nature, ils peuvent se reproduire entre eux.
3. **Critère de descendance fertile** : leurs descendants peuvent eux aussi se reproduire.
4. **Critères complémentaires** : même nombre et même forme de chromosomes (**caryotype**), ADN et protéines très proches, même mode de vie, mêmes signaux (chants, odeurs).

**Définition.** Une **espèce** est un ensemble d’individus qui se ressemblent, qui peuvent se reproduire entre eux dans la nature et dont les descendants sont **fertiles**.

### Le cas du mulet
La jument (64 chromosomes) croisée avec un âne (62 chromosomes) donne un **mulet**, robuste mais presque toujours **stérile** : avec 63 chromosomes, il ne peut pas former correctement ses gamètes.

[[mulet]]

Le cheval et l’âne sont donc deux espèces différentes, et le mulet est un **hybride**.

### Les limites de la définition
- Elle ne s’applique pas aux êtres qui se reproduisent sans sexualité (bactéries) ni aux **fossiles**.
- Des espèces voisines donnent parfois des hybrides fertiles, surtout chez les plantes et en captivité (lion et tigre).
- Des **espèces jumelles** se ressemblent parfaitement sans se croiser : le moustique *Anopheles gambiae* appartient à un groupe d’espèces presque impossibles à distinguer à l’œil.

Une espèce change au cours du temps : c’est l’objet de la leçon L10.

## 2. Au-dessous de l’espèce
- La **population** est le groupe d’individus d’une espèce qui vivent et se reproduisent dans un même lieu.
- La **race** (animaux domestiques) et la **variété** (plantes cultivées) sont des groupes sélectionnés par l’homme pour certains caractères : zébu Gobra et taurin Ndama, variétés de mil souna et sanio. Elles restent **interfécondes** : ce sont des subdivisions d’une seule espèce.

Dans l’espèce humaine, il n’existe **pas de races** au sens biologique : l’essentiel de la diversité génétique humaine, environ 85 %, se trouve à l’intérieur de chaque population, et non entre les populations.

## 3. Nommer les espèces
Les noms courants changent d’une langue à l’autre. Le savant suédois **Carl von Linné** (XVIIIe siècle) a proposé la **nomenclature binominale** : deux mots latins, en *italique*.

- Le premier est le **genre**, avec une majuscule : *Panthera*.
- Le second désigne l’espèce, avec une minuscule : *leo*.

| Nom courant | Nom scientifique |
|---|---|
| Lion | *Panthera leo* |
| Léopard | *Panthera pardus* |
| Baobab africain | *Adansonia digitata* |
| Arachide | *Arachis hypogaea* |
| Être humain | *Homo sapiens* |

Le lion et le léopard sont deux espèces du **même genre** : elles sont proches parentes. À la main, on souligne le nom au lieu de le mettre en italique.

## 4. Classer le vivant
### La classification en groupes emboîtés
On regroupe les espèces dans des ensembles de plus en plus larges : **espèce, genre, famille, ordre, classe, embranchement, règne**.

| Rang | Lion | Être humain |
|---|---|---|
| Règne | Animaux | Animaux |
| Embranchement | Vertébrés (Cordés) | Vertébrés (Cordés) |
| Classe | Mammifères | Mammifères |
| Ordre | Carnivores | Primates |
| Famille | Félidés | Hominidés |
| Genre | *Panthera* | *Homo* |
| Espèce | *Panthera leo* | *Homo sapiens* |

### La classification selon la parenté
La classification actuelle, dite **phylogénétique**, regroupe les espèces qui partagent des caractères **hérités d’un ancêtre commun**. On ne classe pas selon l’absence d’un caractère (« animaux sans pattes ») ni selon le mode de vie (« animaux qui volent »).

[[emboites]]

La chauve-souris vole comme un oiseau, mais elle a des poils et allaite : c’est un **Mammifère**. La baleine nage comme un poisson, mais elle respire avec des poumons et allaite : c’est aussi un Mammifère.

### La clé de détermination
C’est une suite de questions à deux réponses qui conduit au nom du groupe.

[[cle]]

## 5. La biodiversité
La **biodiversité** est la diversité du vivant. On la décrit à trois niveaux :
1. la diversité des **écosystèmes** : mangrove, savane, niaye, récif ;
2. la diversité des **espèces** ;
3. la diversité **génétique** au sein d’une espèce : formes, couleurs, résistances.

Environ **deux millions d’espèces** sont décrites, dont plus d’un million d’insectes. Les scientifiques estiment qu’il en existe plusieurs autres millions, encore inconnues.

Pour une culture, la diversité génétique est une assurance : si une maladie attaque une variété, une autre peut résister.

## 6. Erreurs fréquentes
- Écrire *Panthera Leo* : le nom d’espèce ne prend pas de majuscule.
- Dire que deux individus différents sont forcément d’espèces différentes : mâle et femelle, larve et adulte peuvent être très différents.
- Classer la chauve-souris avec les oiseaux ou le dauphin avec les poissons.
- Confondre **race** et **espèce**.`,
  figures: {
    mulet: { titre: T`Le mulet reçoit 32 chromosomes de la jument et 31 de l’âne : 63 chromosomes.`, vue: [0, 18, 0, 9.4], l: 460, objets: [['bloc', 1, 7, 6, 1.9, 'jument|2n = 64', { f: 'b' }], ['bloc', 11, 7, 6, 1.9, 'âne|2n = 62', { f: 'o' }], ['vec', 4, 6.9, 4, 5.2, ''], ['vec', 14, 6.9, 14, 5.2, ''], ['bloc', 1.6, 3.7, 4.8, 1.4, 'ovule : 32', { f: 'w' }], ['bloc', 11.6, 3.7, 4.8, 1.4, 'spermatozoïde : 31', { f: 'w', s: 11 }], ['vec', 5, 3.6, 7.6, 2.2, ''], ['vec', 13, 3.6, 10.4, 2.2, ''], ['bloc', 5.6, 0.3, 6.8, 1.8, 'mulet : 63|stérile', { f: 'r', c: 'r' }]] },
    emboites: { titre: 'Classification emboîtée de quelques Vertébrés, d’après leurs caractères communs.', vue: [0, 21, 0, 11], l: 540, objets: [['rect', 0.3, 0.3, 20.4, 10.4, { f: 'c', c: 'c' }], ['txt', 10.5, 10, 'squelette interne : Vertébrés', { s: 12, c: 'c' }], ['txt', 2.4, 5, 'thon', { s: 12 }], ['rect', 4.4, 0.8, 15.9, 8.4, { f: 'v', c: 'v' }], ['txt', 12.4, 8.5, 'quatre membres : Tétrapodes', { s: 12, c: 'v' }], ['txt', 6.4, 5, 'grenouille', { s: 12 }], ['rect', 8.6, 1.2, 5.4, 6.3, { f: 'o', c: 'o' }], ['txt', 11.3, 6.8, 'plumes : Oiseaux', { s: 11, c: 'o' }], ['txt', 11.3, 4.6, 'héron', { s: 12 }], ['txt', 11.3, 3, 'pélican', { s: 12 }], ['rect', 14.4, 1.2, 5.5, 6.3, { f: 'r', c: 'r' }], ['txt', 17.15, 6.8, 'poils, mamelles', { s: 11, c: 'r' }], ['txt', 17.15, 6, 'Mammifères', { s: 11, c: 'r' }], ['txt', 17.15, 4.6, 'chauve-souris', { s: 12 }], ['txt', 17.15, 3.3, 'baleine', { s: 12 }], ['txt', 17.15, 2, 'homme', { s: 12 }]] },
    cle: { titre: 'Une clé de détermination pour quelques groupes d’Arthropodes.', vue: [0, 20, 0, 9.6], l: 520, objets: [['bloc', 6.6, 7.6, 6.8, 1.6, 'nombre de pattes ?', { f: 'g' }], ['vec', 7.6, 7.5, 3.4, 6, '6', { s: 12, dx: -10 }], ['vec', 10, 7.5, 10, 6, '8', { s: 12, dx: 10, dy: 4 }], ['vec', 12.4, 7.5, 16.4, 6, 'plus de 8', { s: 12, dx: 28 }], ['bloc', 0.6, 4.3, 5.4, 1.6, 'Insectes', { f: 'v', c: 'v' }], ['bloc', 7.3, 4.3, 5.4, 1.6, 'Arachnides', { f: 'o', c: 'o' }], ['bloc', 13.6, 4.3, 5.8, 1.6, 'antennes ?', { f: 'g' }], ['vec', 15.4, 4.2, 12.4, 2.2, '4', { s: 12, dx: -10 }], ['vec', 17.4, 4.2, 17.4, 2.2, '2', { s: 12, dx: 10, dy: 4 }], ['bloc', 8.6, 0.5, 5.4, 1.6, 'Crustacés', { f: 'b', c: 'b' }], ['bloc', 14.8, 0.5, 5, 1.6, 'Myriapodes', { f: 'm', c: 'm' }], ['txt', 3.3, 3.6, 'criquet, abeille', { s: 11 }], ['txt', 10, 3.6, 'scorpion', { s: 11 }]] },
  },
  essentiel: [
    ['d', 'Espèce', 'Ensemble d’individus qui se ressemblent, se reproduisent entre eux dans la nature et ont des descendants fertiles.'],
    ['v', 'Hybride', 'Descendant de deux espèces différentes, souvent stérile : le mulet.'],
    ['r', 'Nom scientifique', 'Deux mots latins en italique : *Genre espèce*, majuscule au genre seulement.'],
    ['p', 'Classification phylogénétique', 'Elle regroupe les espèces selon les caractères hérités d’un ancêtre commun.'],
    ['d', 'Biodiversité', 'Diversité des écosystèmes, des espèces et des gènes.'],
  ],
  exemples: [
    X('Deux espèces ou une seule ?', T`Le zébu Gobra (grande bosse, 60 chromosomes) et le taurin Ndama (sans bosse, 60 chromosomes) sont élevés au Sénégal. Leurs veaux croisés, les Djakoré, se reproduisent normalement. Que conclure ?`,
      T`Critère morphologique : ils sont différents. ¶ Critère d’interfécondité : ils se croisent. ¶ Critère de descendance : les Djakoré sont fertiles. ¶ Le nombre de chromosomes est le même.`,
      'Du point de vue de la définition, ce sont deux formes d’une même espèce, *Bos taurus* au sens large, et non deux espèces séparées.'),
    X('Classer à l’aide d’un tableau de caractères', T`On compare un requin, un crocodile, une aigrette et un dauphin selon : squelette interne, quatre membres, plumes, poils et mamelles. À quel groupe appartient le dauphin ?`,
      T`Les quatre ont un squelette interne : ce sont des Vertébrés. ¶ Le dauphin a des membres antérieurs transformés en nageoires : c’est un Tétrapode. ¶ Il allaite et porte quelques poils à la naissance.`,
      'Le dauphin est un Mammifère. Sa ressemblance avec le requin vient du milieu de vie, pas de la parenté.'),
    X('Utiliser une clé', T`Un petit animal trouvé sous une pierre a 14 pattes et 4 antennes (dont deux minuscules), sans ailes. Quel est son groupe ?`,
      T`Plus de 8 pattes : ce n’est ni un Insecte ni un Arachnide. ¶ 4 antennes : c’est un Crustacé.`,
      'C’est un cloporte, un Crustacé qui vit sur terre.'),
  ],
  exercices: [
    C(1, 'Deux individus sont de la même espèce si :', T`ils vivent au même endroit ¶ ils ont la même taille ¶ leurs descendants sont fertiles ¶ ils mangent la même chose`, 2, 'C’est le critère décisif quand on peut le vérifier.'),
    C(1, 'Quelle écriture est correcte ?', T`*adansonia Digitata* ¶ *Adansonia digitata* ¶ *Adansonia Digitata* ¶ Adansonia digitata sans italique`, 1, 'Majuscule au genre, minuscule à l’espèce, le tout en italique.'),
    N(1, 'Une ânesse (62 chromosomes) croisée avec un étalon (64 chromosomes) donne un bardot. Combien de chromosomes le bardot a-t-il ?', 63, T`Ovule : 31 ; spermatozoïde : 32. ¶ $31 + 32 = 63$.`, { calc: () => 62 / 2 + 64 / 2 }),
    C(1, 'La chauve-souris est classée parmi les Mammifères parce qu’elle :', T`vole ¶ vit la nuit ¶ a des poils et allaite ¶ mange des insectes`, 2, 'On classe d’après les caractères hérités, pas d’après le mode de vie.'),
    L(2, T`Pour chacune de ces affirmations, dire si elle est vraie ou fausse et justifier.

1. Le caniche et le berger allemand sont deux espèces.
2. Le lion et le léopard appartiennent au même genre.
3. Deux espèces différentes ne peuvent jamais avoir de descendants.
4. La carpe rouge et la carpe grise d’un étang, qui se croisent et donnent des alevins fertiles, forment deux espèces.`,
      T`1. **Faux** : ce sont deux races, interfécondes, de l’espèce *Canis lupus* (chien domestique). ¶ 2. **Vrai** : *Panthera leo* et *Panthera pardus*. ¶ 3. **Faux** : l’âne et la jument donnent un mulet ; mais il est stérile en général. ¶ 4. **Faux** : la descendance est fertile, c’est une seule espèce avec deux couleurs.`),
    L(2, T`Compléter un tableau de caractères (présence ou absence) pour : tilapia, crapaud, tortue, poule, singe. Caractères : squelette interne, quatre membres, plumes, poils et mamelles. Construire ensuite la classification en groupes emboîtés.`,
      T`Squelette interne : **tous** ; quatre membres : crapaud, tortue, poule, singe ; plumes : **poule** ; poils et mamelles : **singe**. ¶ Groupe **Vertébrés** (tous) contenant le groupe **Tétrapodes** (crapaud, tortue, poule, singe), qui contient les **Oiseaux** (poule) et les **Mammifères** (singe). Le tilapia reste hors des Tétrapodes.`),
    N(2, 'Dans un relevé de 480 insectes, on compte 192 fourmis, 96 criquets, 72 mouches et des coléoptères. Quel pourcentage des insectes représentent les coléoptères ?', 25, T`Coléoptères : $480 - 192 - 96 - 72 = 120$. ¶ $\dfrac{120}{480} \times 100 = 25\ \%$.`, { unite: '%', calc: () => (120 / 480) * 100 }),
    L(2, T`Deux populations de grenouilles ont exactement le même aspect. Dans la région où elles vivent ensemble, on n’observe aucun accouplement entre elles : les mâles de A chantent 12 notes par seconde, ceux de B 25 notes par seconde.

1. Selon le critère morphologique, combien d’espèces y a-t-il ?
2. Et selon le critère d’interfécondité ?
3. Quel est le rôle du chant ? Quelle analyse pourrait confirmer la conclusion ?`,
      T`**Une** seule. ¶ **Deux** : elles ne se croisent pas dans la nature. Ce sont des **espèces jumelles**. ¶ Le chant permet aux femelles de reconnaître les mâles de **leur espèce** : c’est une barrière à la reproduction. On peut comparer leur **ADN** ou leur caryotype.`),
    L(2, T`Construire une clé de détermination à deux réponses par question pour distinguer : le baobab, le palmier à huile, le mil, le nénuphar. On utilisera des caractères visibles.`,
      T`1. La plante vit-elle dans l’eau, feuilles flottantes ? Oui : **nénuphar**. Non : question 2. ¶ 2. A-t-elle un tronc ? Non : **mil**. Oui : question 3. ¶ 3. Le tronc porte-t-il des branches ? Oui : **baobab**. Non, un bouquet de palmes au sommet : **palmier à huile**. ¶ D’autres clés sont justes, si chaque question a deux réponses claires.`),
    N(2, 'Une réserve abrite 80 espèces de Mammifères, 330 d’Oiseaux, 36 de Reptiles, 20 d’Amphibiens et 60 de Poissons. Quel pourcentage des Vertébrés représentent les Oiseaux ? Arrondir à l’unité.', 63, T`Total : $80 + 330 + 36 + 20 + 60 = 526$. ¶ $\dfrac{330}{526} \times 100 \approx 63\ \%$.`, { unite: '%', tol: 0.5, calc: () => (330 / 526) * 100 }),
    L(3, T`**Trois poissons d’un lac.** On étudie trois types de poissons, A (rayé), B (uni) et C (rayé, plus grand).

- A × B : œufs fécondés, alevins qui grandissent et se reproduisent.
- A × C : œufs fécondés, alevins adultes mais stériles.
- B × C : aucun œuf fécondé.
- Chromosomes : A : 44, B : 44, C : 48.

1. Combien d’espèces y a-t-il ? Justifier à l’aide de chaque résultat.
2. Combien de chromosomes ont les hybrides A × C ? Pourquoi sont-ils stériles ?
3. Que montre la comparaison de A et de C sur le critère morphologique ?`,
      T`**Deux espèces** : A et B ont une descendance fertile, donc une seule espèce ; C ne donne avec A que des hybrides stériles et rien avec B : c’est une autre espèce. ¶ $\dfrac{44}{2} + \dfrac{48}{2} = 22 + 24 =$ **46 chromosomes**. Les chromosomes des deux parents ne peuvent pas former des paires : les **gamètes** ne se forment pas correctement. ¶ A ressemble plus à C (rayures) qu’à B, alors qu’il est de l’espèce de B : la ressemblance **peut tromper**.`),
    L(3, T`**Indice de diversité.** On compare deux parcelles de 100 arbres chacune, avec 4 espèces.

| Espèce | Parcelle 1 | Parcelle 2 |
|---|---|---|
| a | 25 | 88 |
| b | 25 | 6 |
| c | 25 | 4 |
| d | 25 | 2 |

On calcule l’indice $D = 1 - (p_a^2 + p_b^2 + p_c^2 + p_d^2)$, où $p$ est la proportion de chaque espèce.

1. Calculer $D$ pour les deux parcelles.
2. Laquelle est la plus diverse ? Le nombre d’espèces suffit-il pour le dire ?
3. Une maladie tue tous les arbres de l’espèce a. Comparer les conséquences.
4. En déduire un conseil pour un reboisement.`,
      T`Parcelle 1 : $D = 1 - 4 \times 0{,}25^2 = 1 - 0{,}25 =$ **0,75**. Parcelle 2 : $D = 1 - (0{,}88^2 + 0{,}06^2 + 0{,}04^2 + 0{,}02^2) = 1 - 0{,}78 =$ **0,22**. ¶ La **parcelle 1**. Non : les deux ont 4 espèces, mais la seconde est dominée par une seule. ¶ La parcelle 1 perd **25 %** de ses arbres, la parcelle 2 en perd **88 %**. ¶ Planter **plusieurs espèces** en proportions voisines, plutôt qu’une seule.`),
  ],
  questions: [
    V('Pourquoi utilise-t-on le latin pour nommer les espèces ?', 'C’est une langue commune à tous les scientifiques, et elle n’évolue plus : le nom est compris partout.'),
    V('Les bactéries forment-elles des espèces ?', 'Oui, mais on les définit autrement, par la ressemblance de leur ADN et de leurs caractères, car elles se multiplient par division.'),
    V('Pourquoi un poisson n’est-il pas classé d’après le milieu où il vit ?', 'La baleine, la méduse et le crabe vivent aussi dans l’eau sans être apparentés de près aux poissons.'),
    V('Pourquoi conserver des variétés anciennes de mil ?', 'Elles portent des gènes de résistance à la sécheresse ou aux maladies, utiles pour créer de nouvelles variétés.'),
  ],
  quiz: [
    Q('Le mulet est :', T`une espèce ¶ une race ¶ un hybride ¶ une variété`, 2, 'Ses parents sont d’espèces différentes.'),
    Q('Dans *Homo sapiens*, *Homo* est :', T`l’espèce ¶ le genre ¶ la famille ¶ la classe`, 1, 'Le genre s’écrit en premier, avec une majuscule.'),
    Q('Deux races d’une même espèce :', T`ne peuvent pas se croiser ¶ ont des descendants fertiles ¶ ont des nombres de chromosomes différents ¶ sont deux genres`, 1, 'Elles restent interfécondes.'),
    Q('Le groupe qui contient tous les autres est :', T`la famille ¶ l’ordre ¶ le genre ¶ le règne`, 3, 'C’est le rang le plus large.'),
    Q('La diversité génétique est :', T`le nombre d’écosystèmes ¶ la diversité au sein d’une espèce ¶ le nombre d’individus ¶ la taille des chromosomes`, 1, 'C’est l’un des trois niveaux de la biodiversité.'),
  ],
  controles: [['indice parcelle 2', () => [1 - (0.88 ** 2 + 0.06 ** 2 + 0.04 ** 2 + 0.02 ** 2), 0.22, 0.005]]],
});
