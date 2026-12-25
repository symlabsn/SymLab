// Physique Seconde S, P1 : phénomènes d'électrisation. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P1', {
  source: physique('chapitre sur l’électrisation'),
  objectifs: T`
Mettre en évidence l’électrisation par frottement, par contact et par influence.
Distinguer les deux espèces d’électricité et prévoir une attraction ou une répulsion.
Interpréter l’électrisation par un transfert d’électrons.
Utiliser la charge élémentaire et la conservation de la charge.
Distinguer un conducteur d’un isolant et expliquer le rôle d’un paratonnerre.`,
  prerequis: T`
Structure de l’atome : noyau, électrons, neutralité électrique (3e).
Conducteurs et isolants (4e et 3e).
Puissances de 10.`,
  cours: T`
## 1. Électrisation par frottement
**Expérience.** On frotte une règle en plastique avec un tissu de laine bien sec, puis on l’approche de petits morceaux de papier : ils sont attirés, puis parfois repoussés après avoir touché la règle. La règle est **électrisée** : elle porte une **charge électrique**.

On observe le même phénomène en retirant un vêtement synthétique pendant l’harmattan : l’air est très sec, les charges restent sur le tissu, on entend de petits crépitements et l’on voit parfois des étincelles dans l’obscurité.

**Définition.** Un corps est **électrisé** s’il est capable d’attirer des corps légers après avoir été frotté, touché par un corps électrisé ou approché d’un corps électrisé.

> Par temps humide, l’expérience marche mal : l’eau présente dans l’air et sur la règle laisse partir les charges.

## 2. Deux espèces d’électricité
On suspend un bâton d’ébonite (ou de plastique) frotté avec de la laine et on approche d’autres bâtons frottés :

| On approche… | Ébonite frottée | Verre frotté avec de la soie |
|---|---|---|
| d’un bâton d’**ébonite** frotté | répulsion | attraction |
| d’un bâton de **verre** frotté | attraction | répulsion |

Tous les corps électrisés se comportent soit comme l’ébonite, soit comme le verre : il y a **deux espèces d’électricité**. Par convention, celle du verre frotté avec de la soie est **positive**, celle de l’ébonite frottée avec de la laine est **négative**.

**Loi d’interaction.** Deux corps qui portent des charges de **même signe se repoussent** ; deux corps qui portent des charges de **signes contraires s’attirent**.

[[interactions]]

## 3. Charge électrique
La charge électrique, notée $q$ ou $Q$, se mesure en **coulombs** (symbole C). Le coulomb est une très grande unité : on utilise le microcoulomb ($1\ \mu\text{C} = 10^{-6}$ C) et le nanocoulomb ($1\ \text{nC} = 10^{-9}$ C).

La plus petite charge que l’on puisse trouver isolée est la **charge élémentaire** :

$$e = 1{,}6 \times 10^{-19} \text{ C}$$

- Un **proton** porte la charge $+e$, un **électron** la charge $-e$, un neutron n’a pas de charge.
- Toute charge est un multiple entier de $e$ : $q = \pm Ne$, où $N$ est un entier naturel. La charge électrique est **quantifiée**.

## 4. Interprétation : un transfert d’électrons
La matière contient autant de protons que d’électrons : elle est **neutre**. Les protons sont prisonniers des noyaux. Seuls les **électrons** peuvent passer d’un corps à un autre.

- Un corps qui **gagne** des électrons porte une charge **négative** (excès d’électrons).
- Un corps qui **perd** des électrons porte une charge **positive** (défaut d’électrons).

Quand on frotte le plastique avec la laine, des électrons passent de la laine vers le plastique : le plastique devient négatif, la laine devient positive.

**Conservation de la charge.** La charge totale d’un système **isolé** ne change pas. Après le frottement, les deux corps portent donc des charges **opposées** : $q_{\text{laine}} = -q_{\text{plastique}}$.

[[frottement]]

## 5. Autres modes d’électrisation
**Par contact.** Un corps neutre conducteur touché par un corps électrisé prend une partie de sa charge. Les deux corps portent alors des charges de **même signe** et se repoussent : c’est ce qui arrive à une boule légère qui touche une règle électrisée, puis s’en éloigne.

Si deux boules conductrices **identiques** se touchent, la charge totale se partage en deux parts égales.

**Par influence.** On approche un corps électrisé d’un conducteur neutre **sans le toucher**. Les électrons libres du conducteur se déplacent : la face proche prend une charge de signe contraire, la face éloignée une charge de même signe. Le conducteur reste globalement **neutre**, mais il est attiré, car la face la plus proche est la plus attirée. Si l’on éloigne le corps électrisé, tout redevient normal.

[[influence]]

**L’électroscope** détecte les charges : sa tige et ses feuilles métalliques prennent des charges de même signe et les feuilles s’écartent.

## 6. Conducteurs et isolants
- Dans un **conducteur** (métaux, corps humain, solution salée, sol humide), des charges peuvent se déplacer librement. Dans un métal, ce sont les **électrons libres**.
- Dans un **isolant** (verre, plastique, bois sec, air sec), les charges restent là où elles ont été déposées.

Une tige métallique tenue à la main ne garde pas sa charge : les charges passent dans le corps, puis dans le sol. Il faut lui mettre un **manche isolant**. Relier un corps au sol s’appelle le **mettre à la terre**.

## 7. Applications et dangers : la foudre
Dans un nuage d’orage, les frottements entre gouttes d’eau et grains de glace séparent les charges : la base du nuage devient le plus souvent négative. Par influence, le sol situé en dessous devient positif. Quand l’accumulation est trop forte, une étincelle géante éclate : c’est l’**éclair**, et le **tonnerre** est le bruit de l’air brusquement chauffé.

**Se protéger pendant l’hivernage** : ne pas rester sous un arbre isolé ni au milieu d’un champ, éviter la mer et les pirogues, s’abriter dans un bâtiment ou une voiture fermée. Un **paratonnerre** est une tige métallique pointue reliée au sol par un gros conducteur : il offre à la décharge un chemin sans danger.

**Autres applications** : photocopieuse et imprimante laser (la poudre est attirée par les zones chargées), peinture électrostatique, filtres à poussières des cimenteries.

## 8. Erreurs fréquentes
- Dire que des protons passent d’un corps à l’autre : seuls les électrons se déplacent.
- Conclure qu’un corps **attiré** est forcément chargé : un corps neutre est attiré par influence. Seule la **répulsion** prouve que les deux corps sont électrisés.
- Oublier que frotter ne **crée** pas de charges : il les sépare.`,
  figures: {
    interactions: { titre: 'Mêmes signes : répulsion. Signes contraires : attraction.', vue: [0, 12, 0, 3.2], l: 460, objets: [['seg', 1.6, 3, 1.1, 1.2, { c: 'g' }], ['seg', 2.6, 3, 3.1, 1.2, { c: 'g' }], ['cer', 1.1, 1.1, 0.42, { f: 'b', c: 'b', nom: '−' }], ['cer', 3.1, 1.1, 0.42, { f: 'b', c: 'b', nom: '−' }], ['vec', 0.6, 1.1, 0.05, 1.1, '', { c: 'o' }], ['vec', 3.6, 1.1, 4.15, 1.1, '', { c: 'o' }], ['seg', 5.6, 3, 5.1, 1.2, { c: 'g' }], ['seg', 6.6, 3, 7.1, 1.2, { c: 'g' }], ['cer', 5.1, 1.1, 0.42, { f: 'r', c: 'r', nom: '+' }], ['cer', 7.1, 1.1, 0.42, { f: 'r', c: 'r', nom: '+' }], ['vec', 4.6, 1.1, 4.3, 1.1, '', { c: 'o' }], ['vec', 7.6, 1.1, 8.1, 1.1, '', { c: 'o' }], ['seg', 9.2, 3, 9.7, 1.2, { c: 'g' }], ['seg', 11.4, 3, 10.9, 1.2, { c: 'g' }], ['cer', 9.7, 1.1, 0.42, { f: 'b', c: 'b', nom: '−' }], ['cer', 10.9, 1.1, 0.42, { f: 'r', c: 'r', nom: '+' }], ['txt', 4.1, 0.25, 'répulsion', { c: 'o' }], ['txt', 10.3, 0.25, 'attraction', { c: 'v' }]] },
    frottement: { titre: 'Pendant le frottement, des électrons passent de la laine vers le plastique.', vue: [0, 12, 0, 4], l: 460, objets: [['rect', 0.5, 1, 4, 1.6, { f: 'j', c: 'o' }], ['txt', 2.5, 3.1, 'laine', { c: 'o' }], ['rect', 7.5, 1, 4, 1.6, { f: 'b', c: 'b' }], ['txt', 9.5, 3.1, 'plastique', { c: 'b' }], ['vec', 4.8, 1.8, 7.2, 1.8, 'électrons', { c: 'r' }], ...[1.2, 2.1, 3, 3.9].map((x) => ['txt', x, 1.8, '+', { c: 'r', s: 20 }]), ...[8.1, 9, 9.9, 10.8].map((x) => ['txt', x, 1.8, '−', { c: 'b', s: 20 }]), ['txt', 2.5, 0.45, 'charge + q', { c: 'r', s: 13 }], ['txt', 9.5, 0.45, 'charge − q', { c: 'b', s: 13 }]] },
    influence: { titre: 'Influence : la boule neutre garde une charge totale nulle, mais ses charges sont séparées.', vue: [0, 10, 0, 4.4], l: 420, objets: [['rect', 0.4, 1.4, 3.8, 0.9, { f: 'b', c: 'b' }], ...[1, 1.9, 2.8, 3.7].map((x) => ['txt', x, 1.85, '−', { c: 'b', s: 20 }]), ['seg', 7, 4.3, 6.8, 3, { c: 'g' }], ['cer', 6.8, 1.85, 1.15, { f: 'g', c: 'n' }], ...[2.4, 1.85, 1.3].map((y) => ['txt', 5.95, y, '+', { c: 'r', s: 18 }]), ...[2.4, 1.85, 1.3].map((y) => ['txt', 7.65, y, '−', { c: 'b', s: 18 }]), ['txt', 6.8, 0.3, 'boule métallique neutre', { s: 13 }], ['txt', 2.3, 0.8, 'règle chargée', { c: 'b', s: 13 }]] },
  },
  essentiel: [
    ['r', 'Interactions', 'Charges de même signe : répulsion. Charges de signes contraires : attraction.'],
    ['f', 'Charge élémentaire', T`$e = 1{,}6 \times 10^{-19}$ C ; toute charge s’écrit $q = \pm Ne$, avec $N$ entier.`],
    ['p', 'Transfert d’électrons', T`Excès d’électrons : charge négative. Défaut d’électrons : charge positive.`],
    ['p', 'Conservation de la charge', 'La charge totale d’un système isolé est constante.'],
    ['v', 'Trois modes d’électrisation', 'Par frottement (transfert), par contact (partage), par influence (séparation à distance, sans transfert).'],
  ],
  exemples: [
    X('Compter les électrons transférés', T`Une règle frottée porte la charge $q = -4{,}8 \times 10^{-8}$ C. A-t-elle gagné ou perdu des électrons ? Combien ?`,
      T`La charge est négative : la règle a gagné des électrons. ¶ $\lvert q\rvert = Ne$, donc $N = \dfrac{\lvert q\rvert}{e} = \dfrac{4{,}8 \times 10^{-8}}{1{,}6 \times 10^{-19}} = 3 \times 10^{11}$.`,
      T`Elle a gagné $3 \times 10^{11}$ électrons, soit 300 milliards. Le tissu porte la charge $+4{,}8 \times 10^{-8}$ C.`),
    X('Partager une charge par contact', T`Deux boules métalliques identiques portent $q_A = +6$ nC et $q_B = -2$ nC. On les met en contact, puis on les sépare. Quelle est la charge de chacune ?`,
      T`Charge totale conservée : $q_A + q_B = 6 - 2 = 4$ nC. ¶ Les boules sont identiques : la charge se partage également, soit $\dfrac42 = 2$ nC chacune.`,
      T`Chaque boule porte $+2$ nC. Elles s’attiraient avant le contact, elles se repoussent après.`),
    X('Interpréter une observation', T`On approche un bâton de verre électrisé positivement d’une petite boule d’aluminium neutre suspendue à un fil isolant. La boule est attirée, touche le bâton, puis est repoussée. Expliquer.`,
      T`À distance, le bâton attire des électrons sur la face proche de la boule : c’est l’influence. L’attraction de cette face l’emporte. ¶ Au contact, des électrons de la boule passent sur le bâton : la boule prend une charge positive. ¶ Le bâton et la boule ont alors des charges de même signe.`,
      T`Elle est attirée par influence, puis repoussée après l’électrisation par contact.`),
  ],
  exercices: [
    C(1, 'Un corps qui a perdu des électrons porte :', T`une charge négative ¶ une charge positive ¶ aucune charge ¶ une charge qui dépend de sa masse`, 1, 'Il lui reste plus de protons que d’électrons. ¶ Sa charge est donc positive.'),
    C(1, 'Deux pailles en plastique frottées avec le même tissu :', T`s’attirent ¶ se repoussent ¶ ne s’influencent pas ¶ perdent leur masse`, 1, 'Elles ont reçu des charges de même signe. ¶ Elles se repoussent.'),
    N(1, T`Un corps a reçu $5 \times 10^{12}$ électrons. La valeur absolue de sa charge s’écrit $a \times 10^{-7}$ C. Donner $a$.`, 8, T`$\lvert q\rvert = Ne = 5 \times 10^{12} \times 1{,}6 \times 10^{-19} = 8 \times 10^{-7}$ C. ¶ La charge est négative : $q = -8 \times 10^{-7}$ C.`, { calc: () => (5e12 * 1.6e-19) / 1e-7, tol: 1e-6 }),
    N(1, 'La laine et l’ébonite sont neutres au départ. Après frottement, l’ébonite porte −3,2 nC. Quelle est la charge de la laine, en nC ?', 3.2, T`La charge totale reste nulle. ¶ La laine porte $+3{,}2$ nC.`, { unite: 'nC', calc: () => 3.2 }),
    N(2, T`Trois boules métalliques identiques A, B et C portent $q_A = +8$ nC, $q_B = 0$ et $q_C = 0$. On met A en contact avec B, puis on les sépare, puis A en contact avec C. Quelle est la charge finale de A, en nC ?`, 2, T`Après le premier contact, A et B portent $\frac82 = 4$ nC. ¶ Après le second, A et C portent $\frac42 = 2$ nC.`, { unite: 'nC', calc: () => 8 / 2 / 2 }),
    C(2, 'Pour être sûr qu’un corps suspendu est électrisé, il faut observer :', T`qu’un corps chargé l’attire ¶ qu’un corps chargé le repousse ¶ qu’il est métallique ¶ qu’il est léger`, 1, 'Un corps neutre peut être attiré par influence. ¶ Seule la répulsion prouve qu’il porte une charge, du même signe que celle du corps approché.'),
    L(2, 'Quatre corps légers A, B, C et D sont électrisés. A repousse B, A attire C, et C repousse D. On sait que D est chargé positivement. Donner le signe de chaque charge en justifiant.',
      T`C repousse D : même signe, donc **C est positif**. ¶ A attire C : signes contraires, donc **A est négatif**. ¶ A repousse B : même signe, donc **B est négatif**.`),
    L(2, T`Une tige de cuivre tenue à la main puis frottée n’attire pas les morceaux de papier. La même tige, munie d’un manche en plastique, les attire.

1. Expliquer la différence.
2. Que se passerait-il si l’on touchait la tige avec le doigt après l’avoir frottée ?`,
      T`Le cuivre est conducteur, tout comme le corps humain : les charges produites passent dans la main, puis dans le sol. Avec un manche **isolant**, elles restent sur la tige. ¶ En la touchant, on relie la tige à la terre par notre corps : elle se **décharge** et n’attire plus le papier.`),
    N(2, T`Un nuage transfère au sol une charge de 20 C en 0,2 ms pendant un éclair. Calculer l’intensité moyenne du courant, en kiloampères, sachant que $I = \dfrac{Q}{\Delta t}$.`, 100, T`$I = \dfrac{20}{0{,}2 \times 10^{-3}} = 100000$ A. ¶ C’est 100 kA : on comprend le danger de la foudre.`, { unite: 'kA', calc: () => 20 / 0.2e-3 / 1000, tol: 1e-6 }),
    L(3, T`Deux boules métalliques identiques, portées par des pieds isolants, se touchent. Elles sont neutres. On approche de la boule A, sans la toucher, un bâton chargé négativement.

1. Décrire la répartition des charges sur l’ensemble des deux boules.
2. En gardant le bâton en place, on éloigne la boule B de la boule A, puis on retire le bâton. Quel est le signe de la charge de chaque boule ?
3. Comparer les valeurs de ces deux charges.`,
      T`Le bâton négatif repousse les électrons libres : ils vont vers **B**, la boule la plus éloignée. A a un défaut d’électrons (face positive), B un excès. ¶ En séparant les boules pendant que le bâton est là, on empêche les électrons de revenir : **A est positive et B est négative**. ¶ L’ensemble A et B était neutre et isolé : la charge totale reste nulle, donc **$q_A = -q_B$**. On a chargé deux corps sans les toucher avec le bâton.`),
    L(3, T`Une boule de cuivre de masse 6,4 g porte la charge $+3{,}2 \times 10^{-9}$ C.

1. Combien d’électrons lui manque-t-il ?
2. Un atome de cuivre a une masse d’environ $1{,}06 \times 10^{-25}$ kg et possède 29 électrons. Calculer le nombre total d’électrons de la boule neutre.
3. Calculer la proportion d’électrons perdus et conclure.`,
      T`$N = \dfrac{3{,}2 \times 10^{-9}}{1{,}6 \times 10^{-19}} =$ **$2 \times 10^{10}$ électrons**. ¶ Nombre d’atomes : $\dfrac{6{,}4 \times 10^{-3}}{1{,}06 \times 10^{-25}} \approx 6{,}04 \times 10^{22}$. Nombre d’électrons : $29 \times 6{,}04 \times 10^{22} \approx$ **$1{,}75 \times 10^{24}$**. ¶ Proportion : $\dfrac{2 \times 10^{10}}{1{,}75 \times 10^{24}} \approx$ **$1{,}1 \times 10^{-14}$** : environ un électron sur cent mille milliards. Une électrisation ne modifie presque pas la matière, et la masse perdue est impossible à mesurer.`),
  ],
  questions: [
    V('Pourquoi les expériences d’électrisation réussissent-elles mieux pendant l’harmattan que pendant l’hivernage ?', 'L’air de l’harmattan est très sec et isolant. L’air humide laisse les charges s’échapper.'),
    V('Pourquoi un camion-citerne d’essence est-il relié au sol avant le déchargement ?', 'Les frottements du liquide peuvent accumuler des charges. La mise à la terre les évacue et évite une étincelle qui enflammerait les vapeurs.'),
    V('Un corps neutre contient-il des charges ?', 'Oui, énormément, mais autant de charges positives que de charges négatives.'),
    V('Pourquoi peut-on s’abriter dans une voiture fermée pendant un orage ?', 'La carrosserie métallique conduit la décharge par l’extérieur jusqu’au sol, sans traverser les passagers.'),
  ],
  quiz: [
    Q('Une charge électrique s’exprime en :', T`ampères ¶ volts ¶ coulombs ¶ ohms`, 2, 'Le coulomb, de symbole C.'),
    Q(T`Laquelle de ces charges est impossible pour un corps isolé ?`, T`$3{,}2 \times 10^{-19}$ C ¶ $-1{,}6 \times 10^{-19}$ C ¶ $8 \times 10^{-20}$ C ¶ 0 C`, 2, T`Elle vaut la moitié de $e$ : ce n’est pas un multiple entier.`),
    Q('Dans l’électrisation par influence, le conducteur isolé :', T`gagne des électrons ¶ perd des électrons ¶ reste neutre dans l’ensemble ¶ devient isolant`, 2, 'Ses charges sont seulement déplacées.'),
    Q('Quand on frotte un ballon avec les cheveux, le ballon devient négatif. Les cheveux :', T`restent neutres ¶ deviennent négatifs ¶ deviennent positifs ¶ gagnent des protons`, 2, 'Ils ont donné des électrons au ballon.'),
    Q('Lequel de ces matériaux garde le mieux ses charges ?', T`le cuivre ¶ l’eau salée ¶ le verre sec ¶ le corps humain`, 2, 'C’est un isolant.'),
  ],
  controles: [
    ['nombre d’électrons du cours', () => [4.8e-8 / 1.6e-19, 3e11, 1e3]],
    ['atomes de cuivre', () => [6.4e-3 / 1.06e-25, 6.04e22, 0.01e22]],
    ['électrons de la boule', () => [29 * 6.04e22, 1.75e24, 0.005e24]],
    ['proportion', () => [2e10 / 1.75e24, 1.1e-14, 0.05e-14]],
  ],
});
