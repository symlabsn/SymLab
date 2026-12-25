// Physique Seconde S, P2 : généralités sur le courant électrique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P2', {
  source: physique('chapitre sur les généralités du courant électrique'),
  objectifs: T`
Réaliser et schématiser un circuit électrique avec les symboles normalisés.
Distinguer un circuit série d’un circuit avec dérivation, et reconnaître un court-circuit.
Citer les effets du courant électrique et leurs applications.
Connaître le sens conventionnel du courant.
Expliquer la nature du courant dans les métaux et dans les solutions ioniques.`,
  prerequis: T`
Circuit électrique simple, conducteurs et isolants (4e et 3e).
Charge électrique et électrons (chapitre P1).
Ions (3e).`,
  cours: T`
## 1. Le circuit électrique
Un **circuit électrique** est une suite ininterrompue de conducteurs qui comprend au moins un **générateur**. Les appareils qui ont deux bornes sont des **dipôles**.

- Le **générateur** (pile, batterie, photopile, alternateur) met les charges en mouvement.
- Les **récepteurs** (lampe, moteur, résistance, électrolyseur) reçoivent de l’énergie électrique et la transforment.
- L’**interrupteur** ouvre ou ferme le circuit. **Circuit fermé** : le courant circule. **Circuit ouvert** : il ne circule pas.

On dessine un circuit avec des **symboles normalisés**, sous la forme d’un rectangle :

[[symboles]]

## 2. Montage en série, montage en dérivation
**En série**, les dipôles forment une seule boucle. Si l’un tombe en panne ou si l’on ouvre l’interrupteur, tout s’arrête.

**En dérivation** (ou en parallèle), les dipôles sont branchés sur plusieurs branches qui partent des mêmes points, les **nœuds**. Chaque dipôle peut fonctionner seul : c’est le montage des lampes et des prises d’une maison.

[[montages]]

**Court-circuit.** Un dipôle est en court-circuit si un fil conducteur relie directement ses deux bornes. Mettre un **générateur** en court-circuit est dangereux : le courant devient très intense, les fils chauffent et peuvent provoquer un incendie. Le **fusible** ou le **disjoncteur** coupe alors le circuit.

## 3. Conducteurs et isolants
| Conducteurs | Isolants |
|---|---|
| métaux, graphite, solutions ioniques, corps humain, sol humide | verre, plastique, caoutchouc, bois sec, air sec, eau pure (très mauvais conducteur) |

L’eau du robinet et l’eau de mer contiennent des ions : elles conduisent le courant. On ne manipule jamais un appareil électrique avec les mains mouillées.

## 4. Les effets du courant
| Effet | Ce que l’on observe | Applications |
|---|---|---|
| **Thermique** (effet Joule) | un conducteur traversé par un courant s’échauffe | fer à repasser, bouilloire, fusible, lampe à incandescence |
| **Lumineux** | un gaz ou une diode émet de la lumière | tube fluorescent, lampe à DEL |
| **Magnétique** | une aiguille aimantée proche d’un fil tourne | électroaimant, moteur, haut-parleur |
| **Chimique** | des réactions ont lieu aux électrodes d’un électrolyseur | dépôt de métal, recharge d’une batterie, production d’hydrogène |

L’effet thermique existe toujours et ne dépend pas du sens du courant. Les effets magnétique et chimique **dépendent du sens** : si l’on inverse les bornes du générateur, l’aiguille tourne dans l’autre sens et les produits formés aux électrodes sont échangés. Le courant a donc un **sens**.

## 5. Sens conventionnel du courant
**Convention.** À l’extérieur du générateur, le courant circule de la borne **positive (+)** vers la borne **négative (−)**. À l’intérieur, il va de la borne − vers la borne +.

Ce sens a été choisi au début du XIXe siècle, bien avant la découverte de l’électron. Une **diode** ne laisse passer le courant que dans un sens : elle permet de le vérifier.

## 6. Nature du courant électrique
Un courant électrique est un **déplacement ordonné de porteurs de charge**.

**Dans un métal.** Les porteurs sont les **électrons libres**. Sans générateur, ils se déplacent au hasard dans tous les sens. Quand le circuit est fermé, ils prennent en plus un mouvement d’ensemble, de la borne − vers la borne + du générateur (à l’extérieur) : c’est le sens **contraire** du sens conventionnel.

**Dans une solution ionique** (électrolyte). Les porteurs sont les **ions**. Les ions positifs, ou **cations**, se déplacent dans le sens conventionnel du courant, vers l’électrode reliée à la borne − (la **cathode**). Les ions négatifs, ou **anions**, se déplacent en sens contraire, vers l’électrode reliée à la borne + (l’**anode**).

[[nature]]

**Dans un gaz** (tube fluorescent, éclair), les porteurs sont des électrons et des ions.

**Un mouvement lent, un effet immédiat.** Les électrons libres avancent très lentement, souvent moins d’un millimètre par seconde. Pourtant la lampe s’allume tout de suite : tous les électrons du circuit se mettent en mouvement presque en même temps, comme l’eau d’un tuyau déjà plein quand on ouvre le robinet.

## 7. Sécurité
Le corps humain est conducteur. Une tension du secteur (230 V) peut être mortelle. Règles à respecter : couper le disjoncteur avant d’intervenir, ne pas surcharger une prise multiple, remplacer un fil abîmé, ne pas s’approcher d’une ligne tombée au sol, ne jamais expérimenter avec le secteur : au laboratoire, on utilise des piles ou un générateur de très basse tension.`,
  figures: {
    symboles: { titre: 'Symboles normalisés de quelques dipôles.', vue: [0, 12, 0, 5.4], l: 480, objets: [['dip', 'pile', 0.5, 4.2, 2.9, 4.2, 'pile'], ['dip', 'G', 3.5, 4.2, 5.9, 4.2, 'générateur'], ['dip', 'lampe', 6.5, 4.2, 8.9, 4.2, 'lampe'], ['dip', 'M', 9.5, 4.2, 11.9, 4.2, 'moteur'], ['dip', 'int', 0.5, 1.4, 2.9, 1.4, 'interrupteur ouvert', { s: 12 }], ['dip', 'ferme', 3.5, 1.4, 5.9, 1.4, 'fermé'], ['dip', 'R', 6.5, 1.4, 8.9, 1.4, 'résistance'], ['dip', 'diode', 9.5, 1.4, 11.9, 1.4, 'diode']] },
    montages: { titre: 'À gauche, deux lampes en série. À droite, deux lampes en dérivation entre les nœuds $A$ et $B$.', vue: [0, 13, 0, 5.4], l: 500, objets: [['dip', 'pile', 0.6, 4.4, 5.4, 4.4, ''], ['seg', 0.6, 4.4, 0.6, 1], ['seg', 5.4, 4.4, 5.4, 1], ['dip', 'lampe', 0.6, 1, 3, 1, 'L_1', { cote: -1 }], ['dip', 'lampe', 3, 1, 5.4, 1, 'L_2', { cote: -1 }], ['dip', 'pile', 7.6, 4.8, 12.4, 4.8, ''], ['seg', 7.6, 4.8, 7.6, 1], ['seg', 12.4, 4.8, 12.4, 1], ['dip', 'lampe', 7.6, 2.8, 12.4, 2.8, 'L_1'], ['dip', 'lampe', 7.6, 1, 12.4, 1, 'L_2'], ['pt', 7.6, 2.8, 'A', 'o', { c: 'r' }], ['pt', 12.4, 2.8, 'B', 'e', { c: 'r' }]] },
    nature: { titre: 'Dans le métal, les électrons vont en sens contraire du courant. Dans la solution, les deux sortes d’ions se croisent.', vue: [0, 13, 0, 6], l: 480, objets: [['rect', 0.4, 2.4, 5.2, 1.8, { f: 'j', c: 'o' }], ['txt', 3, 5.4, 'métal', { c: 'o' }], ['vec', 1, 4.7, 5, 4.7, 'I', { c: 'r', k: 1, dx: 12, dy: 5 }], ...[[1.6, 3.7], [3.2, 2.9], [4.8, 3.7]].flatMap(([x, y]) => [['cer', x, y, 0.28, { f: 'b', c: 'b', nom: '−', s: 13 }], ['vec', x - 0.3, y, x - 1.05, y, '', { c: 'b', e: 1.6 }]]), ['rect', 7, 0.5, 5.6, 3.9, { f: 'c', c: 'c' }], ['txt', 9.8, 5.4, 'solution ionique', { c: 'c' }], ['vec', 7.6, 4.8, 12, 4.8, 'I', { c: 'r', k: 1, dx: 12, dy: 5 }], ['seg', 7.6, 4.2, 7.6, 1.2, { e: 5, c: 'n' }], ['seg', 12, 4.2, 12, 1.2, { e: 5, c: 'n' }], ['cer', 9.2, 3.2, 0.34, { f: 'r', c: 'r', nom: '+' }], ['vec', 9.55, 3.2, 10.7, 3.2, '', { c: 'r' }], ['cer', 10.5, 1.8, 0.34, { f: 'b', c: 'b', nom: '−' }], ['vec', 10.15, 1.8, 9, 1.8, '', { c: 'b' }], ['txt', 7.7, 0.85, 'anode', { s: 12, a: 'start' }], ['txt', 11.9, 0.85, 'cathode', { s: 12, a: 'end' }], ['txt', 3, 1.7, 'électrons', { c: 'b', s: 13 }]] },
  },
  essentiel: [
    ['d', 'Courant électrique', 'Déplacement ordonné de porteurs de charge : électrons libres dans les métaux, ions dans les solutions.'],
    ['r', 'Sens conventionnel', 'À l’extérieur du générateur, le courant va de la borne + à la borne −. Les électrons vont en sens contraire.'],
    ['p', 'Ions', 'Les cations (+) vont vers la cathode (reliée au −), les anions (−) vers l’anode (reliée au +).'],
    ['v', 'Série et dérivation', 'Série : une seule boucle. Dérivation : plusieurs branches entre deux nœuds, fonctionnement indépendant.'],
    ['p', 'Effets du courant', 'Thermique, lumineux, magnétique et chimique.'],
  ],
  exemples: [
    X('Prévoir le fonctionnement d’un circuit', T`Un circuit comprend une pile, un interrupteur $K$ et deux lampes $L_1$ et $L_2$ en dérivation. $K$ est placé dans la branche de $L_2$. Que se passe-t-il quand $K$ est ouvert ? quand $L_1$ est grillée et $K$ fermé ?`,
      T`$K$ n’est que dans la branche de $L_2$ : ouvert, il coupe seulement cette branche. ¶ Si $L_1$ est grillée, sa branche est ouverte, mais la boucle pile, $K$, $L_2$ reste fermée.`,
      T`$K$ ouvert : seule $L_1$ brille. $L_1$ grillée et $K$ fermé : seule $L_2$ brille.`),
    X('Déterminer le sens de déplacement des ions', T`Une solution de sulfate de cuivre contient des ions $\text{Cu}^{2+}$ et $\text{SO}_4^{2-}$. On y plonge deux électrodes reliées à une pile. Vers quelle électrode va chaque ion ?`,
      T`$\text{Cu}^{2+}$ est un cation : il se déplace dans le sens conventionnel du courant, vers l’électrode reliée à la borne −. ¶ $\text{SO}_4^{2-}$ est un anion : il se déplace en sens contraire.`,
      T`Les ions $\text{Cu}^{2+}$ vont vers la cathode, où se dépose du cuivre rouge ; les ions $\text{SO}_4^{2-}$ vont vers l’anode.`),
    X('Reconnaître un effet du courant', 'Pour chacun de ces appareils, citer l’effet principal du courant utilisé : a) fer à souder ; b) sonnette à électroaimant ; c) recharge d’un téléphone ; d) lampe torche à DEL.',
      T`a) Le fer doit chauffer. ¶ b) L’électroaimant attire une pièce de fer. ¶ c) La batterie est le siège d’une réaction chimique. ¶ d) La diode émet de la lumière.`,
      'a) effet thermique ; b) effet magnétique ; c) effet chimique ; d) effet lumineux.'),
  ],
  exercices: [
    C(1, 'Dans un fil de cuivre, le courant est dû au déplacement :', T`de protons ¶ d’ions cuivre ¶ d’électrons libres ¶ d’atomes de cuivre`, 2, 'Dans un métal, seuls les électrons libres peuvent se déplacer d’un bout à l’autre du fil.'),
    C(1, 'À l’extérieur du générateur, les électrons se déplacent :', T`de la borne + vers la borne − ¶ de la borne − vers la borne + ¶ dans les deux sens à la fois ¶ perpendiculairement au fil`, 1, 'Leur charge est négative : ils sont attirés par la borne + et repoussés par la borne −. ¶ C’est le sens contraire du sens conventionnel.'),
    C(1, 'Trois lampes sont en série. L’une d’elles grille. Alors :', T`les deux autres brillent plus ¶ les deux autres brillent normalement ¶ les deux autres s’éteignent ¶ la pile est en court-circuit`, 2, 'La lampe grillée ouvre l’unique boucle du circuit.'),
    N(1, T`Un électron libre avance en moyenne de 0,2 mm par seconde dans un fil. Combien de temps, en minutes, met-il pour parcourir 60 cm ?`, 50, T`60 cm = 600 mm. $t = \dfrac{600}{0{,}2} = 3000$ s. ¶ $3000 \div 60 = 50$ min.`, { unite: 'min', calc: () => 600 / 0.2 / 60, tol: 1e-6 }),
    C(2, 'Quel effet du courant ne change pas quand on inverse les bornes du générateur ?', T`l’effet magnétique ¶ l’effet chimique ¶ l’effet thermique ¶ le passage dans une diode`, 2, 'Une résistance chauffe de la même façon quel que soit le sens du courant.'),
    L(2, T`Dessiner le schéma d’un circuit qui comprend une pile, un interrupteur général $K$, un moteur et une lampe en dérivation, avec un interrupteur $K_1$ qui ne commande que le moteur. Indiquer par des flèches le sens du courant dans chaque branche quand tout fonctionne.`,
      T`$K$ est placé dans la branche de la pile (branche **principale**). ¶ Entre les nœuds $A$ et $B$ : une branche avec la lampe seule, une autre avec le moteur et $K_1$ en série. ¶ Le courant sort de la borne + de la pile, arrive au nœud $A$, se partage entre les deux branches, puis se regroupe au nœud $B$ et revient à la borne −.`,
      { fig: { titre: 'Schéma attendu : $K$ commande tout, $K_1$ commande seulement le moteur.', vue: [0, 9, 0, 6], l: 380, objets: [['dip', 'pile', 5, 5.2, 0.8, 5.2, ''], ['txt', 3.4, 5.7, '+', { c: 'r' }], ['txt', 2.3, 5.7, '−', { c: 'b' }], ['dip', 'ferme', 5, 5.2, 8.2, 5.2, 'K'], ['seg', 0.8, 5.2, 0.8, 1], ['seg', 8.2, 5.2, 8.2, 1], ['dip', 'lampe', 0.8, 3, 8.2, 3, ''], ['dip', 'M', 0.8, 1, 4.5, 1, ''], ['dip', 'ferme', 4.5, 1, 8.2, 1, 'K_1'], ['vec', 8.2, 5, 8.2, 3.9, 'I', { c: 'r', dx: 12 }], ['vec', 7.6, 3, 6.6, 3, '', { c: 'r' }], ['vec', 1.6, 1, 1.1, 1, '', { c: 'r' }], ['pt', 8.2, 3, 'A', 'e'], ['pt', 0.8, 3, 'B', 'o']] } }),
    L(2, 'Expliquer pourquoi l’eau de mer conduit bien le courant, alors que l’eau distillée le conduit très mal et que le sel solide ne le conduit pas.',
      'Il faut des porteurs de charge **capables de se déplacer**. ¶ L’eau de mer contient beaucoup d’ions (sodium, chlorure…) libres de se déplacer. ¶ L’eau distillée ne contient presque pas d’ions. ¶ Dans le sel solide, les ions existent, mais ils sont bloqués à leur place dans le cristal : ils ne deviennent mobiles que lorsque le sel est dissous ou fondu.'),
    N(2, T`Pendant une électrolyse, $3 \times 10^{18}$ ions $\text{Cu}^{2+}$ arrivent à la cathode. Quelle charge, en coulombs, ont-ils transportée ? ($e = 1{,}6 \times 10^{-19}$ C)`, 0.96, T`Chaque ion porte $2e = 3{,}2 \times 10^{-19}$ C. ¶ $Q = 3 \times 10^{18} \times 3{,}2 \times 10^{-19} = 0{,}96$ C.`, { unite: 'C', calc: () => 3e18 * 2 * 1.6e-19, tol: 1e-6 }),
    L(3, T`Un tube en U contient une solution verte obtenue en mélangeant du sulfate de cuivre (ions $\text{Cu}^{2+}$, bleus) et du dichromate de potassium (ions $\text{Cr}_2\text{O}_7^{2-}$, orangés). On a versé dans chaque branche de l’eau acidulée incolore au-dessus du mélange, puis on y plonge deux électrodes reliées à un générateur.

1. Après quelques minutes, une zone bleue apparaît près d’une électrode et une zone orangée près de l’autre. Laquelle est du côté de la borne − ?
2. Qu’est-ce que cette expérience démontre sur la nature du courant ?
3. Que se passerait-il si l’on inversait les bornes du générateur ?`,
      T`Les ions bleus $\text{Cu}^{2+}$ sont des cations : la **zone bleue est du côté de la borne −** ; la zone orangée est du côté de la borne +. ¶ Dans une solution, le courant est dû à un **double déplacement d’ions**, en sens contraires, et non à des électrons libres. ¶ Les déplacements s’inversent : les deux zones colorées reculeraient, puis se formeraient de l’autre côté.`),
    L(3, T`**Problème : l’installation d’une case de santé.** Une case de santé est alimentée par une batterie rechargée par des photopiles. On veut brancher un réfrigérateur à vaccins, deux lampes et une prise de recharge de téléphones.

1. Pourquoi faut-il brancher ces appareils en dérivation ?
2. On veut que les lampes s’allument séparément. Où placer les interrupteurs ?
3. Où placer le fusible pour protéger toute l’installation ? Quel effet du courant utilise-t-il ?
4. Un fil dénudé touche les deux bornes de la batterie. Que se passe-t-il ?`,
      T`En dérivation, chaque appareil fonctionne **indépendamment** : on peut éteindre les lampes sans arrêter le réfrigérateur, et une panne n’arrête pas les autres. ¶ Un interrupteur dans **la branche de chaque lampe**. ¶ Le fusible se place dans la **branche principale**, juste après la batterie. Il utilise l’**effet thermique** : son fil fond si le courant est trop intense. ¶ La batterie est en **court-circuit** : le courant est très intense, le fil devient brûlant et peut provoquer un incendie. Le fusible ne protège que si le court-circuit a lieu après lui.`),
  ],
  questions: [
    V('Pourquoi le sens conventionnel est-il contraire à celui des électrons ?', 'Il a été choisi avant la découverte de l’électron, en supposant que des charges positives se déplaçaient. On l’a gardé, car toutes les lois sont écrites avec cette convention.'),
    V('Pourquoi une lampe s’allume-t-elle immédiatement alors que les électrons sont si lents ?', 'Il y a des électrons libres dans tout le circuit. Ils se mettent tous en mouvement presque en même temps quand on ferme l’interrupteur.'),
    V('Pourquoi l’aiguille d’une boussole tourne-t-elle quand on l’approche d’un fil traversé par un courant ?', 'Le courant crée un effet magnétique autour du fil : l’aiguille aimantée y est sensible.'),
    V('Pourquoi ne faut-il pas éteindre avec de l’eau un feu d’origine électrique ?', 'L’eau contient des ions et conduit le courant : on risque l’électrocution. Il faut d’abord couper le courant.'),
  ],
  quiz: [
    Q('Dans une solution ionique, le courant est dû :', T`aux électrons libres ¶ aux seuls cations ¶ aux cations et aux anions ¶ aux molécules d’eau`, 2, 'Les deux sortes d’ions se déplacent, en sens contraires.'),
    Q('L’électrode reliée à la borne + du générateur est :', T`la cathode ¶ l’anode ¶ neutre ¶ toujours en cuivre`, 1, 'Les anions se dirigent vers l’anode.'),
    Q('Dans une maison, les appareils sont montés :', T`en série ¶ en dérivation ¶ en court-circuit ¶ tantôt en série, tantôt en court-circuit`, 1, 'Chacun fonctionne indépendamment des autres.'),
    Q('Un dipôle est en court-circuit si :', T`ses bornes sont reliées par un fil conducteur ¶ il est grillé ¶ l’interrupteur est ouvert ¶ il est branché à l’envers`, 0, 'Le courant passe alors par le fil et non par le dipôle.'),
    Q('L’échauffement d’un conducteur traversé par un courant s’appelle :', T`l’effet magnétique ¶ l’effet chimique ¶ l’effet Joule ¶ l’effet lumineux`, 2, 'C’est l’effet thermique du courant.'),
  ],
});
