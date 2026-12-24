// Physique-chimie 3e, P4 : Travail et puissance mécaniques. Contenu original SymLab ; notions vérifiées dans le
// fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const P4 = {
  ref: 'pc-3e:P4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Dire si une force travaille et reconnaître un travail moteur, résistant ou nul.',
    'Calculer le travail d’une force constante, colinéaire au déplacement, et le travail du poids.',
    'Calculer une puissance mécanique moyenne et l’exprimer en watts.',
    'Utiliser la relation P = F × v pour un mouvement à vitesse constante.',
  ],
  prerequis: ['Force : quatre caractéristiques, mesure en newtons (P3).', 'Poids : P = m × g (4e, P2).', 'Vitesse moyenne, conversions de durées et de longueurs.'],
  cours: [
    {
      titre: '1. Quand une force travaille-t-elle ?',
      texte: `Dans la vie courante, « travailler » veut dire faire un effort. En physique, le mot a un sens plus précis.

**Définition.** Une force **travaille** quand son point d’application **se déplace** et qu’elle agit sur ce mouvement : elle l’aide ou elle le gêne.

| Situation | La force travaille-t-elle ? |
|---|---|
| Un cheval tire une charrette qui avance | oui : la charrette se déplace dans le sens de la force |
| Un élève pousse un mur | non : le mur ne bouge pas |
| Un porteur marche à plat, un sac sur la tête | le poids du sac ne travaille pas : il est vertical et le déplacement est horizontal |

Dans ce chapitre, on étudie des forces **constantes** (même direction, même sens, même valeur pendant tout le trajet).`,
    },
    {
      titre: '2. Travail moteur, résistant ou nul',
      texte: `On pousse un wagonnet qui roule sur des rails horizontaux.

- La force a **le même sens** que le déplacement : elle le favorise, la vitesse augmente. Son travail est **moteur** (positif).
- La force a **le sens contraire** du déplacement : elle s’y oppose, la vitesse diminue. Son travail est **résistant** (négatif).
- La force est **perpendiculaire** au déplacement : elle ne change pas la vitesse. Son travail est **nul**.

| Force | Mouvement | Travail |
|---|---|---|
| traction du cheval | la charrette avance | moteur |
| frottement du sol | la charrette avance | résistant |
| poids d’une mangue | la mangue tombe | moteur |
| poids d’un seau | le seau remonte | résistant |
| réaction d’une route horizontale | la voiture roule | nul |`,
    },
    {
      titre: '3. Calculer le travail d’une force',
      texte: `**Relation.** Pour une force constante, **colinéaire au déplacement** (parallèle à lui) :

$$W = F \\times l$$

- $W$ : travail, en **joules** (symbole **J**) ;
- $F$ : valeur de la force, en newtons (N) ;
- $l$ : longueur du déplacement du point d’application, en mètres (m).

Un joule est le travail d’une force de 1 N dont le point d’application se déplace de 1 m dans son sens.

Si la force est de sens contraire au déplacement, son travail est résistant : $W = -F \\times l$.

**Exemple.** Un cheval tire avec une force de 200 N sur 150 m : $W$ = 200 × 150 = 30 000 J, soit 30 kJ.

**Multiples** : 1 kJ, c’est 1 000 J ; 1 MJ, c’est 1 000 000 J.`,
    },
    {
      titre: '4. Le travail du poids',
      texte: `Le poids est vertical. Son travail dépend seulement de la **différence de hauteur** $h$ entre le départ et l’arrivée :

$$W = P \\times h = m \\times g \\times h$$

- l’objet **descend** : le travail du poids est **moteur** ;
- l’objet **monte** : le travail du poids est **résistant** ;
- l’objet se déplace **horizontalement** : le travail du poids est **nul**.

**Exemple.** Une noix de coco de 1,5 kg tombe de 8 m ($g = 10$ N/kg). Son poids vaut 1,5 × 10 = 15 N et le travail du poids est 15 × 8 = 120 J. Il est moteur.

**Soulever à vitesse constante.** Pour remonter un seau sans accélérer, il faut une force égale au poids. Le travail de cette force est moteur : $W = m \\times g \\times h$. En même temps, le poids fait un travail résistant de même valeur.`,
    },
    {
      titre: '5. La puissance mécanique',
      texte: `Une femme et une pompe remontent chacune 200 L d’eau du même puits. Elles font **le même travail**, mais la pompe va beaucoup plus vite : elle est plus **puissante**.

**Définition.** La **puissance moyenne** d’une force est le quotient de son travail par la durée mise pour l’effectuer :

$$P = \\frac{W}{t}$$

- $P$ : puissance, en **watts** (symbole **W**) ;
- $W$ : travail, en joules (J) ;
- $t$ : durée, en **secondes** (s).

Un watt est la puissance d’une force qui fait un travail de 1 J en 1 s.

**Exemple.** 6 000 J en 40 s : $P$ = 6 000 ÷ 40 = 150 W.

On en tire $W = P \\times t$ et $t = \\dfrac{W}{P}$.

**Attention à la lettre W** : en italique, $W$ désigne le travail ; droit, W est le symbole du watt. De même, $P$ désigne ici la puissance, et non le poids.`,
    },
    {
      titre: '6. Puissance et vitesse',
      texte: `Si le point d’application se déplace à la vitesse constante $v$, dans la direction et le sens de la force :

$$P = \\frac{W}{t} = \\frac{F \\times l}{t} = F \\times v$$

avec $F$ en newtons et $v$ en **mètres par seconde** (m/s).

**Exemple.** Une moto roule à 36 km/h, c’est-à-dire 10 m/s, et son moteur exerce une force de traction de 150 N. Sa puissance vaut 150 × 10 = 1 500 W.

**Conséquence.** Une machine a une puissance limitée. Pour exercer une plus grande force, elle doit aller moins vite : le camion chargé monte la côte en première vitesse, le cheval ralentit dans le sable.`,
    },
    {
      titre: '7. Des ordres de grandeur',
      texte: `| Système | Puissance mécanique, ordre de grandeur |
|---|---|
| montre à aiguilles | un millionième de watt |
| personne qui travaille longtemps à la main | 50 à 100 W |
| sportif, pendant quelques secondes | 1 000 W |
| cheval au travail | 500 à 700 W |
| pompe de forage villageois | 1 à 5 kW |
| moteur de voiture | 50 à 100 kW |
| moteur de camion | 200 à 400 kW |

**Multiples** : 1 kW, c’est 1 000 W ; 1 MW, c’est 1 000 000 W.

Pour les moteurs, on rencontre encore une ancienne unité, le **cheval-vapeur** (ch) : 1 ch vaut environ 736 W. Un moteur de 100 ch a donc une puissance de 73 600 W, soit 73,6 kW.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode** :
- dire **de quelle force** on calcule le travail, et comparer son sens au déplacement ;
- vérifier que la force est constante et parallèle au déplacement ;
- convertir : longueurs en mètres, durées en secondes, vitesses en m/s (on divise les km/h par 3,6) ;
- écrire la formule avec les lettres, puis remplacer par les nombres ;
- conclure avec l’unité et la nature du travail.

**Erreurs fréquentes** :
- croire que toute force travaille : une force perpendiculaire au déplacement ne travaille pas ;
- parler du « travail d’un objet » : on calcule le travail **d’une force** ;
- laisser la durée en minutes dans $P = W \\div t$ ;
- prendre la masse à la place du poids : pour soulever 20 kg, il faut 200 N ;
- penser que la machine la plus puissante fait forcément plus de travail : elle peut faire le même travail, plus vite.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Travail', texte: 'Une force travaille quand son point d’application se déplace. **Moteur** : même sens que le déplacement. **Résistant** : sens contraire. **Nul** : perpendiculaire.' },
    { type: 'formule', titre: 'Travail d’une force', texte: '$W = F \\times l$ (force constante, parallèle au déplacement). $W$ en joules, $F$ en newtons, $l$ en mètres.' },
    { type: 'formule', titre: 'Travail du poids', texte: '$W = m \\times g \\times h$ : moteur à la descente, résistant à la montée, nul à l’horizontale.' },
    { type: 'formule', titre: 'Puissance moyenne', texte: '$P = \\dfrac{W}{t}$. $P$ en watts, $W$ en joules, $t$ en secondes.' },
    { type: 'formule', titre: 'À vitesse constante', texte: '$P = F \\times v$, avec $v$ en m/s.' },
  ],
  visualisations: [
    {
      widget: 'labo-3e',
      titre: 'Moteur, nul ou résistant ?',
      consigne: 'Obtiens un travail de 300 J avec deux réglages différents. Change ensuite la direction de la force : que devient le travail ?',
      props: { mode: 'travail' },
    },
    {
      widget: 'labo-3e',
      titre: 'Même travail, deux puissances',
      consigne: 'La machine A met 60 s. Règle la machine B pour qu’elle soit trois fois plus puissante que A.',
      props: { mode: 'puissance' },
    },
  ],
  exemples: [
    {
      titre: 'Calculer un travail et donner sa nature',
      enonce: 'Un vendeur pousse son chariot sur 60 m, à vitesse constante, avec une force horizontale de 45 N dans le sens du déplacement. Calcule le travail de sa force, puis celui des frottements.',
      etapes: [
        'La force du vendeur est constante et a le sens du déplacement : W = F × l.',
        'W = 45 × 60 = 2 700 J : c’est un travail moteur.',
        'La vitesse est constante : les frottements ont la même valeur que la poussée, 45 N, et le sens contraire.',
        'Leur travail vaut donc −2 700 J : il est résistant.',
      ],
      conclusion: 'La force du vendeur fait un travail **moteur de 2 700 J** ; les frottements, un travail **résistant de −2 700 J**.',
    },
    {
      titre: 'Calculer une puissance',
      enonce: 'Une pompe remonte 3 m³ d’eau par heure d’un puits de 24 m. Calcule sa puissance moyenne (1 L d’eau a une masse de 1 kg ; g = 10 N/kg).',
      etapes: [
        'En une heure, la pompe soulève 3 000 L d’eau, donc 3 000 kg. Leur poids vaut 3 000 × 10 = 30 000 N.',
        'Travail de la force de la pompe : 30 000 × 24 = 720 000 J.',
        'Une heure, c’est 3 600 s.',
        'P = W ÷ t, donc 720 000 ÷ 3 600 = 200 W.',
      ],
      conclusion: 'La puissance moyenne de la pompe est de **200 W**.',
    },
    {
      titre: 'Utiliser P = F × v',
      enonce: 'Un cheval tire une charrette à la vitesse de 5,4 km/h avec une force de 320 N. Quelle est sa puissance ? Combien de temps met-il pour fournir un travail de 288 kJ ?',
      etapes: [
        'On convertit la vitesse : 5,4 ÷ 3,6 = 1,5 m/s.',
        'P = F × v, donc 320 × 1,5 = 480 W.',
        '288 kJ, c’est 288 000 J. t = W ÷ P, donc 288 000 ÷ 480 = 600 s.',
        '600 ÷ 60 = 10 minutes.',
      ],
      conclusion: 'La puissance du cheval est de **480 W** ; il lui faut **10 minutes**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quelle est l’unité de travail dans le système international ?',
      reponse: { type: 'texte', attendu: ['joule', 'le joule', 'J', 'joules'] },
      corrige: ['Le travail s’exprime en **joules** (J).'],
    },
    {
      niveau: 1,
      enonce: 'Une voiture roule sur une route horizontale. Le travail de son poids est…',
      reponse: { type: 'choix', options: ['moteur', 'résistant', 'nul', 'impossible à connaître'], correct: 2 },
      corrige: ['Le poids est vertical, le déplacement est horizontal : ils sont perpendiculaires. Le travail du poids est **nul**.'],
    },
    {
      niveau: 1,
      enonce: 'Une force de 35 N agit sur 12 m, dans le sens du déplacement. Calcule son travail, en joules.',
      reponse: { type: 'nombre', valeur: 420 },
      corrige: ['W = F × l = 35 × 12.', '35 × 12 = 420 : le travail est de **420 J**.'],
    },
    {
      niveau: 1,
      enonce: 'Un moteur fournit un travail de 9 000 J en 30 s. Calcule sa puissance, en watts.',
      reponse: { type: 'nombre', valeur: 300 },
      corrige: ['P = W ÷ t.', '9 000 ÷ 30 = 300 : la puissance est de **300 W**.'],
    },
    {
      niveau: 2,
      enonce: 'Une mangue de 0,4 kg tombe d’une branche située à 5 m du sol. Calcule le travail de son poids, en joules (g = 10 N/kg).',
      reponse: { type: 'nombre', valeur: 20 },
      corrige: ['Poids : 0,4 × 10 = 4 N.', 'Travail : 4 × 5 = 20 J.', 'Il est **moteur** : le poids a le sens du déplacement.'],
    },
    {
      niveau: 2,
      enonce: 'Le frein d’une charrette exerce une force de 250 N, opposée au déplacement, sur 6 m. Le travail de cette force vaut…',
      reponse: { type: 'choix', options: ['1 500 J', '−1 500 J', '0 J', '−41,7 J'], correct: 1 },
      corrige: ['250 × 6 = 1 500, et la force est opposée au déplacement.', 'Son travail est résistant : **−1 500 J**.'],
    },
    {
      niveau: 2,
      enonce: 'Un ouvrier monte un sac de ciment de 50 kg au premier étage, 3 m plus haut, en 20 s. Quelle puissance faut-il pour soulever le sac, en watts (g = 10 N/kg) ?',
      reponse: { type: 'nombre', valeur: 75 },
      corrige: ['Poids du sac : 50 × 10 = 500 N.', 'Travail : 500 × 3 = 1 500 J.', 'Puissance : 1 500 ÷ 20 = 75, soit **75 W**. L’ouvrier doit aussi soulever son propre corps.'],
    },
    {
      niveau: 2,
      enonce: 'Une pompe de 800 W fonctionne pendant 15 minutes. Quel travail fournit-elle, en kilojoules ?',
      reponse: { type: 'nombre', valeur: 720 },
      corrige: ['15 × 60 = 900 s.', 'W = P × t, donc 800 × 900 = 720 000 J, c’est-à-dire **720 kJ**.'],
    },
    {
      niveau: 2,
      enonce: 'Un taxi roule à 72 km/h ; son moteur exerce une force de traction de 600 N. Calcule sa puissance, en kilowatts.',
      reponse: { type: 'nombre', valeur: 12 },
      corrige: ['72 ÷ 3,6 = 20 m/s.', 'P = F × v, donc 600 × 20 = 12 000 W, c’est-à-dire **12 kW**.'],
    },
    {
      niveau: 3,
      enonce: 'Une grue soulève une charge à vitesse constante de 12 m en 30 s avec une puissance de 2 000 W. Quelle est la masse de la charge, en kilogrammes (g = 10 N/kg) ?',
      reponse: { type: 'nombre', valeur: 500 },
      indice: 'Calcule d’abord le travail, puis la force.',
      corrige: ['W = P × t, donc 2 000 × 30 = 60 000 J.', 'F = W ÷ h, donc 60 000 ÷ 12 = 5 000 N : c’est le poids de la charge.', '5 000 ÷ 10 = 500 : la charge a une masse de **500 kg**.'],
    },
    {
      niveau: 3,
      enonce: 'Aïssatou (45 kg) et Ibou (60 kg) montent le même escalier de 6 m de haut. Aïssatou met 9 s, Ibou met 15 s. Qui fait le plus grand travail contre son poids ? Qui est le plus puissant ? Justifie par des calculs (g = 10 N/kg).',
      reponse: { type: 'libre' },
      indice: 'Calcule le travail de chacun, puis divise par la durée.',
      corrige: ['Aïssatou : 450 × 6 = 2 700 J, puis 2 700 ÷ 9 = 300 W.', 'Ibou : 600 × 6 = 3 600 J, puis 3 600 ÷ 15 = 240 W.', 'Ibou fait le plus grand travail, mais Aïssatou est la plus puissante : elle monte plus vite.'],
    },
    {
      niveau: 3,
      enonce: 'Un village veut remonter 6 m³ d’eau par jour d’un forage de 45 m. La pompe solaire fonctionne 5 heures par jour. Quelle puissance mécanique minimale faut-il ? Un vendeur propose une pompe de 120 W et une autre de 200 W : laquelle choisir ? (g = 10 N/kg ; 1 L d’eau pèse 1 kg.)',
      reponse: { type: 'libre' },
      corrige: ['Masse d’eau : 6 m³, c’est 6 000 L, donc 6 000 kg, et un poids de 60 000 N.', 'Travail : 60 000 × 45 = 2 700 000 J.', 'Durée : 5 × 3 600 = 18 000 s.', 'Puissance minimale : 2 700 000 ÷ 18 000 = 150 W. Il faut choisir la pompe de 200 W ; celle de 120 W ne suffit pas.'],
    },
  ],
  questions: [
    { question: 'Tu pousses très fort une voiture en panne, mais elle ne bouge pas. Ta force travaille-t-elle ?', reponse: 'Non : son point d’application ne se déplace pas. Tu te fatigues quand même, car tes muscles restent contractés.' },
    { question: 'Pourquoi le travail du poids est-il nul quand on marche sur un sol horizontal ?', reponse: 'Parce que le poids est vertical et que le déplacement est horizontal : le poids n’aide pas le mouvement et ne le gêne pas.' },
    { question: 'Deux élèves montent le même sac au même étage, l’un en courant, l’autre lentement. Qu’est-ce qui est pareil, qu’est-ce qui change ?', reponse: 'Le travail fourni pour monter le sac est le même ; la puissance est plus grande pour celui qui court.' },
    { question: 'Pourquoi un camion chargé monte-t-il une côte lentement ?', reponse: 'Son moteur a une puissance limitée. Comme P = F × v, une grande force oblige à rouler moins vite.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Du wagonnet au puits',
    objectif: 'Relier la direction d’une force à la nature de son travail, puis comparer travail et puissance.',
    consignes: [
      'Ouvre l’atelier « Le sel, la charrette et le puits » (partie Simulation 3D et TP) en mode guidé, au poste « Pousser un wagonnet ».',
      'Lance trois essais avec la même force : dans le sens du déplacement, perpendiculaire, en sens contraire. Note la vitesse à l’arrivée.',
      'Au poste « Tirer une charrette », double la distance, puis double l’allure ; relève le travail et la puissance.',
      'Au poste « Remonter l’eau du puits », remonte la même eau à la main, puis avec la pompe.',
    ],
    questions: [
      { question: 'Que devient le travail quand la distance double ? Et quand l’allure double ?', reponse: 'Il double avec la distance. Il ne change pas quand l’allure double : c’est la puissance qui double.' },
      { question: 'Pourquoi la personne ne peut-elle pas remonter l’eau aussi vite que la pompe ?', reponse: 'Parce que sa puissance est limitée, à environ 120 W dans l’atelier : le même travail lui demande plus de temps.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : comparer deux façons de soulever une charge',
    duree: '55 min',
    objectifs: ['Mesurer une force, une hauteur et une durée.', 'Calculer un travail et une puissance.', 'Distinguer travail et puissance.'],
    prerequis: ['W = F × l et P = W ÷ t (cours, parties 3 à 5).', 'Lecture d’un dynamomètre (P3).'],
    problematique: 'Quand on soulève la même charge plus vite, fait-on plus de travail ?',
    hypotheses: ['Le travail est plus grand quand on va plus vite.', 'Le travail est le même, seule la puissance change.'],
    materiel: {
      virtuel: ['Atelier « Le sel, la charrette et le puits » : puits en coupe, treuil, pompe solaire, tableau de mesures.'],
      reel: ['Une bouteille d’eau de 1,5 L et une ficelle', 'Un dynamomètre de 20 N', 'Un mètre ruban', 'Un chronomètre ou un téléphone'],
    },
    securite: ['Ne pas se placer sous la charge.', 'Tirer la ficelle sans l’enrouler autour des doigts.', 'Ne pas se pencher au-dessus d’un puits ou d’une fenêtre.'],
    protocole: [
      'Mesurer le poids de la bouteille avec le dynamomètre et la hauteur de la montée avec le mètre ruban.',
      'Soulever la bouteille lentement, à vitesse régulière, et mesurer la durée.',
      'Recommencer deux fois plus vite, sur la même hauteur, puis noter la durée.',
      'Calculer le travail et la puissance dans les deux cas, puis comparer avec les essais du puits dans l’atelier.',
    ],
    tableau: {
      titre: 'Remonter 20 kg d’eau d’une profondeur de 15 m',
      colonnes: [{ nom: 'Moyen et vitesse' }, { nom: 'Force (N)' }, { nom: 'Hauteur (m)' }, { nom: 'Durée (s)' }, { nom: 'Travail (J)' }, { nom: 'Puissance (W)' }],
      lignes: [
        ['À la main, 0,4 m/s', '', '', '', '', ''],
        ['Treuil, 1 m/s', '', '', '', '', ''],
        ['Pompe solaire, 2 m/s', '', '', '', '', ''],
      ],
      attendu: ['Dans les trois cas, la force vaut 200 N et le travail 3 000 J.', 'Durées : 37,5 s ; 15 s ; 7,5 s. Puissances : 80 W ; 200 W ; 400 W.'],
    },
    observations: ['Note ce qui ne change pas d’un essai à l’autre.', 'Classe les trois moyens du moins puissant au plus puissant.'],
    questions: [
      { question: 'Quelle hypothèse est vérifiée ?', reponse: 'La seconde : le travail reste le même, 3 000 J ; seule la puissance change.' },
      { question: 'Que vaut le travail du poids de l’eau pendant la montée ?', reponse: 'Il est résistant et vaut −3 000 J : le poids s’oppose à la montée.' },
    ],
    conclusion: 'Le travail nécessaire pour soulever une charge dépend de son poids et de la hauteur, pas de la durée. La puissance dépend aussi de la durée : la machine qui va le plus vite est la plus puissante.',
    criteres: ['Mesures notées avec leurs unités.', 'Durées en secondes dans le calcul de la puissance.', 'Conclusion qui distingue travail et puissance.'],
    sources: sourcesAtelier('Travail et puissance mécaniques', 'Le sel, la charrette et le puits', 'travail-puissance'),
  },
  quiz: [
    { question: 'Le travail d’une force constante de même sens que le déplacement se calcule par…', options: ['W = F ÷ l', 'W = F × l', 'W = F + l', 'W = F × t'], correct: 1, explication: 'W = F × l, avec F en newtons et l en mètres.' },
    { question: 'Un objet tombe. Le travail de son poids est…', options: ['nul', 'résistant', 'moteur', 'négatif'], correct: 2, explication: 'Le poids a le même sens que le déplacement : il favorise la chute.' },
    { question: 'Le watt est l’unité de…', options: ['force', 'travail', 'puissance', 'vitesse'], correct: 2, explication: 'La puissance s’exprime en watts, le travail en joules.' },
    { question: 'Deux pompes font le même travail. La plus puissante est celle qui…', options: ['met le moins de temps', 'met le plus de temps', 'est la plus lourde', 'fait le plus de bruit'], correct: 0, explication: 'P = W ÷ t : pour le même travail, la puissance est plus grande quand la durée est plus petite.' },
    { question: 'Un cheval tire avec 400 N à la vitesse constante de 1,5 m/s. Sa puissance est de…', options: ['267 W', '400 W', '600 W', '6 000 W'], correct: 2, explication: 'P = F × v = 400 × 1,5 = 600.' },
  ],
  references: references('Travail et puissance mécaniques'),
};

export default P4;
