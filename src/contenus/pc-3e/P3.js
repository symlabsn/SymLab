// Physique-chimie 3e, P3 : Forces (actions mécaniques, caractéristiques et représentation d'une force, équilibre
// d'un solide soumis à deux forces, actions réciproques). Contenu original SymLab ; notions vérifiées dans le
// fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const P3 = {
  ref: 'pc-3e:P3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître une action mécanique, ses effets et son type (de contact ou à distance, localisée ou répartie).',
    'Donner les quatre caractéristiques d’une force, la mesurer et la représenter à l’échelle.',
    'Énoncer et utiliser les conditions d’équilibre d’un solide soumis à deux forces.',
    'Énoncer et appliquer le principe des actions réciproques.',
  ],
  prerequis: ['Masse et poids, relation P = m × g, dynamomètre (4e, P2).', 'Vecteur : direction, sens et longueur (Maths 3e, G5).', 'Proportionnalité et échelle.'],
  cours: [
    {
      titre: '1. Les effets d’une action mécanique',
      texte: `Quand un objet agit sur un autre, on dit qu’il exerce sur lui une **action mécanique**. On la reconnaît à ses **effets**. Elle peut :

- **mettre en mouvement** un objet : le joueur frappe le ballon arrêté ;
- **modifier un mouvement** : changer la vitesse ou la trajectoire. Le gardien dévie le ballon, le frein arrête le vélo ;
- **déformer** un objet : la main écrase une boule d’argile, le sac allonge le ressort ;
- **maintenir en équilibre** : la table porte le livre, le fil retient la lampe.

Dans chaque situation, on précise toujours **qui agit** (l’auteur ou **donneur**) et **sur quoi** (le **receveur**) : « le pied sur le ballon », « la Terre sur la mangue ».`,
    },
    {
      titre: '2. Classer les actions mécaniques',
      texte: `**Selon la distance** entre les deux objets :

- action **de contact** : les objets se touchent. Exemples : le pied sur le ballon, le vent sur la voile, le fil sur la lampe ;
- action **à distance** : les objets ne se touchent pas. Exemples : la Terre sur la mangue qui tombe (le poids), l’aimant sur la bille d’acier, une règle frottée sur des bouts de papier.

**Selon l’étendue** de la zone où l’action s’exerce :

- action **localisée** : elle agit en un point ou sur une toute petite zone. Exemple : la pointe du clou sur la planche ;
- action **répartie** : elle agit sur une surface ou dans tout le volume. Exemples : le vent sur la voile (surface), la Terre sur la mangue (volume).`,
    },
    {
      titre: '3. La force et ses quatre caractéristiques',
      texte: `Une action mécanique est modélisée par une **force**. Une force est décrite par **quatre caractéristiques** :

1. le **point d’application** : l’endroit où elle s’exerce ;
2. la **direction** : la droite selon laquelle elle agit, aussi appelée **droite d’action** ;
3. le **sens** : vers le haut, vers la gauche, de A vers B… ;
4. la **valeur** (ou **intensité**) : mesurée avec un **dynamomètre**, elle s’exprime en **newtons** (symbole **N**).

**Attention.** Une direction a toujours **deux sens** possibles. « Vertical » est une direction ; « vers le bas » est un sens.

| Force | Point d’application | Direction | Sens |
|---|---|---|---|
| poids d’un objet | centre de gravité $G$ | verticale | vers le bas |
| force d’un fil tendu | point d’attache | celle du fil | de l’objet vers le fil |
| réaction d’une table | centre de la zone de contact | verticale (table horizontale) | vers le haut |`,
    },
    {
      titre: '4. Représenter une force par un vecteur',
      texte: `On représente une force par un **vecteur**, noté $\\vec{F}$ :

- l’**origine** de la flèche est le point d’application ;
- la flèche suit la **direction** de la force et indique son **sens** ;
- la **longueur** de la flèche est proportionnelle à la valeur, avec une **échelle** que l’on écrit toujours.

**Exemple.** À l’échelle « 1 cm pour 20 N », une force de 70 N est représentée par une flèche de 70 ÷ 20 = 3,5 cm.

Inversement, à la même échelle, une flèche de 2,5 cm représente une force de 2,5 × 20 = 50 N.

La valeur se note sans flèche : $F = 70$ N. On n’écrit jamais « $\\vec{F} = 70$ N ».`,
    },
    {
      titre: '5. Équilibre d’un solide soumis à deux forces',
      texte: `Un solide est **en équilibre** quand il est immobile et ne tourne pas.

**Expérience.** Une plaque très légère est tirée par deux fils. Quand elle s’arrête, on observe toujours que les deux fils sont dans le prolongement l’un de l’autre et tirent avec la même force.

**Condition d’équilibre.** Si un solide soumis à deux forces $\\vec{F_1}$ et $\\vec{F_2}$ est en équilibre, alors ces deux forces ont :

1. la **même droite d’action** ;
2. des **sens contraires** ;
3. la **même valeur** : $F_1 = F_2$.

On écrit $\\vec{F_1} + \\vec{F_2} = \\vec{0}$ : les deux forces **se compensent**.

Les trois conditions sont nécessaires. Si les valeurs sont égales mais que les droites d’action sont différentes, le solide **tourne**.`,
    },
    {
      titre: '6. Deux situations à connaître',
      texte: `**L’objet suspendu.** Une boule pend à un fil, immobile. Elle subit :
- son **poids** $\\vec{P}$, vertical, vers le bas, appliqué en $G$ ;
- la **tension du fil** $\\vec{T}$, verticale, vers le haut, appliquée au point d’attache.

Elle est en équilibre : $T = P$. C’est pourquoi un dynamomètre auquel on suspend un objet indique son poids.

**L’objet posé.** Un livre est immobile sur une table horizontale. Il subit :
- son **poids** $\\vec{P}$, vertical, vers le bas ;
- la **réaction de la table** $\\vec{R}$, verticale, vers le haut.

Il est en équilibre : $R = P$. La table exerce donc bien une force, même si rien ne bouge.

**Exemple.** Pour un livre de 0,8 kg, avec $g = 10$ N/kg : $P$ = 0,8 × 10 = 8 N, donc $R$ = 8 N.`,
    },
    {
      titre: '7. Le principe des actions réciproques',
      texte: `Approche un aimant d’une bille d’acier suspendue : la bille est attirée. Suspends maintenant l’aimant et approche la bille : c’est l’aimant qui bouge. **Chacun attire l’autre.**

**Principe des actions réciproques** (ou principe d’interaction). Quand un corps A exerce une force $\\vec{F}_{A/B}$ sur un corps B, alors B exerce sur A une force $\\vec{F}_{B/A}$ qui a :

- la **même droite d’action** ;
- le **sens contraire** ;
- la **même valeur**.

$$\\vec{F}_{A/B} = -\\vec{F}_{B/A}$$

Ce principe est vrai au contact comme à distance, au repos comme en mouvement.

**Ne pas confondre avec l’équilibre.** Les deux forces d’une interaction agissent sur **deux objets différents** : elles ne se compensent pas. Les deux forces d’un équilibre agissent sur **le même objet**.

**Exemples.** Le piroguier pousse la rive avec sa perche, la rive repousse la pirogue. Le pied pousse le sol vers l’arrière, le sol pousse le marcheur vers l’avant.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour étudier un solide en équilibre** :
- choisir et nommer le **système** étudié (« la boule ») ;
- faire la liste des objets qui agissent sur lui : ceux qui le touchent, puis la Terre ;
- donner les quatre caractéristiques de la force connue, souvent le poids ;
- écrire la condition d’équilibre et en déduire l’autre force ;
- choisir une échelle et représenter les deux forces.

**Erreurs fréquentes** :
- confondre **direction** et **sens** : « vers la droite » est un sens, « horizontale » est une direction ;
- oublier la réaction de la table, parce que « rien ne bouge » ;
- appliquer le poids au point de contact : il s’applique au **centre de gravité** ;
- oublier l’échelle, ou changer d’échelle au milieu d’un schéma ;
- dire que la Terre attire la mangue « plus fort » que la mangue n’attire la Terre : les deux forces ont la même valeur ; mais la Terre est si massive que l’effet sur elle est invisible.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Force', texte: 'Elle modélise une action mécanique. Quatre caractéristiques : **point d’application**, **direction**, **sens**, **valeur** en newtons (N).' },
    { type: 'methode', titre: 'Représenter', texte: 'Un vecteur qui part du point d’application, dans la direction et le sens de la force, de longueur donnée par l’**échelle**.' },
    { type: 'propriete', titre: 'Équilibre sous deux forces', texte: 'Même droite d’action, sens contraires, même valeur : $\\vec{F_1} + \\vec{F_2} = \\vec{0}$.' },
    { type: 'propriete', titre: 'Suspendu ou posé', texte: 'Objet suspendu immobile : $T = P$. Objet posé sur une table horizontale : $R = P$.' },
    { type: 'propriete', titre: 'Actions réciproques', texte: 'Si A agit sur B, alors B agit sur A avec une force de même droite d’action, de même valeur et de sens contraire. Les deux forces agissent sur des objets **différents**.' },
  ],
  visualisations: [
    {
      widget: 'labo-3e',
      titre: 'Dessiner une force à l’échelle',
      consigne: 'Représente une force de 40 N, horizontale, vers la gauche, appliquée au point G, à l’échelle 1 cm pour 20 N. Quelle est la longueur de la flèche ?',
      props: { mode: 'force' },
    },
    {
      widget: 'labo-3e',
      titre: 'Trois conditions pour l’équilibre',
      consigne: 'Mets la plaque en équilibre. Change ensuite une seule condition et décris ce que fait la plaque.',
      props: { mode: 'equilibre' },
    },
  ],
  exemples: [
    {
      titre: 'Étudier un objet suspendu',
      enonce: 'Une lampe de 1,5 kg est suspendue au plafond d’une salle de classe par un fil. Elle est immobile. Donne les caractéristiques des forces qui agissent sur elle, puis la longueur des vecteurs à l’échelle 1 cm pour 5 N (g = 10 N/kg).',
      etapes: [
        'Système étudié : la lampe. Elle est soumise à son poids et à la tension du fil.',
        'Le poids : appliqué en G, vertical, vers le bas, de valeur P = 1,5 × 10 = 15 N.',
        'La lampe est en équilibre sous l’action de deux forces : la tension est verticale, vers le haut, et T = P, soit 15 N. Elle s’applique au point d’attache du fil.',
        'Longueur des deux flèches : 15 ÷ 5 = 3 cm.',
      ],
      conclusion: 'P et T valent toutes deux **15 N** ; on les représente par deux flèches de **3 cm**, sur la même droite verticale et de sens contraires.',
    },
    {
      titre: 'Dire si un solide peut être en équilibre',
      enonce: 'Une planchette très légère est soumise à deux forces horizontales. Cas A : 6 N vers la gauche et 6 N vers la droite, sur la même droite. Cas B : 6 N vers la gauche et 4 N vers la droite, sur la même droite. Cas C : 6 N vers la gauche et 6 N vers la droite, sur deux droites distantes de 5 cm. Que se passe-t-il ?',
      etapes: [
        'Cas A : même droite d’action, sens contraires, même valeur. Les trois conditions sont remplies.',
        'Cas B : les valeurs sont différentes. La force de 6 N l’emporte : la planchette part vers la gauche.',
        'Cas C : les valeurs sont égales et les sens contraires, mais les droites d’action sont différentes : la planchette tourne.',
      ],
      conclusion: 'La planchette est en équilibre seulement dans le **cas A**.',
    },
    {
      titre: 'Utiliser les actions réciproques',
      enonce: 'Ndèye, qui pèse 450 N, est debout, immobile, sur le sol de la cour. Donne les caractéristiques de la force du sol sur Ndèye, puis de la force de Ndèye sur le sol.',
      etapes: [
        'Système Ndèye : elle est en équilibre sous l’action de son poids (450 N vers le bas) et de la réaction du sol.',
        'La réaction du sol est donc verticale, vers le haut, de valeur 450 N.',
        'D’après le principe des actions réciproques, Ndèye exerce sur le sol une force de même droite d’action, de même valeur et de sens contraire.',
      ],
      conclusion: 'Le sol pousse Ndèye **vers le haut avec 450 N** ; Ndèye pousse le sol **vers le bas avec 450 N**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quel appareil mesure la valeur d’une force ?',
      reponse: { type: 'texte', attendu: ['dynamomètre', 'dynamometre', 'le dynamomètre', 'un dynamomètre'] },
      corrige: ['On mesure la valeur d’une force avec un **dynamomètre** ; elle s’exprime en newtons.'],
    },
    {
      niveau: 1,
      enonce: 'Laquelle de ces actions est une action à distance ?',
      reponse: { type: 'choix', options: ['le vent sur la voile d’une pirogue', 'la Terre sur une mangue qui tombe', 'le marteau sur le clou', 'la laisse sur le mouton'], correct: 1 },
      corrige: ['La Terre attire la mangue **sans la toucher** : c’est une action à distance.', 'Les trois autres sont des actions de contact.'],
    },
    {
      niveau: 1,
      enonce: '« Vers le haut » indique, pour une force…',
      reponse: { type: 'choix', options: ['sa direction', 'son sens', 'sa valeur', 'son point d’application'], correct: 1 },
      corrige: ['La direction est « verticale » ; **le sens** est « vers le haut ».'],
    },
    {
      niveau: 1,
      enonce: 'À l’échelle 1 cm pour 10 N, quelle est la longueur, en centimètres, du vecteur qui représente une force de 45 N ?',
      reponse: { type: 'nombre', valeur: 4.5 },
      corrige: ['45 ÷ 10 = 4,5.', 'La flèche mesure **4,5 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Sur un schéma à l’échelle 1 cm pour 25 N, une force est représentée par une flèche de 3,2 cm. Quelle est sa valeur, en newtons ?',
      reponse: { type: 'nombre', valeur: 80 },
      corrige: ['3,2 × 25 = 80.', 'La force vaut **80 N**.'],
    },
    {
      niveau: 2,
      enonce: 'Un régime de bananes de 6,5 kg est immobile, accroché à une corde. Quelle est la valeur de la tension de la corde, en newtons (g = 10 N/kg) ?',
      reponse: { type: 'nombre', valeur: 65 },
      corrige: ['Poids du régime : 6,5 × 10 = 65 N.', 'Il est en équilibre sous l’action de deux forces : T = P.', 'La tension vaut **65 N**.'],
    },
    {
      niveau: 2,
      enonce: 'Une brique de 2,4 kg est posée sur un mur horizontal. Donne la valeur de la réaction du mur, en newtons (g = 10 N/kg).',
      reponse: { type: 'nombre', valeur: 24 },
      corrige: ['P = 2,4 × 10 = 24 N.', 'La brique est en équilibre : R = P, donc R = **24 N**, verticale et vers le haut.'],
    },
    {
      niveau: 2,
      enonce: 'Une plaque légère est tirée par deux forces de 5 N, de sens contraires, mais dont les droites d’action sont parallèles et distinctes. La plaque…',
      reponse: { type: 'choix', options: ['reste en équilibre', 'tourne', 'part vers la droite sans tourner', 'se déforme obligatoirement'], correct: 1 },
      corrige: ['Les valeurs et les sens conviennent, mais pas les droites d’action.', 'La plaque **tourne** : elle n’est pas en équilibre.'],
    },
    {
      niveau: 2,
      enonce: 'Un joueur frappe un ballon avec une force de 200 N. Quelle est la valeur, en newtons, de la force que le ballon exerce sur le pied du joueur ?',
      reponse: { type: 'nombre', valeur: 200 },
      corrige: ['D’après le principe des actions réciproques, les deux forces ont la même valeur : **200 N**.', 'Elles ont des sens contraires et n’agissent pas sur le même objet.'],
    },
    {
      niveau: 3,
      enonce: 'Un sac de ciment de 50 kg est posé sur le sol. Un maçon le tire verticalement vers le haut avec une force de 180 N, mais le sac ne décolle pas. Quelle est la valeur de la réaction du sol, en newtons (g = 10 N/kg) ?',
      reponse: { type: 'nombre', valeur: 320 },
      indice: 'Les deux forces vers le haut compensent ensemble le poids.',
      corrige: ['Poids du sac : 50 × 10 = 500 N.', 'Le sac est immobile : la force du maçon et la réaction du sol compensent ensemble le poids.', '500 − 180 = 320 : le sol exerce encore **320 N**.'],
    },
    {
      niveau: 3,
      enonce: 'Une bille d’acier de poids 0,6 N est suspendue à un fil. Représente, à l’échelle 1 cm pour 0,2 N, les forces qui agissent sur elle. Décris ton schéma : nombre de flèches, longueur, points d’application, sens.',
      reponse: { type: 'libre' },
      corrige: ['Deux forces agissent sur la bille : son poids et la tension du fil.', 'Longueur des flèches : 0,6 ÷ 0,2 = 3, donc 3 cm chacune.', 'La flèche du poids part du centre de la bille, verticale, vers le bas. Celle de la tension part du point d’attache, verticale, vers le haut.', 'Les deux flèches sont sur la même droite verticale, celle du fil.'],
    },
    {
      niveau: 3,
      enonce: 'Modou dit : « Si le cheval tire la charrette et que la charrette tire le cheval avec la même force, ils ne peuvent pas avancer. » Explique son erreur.',
      reponse: { type: 'libre' },
      indice: 'Sur quel objet agit chacune des deux forces ?',
      corrige: ['Les deux forces ont bien la même valeur et des sens contraires, mais elles n’agissent pas sur le même objet : l’une agit sur la charrette, l’autre sur le cheval. Elles ne peuvent donc pas se compenser.', 'La charrette avance si la force du cheval dépasse les frottements qu’elle subit.', 'Le cheval avance parce que ses sabots poussent le sol vers l’arrière et que le sol le pousse vers l’avant, plus fort que la charrette ne le retient.'],
    },
  ],
  questions: [
    { question: 'Pourquoi faut-il préciser le point d’application d’une force ?', reponse: 'Parce que l’effet en dépend : la même poussée fait glisser une armoire si elle est appliquée en bas, et la renverse si elle est appliquée en haut.' },
    { question: 'Un objet immobile n’est-il soumis à aucune force ?', reponse: 'Si, en général : sur Terre, il subit au moins son poids. S’il est immobile, c’est que les forces qu’il subit se compensent.' },
    { question: 'Pourquoi le sol nous semble-t-il immobile quand nous sautons ?', reponse: 'Nous exerçons sur la Terre une force égale à celle qu’elle exerce sur nous, mais sa masse est si grande que l’effet de cette force est imperceptible.' },
    { question: 'Quelle différence y a-t-il entre deux forces qui se compensent et deux forces réciproques ?', reponse: 'Deux forces qui se compensent agissent sur le même objet, qui reste en équilibre. Deux forces réciproques agissent sur les deux objets en interaction.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Des forces qui se compensent',
    objectif: 'Mesurer les forces qui agissent sur un objet au repos et trouver les conditions d’équilibre d’une plaque.',
    consignes: [
      'Ouvre l’atelier « Tirer, pousser, équilibrer » (partie Simulation 3D et TP) en mode guidé, au poste « Suspendre ou poser ».',
      'Suspends la pastèque, puis pose-la peu à peu ; relève chaque fois la force du fil et celle du plateau.',
      'Au poste « Plaque et deux fils », lâche la plaque avec deux masses égales, puis avec deux masses différentes.',
      'Au poste « Deux objets en interaction », compare les deux capteurs quand la distance change.',
    ],
    questions: [
      { question: 'Que vaut la somme des forces du fil et du plateau ?', reponse: 'Elle reste égale au poids de la pastèque, 30 N, quelle que soit la hauteur du dynamomètre.' },
      { question: 'Comment sont placés les deux fils quand la plaque est en équilibre ?', reponse: 'Dans le prolongement l’un de l’autre : les deux forces ont la même droite d’action. Elles ont aussi la même valeur et des sens contraires.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : mesurer des forces avec un dynamomètre',
    duree: '55 min',
    objectifs: ['Mesurer un poids et une force avec un dynamomètre.', 'Vérifier les conditions d’équilibre d’un solide soumis à deux forces.'],
    prerequis: ['Caractéristiques et représentation d’une force (cours, parties 3 et 4).', 'Relation P = m × g (4e, P2).'],
    problematique: 'Quelles relations y a-t-il entre les forces qui agissent sur un objet au repos ?',
    hypotheses: ['Un objet au repos n’est soumis à aucune force.', 'Un objet au repos est soumis à des forces qui se compensent.'],
    materiel: {
      virtuel: ['Atelier « Tirer, pousser, équilibrer » : dynamomètre de 50 N, balance en newtons, objets, plaque de polystyrène, poulies et masses, capteurs de force.'],
      reel: ['Deux dynamomètres', 'Une plaque de carton léger percée de trous', 'Du fil et deux sachets de sable', 'Une règle et une feuille de papier quadrillé'],
    },
    securite: ['Ne pas dépasser le calibre du dynamomètre.', 'Garder les pieds loin des objets suspendus.', 'Ne pas lâcher brusquement un fil tendu : il peut fouetter les yeux.'],
    protocole: [
      'Régler le zéro du dynamomètre, suspendre l’objet et lire la valeur indiquée quand l’index est immobile.',
      'Poser l’objet sur la balance sans le décrocher ; relever la force du fil et celle du plateau pour deux hauteurs différentes.',
      'Attacher les deux fils à la plaque, tendre avec deux masses égales, lâcher la plaque et repérer la position des fils à l’équilibre.',
      'Remplacer une masse et observer ; représenter les forces à l’échelle dans les deux cas.',
    ],
    tableau: {
      titre: 'Forces exercées sur la pastèque de 3 kg',
      colonnes: [{ nom: 'Situation' }, { nom: 'Force du fil T (N)' }, { nom: 'Force du plateau R (N)' }, { nom: 'T + R (N)' }],
      lignes: [
        ['Suspendue', '', '', ''],
        ['En partie posée', '', '', ''],
        ['Posée', '', '', ''],
      ],
      attendu: ['Suspendue : 30 N et 0 N. Posée : 0 N et 30 N.', 'Dans tous les cas, T + R vaut 30 N, le poids de la pastèque.'],
    },
    observations: ['Note dans quel sens agit chaque force.', 'Trace la droite qui passe par les deux fils à l’équilibre.'],
    questions: [
      { question: 'La première hypothèse est-elle vérifiée ?', reponse: 'Non : la pastèque immobile est soumise à son poids et à une ou deux forces vers le haut, mesurées par les appareils.' },
      { question: 'Énonce les conditions d’équilibre d’un solide soumis à deux forces.', reponse: 'Les deux forces ont la même droite d’action, des sens contraires et la même valeur.' },
    ],
    conclusion: 'Un objet au repos est soumis à des forces qui se compensent. Quand il n’y en a que deux, elles ont la même droite d’action, des sens contraires et la même valeur.',
    criteres: ['Lecture correcte du dynamomètre, avec l’unité.', 'Forces représentées à l’échelle, avec leur point d’application.', 'Conclusion qui cite les trois conditions d’équilibre.'],
    sources: sourcesAtelier('Forces', 'Tirer, pousser, équilibrer', 'forces-equilibre'),
  },
  quiz: [
    { question: 'La valeur d’une force s’exprime en…', options: ['kilogrammes', 'newtons', 'mètres', 'newtons par kilogramme'], correct: 1, explication: 'Le newton (N) est l’unité de force ; le kilogramme est l’unité de masse.' },
    { question: 'Le poids d’un livre posé sur une table s’applique…', options: ['au point de contact', 'au centre de gravité', 'sur la table', 'au bord du livre'], correct: 1, explication: 'Le poids s’applique au centre de gravité du livre.' },
    { question: 'Deux forces maintiennent un solide en équilibre. Elles ont…', options: ['le même sens', 'des valeurs différentes', 'la même droite d’action, des sens contraires et la même valeur', 'des directions perpendiculaires'], correct: 2, explication: 'Les trois conditions sont nécessaires.' },
    { question: 'À l’échelle 1 cm pour 5 N, une force de 20 N est représentée par une flèche de…', options: ['100 cm', '4 cm', '0,25 cm', '15 cm'], correct: 1, explication: '20 ÷ 5 = 4.' },
    { question: 'La Terre attire une mangue avec une force de 3 N. La mangue attire la Terre avec…', options: ['une force nulle', 'une force bien plus petite que 3 N', 'une force de 3 N', 'une force de 9,8 N'], correct: 2, explication: 'Principe des actions réciproques : même valeur, sens contraires.' },
  ],
  references: references('Forces'),
};

export default P3;
