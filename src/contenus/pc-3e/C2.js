// Physique-chimie 3e, C2 : Acides et bases. Contenu original SymLab ; notions vérifiées dans le fascicule
// ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const C2 = {
  ref: 'pc-3e:C2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître une solution acide, neutre ou basique avec le BBT ou avec une mesure de pH.',
    'Nommer les ions responsables du caractère acide et du caractère basique.',
    'Écrire l’équation-bilan de la réaction entre un acide et une base, et exploiter un dosage.',
    'Décrire l’action d’un acide sur le calcaire et expliquer les effets des pluies acides.',
  ],
  prerequis: ['Concentration molaire : C = n ÷ V (C1).', 'Ions et équation-bilan (4e, C4 et C5).', 'Une solution ionique conduit le courant électrique (P5).'],
  cours: [
    {
      titre: '1. Trois familles de solutions',
      texte: `Le jus de citron pique la langue, l’eau savonneuse glisse entre les doigts. Au laboratoire, on ne goûte pas et on ne touche pas : on utilise un **indicateur coloré**.

**Définition.** Un indicateur coloré est une substance dont la couleur dépend de la nature de la solution. Le plus utilisé au collège est le **bleu de bromothymol (BBT)**.

| Couleur du BBT | Nature de la solution | Exemples |
|---|---|---|
| **jaune** | acide | jus de citron, vinaigre, jus de tamarin, jus d’orange |
| **vert** | neutre | eau pure, eau salée, eau sucrée |
| **bleu** | basique | eau savonneuse, eau de cendre, eau de chaux, liquide vaisselle |

**Un indicateur à la maison.** Le jus de bissap est rouge dans un acide ; il devient violet puis vert sombre si l’on ajoute de l’eau de cendre. C’est un indicateur coloré naturel.

**Attention.** Dans une solution déjà colorée, la couleur du BBT se voit mal : on choisit un autre test.`,
    },
    {
      titre: '2. Le pH, une mesure de l’acidité',
      texte: `Le **pH** est un nombre sans unité, compris le plus souvent entre 0 et 14.

| pH | Nature |
|---|---|
| inférieur à 7 | **acide** (d’autant plus acide que le pH est petit) |
| égal à 7 | **neutre** |
| supérieur à 7 | **basique** (d’autant plus basique que le pH est grand) |

**Deux façons de le mesurer :**
- le **papier pH** : on trempe une bandelette, on compare sa couleur à une échelle ; la lecture est faite à une unité près ;
- le **pH-mètre** : une électrode plongée dans la solution et un écran ; la lecture est faite au dixième.

**Quelques valeurs moyennes** : jus de citron 2,3 ; vinaigre 2,8 ; eau de pluie propre 5,6 ; eau pure 7 ; eau savonneuse 9,8 ; eau de chaux 12,4.

**Diluer un acide** le rend moins acide : son pH **augmente** et se rapproche de 7, sans jamais dépasser 7.`,
    },
    {
      titre: '3. Les ions H⁺ et OH⁻',
      texte: `Les solutions acides et les solutions basiques **conduisent le courant** : elles contiennent des ions.

**Solution acide.** Le chlorure d’hydrogène HCl est un gaz très soluble dans l’eau. Il donne l’**acide chlorhydrique** :

$$HCl \\rightarrow H^+ + Cl^-$$

Toutes les solutions acides contiennent des **ions hydrogène H⁺** en excès.

**Solution basique.** L’hydroxyde de sodium NaOH est un solide blanc. Il donne la **soude** :

$$NaOH \\rightarrow Na^+ + OH^-$$

Toutes les solutions basiques contiennent des **ions hydroxyde OH⁻** en excès.

**Solution neutre.** Les ions H⁺ et OH⁻ y sont en quantités égales, et très petites.

**Autres exemples** : l’acide sulfurique H₂SO₄ donne deux ions H⁺ et un ion SO₄²⁻ ; l’hydroxyde de calcium Ca(OH)₂, présent dans l’eau de chaux, donne un ion Ca²⁺ et deux ions OH⁻.`,
    },
    {
      titre: '4. Quand un acide rencontre une base',
      texte: `On verse de la soude dans de l’acide chlorhydrique, en agitant. Le thermomètre monte un peu et l’acidité diminue.

**Interprétation.** Les ions H⁺ et OH⁻ se rencontrent et forment de l’eau :

$$H^+ + OH^- \\rightarrow H_2O$$

Les ions Na⁺ et Cl⁻ ne réagissent pas : ce sont des ions **spectateurs**. On peut aussi écrire l’équation globale :

$$HCl + NaOH \\rightarrow NaCl + H_2O$$

La solution finale contient du **chlorure de sodium** : de l’eau salée. La réaction dégage de la chaleur : elle est **exothermique**.

**Nature du mélange.** On compare les quantités de matière :

| Comparaison | Ions en excès | Mélange |
|---|---|---|
| $n(H^+) > n(OH^-)$ | H⁺ | acide |
| $n(H^+) = n(OH^-)$ | aucun | neutre |
| $n(H^+) < n(OH^-)$ | OH⁻ | basique |

**Exemple.** On mélange 30 mL d’acide chlorhydrique à 0,1 mol/L et 20 mL de soude à 0,1 mol/L. H⁺ : 0,1 × 30 = 3 mmol. OH⁻ : 0,1 × 20 = 2 mmol. Il reste 3 − 2 = 1 mmol de H⁺ : le mélange est **acide**.`,
    },
    {
      titre: '5. Le dosage : trouver une concentration inconnue',
      texte: `**Doser** une solution, c’est déterminer sa concentration grâce à une réaction chimique.

**Montage.** Un **bécher** contient un volume précis de l’acide à doser et quelques gouttes de BBT. Une **burette graduée** contient la soude, de concentration connue. On agite sans arrêt.

**Ce que l’on observe.**
1. La solution est **jaune** : l’acide est en excès.
2. À une goutte près, elle devient **verte** : c’est l’**équivalence**.
3. Si l’on continue, elle devient **bleue** : la soude est en excès.

**À l’équivalence**, l’acide et la base ont été apportés en quantités égales :

$$C_a \\times V_a = C_b \\times V_b$$

**Exemple.** Il faut 16 mL de soude à 0,1 mol/L pour doser 20 mL d’acide chlorhydrique. $C_a$ vaut 0,1 × 16 ÷ 20 = 0,08 mol/L.

**La courbe du pH** monte lentement, puis fait un **saut** à l’équivalence, et monte de nouveau lentement.`,
    },
    {
      titre: '6. L’acide et le calcaire : les pluies acides',
      texte: `Pose une goutte de citron ou de vinaigre sur un coquillage : des bulles apparaissent. C’est une **effervescence**.

**Interprétation.** Le **calcaire** est formé de carbonate de calcium CaCO₃. L’acide le détruit et libère du **dioxyde de carbone**, qui trouble l’eau de chaux :

$$CaCO_3 + 2HCl \\rightarrow CaCl_2 + H_2O + CO_2$$

**Les pluies acides.** La pluie est naturellement un peu acide (pH 5,6 environ) car elle dissout le dioxyde de carbone de l’air. Certains gaz la rendent beaucoup plus acide :
- le dioxyde de soufre, dégagé par la combustion du charbon et du pétrole ;
- les oxydes d’azote des gaz d’échappement ;
- le chlorure d’hydrogène, produit quand on brûle des plastiques PVC.

**Leurs effets** : feuilles abîmées, lacs acidifiés, façades et statues en calcaire rongées peu à peu.

**Agir** : ne pas brûler les plastiques, entretenir les moteurs, filtrer les fumées des usines. Répandre du calcaire broyé dans un lac trop acide consomme les ions H⁺ et fait remonter le pH.`,
    },
    {
      titre: '7. Acides et bases autour de nous',
      texte: `**Au champ.** Un sol trop acide nourrit mal les plantes. On mélange un peu de terre avec de l’eau pure, on laisse reposer et on teste le liquide clair avec du papier pH. On corrige un sol acide avec de la **chaux** ou de la **cendre**, qui sont basiques.

**Dans le corps.** L’estomac fabrique de l’acide chlorhydrique (pH 1 à 2) : il aide à digérer et détruit des microbes. Le sang est légèrement basique (pH 7,4).

**À la maison.** Le vinaigre et le jus de citron enlèvent le tartre des bouilloires, car le tartre est du calcaire. Le savon et l’eau de cendre, basiques, enlèvent les graisses.

**Sécurité.**
- Les acides et les bases concentrés sont **corrosifs** : ils brûlent la peau et les yeux. Lunettes et gants.
- On verse **l’acide dans l’eau**, lentement, et jamais l’inverse.
- En cas de projection, on rince à grande eau pendant 15 minutes et on consulte.
- On ne mélange **jamais** de l’eau de Javel avec un acide : il se dégage du dichlore, un gaz toxique.
- La soude caustique ne se range jamais dans une bouteille d’eau ou de boisson.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour un dosage** :
- écrire l’équation $H^+ + OH^- \\rightarrow H_2O$ : une mole réagit avec une mole ;
- repérer $V_b$ au moment où le BBT devient vert ;
- écrire $C_a \\times V_a = C_b \\times V_b$ et isoler l’inconnue ; les deux volumes peuvent rester en mL ;
- vérifier : s’il faut un plus grand volume de soude que d’acide, c’est que l’acide est plus concentré que la soude.

**Erreurs fréquentes** :
- croire qu’un pH élevé signifie « très acide » : c’est l’inverse ;
- dire qu’une solution basique ne contient aucun ion H⁺ : elle en contient très peu, mais moins que d’ions OH⁻ ;
- confondre **neutre** (pH = 7) et **sans danger** ou **pure** : l’eau salée est neutre, elle n’est pas pure ;
- comparer les volumes au lieu des quantités de matière pour trouver la nature d’un mélange ;
- oublier que le BBT change de couleur pour **une seule goutte** : verser lentement près de l’équivalence.`,
    },
  ],
  essentiel: [
    { type: 'definition', texte: 'Une solution acide contient des ions $H^+$ en excès ; une solution basique contient des ions $OH^-$ en excès.' },
    { type: 'propriete', texte: 'Le BBT est jaune en milieu acide, vert en milieu neutre, bleu en milieu basique. pH < 7 : acide ; pH = 7 : neutre ; pH > 7 : basique.' },
    { type: 'formule', texte: 'Réaction entre un acide et une base : $H^+ + OH^- \\rightarrow H_2O$, avec dégagement de chaleur.' },
    { type: 'formule', texte: 'À l’équivalence d’un dosage : $C_a \\times V_a = C_b \\times V_b$.' },
    { type: 'propriete', texte: 'Un acide attaque le calcaire en libérant du dioxyde de carbone : $CaCO_3 + 2HCl \\rightarrow CaCl_2 + H_2O + CO_2$.' },
  ],
  visualisations: [
    { widget: 'labo-3e', titre: 'L’échelle de pH', consigne: 'Déplace le curseur : observe la couleur du BBT, celle du papier pH et les ions en excès. Place une solution de chaque famille.', props: { mode: 'ph' } },
    { widget: 'labo-3e', titre: 'Un ion H⁺ pour un ion OH⁻', consigne: 'Choisis les volumes et les concentrations de l’acide et de la base. Obtiens un mélange neutre avec deux volumes différents.', props: { mode: 'neutralisation' } },
  ],
  exemples: [
    {
      titre: 'Identifier trois flacons',
      enonce: 'Trois flacons sans étiquette contiennent de l’acide chlorhydrique, de la soude et de l’eau salée, tous incolores. Comment les reconnaître ?',
      etapes: ['On prélève un peu de chaque liquide dans trois tubes à essai numérotés.', 'On ajoute deux gouttes de BBT dans chaque tube.', 'Jaune : acide chlorhydrique. Bleu : soude. Vert : eau salée.'],
      conclusion: 'Un seul test suffit. On colle aussitôt une étiquette sur chaque flacon pour éviter un accident.',
    },
    {
      titre: 'Nature d’un mélange',
      enonce: 'On mélange 40 mL d’acide chlorhydrique à 0,05 mol/L et 30 mL de soude à 0,1 mol/L. Le mélange est-il acide, neutre ou basique ?',
      etapes: ['Quantité de H⁺ : 0,05 × 40 = 2 mmol.', 'Quantité de OH⁻ : 0,1 × 30 = 3 mmol.', 'Il reste 3 − 2 = 1 mmol d’ions OH⁻.'],
      conclusion: 'Les ions OH⁻ sont en excès : le mélange est basique et le BBT y est bleu.',
    },
    {
      titre: 'Exploiter un dosage',
      enonce: 'On dose 10 mL d’acide chlorhydrique par de la soude à 0,05 mol/L. Le BBT devient vert quand on a versé 24 mL. Calcule la concentration de l’acide.',
      etapes: ['À l’équivalence : Ca × Va = Cb × Vb.', 'Quantité de soude versée : 0,05 × 24 = 1,2 mmol.', 'Concentration de l’acide : 1,2 ÷ 10 = 0,12 mol/L.'],
      conclusion: 'La solution d’acide chlorhydrique a une concentration de 0,12 mol/L.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'On ajoute du BBT dans du jus de tamarin incolore dilué : il devient jaune. La solution est…', reponse: { type: 'choix', options: ['acide', 'neutre', 'basique'], correct: 0 }, corrige: ['Le BBT est jaune dans une solution acide.'] },
    { niveau: 1, enonce: 'Quel est le pH d’une solution neutre ?', reponse: { type: 'nombre', valeur: 7 }, corrige: ['Une solution neutre a un pH égal à 7.'] },
    { niveau: 1, enonce: 'Quel est l’ion responsable du caractère basique d’une solution ? Donne son nom.', reponse: { type: 'texte', attendu: ['hydroxyde', 'ion hydroxyde', 'l’ion hydroxyde', 'OH-', 'OH⁻'] }, corrige: ['C’est l’ion hydroxyde, OH⁻.'] },
    { niveau: 1, enonce: 'Classe ces pH du plus acide au plus basique : 9,8 ; 2,3 ; 7 ; 5,6. Lequel est au deuxième rang ?', reponse: { type: 'nombre', valeur: 5.6 }, corrige: ['Du plus acide au plus basique : 2,3 ; 5,6 ; 7 ; 9,8.', 'Le deuxième est 5,6.'] },
    { niveau: 2, enonce: 'On dose 20 mL d’acide chlorhydrique à 0,05 mol/L par de la soude à 0,1 mol/L. Quel volume de soude faut-il verser à l’équivalence, en mL ?', reponse: { type: 'nombre', valeur: 10 }, indice: 'Ca × Va = Cb × Vb.', corrige: ['0,05 × 20 ÷ 0,1 = 10 : il faut verser 10 mL de soude.'] },
    { niveau: 2, enonce: 'Il faut 18 mL de soude à 0,1 mol/L pour neutraliser 12 mL d’acide chlorhydrique. Calcule la concentration de l’acide, en mol/L.', reponse: { type: 'nombre', valeur: 0.15 }, corrige: ['0,1 × 18 = 1,8 mmol de soude.', '1,8 ÷ 12 = 0,15 : la concentration de l’acide est de 0,15 mol/L.'] },
    { niveau: 2, enonce: 'On mélange 50 mL d’acide chlorhydrique à 0,1 mol/L et 50 mL de soude à 0,1 mol/L. Quelle couleur prend le BBT ?', reponse: { type: 'choix', options: ['jaune', 'vert', 'bleu'], correct: 1 }, corrige: ['H⁺ et OH⁻ : 0,1 × 50 = 5 mmol chacun.', 'Tout a réagi : le mélange est neutre, le BBT est vert.'] },
    { niveau: 2, enonce: 'Quelle masse de calcaire CaCO₃ (M = 100 g/mol) est détruite par 0,06 mol d’acide chlorhydrique, en grammes ?', reponse: { type: 'nombre', valeur: 3 }, indice: 'Une mole de CaCO₃ réagit avec deux moles de HCl.', corrige: ['Quantité de calcaire : 0,06 ÷ 2 = 0,03 mol.', 'Masse : 0,03 × 100 = 3 g.'] },
    { niveau: 3, enonce: 'On dissout 2 g d’hydroxyde de sodium (M = 40 g/mol) pour obtenir 500 mL de soude. Quel volume d’acide chlorhydrique à 0,2 mol/L neutralise 40 mL de cette soude, en mL ?', reponse: { type: 'nombre', valeur: 20 }, indice: 'Calcule d’abord la concentration de la soude.', corrige: ['n = 2 ÷ 40 = 0,05 mol, donc Cb vaut 0,05 ÷ 0,5 = 0,1 mol/L.', 'Quantité de OH⁻ : 0,1 × 40 = 4 mmol.', 'Volume d’acide : 4 ÷ 0,2 = 20 mL.'] },
    { niveau: 3, enonce: 'On mélange 25 mL d’acide chlorhydrique à 0,12 mol/L et 15 mL de soude à 0,1 mol/L. Quel volume de cette soude faut-il encore ajouter pour obtenir une solution neutre, en mL ?', reponse: { type: 'nombre', valeur: 15 }, corrige: ['H⁺ : 0,12 × 25 = 3 mmol ; OH⁻ : 0,1 × 15 = 1,5 mmol.', 'Il reste 3 − 1,5 = 1,5 mmol de H⁺.', 'Volume à ajouter : 1,5 ÷ 0,1 = 15 mL.'] },
    { niveau: 3, enonce: 'Un morceau de coquillage de 4 g est plongé dans un excès d’acide chlorhydrique. On recueille 0,84 L de dioxyde de carbone (24 L/mol). Calcule le pourcentage de calcaire CaCO₃ (M = 100 g/mol) dans ce coquillage.', reponse: { type: 'nombre', valeur: 87.5 }, indice: 'Une mole de calcaire donne une mole de CO₂.', corrige: ['Quantité de CO₂ : 0,84 ÷ 24 = 0,035 mol.', 'Masse de calcaire : 0,035 × 100 = 3,5 g.', 'Pourcentage : 3,5 ÷ 4 × 100 = 87,5 %.'] },
    { niveau: 3, enonce: 'Un maraîcher des Niayes pense que son sol est devenu trop acide. Propose une expérience simple pour le vérifier, puis une solution. Justifie avec les ions.', reponse: { type: 'libre' }, corrige: ['Mélanger un échantillon de sol avec de l’eau pure, laisser reposer, filtrer, puis tester le liquide avec du papier pH : un pH inférieur à 7 montre que le sol est acide.', 'Répandre de la chaux ou de la cendre : elles apportent des ions OH⁻, qui réagissent avec les ions H⁺ du sol pour donner de l’eau.', 'On ajoute peu à la fois et on mesure de nouveau, car un sol trop basique ne convient pas non plus.'] },
  ],
  questions: [
    { question: 'Pourquoi les solutions acides et basiques conduisent-elles le courant électrique ?', reponse: 'Elles contiennent des ions, des particules chargées qui se déplacent : H⁺ et Cl⁻ dans l’acide chlorhydrique, Na⁺ et OH⁻ dans la soude.' },
    { question: 'Que contient le bécher à l’équivalence du dosage de l’acide chlorhydrique par la soude ?', reponse: 'De l’eau, des ions Na⁺ et Cl⁻ et un peu de BBT : c’est de l’eau salée.' },
    { question: 'Pourquoi agite-t-on pendant le dosage ?', reponse: 'Pour que chaque goutte se mélange tout de suite : la couleur correspond alors à toute la solution.' },
    { question: 'Pourquoi le vinaigre nettoie-t-il une bouilloire entartrée ?', reponse: 'Le tartre est du calcaire : l’acide du vinaigre le détruit avec une effervescence de dioxyde de carbone.' },
  ],
  activite: {
    type: 'tp',
    titre: 'TP : jaune, vert, bleu',
    objectif: 'Classer des solutions, doser un acide par une base et observer l’action d’un acide sur le calcaire.',
    consignes: ['Teste les neuf solutions de l’atelier 3D et classe-les.', 'Dose 20 mL d’acide chlorhydrique à 0,1 mol/L : trouve le volume de soude à l’équivalence.', 'Observe la loupe d’ions avant et après l’équivalence.', 'Plonge le calcaire dans l’acide et observe l’eau de chaux.'],
    questions: [
      { question: 'Quel volume de soude à 0,1 mol/L as-tu versé à l’équivalence ?', reponse: '0,1 × 20 ÷ 0,1 = 20 mL.' },
      { question: 'Quels ions disparaissent pendant le dosage ? Lesquels restent ?', reponse: 'Les ions H⁺ et OH⁻ disparaissent en formant de l’eau ; les ions Na⁺ et Cl⁻ restent.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : classer des solutions selon leur pH',
    duree: '1 h',
    objectifs: ['Utiliser un indicateur coloré et du papier pH.', 'Classer des solutions en acides, neutres et basiques.', 'Repérer une équivalence.'],
    prerequis: ['Lire une échelle de couleurs.', 'Connaître les ions H⁺ et OH⁻.'],
    problematique: 'Comment savoir, sans la goûter, si une solution est acide, neutre ou basique ?',
    hypotheses: ['Les produits qui piquent sont acides, ceux qui savonnent sont basiques.'],
    materiel: {
      virtuel: ['Neuf solutions et plaque à godets', 'BBT, papier pH, pH-mètre', 'Burette, bécher, agitateur', 'Calcaire, eau de chaux'],
      reel: ['Fleurs de bissap infusées (indicateur naturel)', 'Jus de citron, vinaigre, eau savonneuse, eau de cendre, eau salée', 'Assiette blanche ou couvercles', 'Pailles ou cuillères', 'Papier pH si l’école en possède'],
    },
    securite: ['On ne goûte aucune solution.', 'Pas de soude ni d’eau de Javel à la maison pour cette activité.', 'Lave-toi les mains à la fin.'],
    protocole: [
      'Dépose quelques gouttes de chaque solution dans un godet, avec un instrument propre à chaque fois.',
      'Ajoute une goutte de BBT (ou de jus de bissap) dans chaque godet et note la couleur.',
      'Trempe une bandelette de papier pH dans chaque solution et compare avec l’échelle.',
      'Classe les solutions : acides, neutres, basiques.',
      'Dans l’atelier, verse la soude dans l’acide jusqu’au vert et note le volume.',
    ],
    tableau: {
      titre: 'Neuf solutions de la maison',
      colonnes: [{ nom: 'Solution' }, { nom: 'Couleur du BBT' }, { nom: 'pH' }, { nom: 'Nature' }],
      lignes: [['Jus de citron', '', '', ''], ['Vinaigre', '', '', ''], ['Jus de bissap', '', '', ''], ['Eau de pluie', '', '', ''], ['Eau pure', '', '', ''], ['Eau salée', '', '', ''], ['Eau savonneuse', '', '', ''], ['Eau de cendre', '', '', ''], ['Eau de chaux', '', '', '']],
      attendu: ['Acides (BBT jaune) : citron 2,3 ; vinaigre 2,8 ; bissap 2,6 (BBT illisible) ; eau de pluie 5,6.', 'Neutres (BBT vert) : eau pure et eau salée, pH 7.', 'Basiques (BBT bleu) : eau savonneuse 9,8 ; eau de cendre 11,2 ; eau de chaux 12,4.'],
    },
    observations: ['Note la solution pour laquelle le BBT ne convient pas.', 'Compare la précision du papier pH et celle du pH-mètre.'],
    questions: [
      { question: 'Pourquoi le BBT ne permet-il pas de classer le jus de bissap ?', reponse: 'Le jus est rouge foncé : sa couleur cache celle de l’indicateur. On utilise le papier pH ou le pH-mètre.' },
      { question: 'Quelle solution est la plus acide ? Laquelle est la plus basique ?', reponse: 'Le jus de citron a le plus petit pH (2,3) ; l’eau de chaux a le plus grand (12,4).' },
      { question: 'L’eau salée est-elle acide ou basique ?', reponse: 'Ni l’un ni l’autre : elle est neutre, son pH est égal à 7.' },
    ],
    conclusion: 'Un indicateur coloré donne la nature d’une solution, le papier pH et le pH-mètre donnent son pH. Une solution est acide si son pH est inférieur à 7, neutre s’il est égal à 7 et basique s’il est supérieur à 7.',
    criteres: ['Un instrument propre pour chaque solution.', 'Couleurs notées avant de classer.', 'pH notés sans unité.', 'Classement justifié par une observation.'],
    sources: sourcesAtelier('Acides et bases', 'Jaune, vert, bleu', 'acides-bases'),
  },
  quiz: [
    { question: 'Une solution de pH 3 est…', options: ['acide', 'neutre', 'basique', 'pure'], correct: 0, explication: 'Son pH est inférieur à 7.' },
    { question: 'Dans une solution basique, le BBT est…', options: ['jaune', 'vert', 'bleu', 'rouge'], correct: 2, explication: 'Jaune : acide ; vert : neutre ; bleu : basique.' },
    { question: 'La réaction entre H⁺ et OH⁻ produit…', options: ['du dihydrogène', 'de l’eau', 'du dioxygène', 'du sel seulement'], correct: 1, explication: 'H⁺ + OH⁻ → H₂O.' },
    { question: 'À l’équivalence d’un dosage…', options: ['l’acide est en excès', 'la base est en excès', 'l’acide et la base ont réagi en quantités égales', 'la burette est vide'], correct: 2, explication: 'Il ne reste ni H⁺ ni OH⁻ en excès : Ca × Va = Cb × Vb.' },
    { question: 'Quel gaz se forme quand un acide attaque le calcaire ?', options: ['le dioxyde de carbone', 'le dihydrogène', 'le dichlore', 'le diazote'], correct: 0, explication: 'Il trouble l’eau de chaux.' },
  ],
  references: references('Acides et bases'),
};

export default C2;
