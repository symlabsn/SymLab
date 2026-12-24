// Physique-chimie 3e, P7 : Énergie et rendement. Contenu original SymLab ; notions vérifiées dans le fascicule
// ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const P7 = {
  ref: 'pc-3e:P7',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître les formes d’énergie et nommer une transformation d’énergie.',
    'Calculer une énergie potentielle de pesanteur, une énergie cinétique et une énergie mécanique.',
    'Calculer une énergie électrique en joules et en kilowattheures, et estimer son prix.',
    'Expliquer l’effet Joule et calculer un rendement.',
  ],
  prerequis: ['Travail et puissance : W = F × l et P = W ÷ t (P4).', 'Tension, intensité et loi d’Ohm (P6).', 'Poids : P = m × g (4e, P2).'],
  cours: [
    {
      titre: '1. L’énergie et ses formes',
      texte: `Une mangue mûre se détache et écrase une boîte vide. L’eau d’un barrage fait tourner une turbine. Une pile allume une lampe. La mangue, l’eau et la pile possèdent de l’**énergie**.

**Définition.** Un système possède de l’énergie s’il peut fournir un travail ou chauffer un autre corps. L’énergie s’exprime en **joules (J)**, comme le travail.

| Forme d’énergie | Où la trouve-t-on ? |
|---|---|
| **potentielle de pesanteur** | un objet en hauteur : un fruit sur l’arbre, l’eau d’un château d’eau |
| **cinétique** | un objet en mouvement : une moto, le vent, l’eau d’une rivière |
| **chimique** | une pile, le gaz butane, le charbon de bois, les aliments |
| **électrique** | un circuit parcouru par un courant |
| **lumineuse** (rayonnement) | le Soleil, une lampe |
| **thermique** | un corps chaud : l’eau du thé, un fer à repasser |`,
    },
    {
      titre: '2. Énergie potentielle et énergie cinétique',
      texte: `**Énergie potentielle de pesanteur.** Elle dépend de la masse et de la hauteur :

$$E_p = m \\times g \\times h$$

avec $m$ en kilogrammes, $g$ en N/kg et $h$, la hauteur au-dessus du sol, en mètres.

**Exemple.** Une mangue de 0,4 kg à 5 m du sol : 0,4 × 10 × 5 = 20 J (avec $g = 10$ N/kg).

**Énergie cinétique.** Elle dépend de la masse et de la vitesse :

$$E_c = \\frac{1}{2} \\times m \\times v^2$$

avec $v$ en **mètres par seconde** (on divise les km/h par 3,6).

**Exemple.** Une voiture de 1 000 kg roule à 72 km/h, c’est-à-dire 20 m/s : 0,5 × 1 000 × 20² = 200 000 J, soit 200 kJ.

**Conséquence.** Si la masse double, $E_c$ double. Si la **vitesse** double, $E_c$ est multipliée par **quatre** : voilà pourquoi un choc à grande vitesse est si grave.`,
    },
    {
      titre: '3. L’énergie mécanique pendant une chute',
      texte: `On appelle **énergie mécanique** la somme $E_m = E_p + E_c$.

On lâche la mangue de 0,4 kg à 5 m du sol, sans frottement :

| Hauteur | Énergie potentielle | Énergie cinétique | Énergie mécanique |
|---|---|---|---|
| 5 m | 20 J | 0 J | 20 J |
| 3 m | 12 J | 8 J | 20 J |
| 1 m | 4 J | 16 J | 20 J |
| 0 m, juste avant le choc | 0 J | 20 J | 20 J |

- l’énergie potentielle **se transforme** en énergie cinétique ;
- leur somme **ne change pas** : l’énergie mécanique se conserve.

**Et après le choc ?** La mangue s’arrête : les 20 J ont déformé le fruit et le sol et les ont un peu chauffés. Ils n’ont pas disparu.

**Principe.** L’énergie ne se crée pas et ne se perd pas : elle **se transforme** ou elle **passe d’un corps à un autre**.`,
    },
    {
      titre: '4. Les transformations d’énergie',
      texte: `Un appareil reçoit de l’énergie sous une forme et la rend sous une ou plusieurs autres formes.

| Appareil | Énergie reçue | Énergie utile |
|---|---|---|
| pile, batterie qui se décharge | chimique | électrique |
| batterie en charge | électrique | chimique |
| panneau solaire (photopile) | lumineuse | électrique |
| dynamo, éolienne | cinétique | électrique |
| ventilateur, moteur | électrique | cinétique |
| fer à repasser, bouilloire | électrique | thermique |
| lampe | électrique | lumineuse |

On représente ces transformations par une **chaîne d’énergie** :

Soleil, énergie lumineuse → panneau, énergie électrique → batterie, énergie chimique → lampe, énergie lumineuse.

À chaque étape, une partie de l’énergie part en **énergie thermique** : l’appareil s’échauffe.`,
    },
    {
      titre: '5. L’énergie électrique',
      texte: `**Puissance électrique.** Un appareil soumis à la tension $U$ et traversé par un courant $I$ reçoit la puissance :

$$P = U \\times I$$

avec $P$ en watts, $U$ en volts et $I$ en ampères.

**Énergie électrique.** S’il fonctionne pendant la durée $t$ :

$$E = P \\times t$$

| Unités | Puissance | Durée | Énergie |
|---|---|---|---|
| système international | watt (W) | seconde (s) | **joule (J)** |
| compteur électrique | kilowatt (kW) | heure (h) | **kilowattheure (kWh)** |

**Correspondance** : 1 kWh, c’est 1 000 W pendant 3 600 s : 1 000 × 3 600 = 3 600 000 J.

**Exemple.** Un ventilateur de 50 W marche 8 h : 0,05 × 8 = 0,4 kWh.

**Puissance maximale.** Un appareil porte des valeurs à ne pas dépasser. Un conducteur ohmique « 100 Ω ; 4 W » supporte au plus 0,2 A, car $R \\times I^2$ vaut alors 100 × 0,2² = 4 W.`,
    },
    {
      titre: '6. L’effet Joule',
      texte: `Quand un courant traverse un conducteur, celui-ci **s’échauffe** : c’est l’**effet Joule**. Une résistance transforme en chaleur **toute** l’énergie électrique qu’elle reçoit.

Comme $U = R \\times I$ et $P = U \\times I$, on obtient :

$$P = R \\times I^2 \\qquad E = R \\times I^2 \\times t$$

**Exemple.** Une résistance de 40 Ω parcourue par 5 A pendant 2 minutes : 40 × 5² × 120 = 120 000 J, soit 120 kJ.

- **Effet utile** : fer à repasser, bouilloire, chauffe-eau, fusible (il fond et protège l’installation).
- **Effet nuisible** : les fils, les moteurs, les ordinateurs chauffent. On perd de l’énergie et un câble trop fin peut provoquer un **incendie**. Ne branche jamais trop d’appareils puissants sur la même multiprise.`,
    },
    {
      titre: '7. Le rendement et la facture',
      texte: `**Rendement.** C’est le quotient de l’énergie **utile** par l’énergie **reçue** :

$$\\text{rendement} = \\frac{E_{utile}}{E_{reçue}}$$

Il n’a pas d’unité. Il est toujours **inférieur à 1** ; on l’écrit souvent en pourcentage.

**Exemple.** Un moteur reçoit 500 J et fournit 350 J d’énergie cinétique : 350 ÷ 500 = 0,7, soit 70 %. Les 150 J restants sont perdus en chaleur.

**Le long d’une chaîne, les rendements se multiplient.** Une batterie (90 %) alimente une lampe à DEL (40 %) : 0,9 × 0,4 = 0,36, soit 36 %.

**Même lumière, moins d’énergie.** Une lampe à DEL de 8 W éclaire autant qu’une lampe à incandescence de 60 W, dont 95 % de l’énergie part en chaleur.

**La facture.** Le compteur mesure l’énergie en kWh. Le prix du kWh **augmente par tranches** : au Sénégal, en 2026, pour un petit abonnement domestique, 82 F CFA jusqu’à 150 kWh par mois, environ 136 F de 150 à 250 kWh et 159 F au-delà, sans les taxes ni la redevance.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode** :
- nommer l’énergie **reçue**, l’énergie **utile** et l’énergie **perdue** ;
- choisir les unités : W et s pour des joules, kW et h pour des kWh ;
- convertir **avant** de calculer : grammes en kilogrammes, km/h en m/s, minutes en secondes ;
- pour un rendement, vérifier que le résultat est compris entre 0 et 1.

**Erreurs fréquentes** :
- oublier le carré dans $E_c$ ou dans $R \\times I^2$ : 5² = 25, et non 10 ;
- confondre **kW** (puissance) et **kWh** (énergie) ;
- écrire « kW/h » : on multiplie la puissance par la durée, on ne divise pas ;
- dire que l’énergie est « consommée » au sens de disparue : elle est transformée ;
- croire qu’un appareil puissant coûte toujours cher : un fer de 1 200 W pendant 15 minutes consomme moins qu’un ventilateur de 50 W pendant 8 heures.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Conservation de l’énergie', texte: 'L’énergie ne se crée pas et ne se perd pas : elle se transforme ou passe d’un corps à un autre. Unité : le **joule** (J).' },
    { type: 'formule', titre: 'Énergie mécanique', texte: '$E_p = m \\times g \\times h$ ; $E_c = \\dfrac{1}{2} m v^2$ ; $E_m = E_p + E_c$. Sans frottement, $E_m$ ne change pas.' },
    { type: 'formule', titre: 'Énergie électrique', texte: '$P = U \\times I$ et $E = P \\times t$. En W et s : joules ; en kW et h : kilowattheures. 1 kWh vaut 3,6 millions de joules.' },
    { type: 'formule', titre: 'Effet Joule', texte: 'Un conducteur parcouru par un courant chauffe : $P = R \\times I^2$ et $E = R \\times I^2 \\times t$.' },
    { type: 'formule', titre: 'Rendement', texte: 'Énergie utile ÷ énergie reçue : toujours inférieur à 1. Les rendements d’une chaîne se multiplient.' },
  ],
  visualisations: [
    {
      widget: 'labo-3e',
      titre: 'L’énergie cinétique sur la route',
      consigne: 'Fais passer la voiture de 36 à 72 km/h : par combien Ec est-elle multipliée ? À quelle vitesse la voiture a-t-elle à peu près la même énergie que le camion à 18 km/h ?',
      props: { mode: 'cinetique' },
    },
    {
      widget: 'labo-3e',
      titre: 'Du watt au kilowattheure',
      consigne: 'Cherche deux appareils et deux durées qui donnent presque la même énergie en un mois.',
      props: { mode: 'facture' },
    },
  ],
  exemples: [
    {
      titre: 'Trouver la vitesse d’un objet qui tombe',
      enonce: 'Une noix de coco de 1,5 kg tombe d’une hauteur de 7,2 m. Calcule son énergie potentielle au départ, puis sa vitesse juste avant de toucher le sol (g = 10 N/kg, sans frottement).',
      etapes: [
        'Énergie potentielle au départ : 1,5 × 10 × 7,2 = 108 J.',
        'Juste avant le sol, la hauteur est nulle : toute l’énergie est devenue cinétique. Ec vaut donc 108 J.',
        'On cherche v dans 0,5 × 1,5 × v² = 108, donc v² vaut 108 ÷ 0,75 = 144.',
        'La racine carrée de 144 est 12.',
      ],
      conclusion: 'La noix de coco arrive au sol à **12 m/s**, soit 43,2 km/h.',
    },
    {
      titre: 'Calculer un rendement',
      enonce: 'Une bouilloire de 1 500 W chauffe de l’eau pendant 4 minutes. L’eau reçoit 306 kJ. Calcule le rendement de la bouilloire.',
      etapes: [
        'Durée en secondes : 4 × 60 = 240 s.',
        'Énergie électrique reçue : 1 500 × 240 = 360 000 J, soit 360 kJ.',
        'Énergie utile : celle que l’eau reçoit, 306 kJ.',
        'Rendement : 306 ÷ 360 = 0,85.',
      ],
      conclusion: 'Le rendement est de **85 %** ; 54 kJ ont chauffé la bouilloire et l’air.',
    },
    {
      titre: 'Estimer la consommation d’une maison',
      enonce: 'Une famille utilise chaque jour 5 lampes à DEL de 8 W pendant 5 h, un réfrigérateur de 120 W qui marche 10 h et une télévision de 80 W pendant 4 h. Calcule l’énergie consommée en 30 jours et son prix à 82 F CFA le kWh.',
      etapes: [
        'Lampes : 5 × 8 = 40 W, puis 0,04 × 5 = 0,2 kWh par jour.',
        'Réfrigérateur : 0,12 × 10 = 1,2 kWh. Télévision : 0,08 × 4 = 0,32 kWh.',
        'Total d’un jour : 0,2 + 1,2 + 0,32 = 1,72 kWh.',
        'En 30 jours : 1,72 × 30 = 51,6 kWh. C’est moins de 150 kWh : tout est dans la première tranche.',
        'Prix : 51,6 × 82 = 4 231,2.',
      ],
      conclusion: 'La famille consomme **51,6 kWh** par mois, soit environ **4 231 F CFA** hors taxes et redevance.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quelle forme d’énergie possède un fruit immobile sur une branche haute ?',
      reponse: { type: 'choix', options: ['cinétique', 'potentielle de pesanteur', 'électrique', 'lumineuse'], correct: 1 },
      corrige: ['Le fruit est en hauteur et ne bouge pas : il possède de l’énergie **potentielle de pesanteur**.'],
    },
    {
      niveau: 1,
      enonce: 'Un panneau solaire transforme l’énergie lumineuse en énergie…',
      reponse: { type: 'texte', attendu: ['électrique', 'energie électrique', 'énergie électrique', 'electrique'] },
      corrige: ['Il fournit de l’énergie **électrique**, avec un rendement d’environ 20 %.'],
    },
    {
      niveau: 1,
      enonce: 'Un seau de 12 kg est au bord d’une terrasse, à 4 m du sol. Calcule son énergie potentielle, en joules (g = 10 N/kg).',
      reponse: { type: 'nombre', valeur: 480 },
      corrige: ['Ep = m × g × h.', '12 × 10 × 4 = 480 : l’énergie potentielle est de **480 J**.'],
    },
    {
      niveau: 1,
      enonce: 'Un fer à repasser de 1,2 kW fonctionne pendant 2 heures. Quelle énergie consomme-t-il, en kWh ?',
      reponse: { type: 'nombre', valeur: 2.4 },
      corrige: ['E = P × t, avec P en kW et t en heures.', '1,2 × 2 = 2,4 : il consomme **2,4 kWh**.'],
    },
    {
      niveau: 2,
      enonce: 'Une balle de tennis de 60 g est lancée à 90 km/h. Calcule son énergie cinétique, en joules.',
      reponse: { type: 'nombre', valeur: 18.75 },
      indice: 'Convertis d’abord la masse en kg et la vitesse en m/s.',
      corrige: ['60 g, c’est 0,06 kg, et 90 ÷ 3,6 = 25 m/s.', '0,5 × 0,06 × 25² = 18,75 : l’énergie cinétique est de **18,75 J**.'],
    },
    {
      niveau: 2,
      enonce: 'Une moto passe de 30 km/h à 90 km/h. Son énergie cinétique est multipliée par…',
      reponse: { type: 'choix', options: ['3', '6', '9', '60'], correct: 2 },
      corrige: ['La vitesse est multipliée par 3, et Ec dépend du carré de la vitesse.', '3² = 9 : Ec est multipliée par **9**.'],
    },
    {
      niveau: 2,
      enonce: 'Une résistance de 50 Ω est parcourue par un courant de 2 A pendant 3 minutes. Calcule l’énergie transformée en chaleur, en kilojoules.',
      reponse: { type: 'nombre', valeur: 36 },
      corrige: ['3 × 60 = 180 s.', 'E = R × I² × t, donc 50 × 2² × 180 = 36 000 J.', 'La résistance dégage **36 kJ**.'],
    },
    {
      niveau: 2,
      enonce: 'Le moteur d’une pompe reçoit 900 kJ et fournit à l’eau un travail de 540 kJ. Calcule son rendement, en pourcentage.',
      reponse: { type: 'nombre', valeur: 60 },
      corrige: ['540 ÷ 900 = 0,6.', 'Le rendement est de **60 %** ; 360 kJ sont perdus.'],
    },
    {
      niveau: 2,
      enonce: 'Une lampe porte l’inscription « 12 V ; 6 W ». Quelle est l’intensité du courant qui la traverse quand elle brille normalement, en ampères ?',
      reponse: { type: 'nombre', valeur: 0.5 },
      corrige: ['P = U × I, donc I = P ÷ U.', '6 ÷ 12 = 0,5 : l’intensité est de **0,5 A**.'],
    },
    {
      niveau: 3,
      enonce: 'Le compteur d’une maison avance de 0,3 kWh pendant qu’un fer à repasser, seul appareil en marche, fonctionne 15 minutes. Quelle est la puissance du fer, en watts ?',
      reponse: { type: 'nombre', valeur: 1200 },
      indice: '15 minutes, c’est un quart d’heure.',
      corrige: ['P = E ÷ t, avec t en heures : 15 ÷ 60 = 0,25 h.', '0,3 ÷ 0,25 = 1,2 kW : le fer a une puissance de **1 200 W**.'],
    },
    {
      niveau: 3,
      enonce: 'Un camion de 8 000 kg roule à 18 km/h. À quelle vitesse, en km/h, une voiture de 1 280 kg a-t-elle la même énergie cinétique ?',
      reponse: { type: 'nombre', valeur: 45 },
      corrige: ['18 ÷ 3,6 = 5 m/s. Ec du camion : 0,5 × 8 000 × 5² = 100 000 J.', 'Pour la voiture, v² vaut 100 000 ÷ 640 = 156,25, donc v vaut 12,5 m/s.', '12,5 × 3,6 = 45 : la voiture roule à **45 km/h**.'],
    },
    {
      niveau: 3,
      enonce: 'Une école remplace 20 lampes de 60 W par 20 lampes à DEL de 8 W. Elles sont allumées 4 h par jour, 25 jours par mois. Quelle énergie économise-t-elle en un mois ? Chaque DEL coûte 1 500 F CFA. Au bout de combien de mois l’achat est-il remboursé, si le kWh revient à 100 F CFA ? Rédige ta démarche.',
      reponse: { type: 'libre' },
      corrige: ['Économie de puissance : 60 − 8 = 52 W par lampe, donc 20 × 52 = 1 040 W, soit 1,04 kW.', 'Durée en un mois : 4 × 25 = 100 h. Énergie économisée : 1,04 × 100 = 104 kWh.', 'Argent économisé : 104 × 100 = 10 400 F CFA par mois. Achat : 20 × 1 500 = 30 000 F CFA.', '30 000 ÷ 10 400 vaut environ 2,9 : l’achat est remboursé au bout de **3 mois**.'],
    },
  ],
  questions: [
    { question: 'Une balle lâchée rebondit de moins en moins haut. L’énergie mécanique se conserve-t-elle ?', reponse: 'Non : à chaque rebond, une partie de l’énergie passe dans la déformation et l’échauffement de la balle et du sol. L’énergie totale, elle, se conserve.' },
    { question: 'Pourquoi une lampe à incandescence est-elle si chaude ?', reponse: 'Son filament transforme par effet Joule presque toute l’énergie en chaleur ; environ 5 % seulement devient de la lumière.' },
    { question: 'Le rendement d’une machine peut-il dépasser 1 ?', reponse: 'Non : elle fournirait plus d’énergie qu’elle n’en reçoit. Or l’énergie ne se crée pas.' },
    { question: 'Pourquoi le réfrigérateur pèse-t-il lourd dans la facture alors que sa puissance est modeste ?', reponse: 'Parce qu’il marche de nombreuses heures chaque jour : l’énergie dépend de la puissance et de la durée.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Suivre l’énergie à la trace',
    objectif: 'Observer des transformations d’énergie, calculer un rendement et comparer des appareils.',
    consignes: [
      'Ouvre l’atelier « La mangue, la batterie et la maison » (partie Simulation 3D et TP) en mode guidé, au poste « Laisser tomber ».',
      'Arrête la mangue à trois hauteurs ; relève Ep et Ec, puis calcule leur somme.',
      'Au poste « Chaîne d’énergie », compare la lampe à incandescence et la lampe à DEL alimentées par la même batterie pendant 10 minutes.',
      'Au poste « Maison », relève la consommation du mois avec chaque sorte de lampes, puis fais défiler la journée.',
    ],
    questions: [
      { question: 'Que remarques-tu pour Ep + Ec pendant la chute ?', reponse: 'La somme reste égale à l’énergie de départ : 20 J pour la mangue lâchée de 5 m.' },
      { question: 'Quel est le rendement total de chaque chaîne batterie et lampe ?', reponse: '4,5 % avec la lampe à incandescence (0,9 × 0,05) et 36 % avec la DEL (0,9 × 0,4).' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : comparer deux lampes et leur rendement',
    duree: '55 min',
    objectifs: ['Mesurer ou lire une puissance et une durée.', 'Calculer une énergie reçue, une énergie utile et un rendement.', 'Choisir l’appareil le plus économe pour un même service.'],
    prerequis: ['E = P × t et rendement (cours, parties 5 et 7).', 'Lecture d’un ampèremètre et d’un voltmètre (P6).'],
    problematique: 'Deux lampes éclairent autant. Laquelle choisir, et pourquoi ?',
    hypotheses: ['La lampe la plus puissante éclaire toujours mieux.', 'La lampe qui chauffe le moins gaspille le moins d’énergie.'],
    materiel: {
      virtuel: ['Atelier « La mangue, la batterie et la maison » : sources et récepteurs de 12 V, joulemètre, rubans d’énergie.'],
      reel: ['Une batterie ou une alimentation de 12 V', 'Une lampe à incandescence et une lampe à DEL, toutes deux de 12 V', 'Un interrupteur et des fils', 'Un ampèremètre et un voltmètre', 'Un thermomètre'],
    },
    securite: ['Travailler sous 12 V seulement, jamais sur le secteur.', 'Laisser refroidir les lampes avant de les toucher.', 'Ne pas relier directement les deux bornes d’une batterie.'],
    protocole: [
      'Alimenter la lampe à incandescence sous 12 V ; relever la tension et l’intensité, puis calculer la puissance.',
      'Approcher le thermomètre à 2 cm de la lampe pendant 3 minutes et noter la température.',
      'Recommencer avec la lampe à DEL, dans les mêmes conditions.',
      'Dans l’atelier, relever l’énergie reçue et l’énergie utile des deux lampes en 10 minutes, puis calculer les rendements.',
    ],
    tableau: {
      titre: 'Deux lampes, batterie de 12 V, 10 minutes de marche',
      colonnes: [{ nom: 'Lampe' }, { nom: 'Puissance (W)' }, { nom: 'Énergie reçue (J)' }, { nom: 'Énergie lumineuse utile (J)' }, { nom: 'Rendement de la lampe' }],
      lignes: [
        ['À incandescence', '', '', '', ''],
        ['À DEL', '', '', '', ''],
      ],
      attendu: ['Incandescence : 20 W, 12 000 J reçus, 600 J utiles, 5 %.', 'DEL : 2,5 W, 1 500 J reçus, 600 J utiles, 40 %.'],
    },
    observations: ['Note laquelle des deux lampes chauffe le plus.', 'Compare la largeur des rubans rouges dans l’atelier.'],
    questions: [
      { question: 'Les deux lampes donnent-elles la même énergie lumineuse ? Reçoivent-elles la même énergie électrique ?', reponse: 'Elles donnent toutes deux 600 J de lumière, mais la lampe à incandescence reçoit huit fois plus d’énergie électrique.' },
      { question: 'Où passe l’énergie qui n’est pas transformée en lumière ?', reponse: 'Elle chauffe la lampe et l’air : c’est de l’énergie thermique.' },
    ],
    conclusion: 'À éclairement égal, la lampe à DEL reçoit huit fois moins d’énergie : son rendement est de 40 % contre 5 %. Le reste part en chaleur.',
    criteres: ['Mesures notées avec leurs unités.', 'Durée convertie en secondes pour obtenir des joules.', 'Rendements compris entre 0 et 1.', 'Conclusion qui distingue énergie reçue, utile et perdue.'],
    sources: sourcesAtelier('Énergie et rendement', 'La mangue, la batterie et la maison', 'energie-rendement'),
  },
  quiz: [
    { question: 'Pendant une chute sans frottement, l’énergie mécanique…', options: ['augmente', 'diminue', 'reste constante', 'devient nulle'], correct: 2, explication: 'Ce que perd l’énergie potentielle, l’énergie cinétique le gagne.' },
    { question: 'L’unité affichée par un compteur électrique est…', options: ['le watt', 'le kilowattheure', 'le volt', 'l’ampère'], correct: 1, explication: 'Le compteur mesure une énergie : puissance en kW multipliée par durée en h.' },
    { question: 'L’effet Joule est utile dans…', options: ['un ventilateur', 'une télévision', 'un fer à repasser', 'un panneau solaire'], correct: 2, explication: 'On veut que le fer chauffe. Ailleurs, l’échauffement est une perte.' },
    { question: 'Un appareil reçoit 200 J et rend 50 J utiles. Son rendement est de…', options: ['400 %', '50 %', '25 %', '4 %'], correct: 2, explication: '50 ÷ 200 = 0,25, soit 25 %.' },
    { question: 'Si la vitesse d’une voiture double, son énergie cinétique est…', options: ['la même', 'multipliée par 2', 'multipliée par 4', 'divisée par 2'], correct: 2, explication: 'Ec dépend du carré de la vitesse : 2² = 4.' },
  ],
  references: references('Énergie et rendement'),
};

export default P7;
