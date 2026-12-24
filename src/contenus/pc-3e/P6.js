// Physique-chimie 3e, P6 : Résistance électrique (résistance, ohmmètre, loi d'Ohm,
// associations, diviseur de tension, sécurité). Contenu original SymLab ; notions vérifiées dans le
// fascicule ADEM 3e, sans en reprendre les textes ni les exercices. Expérience de référence du laboratoire virtuel :
// src/lab-engine/experiences/loi-ohm-3e.ts (modèle docs/lab/modeles/circuit-electrique.md).
import { REDACTION, SANS_SIMULATION, references, sourcesFiche } from './commun.js';

const P6 = {
  ref: 'pc-3e:P6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Définir la résistance électrique d’un dipôle et utiliser son unité, l’ohm (Ω), et ses multiples.',
    'Mesurer une résistance avec un ohmmètre et lire le code des couleurs d’un conducteur ohmique.',
    'Citer les facteurs dont dépend la résistance d’un fil : longueur, section, matière.',
    'Tracer et exploiter la caractéristique U = f(I) d’un conducteur ohmique ; énoncer et appliquer la loi d’Ohm.',
    'Calculer la résistance équivalente de conducteurs ohmiques associés en série ou en dérivation.',
    'Expliquer pourquoi le corps mouillé est plus exposé au danger électrique et appliquer les règles de sécurité.',
  ],
  prerequis: [
    'Circuits en série et en dérivation ; mesure d’une intensité à l’ampèremètre et d’une tension au voltmètre (4e, chapitre P5).',
    'Proportionnalité, coefficient directeur d’une droite, conversions d’unités.',
  ],
  cours: [
    {
      titre: '1. La résistance électrique',
      texte: `La plaque d’un réchaud électrique devient rouge, mais le cordon qui l’alimente reste froid : le même courant les traverse, et pourtant ils se comportent très différemment.

**Expérience.** Monte en série un générateur, une lampe et un interrupteur, puis ajoute un **conducteur ohmique** (on dit aussi « résistor » ou « résistance ») dans la boucle : la lampe brille moins et l’ampèremètre indique une intensité plus faible. Le conducteur ohmique **s’oppose au passage du courant**.

**Définition.** La **résistance électrique** R d’un dipôle est la grandeur qui mesure cette opposition. Son unité est l’**ohm**, de symbole **Ω**.

| Multiple | Symbole | Valeur |
|---|---|---|
| kiloohm | kΩ | 1 000 Ω |
| mégaohm | MΩ | 1 000 000 Ω |

Plus la résistance est grande, plus l’intensité du courant est petite pour une même tension. Le symbole normalisé du conducteur ohmique est un **rectangle** traversé par le fil.`,
    },
    {
      titre: '2. Mesurer une résistance',
      texte: `On mesure une résistance avec un **ohmmètre** : c’est un multimètre dont le sélecteur est placé sur une position **Ω**. On branche le dipôle entre les douilles **V/Ω** et **COM**.

Le dipôle doit être **retiré du circuit**, ou au moins **hors tension** : l’ohmmètre fait passer son propre petit courant dans le dipôle ; un générateur branché fausserait la mesure (l’appareil affiche une erreur) et pourrait l’abîmer.

On commence par le **plus grand calibre**, puis on descend jusqu’au plus petit calibre qui convient. Un **« 1 » seul à gauche** de l’écran signifie que la résistance dépasse le calibre (ou que le circuit est ouvert).

**Le code des couleurs.** Sur un conducteur ohmique, la valeur est souvent indiquée par quatre anneaux : deux chiffres, le nombre de zéros, puis la tolérance (or : 5 %).

| noir | marron | rouge | orange | jaune | vert | bleu | violet | gris | blanc |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

**Exemple** : marron, noir, marron, or. On lit 1, 0, puis un zéro : **100 Ω, à 5 % près**.`,
    },
    {
      titre: '3. De quoi dépend la résistance d’un fil ?',
      texte: `Des mesures à l’ohmmètre sur des fils montrent que la résistance d’un fil :

- **augmente avec sa longueur** : elle est proportionnelle à la longueur (un fil deux fois plus long a une résistance deux fois plus grande) ;
- **diminue quand sa section augmente** : un fil deux fois plus épais (section double) a une résistance deux fois plus petite ;
- **dépend de la matière** : le cuivre conduit très bien, d’où son usage dans les câbles ; certains alliages (le nichrome, par exemple) ont une résistance bien plus grande et servent dans les appareils de chauffage.

| Fil de 1 m de long et 1 mm² de section | Résistance, ordre de grandeur |
|---|---|
| cuivre | 0,017 Ω |
| aluminium | 0,028 Ω |
| fer | 0,10 Ω |
| nichrome (alliage des réchauds) | 1,1 Ω |

**Exemple.** 60 m de ce fil de cuivre ont une résistance 60 fois plus grande : 60 × 0,017 = 1,02 Ω. Si la section double, elle est divisée par deux : 1,02 ÷ 2 = 0,51 Ω.

Les fils de connexion du laboratoire, courts et épais, ont une résistance très faible : on la néglige dans les calculs.`,
    },
    {
      titre: '4. La loi d’Ohm',
      texte: `On branche un conducteur ohmique aux bornes d’un générateur de tension réglable, avec un **ampèremètre en série** et un **voltmètre en dérivation** aux bornes du conducteur ohmique. Pour plusieurs tensions, on relève la tension U et l’intensité I.

Le quotient **U ÷ I reste constant** (aux erreurs de mesure près), et la **caractéristique U = f(I)** est une **droite qui passe par l’origine** : U et I sont **proportionnelles**. Le coefficient de proportionnalité est la résistance R du conducteur ohmique.

**Loi d’Ohm.** La tension aux bornes d’un conducteur ohmique est égale au produit de sa résistance par l’intensité du courant qui le traverse :

$$U = R \\times I$$

- $U$ : tension, en volts (V) ;
- $R$ : résistance, en ohms (Ω) ;
- $I$ : intensité, en **ampères** (A).

On en tire $I = \\dfrac{U}{R}$ et $R = \\dfrac{U}{I}$.

**Exemple.** 220 Ω traversés par 25 mA, c’est-à-dire 0,025 A : $U$ = 220 × 0,025 = 5,5 V.

Un dipôle qui suit cette loi est un **conducteur ohmique**. Une **lampe à incandescence** n’en est pas un : sa caractéristique est une courbe, car la résistance du filament augmente quand il chauffe.`,
    },
    {
      titre: '5. Associer des conducteurs ohmiques',
      texte: `Plusieurs conducteurs ohmiques associés se comportent comme un seul conducteur ohmique, de **résistance équivalente** $R_e$.

**En série**, le même courant traverse les deux : les résistances s’ajoutent.

$$R_e = R_1 + R_2$$

La résistance équivalente est **plus grande** que chacune des résistances.

**En dérivation**, la tension est la même et les courants s’ajoutent (loi des nœuds) : ce sont les inverses des résistances qui s’ajoutent.

$$\\frac{1}{R_e} = \\frac{1}{R_1} + \\frac{1}{R_2} \\qquad \\text{soit} \\qquad R_e = \\frac{R_1 \\times R_2}{R_1 + R_2}$$

La résistance équivalente est **plus petite** que chacune des résistances : le courant a deux chemins au lieu d’un. Deux résistances égales en dérivation donnent la moitié de l’une d’elles.

**Exemple.** 60 Ω et 30 Ω. En série : 60 + 30 = 90 Ω. En dérivation : 1 800 ÷ 90 = 20 Ω.`,
    },
    {
      titre: '6. Diviseur de tension et court-circuit',
      texte: `**Le diviseur de tension.** Deux conducteurs ohmiques en série se partagent la tension du générateur : la plus grande résistance prend la plus grande tension.

Le même courant traverse $R_1$ et $R_2$ : $I = \\dfrac{U}{R_1 + R_2}$. La tension aux bornes de $R_2$ vaut donc

$$U_2 = R_2 \\times I = \\frac{R_2}{R_1 + R_2} \\times U$$

**Exemple.** Un générateur de 12 V alimente 20 Ω et 10 Ω en série. Le courant vaut 12 ÷ 30 = 0,4 A ; aux bornes des 10 Ω, la tension est 10 × 0,4 = 4 V. On a « fabriqué » 4 V avec un générateur de 12 V.

**Le montage potentiométrique.** Un rhéostat dont on déplace le curseur est un diviseur de tension réglable : il permet de faire varier la tension aux bornes d’un dipôle et de tracer sa caractéristique. C’est aussi le principe du bouton de volume d’une radio.

**Le court-circuit.** Si on relie les deux bornes d’une lampe par un simple fil, de résistance presque nulle, presque tout le courant passe par le fil : la lampe s’éteint. La résistance totale diminue et l’intensité augmente. Si le fil court-circuite le générateur lui-même, l’intensité devient très grande : les fils chauffent et peuvent prendre feu.`,
    },
    {
      titre: '7. Le corps humain et la sécurité électrique',
      texte: `Le corps humain conduit le courant. Sa résistance entre deux points (d’une main à l’autre, par exemple) dépend surtout de l’état de la peau : elle est **beaucoup plus faible quand la peau est mouillée** que quand elle est sèche. Sous une même tension, un corps mouillé est donc traversé par un courant **beaucoup plus intense** (I = U ÷ R) : le danger est plus grand.

**Règles de sécurité** :
- ne jamais toucher un appareil électrique ou une prise avec les mains mouillées ou les pieds dans l’eau ;
- ne pas utiliser d’appareil branché sur le secteur près d’un point d’eau ;
- ne jamais introduire d’objet dans une prise ;
- débrancher un appareil avant de l’ouvrir ou de le nettoyer ;
- ne jamais s’approcher d’un câble tombé à terre, surtout après la pluie.

**Si quelqu’un s’électrise** : on ne le touche pas. On coupe d’abord le courant au disjoncteur, puis on appelle les secours.

Au laboratoire, on travaille uniquement avec les générateurs basse tension ou des piles, **jamais avec le secteur**.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour exploiter une caractéristique** :
- vérifier que les points sont alignés avec l’origine : le dipôle est alors un conducteur ohmique ;
- choisir un point de la droite, assez loin de l’origine, et lire U et I avec leurs unités ;
- convertir I en ampères (150 mA, c’est 0,15 A), puis calculer R = U ÷ I ;
- vérifier l’ordre de grandeur avec le code des couleurs ou un ohmmètre.

**Méthode pour une association** : remplacer d’abord les résistances en dérivation par leur résistance équivalente, puis additionner les résistances en série.

**Erreurs fréquentes** :
- laisser l’intensité en milliampères dans R = U ÷ I : la résistance trouvée est mille fois trop petite ;
- brancher un ohmmètre sur un circuit sous tension : on débranche toujours le conducteur ohmique d’abord ;
- additionner deux résistances montées en dérivation : la résistance équivalente est plus petite que chacune d’elles ;
- croire que tous les dipôles suivent la loi d’Ohm : la caractéristique d’une lampe n’est pas une droite.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Résistance', texte: 'La **résistance** R d’un dipôle mesure son opposition au passage du courant. Unité : l’**ohm (Ω)** ; 1 kΩ = 1 000 Ω ; 1 MΩ = 1 000 000 Ω.' },
    { type: 'methode', titre: 'Ohmmètre', texte: 'On mesure une résistance à l’**ohmmètre** (douilles V/Ω et COM), le dipôle **retiré du circuit**, en commençant par le plus grand calibre.' },
    { type: 'propriete', titre: 'Résistance d’un fil', texte: 'Elle est proportionnelle à la **longueur**, inversement proportionnelle à la **section** et dépend de la **matière**.' },
    { type: 'formule', titre: 'Loi d’Ohm', texte: '**U = R × I** (U en V, R en Ω, I en A). La caractéristique U = f(I) d’un conducteur ohmique est une droite qui passe par l’origine.' },
    { type: 'formule', titre: 'Associations', texte: 'En série : **R = R₁ + R₂** ; en dérivation : **1/R = 1/R₁ + 1/R₂**, soit R = (R₁ × R₂) ÷ (R₁ + R₂) pour deux conducteurs.' },
    { type: 'regle', titre: 'Sécurité', texte: 'La résistance du corps humain est **plus faible quand il est mouillé** : jamais d’appareil électrique avec les mains mouillées.' },
  ],
  visualisations: [
    {
      widget: 'caracteristique-dipole',
      titre: 'Caractéristique U = f(I) : conducteur ohmique ou lampe ?',
      consigne: 'Pour chaque dipôle, règle plusieurs tensions et place les points, puis trace la droite qui passe par l’origine.',
      props: { dipoles: ['R100', 'R220', 'L6'] },
    },
    {
      widget: 'labo-3e',
      titre: 'La résistance d’un fil',
      consigne: 'Trouve deux fils de matières différentes qui ont à peu près la même résistance. Que faut-il changer ?',
      props: { mode: 'fil' },
    },
    {
      widget: 'labo-3e',
      titre: 'En série ou en dérivation ?',
      consigne: 'Avec deux résistances, obtiens 20 Ω en dérivation, puis passe en série sans rien changer d’autre. Compare les intensités.',
      props: { mode: 'association' },
    },
  ],
  exemples: [
    {
      titre: 'Calculer une intensité avec la loi d’Ohm',
      enonce: 'Un conducteur ohmique de 47 Ω est branché seul aux bornes d’une pile qui maintient une tension de 4,5 V entre ses bornes. Quelle est l’intensité du courant ?',
      etapes: [
        'La loi d’Ohm donne I = U ÷ R.',
        'I = 4,5 ÷ 47 ≈ 0,096 A.',
        'En milliampères : 0,096 × 1 000 ≈ 96 mA.',
      ],
      conclusion: 'I ≈ **0,096 A**, soit environ **96 mA**.',
    },
    {
      titre: 'Lire le code des couleurs',
      enonce: 'Un conducteur ohmique porte les anneaux jaune, violet, rouge, or. Quelle est sa résistance ?',
      etapes: ['Jaune = 4 et violet = 7 : les deux chiffres sont 47.', 'Rouge = 2 : on ajoute deux zéros, soit 4 700 Ω.', 'Or : tolérance de 5 %.'],
      conclusion: 'R = **4 700 Ω = 4,7 kΩ**, à 5 % près.',
    },
    {
      titre: 'Une association mixte',
      enonce: 'Un conducteur ohmique de 8 Ω est en série avec deux conducteurs ohmiques de 12 Ω et 6 Ω montés en dérivation. Le générateur maintient 24 V. Calcule la résistance équivalente, puis l’intensité débitée.',
      etapes: [
        'On remplace d’abord les deux résistances en dérivation : (12 × 6) ÷ (12 + 6) = 72 ÷ 18 = 4 Ω.',
        'On ajoute la résistance en série : 8 + 4 = 12 Ω.',
        'Loi d’Ohm pour l’ensemble : I = U ÷ R = 24 ÷ 12 = 2 A.',
      ],
      conclusion: 'La résistance équivalente vaut **12 Ω** et le générateur débite **2 A**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Convertis 3,3 kΩ en ohms.',
      reponse: { type: 'nombre', valeur: 3300 },
      corrige: ['1 kΩ = 1 000 Ω, donc 3,3 × 1 000 = 3 300.', '3,3 kΩ = **3 300 Ω**.'],
    },
    {
      niveau: 1,
      enonce: 'Quel est le nom de l’unité de résistance électrique ?',
      reponse: { type: 'texte', attendu: ['ohm', 'l’ohm', 'Ω', 'ohms'] },
      corrige: ['L’unité de résistance est l’**ohm**, de symbole Ω.'],
    },
    {
      niveau: 1,
      enonce: 'Dans quelle situation mesure-t-on correctement la résistance d’un conducteur ohmique avec un ohmmètre ?',
      reponse: { type: 'choix', options: ['Conducteur ohmique retiré du circuit', 'Conducteur ohmique dans le circuit fermé, générateur allumé', 'Ohmmètre branché en série dans le circuit', 'Ohmmètre branché aux bornes du générateur'], correct: 0 },
      corrige: ['L’ohmmètre envoie son propre courant : le dipôle doit être **hors circuit** (ou hors tension).'],
    },
    {
      niveau: 1,
      enonce: 'Deux conducteurs ohmiques de 33 Ω et 47 Ω sont montés en série. Quelle est la résistance équivalente, en ohms ?',
      reponse: { type: 'nombre', valeur: 80 },
      corrige: ['En série, les résistances s’ajoutent.', 'R = 33 + 47 = 80 Ω.'],
    },
    {
      niveau: 2,
      enonce: 'Un conducteur ohmique de 150 Ω est traversé par un courant de 40 mA. Calcule la tension à ses bornes, en volts.',
      reponse: { type: 'nombre', valeur: 6 },
      corrige: ['On convertit : 40 mA = 0,040 A.', 'U = R × I = 150 × 0,040 = 6.', 'U = **6 V**.'],
    },
    {
      niveau: 2,
      enonce: 'Sous une tension de 12 V, un conducteur ohmique est traversé par un courant de 0,08 A. Calcule sa résistance, en ohms.',
      reponse: { type: 'nombre', valeur: 150 },
      corrige: ['R = U ÷ I.', 'R = 12 ÷ 0,08 = 150.', 'R = **150 Ω**.'],
    },
    {
      niveau: 2,
      enonce: 'Une bobine contient 50 m de fil de cuivre de résistance 0,85 Ω. Quelle est la résistance de 150 m du même fil (même section), en ohms ?',
      reponse: { type: 'nombre', valeur: 2.55 },
      corrige: ['La résistance est proportionnelle à la longueur : 150 m, c’est 3 fois 50 m.', 'R = 3 × 0,85 = 2,55.', 'R = **2,55 Ω**.'],
    },
    {
      niveau: 2,
      enonce: 'Le même appareil touche une peau sèche de résistance 5 000 Ω, puis une peau mouillée de résistance 1 000 Ω. La tension est de 24 V. Par combien l’intensité du courant qui traverse le corps est-elle multipliée ?',
      reponse: { type: 'nombre', valeur: 5 },
      indice: 'Calcule I = U ÷ R dans les deux cas.',
      corrige: ['Peau sèche : 24 ÷ 5 000 = 0,0048 A.', 'Peau mouillée : 24 ÷ 1 000 = 0,024 A.', '0,024 ÷ 0,0048 = 5 : l’intensité est **5 fois plus grande**. C’est pourquoi on ne touche jamais un appareil électrique avec les mains mouillées.'],
    },
    {
      niveau: 3,
      enonce: 'On associe en dérivation deux conducteurs ohmiques de 100 Ω et de 220 Ω. Calcule la résistance équivalente, en ohms.',
      reponse: { type: 'nombre', valeur: 68.75 },
      corrige: ['En dérivation, pour deux conducteurs : R = (R₁ × R₂) ÷ (R₁ + R₂).', 'R = (100 × 220) ÷ (100 + 220) = 22 000 ÷ 320 = 68,75.', 'R = **68,75 Ω**, plus petite que chacune des deux résistances.'],
    },
    {
      niveau: 3,
      enonce: 'Un élève trace la caractéristique d’une lampe 6 V : le rapport U ÷ I vaut environ 9 Ω sous 1 V et 20 Ω sous 6 V. La lampe est-elle un conducteur ohmique ? Justifie.',
      reponse: { type: 'libre' },
      corrige: ['Pour un conducteur ohmique, U ÷ I est constant : c’est sa résistance R.', 'Ici, U ÷ I augmente avec la tension : la caractéristique n’est pas une droite.', 'La lampe **n’est pas un conducteur ohmique** : son filament chauffe et sa résistance augmente.'],
    },
    {
      niveau: 3,
      enonce: 'Un poste de radio fonctionne sous 6 V, mais on ne dispose que d’une batterie de 12 V. On utilise un diviseur de tension avec R₁ = 150 Ω en série avec R₂. La radio, qui prend un courant négligeable, est branchée aux bornes de R₂. Quelle valeur faut-il donner à R₂, en ohms ?',
      reponse: { type: 'nombre', valeur: 150 },
      indice: 'Quelle tension reste-t-il aux bornes de R₁ ?',
      corrige: ['La tension aux bornes de R₁ vaut 12 − 6 = 6 V.', 'Les deux tensions sont égales et le même courant traverse R₁ et R₂ : les deux résistances sont égales.', 'R₂ vaut donc **150 Ω**.'],
    },
    {
      niveau: 3,
      enonce: 'Un générateur de 9 V alimente en série un conducteur ohmique de 20 Ω et une lampe dont la résistance est 10 Ω. On relie les deux bornes de la lampe par un fil. Quelle est alors l’intensité du courant dans le conducteur ohmique, en ampères ?',
      reponse: { type: 'nombre', valeur: 0.45 },
      corrige: ['Avant : R = 20 + 10 = 30 Ω et I = 9 ÷ 30 = 0,3 A.', 'La lampe est court-circuitée : elle s’éteint et il ne reste que 20 Ω.', 'I = 9 ÷ 20 = 0,45 A : l’intensité a augmenté.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi faut-il retirer le dipôle du circuit pour mesurer sa résistance ?',
      reponse: 'L’ohmmètre fait passer son propre courant dans le dipôle. Si le circuit est alimenté, le courant du générateur fausse la mesure (l’appareil affiche une erreur) et peut abîmer l’ohmmètre.',
    },
    {
      question: 'Que signifie un « 1 » seul à gauche de l’écran de l’ohmmètre ?',
      reponse: 'La résistance est plus grande que le calibre choisi (ou le circuit mesuré est ouvert) : il faut passer à un calibre plus grand.',
    },
    {
      question: 'Deux conducteurs ohmiques sont en série. La résistance équivalente peut-elle être plus petite que l’une des deux ?',
      reponse: 'Non : en série, les résistances s’ajoutent, la résistance équivalente est plus grande que chacune d’elles.',
    },
    {
      question: 'Pourquoi utilise-t-on du cuivre pour les câbles et du nichrome pour les réchauds ?',
      reponse: 'Le cuivre a une très faible résistance : le câble chauffe peu. Le nichrome en a une bien plus grande : il chauffe fort quand le courant le traverse.',
    },
  ],
  activite: {
    type: 'tp',
    titre: 'Établir la loi d’Ohm au laboratoire virtuel',
    objectif: 'Monter le circuit, mesurer U et I pour un conducteur ohmique, tracer sa caractéristique et en déduire la loi d’Ohm.',
    consignes: [
      'Ouvre l’expérience « Montage d’un circuit électrique : la loi d’Ohm » (bloc Simulation ci-dessous), en mode guidé.',
      'Monte le circuit en série (générateur, interrupteur, conducteur ohmique, ampèremètre) et branche le voltmètre en dérivation.',
      'Enregistre au moins six couples (U ; I) en faisant varier la tension du générateur, puis modélise la caractéristique.',
      'Réponds aux questions d’analyse, puis ouvre et imprime ta fiche de TP.',
    ],
    questions: [
      { question: 'Comment sont placés les points (I ; U) ?', reponse: 'Ils sont alignés sur une droite qui passe par l’origine : U est proportionnelle à I.' },
      { question: 'Que représente le coefficient directeur de la droite ?', reponse: 'La résistance R du conducteur ohmique, en ohms (environ 100 Ω pour le conducteur ohmique de l’expérience).' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : la loi d’Ohm',
    duree: '45 min',
    objectifs: ['Mesurer la tension aux bornes d’un conducteur ohmique et l’intensité qui le traverse.', 'Tracer sa caractéristique U = f(I) et établir la loi d’Ohm.'],
    prerequis: ['Brancher un ampèremètre en série et un voltmètre en dérivation (4e, P5).', 'La loi d’Ohm et la caractéristique (cours, partie 4).'],
    problematique: 'Quelle relation existe-t-il entre la tension U aux bornes d’un conducteur ohmique et l’intensité I du courant qui le traverse ?',
    hypotheses: ['Si la tension double, l’intensité double aussi.', 'L’intensité augmente avec la tension, mais pas forcément en proportion.'],
    materiel: {
      virtuel: ['Expérience du laboratoire virtuel « Montage d’un circuit électrique : la loi d’Ohm » : générateur 0 à 12 V, interrupteur, conducteur ohmique 100 Ω, deux multimètres, fils.'],
      reel: ['Un générateur de tension continue réglable (basse tension)', 'Un conducteur ohmique de 100 Ω', 'Un interrupteur et six fils de connexion', 'Deux multimètres (ampèremètre et voltmètre)'],
    },
    securite: [
      'Utiliser uniquement un générateur basse tension du laboratoire, jamais le secteur.',
      'Régler le générateur sur 0 V avant de fermer le circuit ; ouvrir l’interrupteur entre deux séries de mesures.',
      'Ne jamais brancher la douille A d’un multimètre en dérivation : c’est un court-circuit.',
    ],
    protocole: [
      'Réaliser le circuit en série : générateur, interrupteur, ampèremètre (douilles A et COM), conducteur ohmique ; faire vérifier le montage.',
      'Brancher le voltmètre (douilles V et COM) aux bornes du conducteur ohmique.',
      'Fermer l’interrupteur ; régler successivement le générateur sur 2, 4, 6, 8, 10 et 12 V ; relever U et I à chaque fois, avec le calibre le mieux adapté.',
      'Calculer U ÷ I (avec I en ampères), tracer U en fonction de I et conclure.',
    ],
    tableau: {
      titre: 'Mesures pour le conducteur ohmique',
      colonnes: [{ nom: 'Mesure' }, { nom: 'U (V)' }, { nom: 'I (mA)' }, { nom: 'U ÷ I (Ω)' }],
      lignes: [
        ['1', '', '', ''],
        ['2', '', '', ''],
        ['3', '', '', ''],
        ['4', '', '', ''],
        ['5', '', '', ''],
        ['6', '', '', ''],
      ],
      attendu: [
        'Le quotient U ÷ I reste à peu près constant (environ 100 Ω avec le conducteur ohmique de l’expérience virtuelle).',
        'Les points (I ; U) sont alignés sur une droite qui passe par l’origine.',
      ],
    },
    observations: ['Note le calibre utilisé pour chaque mesure.', 'Note ce qui se passe quand tu ouvres l’interrupteur.'],
    questions: [
      { question: 'Comment évolue U ÷ I quand la tension augmente ? Que devient ta première hypothèse ?', reponse: 'U ÷ I reste constant : U et I sont proportionnelles, la première hypothèse est vérifiée.' },
      { question: 'Quelle est la forme de la caractéristique U = f(I) ?', reponse: 'Une droite qui passe par l’origine ; son coefficient directeur est la résistance R.' },
      { question: 'Écris la relation entre U, R et I en précisant les unités.', reponse: 'U = R × I, avec U en volts, R en ohms et I en ampères : c’est la loi d’Ohm.' },
    ],
    conclusion: 'La tension aux bornes d’un conducteur ohmique est proportionnelle à l’intensité du courant qui le traverse : U = R × I (loi d’Ohm), et sa caractéristique est une droite passant par l’origine.',
    criteres: ['Montage correct : ampèremètre en série, voltmètre en dérivation, calibres adaptés.', 'Tableau complet et graphique soigné (axes, unités, échelle).', 'Conclusion qui répond à la problématique avec la relation et les unités.'],
    sources: sourcesFiche('Résistance électrique', 'expérience « loi-ohm-3e » du SymLab Virtual Lab Engine, modèle circuit-electrique version 1.0.0'),
  },
  quiz: [
    {
      question: 'Quelle est l’unité de la résistance électrique ?',
      options: ['Le volt (V)', 'L’ampère (A)', 'L’ohm (Ω)', 'Le watt (W)'],
      correct: 2,
      explication: 'La résistance s’exprime en ohms (Ω).',
    },
    {
      question: 'La caractéristique U = f(I) d’un conducteur ohmique est…',
      options: ['une droite qui passe par l’origine', 'une courbe qui monte de plus en plus vite', 'une droite horizontale', 'une droite qui ne passe pas par l’origine'],
      correct: 0,
      explication: 'U et I sont proportionnelles : U = R × I.',
    },
    {
      question: 'Un conducteur ohmique de 200 Ω est soumis à 6 V. L’intensité du courant vaut…',
      options: ['0,03 A', '1 200 A', '33 A', '0,3 A'],
      correct: 0,
      explication: 'I = U ÷ R = 6 ÷ 200 = 0,03 A, soit 30 mA.',
    },
    {
      question: 'Deux conducteurs ohmiques de 50 Ω sont associés en dérivation. La résistance équivalente vaut…',
      options: ['100 Ω', '25 Ω', '50 Ω', '2 500 Ω'],
      correct: 1,
      explication: '(50 × 50) ÷ (50 + 50) = 25 Ω : deux résistances égales en dérivation donnent la moitié de l’une d’elles.',
    },
    {
      question: 'On double la longueur d’un fil sans changer sa section ni sa matière. Sa résistance…',
      options: ['double', 'est divisée par deux', 'ne change pas', 'est multipliée par quatre'],
      correct: 0,
      explication: 'La résistance d’un fil est proportionnelle à sa longueur.',
    },
  ],
  references: references('Résistance électrique', [
    {
      titre: 'Expérience « Montage d’un circuit électrique : la loi d’Ohm » et son modèle de circuit',
      auteur: 'SymLab Virtual Lab Engine',
      droits: 'contenu original SymLab',
      note: 'Modèle circuit-electrique 1.0.0, 21 tests de référence ; à vérifier scientifiquement par un enseignant.',
    },
  ]),
};

export default P6;
