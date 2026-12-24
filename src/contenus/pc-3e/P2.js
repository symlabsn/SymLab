// Physique-chimie 3e, P2 : Dispersion de la lumière blanche (prisme, spectre, lumières mono et polychromatiques,
// arc-en-ciel, couleur des objets). Contenu original SymLab ; notions vérifiées dans le fascicule ADEM 3e,
// sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const P2 = {
  ref: 'pc-3e:P2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Réaliser la dispersion de la lumière blanche avec un prisme et décrire le spectre obtenu.',
    'Distinguer une lumière monochromatique d’une lumière polychromatique.',
    'Expliquer la formation de l’arc-en-ciel.',
    'Expliquer la couleur d’un objet à partir des lumières qu’il reçoit, absorbe et renvoie.',
  ],
  prerequis: ['Sources de lumière et propagation rectiligne (4e, P5 et P6).', 'Réfraction : la lumière change de direction en passant de l’air au verre (4e, P8).', 'Mesurer un angle avec un rapporteur.'],
  cours: [
    {
      titre: '1. Le prisme dévie la lumière',
      texte: `Un **prisme** est un bloc transparent, en verre ou en plastique, dont la base est un triangle. La lumière y entre par une face et en sort par une autre.

À chaque passage, elle est **réfractée** : elle change de direction une première fois en entrant dans le verre, une seconde fois en ressortant dans l’air. Les deux changements vont dans le même sens : la lumière est rabattue **vers la base** du prisme.

L’angle entre la direction de départ et la direction d’arrivée s’appelle la **déviation**.

Si l’on tourne le prisme, la déviation change. Pour certaines positions, la lumière ne ressort même plus par la seconde face : elle est entièrement réfléchie dans le verre.`,
    },
    {
      titre: '2. La dispersion : du blanc aux couleurs',
      texte: `Dans une salle sombre, on envoie un fin faisceau de lumière **blanche** sur un prisme. Sur l’écran, on n’obtient pas une tache blanche, mais une **bande colorée** qui passe sans coupure du rouge au violet : c’est le **spectre** de la lumière blanche.

La décomposition d’une lumière en lumières colorées s’appelle la **dispersion**.

On distingue par habitude **sept couleurs** principales, toujours dans le même ordre :

**rouge – orange – jaune – vert – bleu – indigo – violet**

- Le **rouge** est la couleur **la moins déviée**.
- Le **violet** est la couleur **la plus déviée**.

En réalité, le spectre contient une infinité de nuances : la limite entre deux couleurs n’est pas nette.`,
    },
    {
      titre: '3. Le prisme ne fabrique pas les couleurs',
      texte: `On pourrait croire que le verre teinte la lumière. Deux expériences montrent que non.

**Première expérience.** On isole une seule couleur du spectre, le vert par exemple, et on lui fait traverser un **second prisme**. Elle est encore déviée, mais elle **reste verte** : le prisme n’ajoute aucune couleur.

**Seconde expérience.** On fait tourner très vite un disque portant les sept couleurs, le **disque de Newton**. L’œil garde chaque image pendant un court instant : les sept couleurs se superposent et le disque paraît **blanc**, un peu gris.

**Conclusion.** Les couleurs étaient déjà présentes, mélangées, dans la lumière blanche. Le prisme les **sépare** parce que le verre ne dévie pas toutes les couleurs de la même façon.`,
    },
    {
      titre: '4. Lumières monochromatiques et polychromatiques',
      texte: `| | Lumière **monochromatique** | Lumière **polychromatique** |
|---|---|---|
| Composition | **une seule** couleur simple | **plusieurs** couleurs mélangées |
| À travers un prisme | déviée, **non décomposée** | déviée et **décomposée** |
| Exemples | laser ; lampe à sodium (presque) | Soleil, lampe blanche, flamme de bougie |

Pour savoir si une lumière est simple, il suffit donc de lui faire traverser un prisme.

Deux lumières peuvent **paraître** de la même couleur et avoir des spectres différents. La lumière jaune orangé de certaines lampes de rue est presque monochromatique ; le jaune d’un écran de téléphone est un mélange de rouge et de vert.

Un **filtre coloré** laisse passer une partie du spectre et **absorbe** le reste : un filtre rouge laisse passer surtout le rouge.

**Danger.** Ne regarde jamais en face le faisceau d’un laser, même petit : il peut brûler la rétine.`,
    },
    {
      titre: '5. L’arc-en-ciel',
      texte: `Après une averse d’hivernage, l’air est rempli de **gouttes d’eau**. Chaque goutte joue le rôle d’un petit prisme :

1. la lumière du Soleil **entre** dans la goutte : elle est réfractée et dispersée ;
2. elle est **réfléchie** au fond de la goutte ;
3. elle est réfractée une seconde fois en **sortant**.

Les couleurs ressortent dans des directions un peu différentes : environ **42°** pour le rouge et **40°** pour le violet, par rapport à la direction opposée au Soleil. C’est pourquoi, dans l’arc principal, **le rouge est à l’extérieur** et le violet à l’intérieur.

**Pour voir un arc-en-ciel, il faut** :
- des gouttes de pluie devant soi ;
- le Soleil **dans le dos** ;
- un Soleil **assez bas**, à moins de 42° au-dessus de l’horizon : le matin ou en fin d’après-midi.

Chaque goutte n’envoie vers ton œil qu’une seule couleur. Ton voisin reçoit la lumière d’autres gouttes : il voit son propre arc-en-ciel.`,
    },
    {
      titre: '6. La couleur d’un objet éclairé en lumière blanche',
      texte: `Un objet éclairé **absorbe** une partie de la lumière qu’il reçoit et **renvoie** le reste dans toutes les directions. **La couleur d’un objet est celle de la lumière qu’il renvoie vers l’œil.**

| Objet, en lumière blanche | Il absorbe | Il renvoie |
|---|---|---|
| tomate mûre | presque tout sauf le rouge | le **rouge** |
| feuille de manguier | presque tout sauf le vert | le **vert** |
| boubou **blanc** | presque rien | **toutes** les couleurs |
| tissu **noir** | presque **tout** | presque rien |

Le noir n’est donc pas une lumière : c’est l’**absence** de lumière renvoyée.

**Dans la vie courante.** La lumière absorbée chauffe l’objet : au soleil, un vêtement noir devient plus chaud qu’un vêtement blanc. La nuit, au bord d’une route, un vêtement clair renvoie la lumière des phares et rend le piéton visible ; un vêtement sombre le cache.`,
    },
    {
      titre: '7. Quand la lumière qui éclaire change',
      texte: `Un objet ne peut renvoyer que des couleurs qu’il **reçoit**. Sa couleur dépend donc de l’objet **et** de la lumière qui l’éclaire.

- Une tomate éclairée en lumière **rouge** renvoie le rouge : elle paraît **rouge**.
- La même tomate éclairée en lumière **verte** absorbe tout le vert et n’a rien à renvoyer : elle paraît **noire**.
- Un tissu blanc renvoie tout ce qu’il reçoit : il prend **la couleur de la lampe**.
- Un citron jaune renvoie à la fois du rouge et du vert : il paraît rouge sous une lampe rouge et vert sous une lampe verte.

C’est pourquoi on regarde un pagne **à la lumière du jour** avant de l’acheter : sous une lampe colorée, sa couleur change.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour prévoir la couleur d’un objet** :
- écrire les couleurs contenues dans la lumière qui éclaire l’objet ;
- écrire les couleurs que l’objet est capable de renvoyer (sa couleur en lumière blanche) ;
- garder les couleurs présentes **dans les deux listes** : ce sont celles que l’œil reçoit ;
- s’il n’en reste aucune, l’objet paraît noir.

**Méthode pour décrire un spectre** : indiquer s’il est continu ou réduit à quelques couleurs, citer les couleurs dans l’ordre, préciser la moins déviée et la plus déviée.

**Erreurs fréquentes** :
- dire que le prisme « crée » les couleurs : il les **sépare** ;
- inverser l’ordre des déviations : c’est le **violet** qui est le plus dévié ;
- dire qu’une feuille est verte parce qu’elle absorbe le vert : elle est verte parce qu’elle le **renvoie** ;
- chercher l’arc-en-ciel du côté du Soleil : il est toujours du **côté opposé** ;
- confondre dispersion et réfraction : la réfraction est le changement de direction ; la dispersion vient de ce que ce changement n’est pas le même pour toutes les couleurs.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Dispersion', texte: 'Décomposition d’une lumière en ses différentes couleurs. La bande colorée obtenue est le **spectre**.' },
    { type: 'propriete', titre: 'Ordre des couleurs', texte: 'Rouge, orange, jaune, vert, bleu, indigo, violet. Le **rouge** est le moins dévié, le **violet** le plus dévié.' },
    { type: 'definition', titre: 'Mono ou poly', texte: '**Monochromatique** : une seule couleur, non décomposée par le prisme (laser). **Polychromatique** : mélange de couleurs (lumière blanche).' },
    { type: 'propriete', titre: 'Couleur d’un objet', texte: 'Un objet absorbe une partie de la lumière reçue et renvoie le reste : on le voit de la couleur **renvoyée**. S’il ne renvoie rien, il est **noir**.' },
    { type: 'methode', titre: 'Voir un arc-en-ciel', texte: 'De la pluie devant soi, le Soleil **dans le dos** et à moins de **42°** de hauteur.' },
  ],
  visualisations: [
    {
      widget: 'labo-3e',
      titre: 'Quelle lumière est décomposée ?',
      consigne: 'Compare les trois lampes, puis tourne le prisme avec la lampe blanche. Quelle couleur est toujours la plus déviée ?',
      props: { mode: 'prisme' },
    },
    {
      widget: 'labo-3e',
      titre: 'Pourquoi cette couleur ?',
      consigne: 'Avant de changer de lampe, annonce la couleur que tu vas voir. Cherche un objet qui paraît noir sous deux lampes différentes.',
      props: { mode: 'objet' },
    },
  ],
  exemples: [
    {
      titre: 'Reconnaître la nature d’une lumière',
      enonce: 'Trois lampes A, B et C éclairent tour à tour un prisme. Sur l’écran, on observe : pour A, une bande continue du rouge au violet ; pour B, une seule raie rouge ; pour C, une raie rouge, une raie verte et une raie bleue. Quelle est la nature de chaque lumière ?',
      etapes: [
        'La lumière de A est décomposée en un grand nombre de couleurs : elle est polychromatique. C’est une lumière blanche.',
        'La lumière de B ne donne qu’une couleur : elle est monochromatique, comme celle d’un laser.',
        'La lumière de C est séparée en trois couleurs : elle est polychromatique, même si elle ne contient pas toutes les couleurs.',
      ],
      conclusion: 'A et C sont **polychromatiques**, B est **monochromatique**.',
    },
    {
      titre: 'Prévoir la couleur d’un objet',
      enonce: 'Au théâtre du lycée, une actrice porte un boubou blanc, un foulard bleu et un collier rouge. Le projecteur envoie une lumière rouge. De quelle couleur le public voit-il chaque élément ?',
      etapes: [
        'La lumière du projecteur contient seulement du rouge.',
        'Le boubou blanc renvoie toutes les couleurs reçues : il renvoie le rouge.',
        'Le foulard bleu ne sait renvoyer que le bleu, absent de cette lumière : il absorbe le rouge.',
        'Le collier rouge renvoie le rouge.',
      ],
      conclusion: 'Le boubou et le collier paraissent **rouges** ; le foulard paraît **noir**.',
    },
    {
      titre: 'Trouver la hauteur d’un arc-en-ciel',
      enonce: 'Une averse passe à l’est de Kaolack en fin d’après-midi. Le Soleil, à l’ouest, est à 15° au-dessus de l’horizon. Dans quelle direction regarder et à quelle hauteur se trouve le sommet de l’arc ? Et si le Soleil était à 50° ?',
      etapes: [
        'L’arc se voit dos au Soleil : le Soleil est à l’ouest, on regarde vers l’est.',
        'La direction opposée au Soleil est à 15° au-dessous de l’horizon. L’arc rouge est à 42° de cette direction.',
        'Hauteur du sommet : 42 − 15 = 27, soit 27° au-dessus de l’horizon.',
        'Avec un Soleil à 50°, comme 50 > 42, le sommet serait au-dessous de l’horizon.',
      ],
      conclusion: 'On regarde vers l’**est**, le sommet de l’arc est à **27°** de hauteur. Avec un Soleil à 50°, on ne voit **pas** d’arc-en-ciel.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Comment s’appelle la bande colorée obtenue quand la lumière blanche a traversé un prisme ?',
      reponse: { type: 'texte', attendu: ['spectre', 'le spectre', 'un spectre', 'spectre de la lumière blanche', 'le spectre de la lumière blanche'] },
      corrige: ['C’est le **spectre** de la lumière blanche.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle couleur du spectre est la plus déviée par le prisme ?',
      reponse: { type: 'choix', options: ['le rouge', 'le jaune', 'le vert', 'le violet'], correct: 3 },
      corrige: ['Le **violet** est le plus dévié ; le rouge est le moins dévié.'],
    },
    {
      niveau: 1,
      enonce: 'La lumière d’un laser vert traverse un prisme. Que voit-on sur l’écran ?',
      reponse: { type: 'choix', options: ['un spectre complet', 'une tache verte', 'une tache blanche', 'une tache jaune et une tache bleue'], correct: 1 },
      corrige: ['La lumière d’un laser est monochromatique : elle est déviée, mais pas décomposée.', 'On voit **une tache verte**.'],
    },
    {
      niveau: 1,
      enonce: 'Une craie blanche est éclairée par une lampe bleue. De quelle couleur paraît-elle ?',
      reponse: { type: 'texte', attendu: ['bleu', 'bleue', 'elle paraît bleue'] },
      corrige: ['Un objet blanc renvoie toutes les couleurs qu’il reçoit. Il ne reçoit que du bleu : la craie paraît **bleue**.'],
    },
    {
      niveau: 2,
      enonce: 'Sur un écran, le rouge est dévié de 65° et le violet de 73°. Quel est l’angle, en degrés, entre les rayons rouge et violet qui sortent du prisme ?',
      reponse: { type: 'nombre', valeur: 8 },
      corrige: ['73 − 65 = 8.', 'Le spectre s’étale sur un angle de **8°**.'],
    },
    {
      niveau: 2,
      enonce: 'On place un filtre rouge entre une lampe blanche et un prisme. Que voit-on sur l’écran ?',
      reponse: { type: 'choix', options: ['le spectre complet, plus pâle', 'seulement la partie rouge du spectre', 'le spectre sans le rouge', 'rien'], correct: 1 },
      corrige: ['Le filtre rouge absorbe les autres couleurs avant le prisme.', 'Il ne reste que **la partie rouge** du spectre.'],
    },
    {
      niveau: 2,
      enonce: 'Le matin, le Soleil est à 25° au-dessus de l’horizon et il pleut au loin, à l’opposé du Soleil. À quelle hauteur, en degrés, se trouve le sommet de l’arc-en-ciel ? (On prendra 42° pour l’arc.)',
      reponse: { type: 'nombre', valeur: 17 },
      corrige: ['42 − 25 = 17.', 'Le sommet est à **17°** au-dessus de l’horizon.'],
    },
    {
      niveau: 2,
      enonce: 'Le maillot vert de l’équipe de Lamine paraît noir sous les projecteurs d’une fête. De quelle couleur peut être la lumière des projecteurs ?',
      reponse: { type: 'choix', options: ['blanche', 'verte', 'rouge', 'jaune (mélange de rouge et de vert)'], correct: 2 },
      corrige: ['Le maillot renvoie le vert. S’il paraît noir, c’est que la lumière ne contient pas de vert.', 'Parmi les choix, seule la lumière **rouge** convient.'],
    },
    {
      niveau: 2,
      enonce: 'Un disque de Newton fait 1 200 tours par minute. Combien de tours fait-il pendant les 0,05 s où l’œil garde une image ?',
      reponse: { type: 'nombre', valeur: 1 },
      corrige: ['1 200 ÷ 60 = 20 : le disque fait 20 tours par seconde.', '20 × 0,05 = 1.', 'Il fait **1 tour** complet : l’œil reçoit les sept couleurs ensemble et voit du blanc.'],
    },
    {
      niveau: 3,
      enonce: 'Le drapeau du Sénégal est éclairé par une lumière verte. Décris ce que l’on voit, bande par bande, et explique.',
      reponse: { type: 'libre' },
      indice: 'Le jaune renvoie à la fois du rouge et du vert.',
      corrige: ['La bande verte renvoie le vert : elle paraît verte, et l’étoile aussi.', 'La bande jaune renvoie le rouge et le vert. Elle ne reçoit que du vert : elle paraît verte.', 'La bande rouge absorbe le vert : elle paraît noire.', 'On voit donc deux bandes vertes, où l’étoile se distingue à peine, et une bande noire.'],
    },
    {
      niveau: 3,
      enonce: 'Une conductrice roule de nuit entre Thiès et Mbour. Elle aperçoit de loin un piéton en boubou clair, mais presque trop tard un cycliste en vêtements noirs. Explique la différence, puis propose deux précautions au cycliste.',
      reponse: { type: 'libre' },
      corrige: ['Le vêtement clair renvoie une grande partie de la lumière des phares vers la conductrice.', 'Le vêtement noir absorbe presque toute cette lumière : très peu revient vers elle.', 'Le cycliste peut porter un gilet ou un vêtement clair avec des bandes réfléchissantes, et équiper son vélo de lampes et de catadioptres.'],
    },
    {
      niveau: 3,
      enonce: 'Un élève affirme : « Le verre du prisme est coloré, c’est lui qui teinte la lumière. » Propose une expérience qui montre qu’il se trompe, et indique le résultat attendu.',
      reponse: { type: 'libre' },
      indice: 'Que se passe-t-il si une seule couleur traverse un prisme ?',
      corrige: ['On isole la lumière verte du spectre avec une fente et on lui fait traverser un second prisme.', 'Si le verre colorait la lumière, d’autres couleurs apparaîtraient. Or la lumière reste verte : elle est seulement déviée.', 'On peut aussi recomposer la lumière blanche avec un disque de Newton : les couleurs réunies redonnent du blanc. Elles étaient donc dans la lumière, pas dans le verre.'],
    },
  ],
  questions: [
    { question: 'Pourquoi la lumière blanche est-elle décomposée par un prisme et pas par une vitre ?', reponse: 'Les deux faces d’une vitre sont parallèles : la seconde réfraction annule la première, et toutes les couleurs ressortent dans la même direction. Dans un prisme, les faces sont inclinées : les deux déviations s’ajoutent et diffèrent selon la couleur.' },
    { question: 'Pourquoi dit-on que le noir n’est pas une couleur de la lumière ?', reponse: 'Un objet noir n’envoie presque aucune lumière vers l’œil : le noir correspond à une absence de lumière, pas à une lumière.' },
    { question: 'Pourquoi un arc-en-ciel est-il rare à midi au Sénégal ?', reponse: 'À midi, le Soleil est très haut, bien au-dessus de 42° : l’arc serait sous l’horizon.' },
    { question: 'Pourquoi conseille-t-on des vêtements clairs pour travailler au soleil ?', reponse: 'Ils renvoient une grande partie de la lumière reçue ; un vêtement sombre l’absorbe et s’échauffe davantage.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Des couleurs séparées, puis réunies',
    objectif: 'Obtenir le spectre de la lumière blanche, comparer avec une lumière simple et reconstituer du blanc.',
    consignes: [
      'Ouvre l’atelier « L’arc-en-ciel dans le verre » (partie Simulation 3D et TP) en mode guidé.',
      'Tourne le prisme jusqu’à voir les sept couleurs et mesure la déviation du rouge, du jaune et du violet.',
      'Remplace la lampe blanche par le laser, puis par la lampe à sodium.',
      'Au poste « Disque de Newton », cherche la vitesse à partir de laquelle on voit du blanc.',
    ],
    questions: [
      { question: 'Quelle différence observes-tu entre la lampe blanche et le laser ?', reponse: 'La lampe blanche donne un spectre de sept couleurs, le laser une seule tache rouge : sa lumière est monochromatique.' },
      { question: 'Pourquoi le disque qui tourne vite paraît-il blanc ?', reponse: 'L’œil garde chaque image pendant un court instant : il reçoit les sept couleurs presque en même temps, comme dans la lumière blanche.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : dispersion de la lumière par un prisme',
    duree: '55 min',
    objectifs: ['Réaliser le spectre de la lumière blanche.', 'Mesurer et comparer la déviation de plusieurs couleurs.'],
    prerequis: ['Réfraction de la lumière (4e, P8).', 'Déviation et spectre (cours, parties 1 et 2).'],
    problematique: 'Les couleurs qui sortent d’un prisme viennent-elles du verre ou de la lumière ?',
    hypotheses: ['Le verre du prisme colore la lumière.', 'La lumière blanche est un mélange de couleurs que le prisme sépare.'],
    materiel: {
      virtuel: ['Atelier « L’arc-en-ciel dans le verre » : lampe à fente, laser, lampe à sodium, prisme sur plateau gradué, filtres, écran, disque de Newton.'],
      reel: ['Une lampe de poche et un carton percé d’une fente', 'Un prisme, ou un verre transparent rempli d’eau', 'Une feuille blanche', 'Un filtre coloré (emballage de bonbon transparent)'],
    },
    securite: ['Ne jamais regarder le Soleil, ni le faisceau d’un laser.', 'Éloigner l’eau des prises et des lampes branchées.', 'Manipuler le prisme et le verre avec soin : le verre brisé coupe.'],
    protocole: [
      'Dans une pièce sombre, éclairer la fente et diriger le faisceau de lumière blanche sur une face du prisme.',
      'Tourner lentement le prisme jusqu’à observer une bande colorée sur l’écran ; noter l’ordre des couleurs.',
      'Sans changer l’incidence, mesurer la déviation du rouge, du jaune et du violet.',
      'Placer un filtre coloré, puis remplacer la lampe par un laser ; noter ce qui change.',
    ],
    tableau: {
      titre: 'Ce que montre l’écran (incidence de 62°)',
      colonnes: [{ nom: 'Lumière utilisée' }, { nom: 'Couleurs observées' }, { nom: 'Déviation du rouge (°)' }, { nom: 'Déviation du violet (°)' }],
      lignes: [
        ['Lampe blanche', '', '', ''],
        ['Lampe blanche et filtre rouge', '', '', ''],
        ['Laser rouge', '', '', ''],
      ],
      attendu: ['Lampe blanche : sept couleurs ; rouge dévié d’environ 65° et violet d’environ 73°.', 'Filtre rouge : seulement le rouge. Laser : une seule tache rouge, pas de violet.'],
    },
    observations: ['Note la couleur la moins déviée et la plus déviée.', 'Indique si le passage d’une couleur à l’autre est net ou progressif.'],
    questions: [
      { question: 'Le laser traverse le même prisme que la lampe blanche. Qu’en déduis-tu sur le rôle du verre ?', reponse: 'Le verre n’ajoute pas de couleur, sinon la lumière du laser ressortirait avec plusieurs couleurs.' },
      { question: 'Quelle hypothèse est vérifiée ?', reponse: 'La seconde : la lumière blanche est un mélange de couleurs que le prisme sépare, car il ne les dévie pas toutes autant.' },
    ],
    conclusion: 'La lumière blanche est polychromatique : le prisme la décompose en un spectre continu, du rouge, le moins dévié, au violet, le plus dévié. Une lumière monochromatique est déviée sans être décomposée.',
    criteres: ['Spectre complet obtenu et couleurs citées dans l’ordre.', 'Déviations mesurées à la même incidence, avec leur unité.', 'Conclusion appuyée sur la comparaison avec le laser.'],
    sources: sourcesAtelier('Dispersion de la lumière blanche', 'L’arc-en-ciel dans le verre', 'dispersion-lumiere'),
  },
  quiz: [
    { question: 'La dispersion de la lumière blanche donne…', options: ['une ombre', 'un spectre', 'une image renversée', 'un laser'], correct: 1, explication: 'La bande colorée obtenue est le spectre de la lumière blanche.' },
    { question: 'Dans le spectre, on trouve dans l’ordre…', options: ['rouge, vert, orange, bleu', 'rouge, orange, jaune, vert, bleu, indigo, violet', 'violet, rouge, jaune, bleu', 'bleu, blanc, rouge'], correct: 1, explication: 'Du moins dévié (rouge) au plus dévié (violet).' },
    { question: 'Une lumière monochromatique…', options: ['est toujours rouge', 'n’est pas décomposée par un prisme', 'n’est pas déviée par un prisme', 'est blanche'], correct: 1, explication: 'Elle est déviée, mais elle ne contient qu’une seule couleur.' },
    { question: 'Une tomate mûre éclairée en lumière verte paraît…', options: ['rouge', 'verte', 'jaune', 'noire'], correct: 3, explication: 'Elle absorbe le vert et n’a pas de rouge à renvoyer.' },
    { question: 'Pour voir un arc-en-ciel, il faut avoir le Soleil…', options: ['en face', 'dans le dos et assez bas', 'juste au-dessus de la tête', 'caché par les nuages'], correct: 1, explication: 'L’arc apparaît du côté opposé au Soleil, si celui-ci est à moins de 42° de hauteur.' },
  ],
  references: references('Dispersion de la lumière blanche'),
};

export default P2;
