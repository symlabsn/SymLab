// Physique-chimie 3e, C4 : Les hydrocarbures. Contenu original SymLab ; notions vérifiées dans le fascicule ADEM 3e,
// sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const C4 = {
  ref: 'pc-3e:C4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître un hydrocarbure et citer trois familles : alcanes, alcènes, alcynes.',
    'Trouver la formule brute d’un hydrocarbure à partir de sa famille et de sa masse molaire ou de sa densité.',
    'Écrire l’équation-bilan de la combustion complète d’un hydrocarbure et l’utiliser dans un calcul.',
    'Distinguer combustion complète et combustion incomplète, et connaître les dangers du gaz et du monoxyde de carbone.',
  ],
  prerequis: ['Atomes, molécules, équation-bilan (4e, C2 et C5).', 'Masse molaire, volume molaire, densité d’un gaz (4e, C3).', 'Combustion du carbone (4e, C6).'],
  cours: [
    {
      titre: '1. Qu’est-ce qu’un hydrocarbure ?',
      texte: `Le gaz de la cuisine, l’essence de la moto, le gazole du car rapide, la bougie, le goudron de la route : tous contiennent des **hydrocarbures**.

Un hydrocarbure est un corps dont la molécule ne contient que du **carbone** C et de l’**hydrogène** H.

| Formule | Atomes | Hydrocarbure ? |
|---|---|---|
| CH₄ | carbone, hydrogène | oui |
| C₄H₁₀ | carbone, hydrogène | oui |
| CO₂ | carbone, oxygène | non |
| C₂H₆O | carbone, hydrogène, oxygène | non |

**D’où viennent-ils ?** Du **pétrole** et du **gaz naturel**, formés en des millions d’années à partir de restes d’êtres vivants enfouis dans les sédiments. Le Sénégal exploite du pétrole et du gaz au large de ses côtes, par exemple à Sangomar et, avec la Mauritanie, à Grand Tortue Ahmeyim.

Le **biogaz**, obtenu avec de la bouse, des épluchures et de l’eau dans une cuve fermée, contient surtout du méthane CH₄.`,
    },
    {
      titre: '2. Le carbone et ses quatre liaisons',
      texte: `Dans une molécule, chaque atome de carbone a toujours **quatre liaisons** ; chaque atome d’hydrogène n’en a qu’**une**.

Deux atomes de carbone peuvent être liés de trois façons :

| Liaison | Écriture | Famille |
|---|---|---|
| simple | C–C | alcanes |
| double | C=C | alcènes |
| triple | C≡C | alcynes |

**Trois façons d’écrire une molécule**, pour le propane :
- la **formule brute** compte les atomes : C₃H₈ ;
- la **formule semi-développée** montre l’enchaînement des carbones : CH₃–CH₂–CH₃ ;
- la **formule développée** montre toutes les liaisons.

**Dans l’espace**, le méthane CH₄ n’est pas plat : ses quatre hydrogènes sont aux sommets d’un tétraèdre, avec le carbone au centre.

**Isomères.** Avec 4 carbones et 10 hydrogènes, on peut construire deux molécules : le **butane** CH₃–CH₂–CH₂–CH₃ et l’**isobutane** CH₃–CH(CH₃)–CH₃. Elles ont la même formule brute, mais pas le même enchaînement.`,
    },
    {
      titre: '3. Trois familles d’hydrocarbures',
      texte: `On note n le nombre d’atomes de carbone.

| Famille | Formule générale | n = 2 | n = 3 | n = 4 |
|---|---|---|---|---|
| **Alcanes** | CₙH₂ₙ₊₂ | éthane C₂H₆ | propane C₃H₈ | butane C₄H₁₀ |
| **Alcènes** | CₙH₂ₙ | éthylène C₂H₄ | propène C₃H₆ | butène C₄H₈ |
| **Alcynes** | CₙH₂ₙ₋₂ | acétylène C₂H₂ | propyne C₃H₄ | butyne C₄H₆ |

Le premier alcane est le **méthane** CH₄ (n = 1). Il n’y a ni alcène ni alcyne à un seul carbone : il faut deux carbones pour former une liaison double ou triple.

**Comprendre les formules.** Chaque liaison ajoutée entre deux carbones prend la place de deux hydrogènes. À nombre de carbones égal, un alcène a donc 2 H de moins que l’alcane, et un alcyne 4 H de moins.

**Le nom.** Le début du nom indique le nombre de carbones (méth- 1, éth- 2, prop- 3, but- 4, pent- 5, hex- 6), la fin indique la famille (-ane, -ène, -yne). L’éthylène s’appelle aussi éthène ; l’acétylène s’appelle aussi éthyne.

**Le reconnaître.** Pour C₅H₁₀ : 2 × 5 = 10, c’est la formule d’un alcène. Pour C₆H₁₄ : 2 × 6 + 2 = 14, c’est un alcane.`,
    },
    {
      titre: '4. Masse molaire, densité et état physique',
      texte: `**Masse molaire d’un alcane.** Avec M(C) = 12 g/mol et M(H) = 1 g/mol :

$$M = 12n + (2n + 2) = 14n + 2$$

Pour un alcène, M = 14n ; pour un alcyne, M = 14n − 2.

**Trouver n.** Un alcane a pour masse molaire 58 g/mol. On résout 14n + 2 = 58, donc 14n = 56 et n = 4 : c’est un butane, C₄H₁₀.

**Densité d’un gaz par rapport à l’air** : $d = M ÷ 29$.

| Gaz | M (g/mol) | d | Dans l’air |
|---|---|---|---|
| méthane | 16 | 0,55 | monte |
| éthylène | 28 | 0,97 | se mélange, monte un peu |
| propane | 44 | 1,52 | descend |
| butane | 58 | 2 | descend, reste au sol |

**État physique.** À la température d’une salle, les hydrocarbures qui ont de 1 à 4 carbones sont des **gaz**. À partir de 5 carbones ce sont des **liquides**, comme l’essence ; les très longues chaînes forment des **solides**, comme la paraffine des bougies.

Dans une bouteille de cuisine, le butane est **liquide** : on l’a comprimé. Il redevient gazeux à la sortie du robinet.`,
    },
    {
      titre: '5. La combustion complète',
      texte: `Quand il y a **assez de dioxygène**, un hydrocarbure brûle avec une flamme **bleue** très chaude. Il se forme seulement du **dioxyde de carbone** et de l’**eau**.

**Montrer les produits.** On place un entonnoir retourné au-dessus de la flamme d’un bec ou d’un briquet, et on aspire les gaz :
- le **sulfate de cuivre anhydre**, blanc, devient **bleu** : il y a de l’eau. On voit aussi de la buée sur un verre froid ;
- l’**eau de chaux se trouble** : il y a du dioxyde de carbone.

**Équilibrer une combustion** : d’abord C, puis H, enfin O.

| Hydrocarbure | Équation-bilan |
|---|---|
| méthane | CH₄ + 2 O₂ → CO₂ + 2 H₂O |
| propane | C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O |
| butane | 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O |
| éthylène | C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O |
| acétylène | 2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O |

**À quoi cela sert.** La combustion des hydrocarbures libère beaucoup de chaleur : elle fait cuire les repas, tourner les moteurs et les centrales électriques. Dans le **chalumeau** du soudeur, l’acétylène brûle dans le dioxygène pur : la flamme dépasse 3 000 °C et fait fondre l’acier.`,
    },
    {
      titre: '6. Calculer avec l’équation',
      texte: `**Exemple.** On brûle complètement 11,6 g de butane (M = 58 g/mol).
- Butane : n vaut 11,6 ÷ 58 = 0,2 mol.
- L’équation 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O donne 4 moles de CO₂ et 5 moles d’eau pour une mole de butane.
- CO₂ : 4 × 0,2 = 0,8 mol, soit 0,8 × 24 = 19,2 L à la température de la salle.
- Eau : 5 × 0,2 = 1 mol, soit 18 g.
- Dioxygène : 6,5 × 0,2 = 1,3 mol, soit 1,3 × 24 = 31,2 L.

**Et le volume d’air ?** L’air contient environ un cinquième de dioxygène. Il faut donc **cinq fois plus d’air** que de dioxygène : 5 × 31,2 = 156 L d’air pour brûler ces 11,6 g de butane.

**Entre gaz, on compte en volumes.** Des gaz pris dans les mêmes conditions ont le même volume molaire : 1 L de méthane demande 2 L de dioxygène, donc 10 L d’air.`,
    },
    {
      titre: '7. Combustion incomplète et dangers',
      texte: `Quand l’**air manque**, la combustion est **incomplète** : la flamme est **jaune**, elle fume et noircit la marmite. En plus de l’eau et du dioxyde de carbone, il se forme :
- du **carbone** C, ou **suie**, qui donne la fumée noire ;
- du **monoxyde de carbone** CO.

**Le monoxyde de carbone tue.** Il n’a ni couleur, ni odeur. Il se fixe sur l’hémoglobine du sang à la place du dioxygène. Maux de tête, vertiges, nausées, puis perte de connaissance : la personne peut mourir en dormant. Chaque année, pendant la saison fraîche, des familles s’intoxiquent avec un fourneau à charbon laissé allumé dans une chambre fermée.
- On n’allume jamais un fourneau, un brasero ou un groupe électrogène dans une pièce où l’on dort.
- Si une personne a un malaise : on ouvre, on la sort, on appelle les secours (pompiers : 18).

**Une fuite de gaz peut exploser.** Le butane, deux fois plus dense que l’air, s’amasse **au ras du sol**. Entre environ 1,8 % et 8,4 % de butane dans l’air, une étincelle suffit. En cas d’odeur de gaz :
- pas de flamme, pas d’interrupteur, pas de téléphone dans la pièce ;
- fermer le robinet de la bouteille ;
- ouvrir la porte et la fenêtre ;
- sortir et prévenir un adulte ;
- chercher la fuite avec de l’**eau savonneuse**, jamais avec une allumette.

Une bouteille reste debout, dans un endroit aéré ; le tuyau souple se change avant la date inscrite dessus.

**Le climat.** Brûler du pétrole, du gaz et du charbon rejette du dioxyde de carbone. Sa quantité augmente dans l’air et réchauffe le climat.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour équilibrer une combustion complète** :
- écrire les réactifs (hydrocarbure et O₂) et les produits (CO₂ et H₂O) ;
- mettre devant CO₂ le nombre d’atomes de carbone ;
- mettre devant H₂O la moitié du nombre d’atomes d’hydrogène ;
- compter les atomes d’oxygène à droite et diviser par 2 pour trouver O₂ ;
- si ce nombre n’est pas entier, multiplier toute l’équation par 2.

**Méthode pour trouver une formule** : choisir la formule générale de la famille, écrire M en fonction de n, résoudre l’équation, puis remplacer n.

**Erreurs fréquentes** :
- oublier que l’hydrogène n’a qu’une liaison et écrire C–H–C ;
- confondre « alcane », « alcène » et « alcyne » : regarde la fin du nom et la liaison entre les carbones ;
- écrire H₂ au lieu de H₂O dans les produits d’une combustion ;
- confondre CO₂, qui trouble l’eau de chaux, et CO, qui est très toxique ;
- oublier de multiplier par 5 pour passer du dioxygène à l’air ;
- croire que le gaz de cuisine monte toujours : le butane descend.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Hydrocarbure', texte: 'Corps dont la molécule ne contient que des atomes de carbone et d’hydrogène. Chaque carbone a quatre liaisons, chaque hydrogène une seule.' },
    { type: 'formule', titre: 'Trois familles', texte: 'Alcanes CₙH₂ₙ₊₂ (liaisons simples), alcènes CₙH₂ₙ (une liaison double), alcynes CₙH₂ₙ₋₂ (une liaison triple).' },
    { type: 'propriete', titre: 'Combustion complète', texte: 'Hydrocarbure + dioxygène → dioxyde de carbone + eau. Flamme bleue. Exemple : CH₄ + 2 O₂ → CO₂ + 2 H₂O.' },
    { type: 'propriete', titre: 'Combustion incomplète', texte: 'Si l’air manque, il se forme aussi de la suie (carbone) et du monoxyde de carbone CO, un gaz toxique sans odeur ni couleur.' },
    { type: 'methode', titre: 'Odeur de gaz', texte: 'Pas d’étincelle, je ferme le robinet, j’ouvre porte et fenêtre, je sors et je préviens. La fuite se cherche avec de l’eau savonneuse.' },
  ],
  visualisations: [
    { widget: 'labo-3e', titre: 'Construire une chaîne carbonée', consigne: 'Change le nombre de carbones et la liaison : compte les hydrogènes et vérifie la formule générale.', props: { mode: 'chaine' } },
    { widget: 'labo-3e', titre: 'Assez d’air ?', consigne: 'Choisis un gaz et change le volume d’air. À partir de quel volume la combustion est-elle complète ?', props: { mode: 'flamme' } },
  ],
  exemples: [
    {
      titre: 'Identifier un alcane',
      enonce: 'Un alcane gazeux a pour densité 1,52 par rapport à l’air. Quelle est sa formule brute ?',
      etapes: ['Masse molaire : M = 29 × d, et 29 × 1,52 vaut environ 44 g/mol.', 'Pour un alcane, M = 14n + 2.', '14n + 2 = 44, donc 14n = 42 et n = 3.'],
      reponse: 'C’est le propane, C₃H₈.',
    },
    {
      titre: 'Équilibrer une combustion',
      enonce: 'Écris l’équation-bilan de la combustion complète du propyne C₃H₄.',
      etapes: ['Produits : CO₂ et H₂O.', '3 atomes de carbone : 3 CO₂. 4 atomes d’hydrogène : 2 H₂O.', 'Oxygène à droite : 3 × 2 + 2 = 8 atomes, soit 4 molécules O₂.'],
      reponse: 'C₃H₄ + 4 O₂ → 3 CO₂ + 2 H₂O.',
    },
    {
      titre: 'L’air du chalumeau',
      enonce: 'On brûle complètement 48 L d’acétylène C₂H₂ dans l’air. Quel volume d’air faut-il ?',
      etapes: ['Équation : 2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O.', '2 volumes d’acétylène demandent 5 volumes de dioxygène : 48 × 5 ÷ 2 = 120 L de O₂.', 'L’air contient un cinquième de dioxygène : 5 × 120 = 600 L.'],
      reponse: 'Il faut 600 L d’air.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Quels éléments chimiques contient un hydrocarbure ?', reponse: { type: 'choix', options: ['carbone et oxygène', 'hydrogène et oxygène', 'carbone et hydrogène', 'carbone, hydrogène et azote'], correct: 2 }, corrige: ['Un hydrocarbure ne contient que du carbone et de l’hydrogène.'] },
    { niveau: 1, enonce: 'À quelle famille appartient C₃H₆ ?', reponse: { type: 'choix', options: ['les alcanes', 'les alcènes', 'les alcynes'], correct: 1 }, corrige: ['2 × 3 = 6 : la formule est du type CₙH₂ₙ, c’est celle d’un alcène.'] },
    { niveau: 1, enonce: 'Combien d’atomes d’hydrogène contient la molécule d’hexane, alcane à 6 atomes de carbone ?', reponse: { type: 'nombre', valeur: 14 }, corrige: ['Alcane : 2n + 2, et 2 × 6 + 2 = 14.'] },
    { niveau: 1, enonce: 'Quel gaz très toxique peut se former quand un fourneau à charbon brûle dans une chambre fermée ? Donne son nom ou sa formule.', reponse: { type: 'texte', attendu: ['monoxyde de carbone', 'le monoxyde de carbone', 'CO'] }, corrige: ['C’est le monoxyde de carbone CO : il n’a ni odeur ni couleur.'] },
    { niveau: 2, enonce: 'Un alcène a pour masse molaire 42 g/mol. Combien d’atomes de carbone contient sa molécule ?', reponse: { type: 'nombre', valeur: 3 }, indice: 'Pour un alcène, M = 14n.', corrige: ['14n = 42, donc n = 3 : c’est le propène C₃H₆.'] },
    { niveau: 2, enonce: 'Équilibre l’équation : C₂H₄ + a O₂ → 2 CO₂ + 2 H₂O. Quelle est la valeur de a ?', reponse: { type: 'nombre', valeur: 3 }, corrige: ['À droite : 2 × 2 + 2 = 6 atomes d’oxygène, donc 3 molécules O₂.'] },
    { niveau: 2, enonce: 'Calcule la masse molaire du butane C₄H₁₀, en g/mol. M(C) = 12 g/mol, M(H) = 1 g/mol.', reponse: { type: 'nombre', valeur: 58 }, corrige: ['4 × 12 + 10 × 1 = 58 g/mol.'] },
    { niveau: 2, enonce: 'On brûle complètement 3,2 g de méthane (M = 16 g/mol) : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Quelle masse d’eau se forme, en g (M = 18 g/mol) ?', reponse: { type: 'nombre', valeur: 7.2 }, corrige: ['Méthane : 3,2 ÷ 16 = 0,2 mol.', 'Eau : 2 × 0,2 = 0,4 mol, soit 0,4 × 18 = 7,2 g.'] },
    { niveau: 2, enonce: 'On sent une odeur de gaz en entrant dans la cuisine la nuit. Quel est le premier geste à éviter ?', reponse: { type: 'choix', options: ['fermer le robinet de la bouteille', 'allumer la lumière', 'ouvrir la porte'], correct: 1 }, corrige: ['L’étincelle de l’interrupteur peut enflammer le mélange d’air et de gaz.'] },
    { niveau: 3, enonce: 'On brûle complètement 12 L de propane : C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Quel volume d’air faut-il, en L ? L’air contient un cinquième de dioxygène.', reponse: { type: 'nombre', valeur: 300 }, corrige: ['Dioxygène : 5 × 12 = 60 L.', 'Air : 5 × 60 = 300 L.'] },
    { niveau: 3, enonce: 'La combustion complète d’une masse m de butane (M = 58 g/mol) produit 1,6 mol de dioxyde de carbone : 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O. Calcule m, en g.', reponse: { type: 'nombre', valeur: 23.2 }, indice: 'Une mole de butane donne 4 moles de CO₂.', corrige: ['Butane : 1,6 ÷ 4 = 0,4 mol.', 'm vaut 0,4 × 58 = 23,2 g.'] },
    { niveau: 3, enonce: 'Dans une chambre, une famille allume un fourneau à charbon pour se réchauffer et ferme tout. Au réveil, tout le monde a mal à la tête et une personne s’est évanouie. Nomme le responsable, explique comment il s’est formé, dis quoi faire tout de suite et comment éviter cet accident.', reponse: { type: 'libre' }, corrige: ['Le responsable est le monoxyde de carbone CO, sans odeur ni couleur.', 'Dans la chambre fermée, le dioxygène s’épuise : la combustion du charbon devient incomplète et donne du CO.', 'On ouvre porte et fenêtre, on sort toutes les personnes à l’air libre et on appelle les secours.', 'On n’allume jamais de fourneau dans une pièce où l’on dort ; on cuisine dehors ou dans une pièce bien aérée.'] },
  ],
  questions: [
    { question: 'Pourquoi n’existe-t-il pas d’alcène à un seul atome de carbone ?', reponse: 'Un alcène a une double liaison entre deux atomes de carbone : il en faut donc au moins deux.' },
    { question: 'Comment montrer que la flamme d’un briquet produit de l’eau et du dioxyde de carbone ?', reponse: 'On fait passer les gaz sur du sulfate de cuivre anhydre, qui bleuit (eau), puis dans de l’eau de chaux, qui se trouble (dioxyde de carbone).' },
    { question: 'Pourquoi une flamme jaune noircit-elle la marmite ?', reponse: 'Le gaz ne reçoit pas assez d’air : une partie du carbone ne brûle pas et se dépose, c’est la suie.' },
    { question: 'Pourquoi le butane est-il plus dangereux dans une cuisine en sous-sol qu’un gaz léger ?', reponse: 'Il est deux fois plus dense que l’air : il descend, s’amasse au sol et ne s’échappe pas par les ouvertures hautes.' },
  ],
  activite: {
    type: 'tp',
    titre: 'TP : du méthane au gaz de la cuisine',
    objectif: 'Construire des hydrocarbures, brûler un gaz avec plus ou moins d’air et réagir à une fuite.',
    consignes: ['Dans l’atelier 3D, construis le méthane, le butane puis l’isobutane.', 'Passe à une liaison double, puis triple, et compte les hydrogènes.', 'Brûle du propane en diminuant l’air : surveille la flamme, l’entonnoir et le détecteur.', 'Laisse fuir le butane 20 minutes, puis rends la cuisine sûre.'],
    questions: [
      { question: 'Quel volume d’air faut-il par minute pour brûler complètement 0,24 L de propane par minute ?', reponse: '5 × 0,24 = 1,2 L de dioxygène, donc 5 × 1,2 = 6 L d’air.' },
      { question: 'Pourquoi la fenêtre seule évacue-t-elle mal le butane ?', reponse: 'Le butane reste au ras du sol, sous la fenêtre. Il faut ouvrir la porte, qui descend jusqu’au sol.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : les produits de la combustion du butane',
    duree: '1 h',
    objectifs: ['Montrer que la combustion du butane donne de l’eau et du dioxyde de carbone.', 'Distinguer une combustion complète et une combustion incomplète.', 'Écrire l’équation-bilan.'],
    prerequis: ['Tests de l’eau et du dioxyde de carbone.', 'Équilibrer une équation-bilan.'],
    problematique: 'Que devient le butane quand il brûle ?',
    hypotheses: ['Il disparaît sans rien donner.', 'Il se transforme en d’autres corps, gazeux.'],
    materiel: {
      virtuel: ['Bec à gaz à virole', 'Entonnoir, sulfate de cuivre anhydre et eau de chaux', 'Détecteur de monoxyde de carbone', 'Boîte de modèles moléculaires'],
      reel: ['Briquet ou bec à gaz, tenu par le professeur', 'Bocal en verre sec et froid', 'Eau de chaux filtrée', 'Sulfate de cuivre anhydre', 'Soucoupe en porcelaine', 'Boules et bâtonnets pour les modèles'],
    },
    securite: ['Le professeur tient la flamme ; cheveux attachés, pas de tissu flottant.', 'Aucune bouteille de gaz ni flacon d’alcool à côté de la flamme.', 'Salle aérée.', 'Le bocal peut devenir chaud : gant ou chiffon sec.'],
    protocole: [
      'Tiens le bocal sec et froid, retourné, au-dessus de la petite flamme pendant 15 secondes : observe la buée.',
      'Dépose un peu de sulfate de cuivre anhydre sur la buée et note sa couleur.',
      'Recommence avec un autre bocal, verse un peu d’eau de chaux, bouche et agite.',
      'Passe la soucoupe dans la partie jaune de la flamme pendant 3 secondes : observe le dépôt.',
      'Construis les modèles du butane, du dioxygène, de l’eau et du dioxyde de carbone, puis équilibre l’équation avec les boules.',
    ],
    tableau: {
      titre: 'Produits de la combustion',
      colonnes: [{ nom: 'Test' }, { nom: 'Observation' }, { nom: 'Corps mis en évidence' }],
      lignes: [['Bocal froid', '', ''], ['Sulfate de cuivre anhydre', '', ''], ['Eau de chaux', '', ''], ['Soucoupe dans la flamme jaune', '', '']],
      attendu: ['Buée : de l’eau.', 'La poudre blanche devient bleue : eau.', 'L’eau de chaux se trouble : dioxyde de carbone.', 'Dépôt noir : carbone, signe d’une combustion incomplète.'],
    },
    observations: ['De quelle couleur est la flamme quand l’air arrive bien ?', 'Où la flamme laisse-t-elle un dépôt noir ?'],
    questions: [
      { question: 'Nomme les deux produits de la combustion complète.', reponse: 'Le dioxyde de carbone et l’eau.' },
      { question: 'Équilibre : C₄H₁₀ + O₂ → CO₂ + H₂O.', reponse: '2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.' },
      { question: 'Quel gaz dangereux ne vois-tu pas dans cette expérience ?', reponse: 'Le monoxyde de carbone : il n’a ni couleur ni odeur, seul un détecteur le signale.' },
    ],
    conclusion: 'La combustion complète du butane donne du dioxyde de carbone et de l’eau. Si l’air manque, elle donne aussi du carbone et du monoxyde de carbone.',
    criteres: ['Bocal sec et froid au départ.', 'Chaque test est relié au corps qu’il met en évidence.', 'Équation équilibrée en C, H et O.', 'Règles de sécurité respectées.'],
    sources: sourcesAtelier('Les hydrocarbures', 'Du méthane au gaz de la cuisine', 'hydrocarbures'),
  },
  quiz: [
    { question: 'Quelle est la formule générale des alcanes ?', options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'], correct: 1, explication: 'Méthane CH₄, éthane C₂H₆, propane C₃H₈ : H vaut 2n + 2.' },
    { question: 'Combien de liaisons a un atome de carbone dans une molécule ?', options: ['une', 'deux', 'trois', 'quatre'], correct: 3, explication: 'Le carbone a toujours quatre liaisons, l’hydrogène une seule.' },
    { question: 'Quels corps donne la combustion complète d’un hydrocarbure ?', options: ['du carbone et de l’eau', 'du dioxyde de carbone et de l’eau', 'du monoxyde de carbone et du dihydrogène', 'du dioxygène et de l’eau'], correct: 1, explication: 'Le carbone donne CO₂, l’hydrogène donne H₂O.' },
    { question: 'Une flamme jaune qui fume indique…', options: ['une combustion complète', 'une combustion incomplète', 'un gaz trop froid', 'un gaz sans carbone'], correct: 1, explication: 'L’air manque : il se forme de la suie et du monoxyde de carbone.' },
    { question: 'Comment cherche-t-on une fuite sur un tuyau de gaz ?', options: ['avec une allumette', 'avec de l’eau savonneuse', 'en le chauffant', 'en écoutant dans le noir'], correct: 1, explication: 'Le gaz fait des bulles dans l’eau savonneuse. Une flamme provoquerait une explosion.' },
  ],
  references: references('Les hydrocarbures'),
};

export default C4;
