// Chimie Première S, C7-C8 : classification des couples ion métallique / métal. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

const ECHELLE = [['Au^{3+}', 'Au', 1.5], ['Ag^{+}', 'Ag', 0.8], ['Cu^{2+}', 'Cu', 0.34], ['H_3O^{+}', 'H_2', 0], ['Pb^{2+}', 'Pb', -0.13], ['Fe^{2+}', 'Fe', -0.44], ['Zn^{2+}', 'Zn', -0.76], ['Al^{3+}', 'Al', -1.66]];
const bac = (x, f, c) => [['rect', x, 0.4, 3.4, 2, { f, c, t: 1 }], ['poly', [[x, 3.1], [x, 0.4], [x + 3.4, 0.4], [x + 3.4, 3.1]], { ouvert: true, c: 'n', e: 2 }]];

export default chapitre('pc-1ere-s:C7-C8', {
  source: chimie('chapitres sur la classification qualitative et quantitative des couples rédox'),
  objectifs: T`
Comparer le pouvoir oxydant et le pouvoir réducteur de deux couples.
Situer le couple H₃O⁺/H₂ et prévoir l’action d’un acide sur un métal.
Utiliser la règle du gamma pour prévoir une réaction.
Décrire et interpréter le fonctionnement d’une pile.
Calculer la force électromotrice d’une pile avec les potentiels standards.`,
  prerequis: T`
Couple oxydant/réducteur et équation-bilan (chapitre C6).
Intensité, tension, quantité d’électricité.`,
  cours: T`
## 1. Comparer deux couples
**Expériences.** Le zinc réagit avec les ions Cu²⁺, mais le cuivre ne réagit pas avec les ions Zn²⁺. Le zinc cède donc ses électrons **plus facilement** que le cuivre :

- Zn est un réducteur **plus fort** que Cu ;
- Cu²⁺ est un oxydant **plus fort** que Zn²⁺.

> Plus un réducteur est **fort**, plus l’oxydant du même couple est **faible**.

En répétant ces essais avec d’autres métaux, on obtient une **classification**.

[[echelle]]

## 2. Le couple H₃O⁺/H₂
L’acide chlorhydrique et l’acide sulfurique dilués contiennent des ions hydronium H₃O⁺, que l’on note aussi H⁺.

$$2\,\text{H}_3\text{O}^+ + 2\,e^- \rightleftharpoons \text{H}_2 + 2\,\text{H}_2\text{O}$$

Le **zinc**, le **fer**, l’aluminium et le plomb sont attaqués avec dégagement de dihydrogène (petite détonation près d’une flamme) :

$$\text{Fe} + 2\,\text{H}_3\text{O}^+ \rightarrow \text{Fe}^{2+} + \text{H}_2 + 2\,\text{H}_2\text{O}$$

Le **cuivre**, l’**argent** et l’**or** ne sont pas attaqués par ces ions. Le couple H₃O⁺/H₂ se place donc **entre** le plomb et le cuivre.

**Attention.** L’acide **nitrique** attaque le cuivre, mais c’est l’ion **nitrate** NO₃⁻ qui est l’oxydant : il ne se dégage pas de dihydrogène.

## 3. La règle du gamma
On écrit les deux couples, l’oxydant à gauche et le réducteur à droite, le couple dont l’oxydant est le plus fort **en haut**. La réaction naturelle a lieu entre **l’oxydant le plus fort** et **le réducteur le plus fort**. Le chemin tracé ressemble à la lettre grecque γ.

[[gamma]]

Exemple : Cu²⁺ (en haut à gauche) réagit avec Zn (en bas à droite), et donne Cu et Zn²⁺.

## 4. La pile Daniell
Au lieu de mettre le zinc et les ions cuivre en contact, on les **sépare** : les électrons doivent alors passer par un circuit extérieur. On obtient un courant électrique.

[[pile]]

**Constitution.** Deux **demi-piles** (une lame de métal dans une solution de ses ions) reliées par un **pont salin**, papier imbibé d’une solution de nitrate de potassium.

**Notation** : ⊖ Zn | Zn²⁺ ‖ Cu²⁺ | Cu ⊕

**Fonctionnement**

- Pôle **négatif**, électrode de zinc : Zn → Zn²⁺ + 2e⁻. C’est une **oxydation** ; cette électrode est l’**anode**. La lame de zinc s’use.
- Pôle **positif**, électrode de cuivre : Cu²⁺ + 2e⁻ → Cu. C’est une **réduction** ; cette électrode est la **cathode**. La lame de cuivre grossit et la solution pâlit.
- Dans les fils, les **électrons** vont du zinc vers le cuivre ; le **courant** va en sens inverse, du cuivre vers le zinc.
- Dans le pont salin, les **ions** se déplacent et gardent les solutions électriquement neutres.

Bilan : $\text{Zn} + \text{Cu}^{2+} \rightarrow \text{Zn}^{2+} + \text{Cu}$, la même réaction que par contact direct.

**Force électromotrice** (f.é.m.) $E$ : c’est la tension entre les bornes de la pile quand elle ne débite pas. Pour la pile Daniell, $E \approx 1{,}1$ V.

## 5. Potentiel standard d’oxydoréduction
**Référence.** L’**électrode standard à hydrogène** (E.S.H.) correspond au couple H⁺/H₂ dans les conditions standards. On lui attribue par convention le potentiel **0 V**.

**Définition.** Le **potentiel standard** $E°$ d’un couple est la tension mesurée entre l’électrode de ce couple et l’E.S.H., dans les conditions standards : concentration 1 mol/L, pression 1 bar, température 25 °C.

| Couple | $E°$ (V) | Couple | $E°$ (V) |
|---|---|---|---|
| Au³⁺/Au | +1,50 | Ni²⁺/Ni | −0,25 |
| Ag⁺/Ag | +0,80 | Fe²⁺/Fe | −0,44 |
| Cu²⁺/Cu | +0,34 | Zn²⁺/Zn | −0,76 |
| H⁺/H₂ | 0,00 | Al³⁺/Al | −1,66 |
| Pb²⁺/Pb | −0,13 | Mg²⁺/Mg | −2,37 |

**Plus $E°$ est grand, plus l’oxydant du couple est fort ; plus $E°$ est petit, plus le réducteur est fort.**

## 6. Utiliser les potentiels
- **Prévoir une réaction** : l’oxydant du couple de plus grand potentiel réagit avec le réducteur du couple de plus petit potentiel. Si l’écart dépasse environ 0,3 V, la réaction est pratiquement **totale**.
- **Calculer une f.é.m.** dans les conditions standards :

$$E = E°(\text{pôle } +) - E°(\text{pôle } -)$$

Pile Daniell : $E = 0{,}34 - (-0{,}76) = 1{,}10$ V.

**Usure d’une pile.** La quantité d’électricité débitée est $Q = I\,t$. Une mole d’électrons porte une charge de $96500$ C, notée $F$ et appelée le **faraday** : $n(e^-) = \dfrac{Q}{F}$.

## 7. Erreurs fréquentes
- Croire que l’acide chlorhydrique attaque le cuivre.
- Inverser les pôles : le métal le **plus réducteur** est le pôle **négatif**.
- Faire passer les électrons dans la solution ou dans le pont salin : ce sont les **ions** qui s’y déplacent.
- Multiplier un potentiel par le nombre d’électrons : $E°$ ne change jamais quand on multiplie une demi-équation.`,
  figures: {
    echelle: { titre: 'Classification de quelques couples (potentiels standards en volts, échelle non proportionnelle).', vue: [-1.6, 12, -0.6, 9], l: 420, objets: [['vec', 5.4, 0, 5.4, 8.7, '', { c: 'n', e: 2 }], ...ECHELLE.flatMap(([o, r, e], i) => { const y = 7.9 - i * 1.05; const h = o.startsWith('H'); return [['seg', 5.2, y, 5.6, y, {}], ['txt', 3.4, y, o, { s: 15, c: h ? 'o' : 'r' }], ['txt', 7.4, y, r, { s: 15, c: h ? 'o' : 'b' }], ['txt', 9.8, y, `${e > 0 ? '+' : e < 0 ? '−' : ''}${Math.abs(e).toFixed(2).replace('.', ',')} V`, { s: 13, c: 'g' }]]; }), ['vec', 1.6, 0.4, 1.6, 8.2, '', { c: 'r', e: 1.8 }], ['txt', 0.2, 8.5, 'oxydants', { s: 13, c: 'r' }], ['txt', 0.2, 7.9, 'plus forts', { s: 13, c: 'r' }], ['vec', 11.5, 8.2, 11.5, 0.4, '', { c: 'b', e: 1.8 }], ['txt', 10, -0.2, 'réducteurs plus forts', { s: 13, c: 'b' }]] },
    gamma: { titre: 'Règle du gamma : l’oxydant le plus fort réagit avec le réducteur le plus fort.', vue: [0, 11, 0, 5.4], l: 380, courbes: [[(x) => 4.2 - 2.9 * ((x - 3.2) / 4.6) ** 1, { de: 3.2, a: 7.8, c: 'o', e: 2.6 }]], objets: [['txt', 2.3, 4.4, 'Cu^{2+}', { c: 'r', s: 17 }], ['txt', 8.6, 4.4, 'Cu', { c: 'g', s: 17 }], ['txt', 2.3, 1, 'Zn^{2+}', { c: 'g', s: 17 }], ['txt', 8.6, 1, 'Zn', { c: 'b', s: 17 }], ['seg', 3, 4.4, 7.9, 4.4, { t: 1, c: 'g' }], ['seg', 3.1, 1, 7.9, 1, { t: 1, c: 'g' }], ['vec', 7.4, 1.6, 3.4, 4.1, '', { c: 'o', e: 2.4, k: 0 }], ['txt', 7.4, 3.2, 'réaction naturelle', { c: 'o', s: 13 }], ['txt', 0.7, 2.7, 'E°', { s: 14, c: 'n' }], ['vec', 1.15, 0.8, 1.15, 4.8, '', { c: 'n' }]] },
    pile: { titre: 'La pile Daniell débite un courant dans un conducteur.', vue: [-1.2, 13.2, -0.6, 7.6], l: 480, objets: [...bac(0.6, '#e2e8f0', 'g'), ...bac(8, '#93c5fd', 'g'), ['rect', 1.5, 0.9, 0.5, 3.6, { f: '#94a3b8', c: 'n' }], ['rect', 10, 0.9, 0.5, 3.6, { f: '#c2703d', c: 'n' }], ['poly', [[3.2, 1.4], [3.2, 3.7], [8.8, 3.7], [8.8, 1.4]], { ouvert: true, c: 'v', e: 7 }], ['txt', 6, 3.05, 'pont salin', { c: 'v', s: 13 }], ['poly', [[1.75, 4.5], [1.75, 6.3], [10.25, 6.3], [10.25, 4.5]], { ouvert: true }], ['dip', 'R', 4.6, 6.3, 7.4, 6.3, ''], ['vec', 2.2, 6.3, 3.9, 6.3, 'électrons', { c: 'b', dy: -12 }], ['vec', 9.8, 6.3, 8.2, 6.3, 'courant I', { c: 'r', dy: -12 }], ['txt', 0.6, 4.9, '⊖ Zn', { c: 'b', s: 15 }], ['txt', 11.4, 4.9, '⊕ Cu', { c: 'r', s: 15 }], ['txt', 2.4, -0.2, 'solution de Zn^{2+}', { s: 13 }], ['txt', 9.7, -0.2, 'solution de Cu^{2+}', { s: 13 }]] },
  },
  essentiel: [
    ['p', 'Forces relatives', 'Plus un oxydant est fort, plus le réducteur du même couple est faible.'],
    ['r', 'Règle du gamma', 'L’oxydant le plus fort réagit avec le réducteur le plus fort.'],
    ['p', 'Acides et métaux', 'H₃O⁺ attaque Pb, Fe, Zn, Al, Mg ; il n’attaque ni Cu, ni Ag, ni Au.'],
    ['d', 'Pile', 'Pôle négatif : métal le plus réducteur, siège de l’oxydation. Pôle positif : siège de la réduction.'],
    ['f', 'F.é.m. standard', T`$E = E°(+) - E°(-)$.`],
    ['f', 'Électricité et matière', T`$Q = I\,t = n(e^-) \times F$ avec $F = 96500$ C/mol.`],
  ],
  exemples: [
    X('Prévoir ce qui se passe', T`On plonge une lame de plomb dans trois solutions : Ag⁺, Zn²⁺ et acide chlorhydrique. Que prévoit-on ? Écrire les équations.`,
      T`$E°(\text{Pb}^{2+}/\text{Pb}) = -0{,}13$ V est plus petit que $0{,}80$ V : le plomb réagit avec Ag⁺ : Pb + 2 Ag⁺ → Pb²⁺ + 2 Ag. ¶ Il est plus grand que $-0{,}76$ V : aucune réaction avec Zn²⁺. ¶ Il est plus petit que 0 V : l’acide attaque le plomb, Pb + 2 H₃O⁺ → Pb²⁺ + H₂ + 2 H₂O. L’écart de potentiel est faible, la réaction est lente.`,
      'Réaction avec Ag⁺ et avec l’acide (lente), pas avec Zn²⁺.'),
    X('Une pile fer-argent', T`On relie une demi-pile Fe²⁺/Fe et une demi-pile Ag⁺/Ag. Donner les pôles, la f.é.m. standard, les réactions aux électrodes et le bilan.`,
      T`Le couple de plus grand potentiel est Ag⁺/Ag : l’argent est le pôle positif, le fer le pôle négatif. ¶ $E = 0{,}80 - (-0{,}44) = 1{,}24$ V. ¶ Pôle ⊖ : Fe → Fe²⁺ + 2e⁻ (oxydation). Pôle ⊕ : Ag⁺ + e⁻ → Ag (réduction).`,
      T`$E = 1{,}24$ V ; bilan : $\text{Fe} + 2\,\text{Ag}^+ \rightarrow \text{Fe}^{2+} + 2\,\text{Ag}$.`),
    X('Usure de l’électrode de zinc', T`Une pile Daniell débite 50 mA pendant 10 h. De combien diminue la masse de zinc ? (Zn : 65,4 g/mol)`,
      T`$Q = 0{,}050 \times 10 \times 3600 = 1800$ C. ¶ $n(e^-) = \dfrac{1800}{96500} \approx 0{,}01865$ mol. ¶ Un atome de zinc cède 2 électrons : $n(\text{Zn}) \approx 0{,}00933$ mol. ¶ $m \approx 0{,}00933 \times 65{,}4 \approx 0{,}61$ g.`,
      'L’électrode de zinc perd environ 0,61 g.'),
  ],
  exercices: [
    C(1, 'Lequel de ces métaux n’est pas attaqué par l’acide chlorhydrique ?', 'le zinc ¶ le fer ¶ le cuivre ¶ l’aluminium', 2, T`$E°(\text{Cu}^{2+}/\text{Cu})$ est supérieur à 0 V.`),
    C(1, 'Le réducteur le plus fort de cette liste est :', 'Ag ¶ Cu ¶ Fe ¶ Zn', 3, 'C’est le métal du couple de plus petit potentiel.'),
    N(1, 'Calculer la f.é.m. standard, en volts, d’une pile formée des couples Ag⁺/Ag (0,80 V) et Cu²⁺/Cu (0,34 V).', 0.46, T`$E = 0{,}80 - 0{,}34 = 0{,}46$ V.`, { unite: 'V', calc: () => 0.8 - 0.34, tol: 1e-6 }),
    C(1, 'Dans une pile, l’oxydation a lieu :', 'au pôle positif ¶ au pôle négatif ¶ dans le pont salin ¶ dans les fils', 1, 'Le métal du pôle négatif cède des électrons au circuit.'),
    N(1, 'Quel est le potentiel standard, en volts, du couple H⁺/H₂ ?', 0, T`C’est la référence : 0 V par convention.`, { unite: 'V', calc: () => 0 }),
    N(2, 'Une pile est formée des couples Pb²⁺/Pb (−0,13 V) et Zn²⁺/Zn (−0,76 V). Calculer sa f.é.m. standard, en volts.', 0.63, T`$E = -0{,}13 - (-0{,}76) = 0{,}63$ V. Le plomb est le pôle positif.`, { unite: 'V', calc: () => -0.13 + 0.76, tol: 1e-6 }),
    L(2, T`Prévoir, à l’aide des potentiels standards, s’il y a réaction. Si oui, écrire l’équation.

1. Fer + solution d’ions Cu²⁺ ;
2. Argent + solution d’ions Cu²⁺ ;
3. Aluminium + acide chlorhydrique ;
4. Cuivre + solution d’ions Au³⁺.`,
      T`Oui ($-0{,}44 < 0{,}34$) : $\text{Fe} + \text{Cu}^{2+} \rightarrow \text{Fe}^{2+} + \text{Cu}$. ¶ Non : Ag⁺/Ag a un potentiel plus grand que Cu²⁺/Cu. ¶ Oui : $2\,\text{Al} + 6\,\text{H}_3\text{O}^+ \rightarrow 2\,\text{Al}^{3+} + 3\,\text{H}_2 + 6\,\text{H}_2\text{O}$. ¶ Oui : $3\,\text{Cu} + 2\,\text{Au}^{3+} \rightarrow 3\,\text{Cu}^{2+} + 2\,\text{Au}$.`),
    N(2, 'On fait réagir 1,3 g de zinc (65 g/mol) avec un excès d’acide chlorhydrique. Quel volume de dihydrogène obtient-on, en millilitres ? (24 L/mol)', 480, T`$\text{Zn} + 2\,\text{H}_3\text{O}^+ \rightarrow \text{Zn}^{2+} + \text{H}_2 + 2\,\text{H}_2\text{O}$. ¶ $n = \dfrac{1{,}3}{65} = 0{,}020$ mol. ¶ $V = 0{,}020 \times 24 = 0{,}48$ L, soit 480 mL.`, { unite: 'mL', calc: () => (1.3 / 65) * 24000, tol: 1e-6 }),
    N(2, 'Un alliage de cuivre et de zinc de 5,0 g est traité par un excès d’acide chlorhydrique. Il reste 3,0 g de solide. Quel est le pourcentage massique de zinc dans cet alliage ?', 40, T`Seul le zinc est attaqué : $5{,}0 - 3{,}0 = 2{,}0$ g. ¶ $\dfrac{2{,}0}{5{,}0} \times 100 = 40$.`, { unite: '%', calc: () => 40 }),
    L(2, T`On réalise une pile avec les couples Ni²⁺/Ni et Cu²⁺/Cu.

1. Faire un schéma annoté et indiquer les pôles.
2. Écrire les réactions aux électrodes et le bilan.
3. Calculer la f.é.m. standard.
4. La pile débite 20 mA pendant 5,0 h. Calculer la variation de masse de l’électrode de nickel. (Ni : 58,7 g/mol)`,
      T`Pôle ⊕ : cuivre (0,34 V) ; pôle ⊖ : nickel (−0,25 V) ; un pont salin relie les deux solutions. ¶ ⊖ : Ni → Ni²⁺ + 2e⁻ ; ⊕ : Cu²⁺ + 2e⁻ → Cu ; bilan : $\text{Ni} + \text{Cu}^{2+} \rightarrow \text{Ni}^{2+} + \text{Cu}$. ¶ $E = 0{,}34 - (-0{,}25) =$ **0,59 V**. ¶ $Q = 0{,}020 \times 5{,}0 \times 3600 = 360$ C ; $n(\text{Ni}) = \dfrac{360}{2 \times 96500} \approx 0{,}001865$ mol ; perte : $0{,}001865 \times 58{,}7 \approx$ **0,11 g**.`),
    N(2, 'Une pile dont le pôle positif est en cuivre (0,34 V) a une f.é.m. standard de 0,78 V. Quel est le potentiel standard, en volts, du couple du pôle négatif ?', -0.44, T`$E°(-) = 0{,}34 - 0{,}78 = -0{,}44$ V : c’est le couple Fe²⁺/Fe.`, { unite: 'V', calc: () => 0.34 - 0.78, tol: 1e-6 }),
    N(3, T`L’électrode de zinc d’une pile Daniell contient 6,54 g de zinc utilisable (65,4 g/mol) et les ions Cu²⁺ sont en excès. Pendant combien d’heures la pile peut-elle débiter 0,10 A ? Donner le résultat arrondi à l’unité.`, 54, T`$n(\text{Zn}) = \dfrac{6{,}54}{65{,}4} = 0{,}100$ mol donc $n(e^-) = 0{,}200$ mol. ¶ $Q = 0{,}200 \times 96500 = 19300$ C. ¶ $t = \dfrac{19300}{0{,}10} = 193000$ s, soit $\dfrac{193000}{3600} \approx 54$ h.`, { unite: 'h', tol: 0.5, calc: () => 193000 / 3600 }),
    L(3, T`**Problème : classer un métal inconnu.** Un métal M donne des ions M²⁺. On observe que : M est attaqué par l’acide chlorhydrique ; une lame de fer plongée dans une solution de M²⁺ se couvre de M ; une pile formée des couples Cu²⁺/Cu et M²⁺/M a une f.é.m. standard de 0,59 V.

1. Situer le potentiel de M²⁺/M par rapport à ceux de H⁺/H₂ et de Fe²⁺/Fe.
2. Quel est le pôle négatif de la pile ? Calculer $E°(\text{M}^{2+}/\text{M})$.
3. Identifier M dans le tableau du cours.
4. Quelle serait la f.é.m. d’une pile formée de M²⁺/M et Ag⁺/Ag ?`,
      T`M est attaqué par H⁺ : $E° < 0$ ; le fer réduit M²⁺ : $E° > -0{,}44$ V. ¶ Le pôle négatif est **M** ; $E° = 0{,}34 - 0{,}59 =$ **−0,25 V**. ¶ C’est le **nickel**. ¶ $0{,}80 - (-0{,}25) =$ **1,05 V**.`),
  ],
  questions: [
    V('Pourquoi l’or des bijoux reste-t-il brillant ?', 'Le couple Au³⁺/Au a un potentiel très élevé : l’or est un réducteur très faible, presque rien ne l’oxyde.'),
    V('À quoi sert le pont salin ?', 'Il ferme le circuit en laissant passer des ions et garde chaque solution électriquement neutre.'),
    V('Pourquoi ne faut-il pas ranger une solution de sulfate de cuivre dans un seau en zinc ou en fer ?', 'Le métal du seau serait oxydé par les ions Cu²⁺ : le seau se percerait et la solution serait perdue.'),
    V('Pourquoi une pile s’use-t-elle ?', 'Ses réactifs sont consommés : quand l’un d’eux est épuisé, le transfert d’électrons s’arrête.'),
  ],
  quiz: [
    Q('Si un oxydant est très fort, le réducteur du même couple est :', 'très fort ¶ très faible ¶ moyen ¶ inexistant', 1, 'Les deux forces varient en sens inverse.'),
    Q('Dans la pile Daniell, les électrons circulent dans le fil :', 'du cuivre vers le zinc ¶ du zinc vers le cuivre ¶ dans les deux sens ¶ ils passent par le pont', 1, 'Le zinc, plus réducteur, les cède.'),
    Q('La réaction naturelle a lieu entre :', 'l’oxydant le plus fort et le réducteur le plus fort ¶ les deux oxydants ¶ l’oxydant le plus faible et le réducteur le plus faible ¶ les deux métaux', 0, 'C’est la règle du gamma.'),
    Q('Le potentiel de référence, égal à 0 V, est celui du couple :', 'Cu²⁺/Cu ¶ Zn²⁺/Zn ¶ H⁺/H₂ ¶ Ag⁺/Ag', 2, 'Électrode standard à hydrogène.'),
    Q('Quand la pile Daniell fonctionne, la masse de l’électrode de cuivre :', 'diminue ¶ augmente ¶ reste constante ¶ devient nulle', 1, 'Des ions Cu²⁺ s’y déposent sous forme de cuivre.'),
    Q('La f.é.m. standard d’une pile vaut :', T`$E°(+) + E°(-)$ ¶ $E°(+) - E°(-)$ ¶ $E°(-) - E°(+)$ ¶ $E°(+) \times E°(-)$`, 1, 'Elle est toujours positive.'),
  ],
  controles: [
    ['usure Zn', () => [(1800 / 96500 / 2) * 65.4, 0.61, 0.002]],
    ['usure Ni', () => [(360 / 193000) * 58.7, 0.11, 0.001]],
  ],
});
