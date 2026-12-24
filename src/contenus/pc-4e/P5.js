// Physique-chimie 4e, P5 : Introduction à l'électricité (courant, intensité et tension).
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Circuits virtuels : générateur idéal, lampes « 6 V ; 0,3 A » (src/lib/pc/electricite.js).
import { REDACTION, references, sourcesFiche } from './commun.js';

const P5 = {
  ref: 'pc-4e:P5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Réaliser et schématiser un circuit en série et un circuit en dérivation avec les symboles normalisés.',
    'Distinguer conducteurs et isolants, et indiquer le sens conventionnel du courant.',
    'Citer les effets du courant électrique.',
    'Mesurer une intensité avec un ampèremètre et une tension avec un voltmètre, et convertir leurs unités.',
    'Utiliser les lois des intensités et des tensions dans les circuits en série et en dérivation.',
  ],
  prerequis: ['Allumer une lampe avec une pile (école élémentaire).', 'Additionner et convertir des nombres décimaux.'],
  cours: [
    {
      titre: '1. Le circuit électrique',
      texte: `Un **circuit électrique** comprend un **générateur** (pile, batterie, générateur du laboratoire), un ou plusieurs **récepteurs** (lampe, moteur, diode électroluminescente ou DEL), un **interrupteur** et des **fils de connexion**. Le courant ne circule que si le circuit est une **boucle fermée** : un interrupteur ouvert, un fil débranché ou une lampe dévissée l’ouvrent.

Les **conducteurs** laissent passer le courant : les métaux (cuivre, fer, aluminium), le graphite (la mine du crayon), l’eau salée. Les **isolants** ne le laissent pas passer : plastique, verre, bois sec, caoutchouc, air sec.

On représente un circuit par un **schéma** avec des **symboles normalisés** : la lampe est un cercle barré d’une croix ; la pile, un grand trait (borne +) et un petit trait épais (borne −) ; l’interrupteur, un petit trait qu’on lève (ouvert) ou qu’on abaisse (fermé) ; le moteur, un cercle marqué M ; l’ampèremètre et le voltmètre, des cercles marqués A et V. Les fils sont des traits droits.`,
    },
    {
      titre: '2. Sens du courant et effets du courant',
      texte: `Par convention, **à l’extérieur du générateur, le courant va de la borne + vers la borne −**. Une DEL ne s’allume que si elle est branchée dans un sens : elle montre que le courant a un sens.

Le courant électrique produit des **effets** :
- **thermique** : il chauffe les fils et les résistances (fer à repasser, plaque chauffante) ;
- **lumineux** : lampe à filament, DEL ;
- **magnétique** : il fait dévier l’aiguille d’une boussole placée près d’un fil ; un électroaimant attire le fer ;
- **chimique** : il provoque des transformations chimiques, comme l’électrolyse de l’eau.

Les effets thermique et lumineux d’une lampe ne dépendent pas du sens du courant ; la déviation de la boussole et l’effet chimique, eux, changent avec le sens.`,
    },
    {
      titre: '3. Circuits en série et en dérivation',
      texte: `Dans un circuit **en série**, les dipôles forment une seule boucle, les uns à la suite des autres. Si une lampe est dévissée, le circuit est ouvert : **toutes** les lampes s’éteignent. Plus on ajoute de lampes identiques en série, moins elles brillent.

Dans un circuit **en dérivation** (en parallèle), les lampes sont dans des **branches** différentes, reliées par des **nœuds**. La branche qui contient le générateur est la **branche principale**. Si une lampe est dévissée, les autres **continuent de briller**. C’est ainsi que sont branchés les appareils d’une maison.`,
    },
    {
      titre: '4. L’intensité du courant',
      texte: `L’**intensité** I du courant s’exprime en **ampères** (A) ; 1 A = 1 000 mA. Elle se mesure avec un **ampèremètre**, branché **en série** : on ouvre le circuit et on y insère l’appareil, le courant entrant par la borne A (ou mA) et sortant par la borne COM. On commence par le **plus grand calibre**, puis on le diminue pour une lecture plus précise.

**Lois des intensités :**
- **en série**, l’intensité est **la même en tout point** du circuit (loi d’unicité) ;
- **en dérivation**, l’intensité dans la branche principale est **la somme** des intensités des branches : I = I₁ + I₂ (loi des nœuds).`,
    },
    {
      titre: '5. La tension électrique',
      texte: `La **tension** U entre deux points s’exprime en **volts** (V) ; 1 V = 1 000 mV et 1 kV = 1 000 V. Elle se mesure avec un **voltmètre**, branché **en dérivation** aux bornes du dipôle : borne V du côté de la borne + du générateur, borne COM du côté de la borne −. Une pile plate porte l’indication 4,5 V : c’est sa tension.

**Lois des tensions :**
- **en série**, la tension aux bornes du générateur est **la somme** des tensions aux bornes des récepteurs : U = U₁ + U₂ (loi d’additivité) ;
- **en dérivation**, les branches ont **la même tension** à leurs bornes (loi d’égalité).

Aux bornes d’un interrupteur ouvert, on mesure la tension du générateur ; aux bornes d’un fil ou d’un interrupteur fermé, une tension presque nulle.`,
    },
    {
      titre: '6. Sécurité électrique',
      texte: `Les piles et les générateurs du laboratoire délivrent quelques volts, sans danger. La **prise du secteur** délivre plus de 200 V : elle peut tuer. Ne jamais y introduire d’objet, ne pas toucher un appareil électrique avec les mains mouillées, ne pas brancher trop d’appareils sur une même multiprise (les fils chauffent et peuvent prendre feu), débrancher un appareil avant de le réparer. Relier directement les deux bornes d’une pile par un fil (**court-circuit**) la fait chauffer et l’use très vite.`,
    },
  ],
  essentiel: [
    { type: 'regle', titre: 'Sens conventionnel', texte: 'À l’extérieur du générateur, le courant va de la borne + vers la borne −.' },
    { type: 'methode', titre: 'Brancher les appareils de mesure', texte: 'Ampèremètre en série (I en A) ; voltmètre en dérivation (U en V) ; commencer par le plus grand calibre.' },
    { type: 'propriete', titre: 'Circuit en série', texte: 'Même intensité partout ; U(générateur) = U₁ + U₂.' },
    { type: 'propriete', titre: 'Circuit en dérivation', texte: 'I = I₁ + I₂ ; même tension aux bornes de chaque branche.' },
    { type: 'vocabulaire', titre: 'Unités', texte: '1 A = 1 000 mA ; 1 V = 1 000 mV ; 1 kV = 1 000 V.' },
  ],
  visualisations: [
    {
      widget: 'circuit-labo',
      titre: 'Conducteur ou isolant ?',
      consigne: 'Place chaque objet entre les pinces et regarde la lampe.',
      props: { mode: 'conducteurs' },
    },
    {
      widget: 'circuit-labo',
      titre: 'Circuit en série',
      consigne: 'Change le nombre de lampes, dévisse une lampe, ouvre l’interrupteur, et lis l’ampèremètre et le voltmètre.',
      props: { mode: 'serie', E: 6, n: 2 },
    },
    {
      widget: 'circuit-labo',
      titre: 'Circuit en dérivation',
      consigne: 'Compare l’intensité de la branche principale à celles des branches, puis dévisse une lampe.',
      props: { mode: 'derivation', E: 6, n: 2 },
    },
  ],
  exemples: [
    {
      titre: 'Deux lampes en série',
      enonce: 'Deux lampes identiques sont en série avec un générateur de 6 V. L’ampèremètre placé entre le générateur et la lampe L₁ indique 0,15 A. Que vaut l’intensité entre L₁ et L₂ ? La tension aux bornes de chaque lampe ?',
      etapes: ['En série, l’intensité est la même partout : 0,15 A entre L₁ et L₂ aussi.', 'En série, les tensions s’ajoutent : U₁ + U₂ = 6 V.', 'Les lampes étant identiques, elles ont la même tension, soit 6 ÷ 2 = 3 V chacune.'],
      conclusion: 'I = **0,15 A** partout ; **3 V** aux bornes de chaque lampe.',
    },
    {
      titre: 'Deux lampes en dérivation',
      enonce: 'Deux lampes sont en dérivation aux bornes d’un générateur de 6 V. Chaque lampe est traversée par 0,3 A. Que vaut l’intensité dans la branche principale ? La tension aux bornes de chaque lampe ?',
      etapes: ['Loi des nœuds : I = I₁ + I₂, soit 0,3 + 0,3 = 0,6 A.', 'En dérivation, chaque branche a la tension du générateur : 6 V.'],
      conclusion: 'I = **0,6 A** dans la branche principale ; **6 V** aux bornes de chaque lampe.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Convertis 0,35 A en milliampères.',
      reponse: { type: 'nombre', valeur: 350 },
      corrige: ['1 A = 1 000 mA, soit 0,35 × 1 000 = 350.', '0,35 A = **350 mA**.'],
    },
    {
      niveau: 1,
      enonce: 'Comment branche-t-on un ampèremètre ?',
      reponse: { type: 'choix', options: ['en série', 'en dérivation', 'aux bornes du générateur seul', 'n’importe comment'], correct: 0 },
      corrige: ['L’ampèremètre se branche **en série** : le courant doit le traverser.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est l’unité de la tension électrique ?',
      reponse: { type: 'texte', attendu: ['volt', 'le volt', 'V', 'volts'] },
      corrige: ['La tension s’exprime en **volts** (V).'],
    },
    {
      niveau: 2,
      enonce: 'Deux lampes sont en dérivation. L’intensité dans la branche principale est 0,8 A et celle dans la lampe L₁ vaut 0,5 A. Quelle est l’intensité (en A) dans la lampe L₂ ?',
      reponse: { type: 'nombre', valeur: 0.3 },
      corrige: ['Loi des nœuds : I = I₁ + I₂, donc I₂ = I − I₁.', 'Calcul : 0,8 − 0,5 = 0,3.', 'L₂ est traversée par **0,3 A**.'],
    },
    {
      niveau: 2,
      enonce: 'Trois lampes sont en série avec un générateur de 9 V. On mesure 2 V aux bornes de L₁ et 3 V aux bornes de L₂. Quelle est la tension (en V) aux bornes de L₃ ?',
      reponse: { type: 'nombre', valeur: 4 },
      corrige: ['En série : U = U₁ + U₂ + U₃, donc U₃ = U − U₁ − U₂.', 'Calcul : 9 − 2 − 3 = 4.', 'La tension aux bornes de L₃ est **4 V**.'],
    },
    {
      niveau: 3,
      enonce: 'Pourquoi les lampes et les prises d’une maison sont-elles branchées en dérivation et non en série ? Donne deux raisons.',
      reponse: { type: 'libre' },
      indice: 'Que se passe-t-il en série quand une lampe grille ? Quelle tension reçoit chaque appareil en dérivation ?',
      corrige: ['En dérivation, chaque appareil fonctionne indépendamment : si une lampe grille ou est éteinte, les autres continuent de fonctionner (en série, tout s’éteindrait).', 'En dérivation, chaque appareil reçoit la même tension, celle du secteur, pour laquelle il est fabriqué ; en série, la tension se partagerait entre les appareils.'],
    },
  ],
  questions: [
    { question: 'Dans un circuit en série, on dévisse une lampe. Que mesure un voltmètre branché aux bornes de sa douille vide ?', reponse: 'La tension du générateur : le circuit est ouvert à cet endroit, et toute la tension se retrouve aux bornes de l’ouverture.' },
    { question: 'Pourquoi commence-t-on par le plus grand calibre de l’ampèremètre ?', reponse: 'Pour ne pas l’abîmer si l’intensité est plus grande que prévu ; on diminue ensuite le calibre pour lire plus précisément.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Vérifier les lois de l’intensité et de la tension',
    objectif: 'Mesurer des intensités et des tensions dans des circuits en série et en dérivation, et en déduire leurs lois.',
    consignes: [
      'Teste d’abord des objets avec le circuit « conducteur ou isolant » (partie 6).',
      'Dans le circuit en série, note l’intensité et les tensions pour 1, 2 et 3 lampes.',
      'Dans le circuit en dérivation, compare l’intensité de la branche principale à la somme des intensités des branches.',
    ],
    questions: [
      { question: 'En série, que remarques-tu sur l’intensité ?', reponse: 'Elle a la même valeur partout dans le circuit, et elle diminue quand on ajoute des lampes.' },
      { question: 'En dérivation, que vaut la tension aux bornes de chaque lampe ?', reponse: 'La tension du générateur : toutes les branches ont la même tension.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : intensité et tension dans un circuit en série',
    duree: '55 min',
    objectifs: ['Brancher un ampèremètre en série et un voltmètre en dérivation.', 'Vérifier la loi d’unicité de l’intensité et la loi d’additivité des tensions.'],
    prerequis: ['Schématiser un circuit (cours, partie 1).', 'Les appareils de mesure (cours, parties 4 et 5).'],
    problematique: 'Comment se répartissent l’intensité et la tension dans un circuit en série ?',
    hypotheses: ['Le courant « s’use » en traversant les lampes : l’intensité diminue après chaque lampe.', 'La tension du générateur se partage entre les lampes.'],
    materiel: {
      virtuel: ['Circuits en série et en dérivation (circuit-labo) : générateur 6 V ou pile 4,5 V, 1 à 3 lampes, ampèremètre, voltmètre.'],
      reel: ['Un générateur 6 V (ou une pile plate 4,5 V)', 'Deux lampes identiques sur douilles', 'Un interrupteur et des fils de connexion', 'Un ou deux multimètres'],
    },
    securite: ['Utiliser uniquement le générateur du laboratoire ou une pile, jamais le secteur.', 'Ne jamais brancher l’ampèremètre directement aux bornes du générateur (court-circuit).', 'Ouvrir l’interrupteur avant de modifier le montage.'],
    protocole: [
      'Réaliser le circuit en série : générateur, interrupteur, L₁, L₂ ; faire vérifier le montage.',
      'Insérer l’ampèremètre successivement entre le générateur et L₁, entre L₁ et L₂, puis entre L₂ et le générateur ; noter I à chaque fois.',
      'Brancher le voltmètre aux bornes du générateur, puis de L₁, puis de L₂ ; noter les tensions.',
      'Comparer les intensités entre elles, et la tension du générateur à la somme des tensions des lampes.',
    ],
    tableau: {
      titre: 'Mesures dans le circuit en série',
      colonnes: [{ nom: 'Appareil et position' }, { nom: 'Calibre utilisé' }, { nom: 'Valeur mesurée' }],
      lignes: [
        ['Ampèremètre entre générateur et L₁', '', ''],
        ['Ampèremètre entre L₁ et L₂', '', ''],
        ['Ampèremètre entre L₂ et générateur', '', ''],
        ['Voltmètre aux bornes du générateur', '', ''],
        ['Voltmètre aux bornes de L₁', '', ''],
        ['Voltmètre aux bornes de L₂', '', ''],
      ],
      attendu: [
        'Les trois intensités sont égales (par exemple 0,15 A avec le circuit virtuel).',
        'Tension du générateur : 6 V ; environ 3 V aux bornes de chaque lampe identique.',
        'La somme des tensions des lampes est égale à la tension du générateur.',
      ],
    },
    observations: ['Note l’éclat des lampes.', 'Note le calibre utilisé pour chaque mesure.'],
    questions: [
      { question: 'L’intensité diminue-t-elle après chaque lampe ? Que devient la première hypothèse ?', reponse: 'Non, elle est la même partout : le courant ne « s’use » pas. La première hypothèse est fausse.', indices: ['Compare les trois mesures de l’ampèremètre.'] },
      { question: 'Compare la tension du générateur à U₁ + U₂.', reponse: 'Elles sont égales (aux erreurs de mesure près) : c’est la loi d’additivité des tensions.' },
      { question: 'Que se passe-t-il si l’on dévisse L₁ ?', reponse: 'Le circuit est ouvert : L₂ s’éteint et l’ampèremètre indique 0 A.' },
    ],
    conclusion: 'Dans un circuit en série, l’intensité du courant est la même en tout point, et la tension aux bornes du générateur est égale à la somme des tensions aux bornes des récepteurs. Le courant ne s’use pas en traversant les lampes.',
    criteres: ['Les appareils sont branchés correctement (ampèremètre en série, voltmètre en dérivation).', 'Les mesures sont notées avec l’unité et le calibre.', 'Les deux lois sont énoncées à partir des mesures.'],
    sources: sourcesFiche('Introduction à l’électricité', 'circuits en série et en dérivation (générateur idéal, lampes de résistance constante)'),
  },
  quiz: [
    { question: 'Un voltmètre se branche :', options: ['en série', 'en dérivation', 'à la place du générateur', 'toujours avec le calibre le plus petit'], correct: 1, explication: 'Il se branche en dérivation, aux bornes du dipôle étudié.' },
    { question: 'Dans un circuit en série, une lampe grille. Les autres lampes :', options: ['brillent davantage', 'continuent de briller', 's’éteignent', 'clignotent'], correct: 2, explication: 'Le circuit est ouvert : le courant ne passe plus nulle part.' },
    { question: 'En dérivation, I₁ = 0,2 A et I₂ = 0,4 A. L’intensité de la branche principale vaut :', options: ['0,2 A', '0,4 A', '0,6 A', '0,8 A'], correct: 2, explication: 'Loi des nœuds : 0,2 + 0,4 = 0,6 A.' },
  ],
  references: references('Introduction à l’électricité', 'physique'),
};

export default P5;
