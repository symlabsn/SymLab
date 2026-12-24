// Physique-chimie 4e, P8 : Réflexion et réfraction de la lumière.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Angles de réfraction calculés avec n(air) = 1,00, n(eau) = 1,33, n(verre) = 1,50.
import { REDACTION, references, sourcesFiche } from './commun.js';

const P8 = {
  ref: 'pc-4e:P8',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Utiliser les lois de la réflexion.',
    'Construire l’image d’un objet donnée par un miroir plan et en donner les caractéristiques.',
    'Reconnaître la réflexion et la réfraction dans la vie courante.',
  ],
  prerequis: ['Propagation rectiligne et rayon lumineux (chapitre P7).', 'Symétrie axiale et mesure d’angles au rapporteur (mathématiques).'],
  cours: [
    {
      titre: '1. La réflexion sur un miroir plan',
      texte: `Un rayon lumineux qui arrive sur un miroir plan repart dans une autre direction : il est **réfléchi**.

Vocabulaire : le rayon qui arrive est le **rayon incident** ; il touche le miroir au **point d’incidence** I ; la **normale** est la droite perpendiculaire au miroir en I ; le rayon qui repart est le **rayon réfléchi**. L’**angle d’incidence** i est l’angle entre le rayon incident et la normale ; l’**angle de réflexion** r est l’angle entre le rayon réfléchi et la normale.

**Lois de la réflexion :**
- le rayon réfléchi est dans le **plan d’incidence**, formé par le rayon incident et la normale ;
- l’angle de réflexion est **égal** à l’angle d’incidence : **r = i**.

Attention : les angles se mesurent par rapport à la **normale**, pas par rapport à la surface du miroir. Un rayon qui arrive le long de la normale (i = 0°) repart sur lui-même.`,
    },
    {
      titre: '2. L’image donnée par un miroir plan',
      texte: `Quand on regarde un objet A dans un miroir, les rayons réfléchis qui entrent dans l’œil semblent venir d’un point A′ situé derrière le miroir : c’est l’**image** de A.

**A′ est le symétrique de A par rapport au plan du miroir.** Pour construire l’image d’un objet AB, on construit les symétriques A′ et B′ de ses points.

**Caractéristiques de l’image :**
- elle est **derrière** le miroir, à la même distance que l’objet ;
- elle a **la même taille** que l’objet ;
- elle est **droite** (pas renversée haut-bas), mais la gauche et la droite sont échangées : l’image de la main droite ressemble à une main gauche ;
- elle est **virtuelle** : on ne peut pas la recueillir sur un écran.

Pour tracer le chemin de la lumière qui va de A à l’œil en passant par le miroir, on joint A′ à l’œil : la droite coupe le miroir au point d’incidence I ; la lumière suit le trajet A → I → œil.`,
    },
    {
      titre: '3. La réfraction',
      texte: `Quand la lumière passe d’un milieu transparent à un autre (de l’air dans l’eau, par exemple), elle change de direction à la surface de séparation : c’est la **réfraction**. Le rayon qui entre dans le deuxième milieu est le **rayon réfracté** ; l’**angle de réfraction** r est mesuré entre ce rayon et la normale. Une petite partie de la lumière est aussi réfléchie.

- De l’air vers l’eau ou le verre, le rayon réfracté **se rapproche de la normale** : r est plus petit que i (avec i = 40° dans l’eau, r ≈ 29°).
- De l’eau ou du verre vers l’air, il **s’écarte de la normale** : r est plus grand que i. Au-delà d’un certain angle (environ 49° pour l’eau), la lumière ne sort plus : elle est entièrement réfléchie (**réflexion totale**), ce qu’utilisent les fibres optiques.
- Sous incidence normale (i = 0°), le rayon traverse **sans être dévié**.`,
    },
    {
      titre: '4. Dans la vie courante',
      texte: `**Réflexion** : miroirs de salle de bain, rétroviseurs, catadioptres des vélos et bandes réfléchissantes des gilets, qui renvoient la lumière des phares vers le conducteur.

**Réfraction** : une cuillère plongée dans un verre d’eau paraît brisée ; le fond d’une bassine ou d’une piscine paraît moins profond qu’il ne l’est ; un poisson paraît plus près de la surface qu’il n’est réellement. Dans chaque cas, la lumière venant de l’objet immergé est déviée en sortant de l’eau, et l’œil, qui suppose une propagation en ligne droite, voit l’objet ailleurs. Les loupes, les lunettes et l’œil lui-même utilisent la réfraction (lentilles, étudiées en 3e).`,
    },
  ],
  essentiel: [
    { type: 'regle', titre: 'Lois de la réflexion', texte: 'Le rayon réfléchi est dans le plan d’incidence ; r = i, les angles étant mesurés par rapport à la normale.' },
    { type: 'propriete', titre: 'Image dans un miroir plan', texte: 'Symétrique de l’objet par rapport au miroir : virtuelle, derrière le miroir, même taille, droite, gauche et droite échangées.' },
    { type: 'definition', titre: 'Réfraction', texte: 'Changement de direction de la lumière quand elle passe d’un milieu transparent à un autre.' },
    { type: 'propriete', titre: 'Sens de la déviation', texte: 'Air → eau ou verre : le rayon se rapproche de la normale (r < i). Eau → air : il s’en écarte (r > i).' },
  ],
  visualisations: [
    {
      widget: 'optique-labo',
      titre: 'Miroir plan',
      consigne: 'Change l’angle d’incidence, note i et r, puis affiche l’image A′ de la source.',
      props: { mode: 'reflexion' },
    },
    {
      widget: 'optique-labo',
      titre: 'Réfraction à la surface de l’eau et du verre',
      consigne: 'Compare r et i pour l’air vers l’eau, l’air vers le verre, puis l’eau vers l’air.',
      props: { mode: 'refraction', passage: 'air-eau' },
    },
  ],
  exemples: [
    {
      titre: 'Angle avec le miroir ou avec la normale ?',
      enonce: 'Un rayon arrive sur un miroir plan en faisant un angle de 30° avec la surface du miroir. Que valent l’angle d’incidence, l’angle de réflexion et l’angle entre le rayon incident et le rayon réfléchi ?',
      etapes: ['La normale est perpendiculaire au miroir : l’angle d’incidence vaut 90° − 30° = 60°.', 'Loi de la réflexion : r = i = 60°.', 'Angle entre les deux rayons : 60° + 60° = 120°.'],
      conclusion: 'i = **60°**, r = **60°**, et les deux rayons forment un angle de **120°**.',
    },
    {
      titre: 'Où est l’image ?',
      enonce: 'Une bougie est posée à 40 cm devant un miroir plan vertical. Où se trouve son image et à quelle distance de la bougie ?',
      etapes: ['L’image est le symétrique de la bougie par rapport au miroir : elle est 40 cm derrière le miroir.', 'Distance bougie–image : 40 + 40 = 80 cm.'],
      conclusion: 'L’image est **40 cm derrière le miroir**, à **80 cm** de la bougie.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Un rayon arrive sur un miroir plan avec un angle d’incidence de 35°. Que vaut l’angle de réflexion (en degrés) ?',
      reponse: { type: 'nombre', valeur: 35 },
      corrige: ['Loi de la réflexion : r = i.', 'r = **35°**.'],
    },
    {
      niveau: 1,
      enonce: 'L’image d’un objet dans un miroir plan est :',
      reponse: { type: 'choix', options: ['devant le miroir, plus petite', 'le symétrique de l’objet par rapport au miroir', 'renversée haut-bas', 'visible sur un écran'], correct: 1 },
      corrige: ['L’image est le **symétrique** de l’objet par rapport au plan du miroir ; elle est virtuelle, droite et de même taille.'],
    },
    {
      niveau: 2,
      enonce: 'Un rayon fait un angle de 25° avec la surface d’un miroir. Quel est l’angle d’incidence (en degrés) ?',
      reponse: { type: 'nombre', valeur: 65 },
      corrige: ['L’angle d’incidence se mesure par rapport à la normale, perpendiculaire au miroir.', 'Calcul : 90 − 25 = 65.', 'i = **65°** (et donc r = 65°).'],
    },
    {
      niveau: 2,
      enonce: 'Awa se tient à 1,5 m d’un grand miroir. À quelle distance d’elle-même voit-elle son image (en m) ?',
      reponse: { type: 'nombre', valeur: 3 },
      corrige: ['Son image est 1,5 m derrière le miroir.', 'Distance Awa–image : 1,5 + 1,5 = 3 m.'],
    },
    {
      niveau: 2,
      enonce: 'Un rayon passe de l’air dans l’eau avec un angle d’incidence de 40°. L’angle de réfraction vaut environ :',
      reponse: { type: 'choix', options: ['0°', '29°', '40°', '52°'], correct: 1 },
      corrige: ['De l’air vers l’eau, le rayon se rapproche de la normale : r est plus petit que i.', 'Seule la valeur **29°** convient (le matériel virtuel donne 28,9°).'],
    },
    {
      niveau: 3,
      enonce: 'Une cuillère plongée en biais dans un verre d’eau paraît brisée à la surface. Explique ce phénomène en décrivant le trajet de la lumière qui va de la partie immergée de la cuillère jusqu’à l’œil.',
      reponse: { type: 'libre' },
      indice: 'La lumière passe de l’eau dans l’air : de quel côté de la normale est-elle déviée ? Où l’œil croit-il qu’elle vient ?',
      corrige: ['La lumière qui part de la partie immergée passe de l’eau dans l’air : elle est réfractée et s’écarte de la normale.', 'L’œil prolonge en ligne droite les rayons qu’il reçoit : il voit la partie immergée plus haut qu’elle n’est. La cuillère semble donc pliée à la surface de l’eau.'],
    },
  ],
  questions: [
    { question: 'Pourquoi l’image d’un miroir plan est-elle dite virtuelle ?', reponse: 'Parce que la lumière ne passe pas réellement par l’image, située derrière le miroir : on ne peut pas la recueillir sur un écran.' },
    { question: 'Quand un rayon traverse-t-il la surface de l’eau sans être dévié ?', reponse: 'Quand il arrive perpendiculairement à la surface, c’est-à-dire le long de la normale (i = 0°).' },
  ],
  activite: {
    type: 'tp',
    titre: 'Vérifier les lois de la réflexion et observer la réfraction',
    objectif: 'Mesurer des angles d’incidence et de réflexion, puis comparer les angles d’incidence et de réfraction.',
    consignes: [
      'Avec le miroir virtuel (partie 6), note au moins trois couples (i ; r).',
      'Affiche l’image A′ et vérifie qu’elle est le symétrique de A.',
      'Avec la réfraction, note trois couples (i ; r) pour l’air vers l’eau, puis pour l’eau vers l’air.',
    ],
    questions: [
      { question: 'Que remarques-tu pour la réflexion ?', reponse: 'Pour chaque mesure, r = i.' },
      { question: 'Que remarques-tu pour la réfraction de l’air vers l’eau ?', reponse: 'r est toujours plus petit que i (sauf pour i = 0°) : le rayon se rapproche de la normale.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : les lois de la réflexion',
    duree: '50 min',
    objectifs: ['Mesurer des angles d’incidence et de réflexion au rapporteur.', 'Énoncer les lois de la réflexion.'],
    prerequis: ['Vocabulaire de la réflexion (cours, partie 1).', 'Mesurer un angle au rapporteur.'],
    problematique: 'Quelle relation existe-t-il entre l’angle d’incidence et l’angle de réflexion sur un miroir plan ?',
    hypotheses: ['L’angle de réflexion est égal à l’angle d’incidence.', 'L’angle de réflexion dépend de la couleur ou de la puissance de la lampe.'],
    materiel: {
      virtuel: ['Miroir plan et laser (optique-labo, mode réflexion).'],
      reel: ['Une lampe munie d’une fente (ou un pointeur laser manipulé par le professeur)', 'Un petit miroir plan sur un support', 'Une feuille avec un rapporteur imprimé (disque gradué)', 'Un crayon et une règle'],
    },
    securite: ['Ne jamais diriger le faisceau d’un laser vers les yeux, ni directement ni par réflexion.', 'Manipuler le miroir avec précaution : ses bords peuvent couper.'],
    protocole: [
      'Poser le miroir sur le diamètre du disque gradué, sa face réfléchissante vers le centre ; tracer la normale au point d’incidence.',
      'Envoyer un rayon vers le point d’incidence avec un angle d’incidence de 20°, repérer le rayon réfléchi et lire l’angle de réflexion.',
      'Recommencer pour 30°, 45° et 60°, puis changer de lampe ou de couleur de filtre.',
      'Comparer les angles dans le tableau.',
    ],
    tableau: {
      titre: 'Angles mesurés',
      colonnes: [{ nom: 'Angle d’incidence i' }, { nom: 'Angle de réflexion r' }, { nom: 'Écart r − i' }],
      lignes: [
        ['20°', '', ''],
        ['30°', '', ''],
        ['45°', '', ''],
        ['60°', '', ''],
      ],
      attendu: ['Pour chaque ligne, r = i à un ou deux degrés près (précision du rapporteur et largeur du faisceau).'],
    },
    observations: ['Trace sur la feuille le rayon incident, la normale et le rayon réfléchi pour chaque mesure.', 'Observe si le rayon réfléchi reste à plat sur la feuille.'],
    questions: [
      { question: 'Que remarques-tu en comparant r et i ?', reponse: 'Ils sont égaux, aux erreurs de mesure près : r = i.', indices: ['Regarde la dernière colonne du tableau.'] },
      { question: 'La couleur de la lumière change-t-elle le résultat ?', reponse: 'Non : la loi r = i est la même pour toutes les lumières. La deuxième hypothèse est fausse.' },
      { question: 'Le rayon réfléchi sort-il du plan de la feuille ?', reponse: 'Non : il reste dans le plan formé par le rayon incident et la normale (le plan d’incidence).' },
    ],
    conclusion: 'Le rayon réfléchi est dans le plan d’incidence et l’angle de réflexion est égal à l’angle d’incidence (r = i), les angles étant mesurés par rapport à la normale au miroir.',
    criteres: ['La normale est tracée et les angles sont mesurés à partir d’elle.', 'Le tableau est complet, avec les unités.', 'Les deux lois sont énoncées.'],
    sources: sourcesFiche('Réflexion et réfraction de la lumière', 'banc d’optique (réflexion r = i ; réfraction par la loi de Snell-Descartes)'),
  },
  quiz: [
    { question: 'L’angle d’incidence est mesuré entre le rayon incident et :', options: ['la surface du miroir', 'la normale', 'le rayon réfléchi', 'l’horizontale'], correct: 1, explication: 'Les angles se mesurent par rapport à la normale.' },
    { question: 'De l’air vers l’eau, le rayon réfracté :', options: ['s’écarte de la normale', 'se rapproche de la normale', 'n’est jamais dévié', 'revient dans l’air'], correct: 1, explication: 'L’angle de réfraction est plus petit que l’angle d’incidence.' },
    { question: 'Une personne est à 2 m d’un miroir plan. Son image est :', options: ['à 2 m devant le miroir', 'à 2 m derrière le miroir', 'à 4 m derrière le miroir', 'sur le miroir'], correct: 1, explication: 'L’image est symétrique de l’objet par rapport au miroir.' },
  ],
  references: references('Réflexion et réfraction de la lumière', 'physique'),
};

export default P8;
