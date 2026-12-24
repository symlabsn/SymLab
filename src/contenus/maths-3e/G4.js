// Mathématiques 3e, G4 : Géométrie dans l'espace (pyramides, cônes, sections). Contenu original
// SymLab ; notions vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const G4 = {
  ref: 'maths-3e:G4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Décrire une pyramide, une pyramide régulière et un cône de révolution.',
    'Construire et reconnaître un patron.',
    'Calculer des longueurs, l’aire latérale, l’aire totale et le volume.',
    'Utiliser le rapport de réduction pour une section parallèle à la base et calculer le volume d’un tronc.',
  ],
  prerequis: ['Aires du triangle, du carré et du disque.', 'Prisme droit et cylindre (5e), droites et plans de l’espace (4e).', 'Théorèmes de Pythagore et de Thalès.'],
  cours: [
    {
      titre: '1. La pyramide',
      texte: `Une **pyramide** est un solide formé :
- d’une **base** : un polygone ;
- de **faces latérales** : des triangles qui ont tous un sommet commun $S$, le **sommet** de la pyramide.

La **hauteur** est la distance $SH$ du sommet au plan de la base : $(SH)$ est **perpendiculaire** à ce plan. Le point $H$ n’est pas toujours au centre de la base, ni même à l’intérieur.

Si la base a $n$ côtés, la pyramide a $n + 1$ faces, $n + 1$ sommets et $2n$ arêtes. Une pyramide à base triangulaire est un **tétraèdre**.

Une pyramide est **régulière** quand sa base est un polygone régulier (triangle équilatéral, carré, hexagone régulier…) et que sa hauteur passe par le **centre** de la base. Ses faces latérales sont alors des triangles isocèles superposables.`,
    },
    {
      titre: '2. Le cône de révolution',
      texte: `En faisant tourner un triangle rectangle $SOA$ autour du côté $[SO]$ de l’angle droit, on obtient un **cône de révolution** :
- sa **base** est le disque de centre $O$ et de rayon $OA$ ;
- son **sommet** est $S$ et sa **hauteur** est $SO$ ;
- $[SA]$ est une **génératrice**. Toutes les génératrices ont la même longueur.

Le triangle $SOA$ est rectangle en $O$ ; avec $h = SO$, $r = OA$ et $g = SA$, le théorème de Pythagore donne

$$g^2 = r^2 + h^2$$`,
    },
    {
      titre: '3. Les patrons',
      texte: `**Pyramide régulière.** Le patron comprend la base et des triangles isocèles superposables, un pour chaque côté.

**Cône.** Le patron comprend un disque (la base) et un **secteur de disque** dont le rayon est la génératrice $g$.

L’arc du secteur doit s’enrouler exactement autour de la base : sa longueur est $2\\pi r$. L’angle $\\alpha$ du secteur est donc

$$\\alpha = 360° \\times \\frac{r}{g}$$

Exemple : pour $r = 6$ cm et $h = 8$ cm, on a $g = 10$ cm et $\\alpha = 360° \\times 0{,}6 = 216°$.`,
    },
    {
      titre: '4. Aire latérale et aire totale',
      texte: `**Pyramide régulière.** Si $p$ est le périmètre de la base et $a$ la hauteur d’une face latérale (l’**apothème** de la pyramide) :

$$A_{latérale} = \\frac{p \\times a}{2}$$

**Cône de révolution** de rayon $r$ et de génératrice $g$ :

$$A_{latérale} = \\pi \\times r \\times g$$

L’**aire totale** est l’aire latérale augmentée de l’aire de la base.

Attention : la hauteur d’une face **n’est pas** la hauteur de la pyramide. On la calcule avec Pythagore, dans le triangle formé par le sommet, le centre de la base et le milieu d’un côté.`,
    },
    {
      titre: '5. Le volume',
      texte: `Une pyramide ou un cône occupe le **tiers** du prisme droit ou du cylindre de même base et de même hauteur.

$$V = \\frac{\\text{aire de la base} \\times \\text{hauteur}}{3}$$

Pour un cône de rayon $r$ et de hauteur $h$ : $V = \\frac{\\pi r^2 h}{3}$.

Exemple : une pyramide a pour base un carré de 12 cm de côté et pour hauteur 8 cm. L’aire de la base est $12 \\times 12 = 144$ cm² et le volume $144 \\times 8 \\div 3 = 384$ cm³.`,
    },
    {
      titre: '6. Section par un plan parallèle à la base',
      texte: `Un plan **parallèle à la base** coupe la pyramide selon un polygone de **même forme** que la base, et le cône selon un **disque**.

Le petit solide de sommet $S$ est une **réduction** du grand. Le rapport de réduction est

$$k = \\frac{SO'}{SO} = \\frac{SA'}{SA}$$

d’après le théorème de Thalès. Alors :
- les **longueurs** sont multipliées par $k$ ;
- les **aires** sont multipliées par $k^2$ ;
- les **volumes** sont multipliés par $k^3$.

Si on coupe à mi-hauteur, $k = \\frac{1}{2}$ : la section a une aire 4 fois plus petite que la base, et la pointe a un volume **8 fois** plus petit.`,
    },
    {
      titre: '7. Le tronc',
      texte: `La partie comprise entre la base et le plan de section est un **tronc** de pyramide ou de cône. Un seau, un abat-jour, une bassine ont cette forme.

$$V_{tronc} = V_{grand} - V_{petit} = V_{grand} \\times (1 - k^3)$$

**Retrouver la hauteur du solide entier.** Un seau a des rayons de 9 cm et 12 cm et une profondeur de 10 cm. On prolonge ses bords jusqu’au sommet $S$. Le rapport est $k = \\frac{9}{12} = 0{,}75$. La profondeur représente $1 - 0{,}75 = 0{,}25$ de la hauteur totale, donc $SO = 10 \\div 0{,}25 = 40$ cm.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode** :
- dessiner à part le **triangle rectangle** utile, en vraie forme ;
- calculer la longueur manquante avec Pythagore ;
- vérifier que toutes les longueurs sont dans la même unité ;
- pour une section : écrire $k$, puis choisir $k$, $k^2$ ou $k^3$.

**Erreurs fréquentes** :
- oublier de diviser par 3 dans un volume ;
- confondre la **hauteur** du cône et sa **génératrice** : la génératrice est toujours la plus longue ;
- utiliser le diamètre à la place du rayon ;
- multiplier un volume par $k$ au lieu de $k^3$ ;
- arrondir $\\pi$ dès la première ligne : mieux vaut garder la valeur exacte jusqu’à la fin.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Pyramide régulière', texte: 'Base : un polygone régulier ; la hauteur passe par le centre de la base.' },
    { type: 'propriete', titre: 'Génératrice', texte: 'Dans un cône de révolution, le carré de la génératrice est la somme des carrés du rayon et de la hauteur.' },
    { type: 'formule', titre: 'Aire latérale', texte: 'Cône : π × r × g. Pyramide régulière : périmètre de la base × hauteur d’une face ÷ 2.' },
    { type: 'formule', titre: 'Volume', texte: 'Aire de la base × hauteur ÷ 3, pour la pyramide comme pour le cône.' },
    { type: 'propriete', titre: 'Section parallèle à la base', texte: 'Rapport k : longueurs × k, aires × k², volumes × k³.' },
  ],
  visualisations: [
    {
      widget: 'cone-pyramide',
      titre: 'Du solide au patron',
      consigne: 'Change le solide et ses dimensions. Quelle partie du patron correspond à la génératrice ou à la hauteur d’une face ?',
      props: { vue: 'patron', solide: 'cone', base: 6, h: 8 },
    },
    {
      widget: 'cone-pyramide',
      titre: 'Couper parallèlement à la base',
      consigne: 'Déplace le plan de section. Pour quel rapport k la pointe a-t-elle la moitié du volume total ?',
      props: { vue: 'section', solide: 'carree', base: 6, h: 9, k: 0.5 },
    },
  ],
  exemples: [
    {
      titre: 'Un toit de case',
      enonce: 'Le toit d’une case est un cône de révolution de rayon 2,4 m et de hauteur 1,8 m. Calcule la longueur d’une génératrice, puis l’aire de paille à poser (π ≈ 3,14).',
      etapes: ['Pythagore : 2,4² + 1,8² = 9.', 'La génératrice mesure donc 3 m.', 'Aire latérale : 3,14 × 2,4 × 3 = 22,608.'],
      conclusion: 'La génératrice mesure 3 m et il faut environ 22,6 m² de paille.',
    },
    {
      titre: 'Une pyramide à base rectangulaire',
      enonce: 'SABCD a pour base le rectangle ABCD de centre O, AB = 6 cm, BC = 8 cm. Sa hauteur est SO = 12 cm. Calcule SA et le volume.',
      etapes: ['Dans ABC rectangle en B : 6² + 8² = 100, donc AC = 10 cm et OA = 5 cm.', 'Dans SOA rectangle en O : 12² + 5² = 169, donc SA = 13 cm.', 'Volume : 6 × 8 × 12 ÷ 3 = 192.'],
      conclusion: 'SA mesure 13 cm et le volume est 192 cm³.',
    },
    {
      titre: 'La contenance d’un seau',
      enonce: 'Un seau en forme de tronc de cône a un rayon de 9 cm au fond, 12 cm en haut et 10 cm de profondeur. Calcule sa contenance (π ≈ 3,14).',
      etapes: ['Le cône entier a une hauteur de 40 cm, et la partie manquante 30 cm.', 'Grand cône : 3,14 × 12² × 40 ÷ 3 = 6028,8.', 'Petit cône : 3,14 × 9² × 30 ÷ 3 = 2543,4.', 'Différence : 6028,8 − 2543,4 = 3485,4.'],
      conclusion: 'Le seau contient environ 3 485 cm³, soit près de 3,5 litres.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Une pyramide a 7 faces en tout. Combien de côtés a sa base ?', reponse: { type: 'nombre', valeur: 6 }, corrige: ['Une face est la base, il reste 7 − 1 = **6** faces latérales, donc 6 côtés.'] },
    { niveau: 1, enonce: 'Une génératrice d’un cône relie :', reponse: { type: 'choix', options: ['le sommet au centre de la base', 'le sommet à un point du cercle de base', 'deux points du cercle de base', 'le centre à un point du cercle'], correct: 1 }, corrige: ['Elle relie **le sommet à un point du cercle de base**.'] },
    { niveau: 1, enonce: 'Une pyramide a une base de 45 cm² et une hauteur de 8 cm. Calcule son volume, en cm³.', reponse: { type: 'nombre', valeur: 120 }, corrige: ['45 × 8 ÷ 3 = **120** cm³.'] },
    { niveau: 1, enonce: 'Un cône a un rayon de 9 cm et une hauteur de 12 cm. Calcule sa génératrice, en cm.', reponse: { type: 'nombre', valeur: 15 }, corrige: ['9² + 12² = 225.', '15² = 225 : la génératrice mesure **15** cm.'] },
    { niveau: 2, enonce: 'Calcule l’aire latérale de ce cône (rayon 9 cm, génératrice 15 cm), en cm², avec π ≈ 3,14.', reponse: { type: 'nombre', valeur: 423.9, tolerance: 0.6 }, corrige: ['3,14 × 9 × 15 = **423,9** cm².'] },
    { niveau: 2, enonce: 'Quel est l’angle du secteur de son patron, en degrés ?', reponse: { type: 'nombre', valeur: 216 }, corrige: ['360 × 9 ÷ 15 = **216**°.'] },
    { niveau: 2, enonce: 'Une pyramide régulière a pour base un carré de 10 cm de côté et pour hauteur 12 cm. Calcule la hauteur d’une face, en cm.', reponse: { type: 'nombre', valeur: 13 }, indice: 'Relie le centre de la base au milieu d’un côté.', corrige: ['Le centre est à 5 cm du milieu d’un côté.', '12² + 5² = 169 : la hauteur d’une face mesure **13** cm.'] },
    { niveau: 2, enonce: 'Calcule l’aire latérale de cette pyramide, en cm².', reponse: { type: 'nombre', valeur: 260 }, corrige: ['Quatre triangles de base 10 et de hauteur 13.', '4 × 10 × 13 ÷ 2 = **260** cm².'] },
    { niveau: 2, enonce: 'On coupe une pyramide de 540 cm³ au tiers de sa hauteur en partant du sommet. Quel est le volume de la petite pyramide, en cm³ ?', reponse: { type: 'nombre', valeur: 20 }, corrige: ['Le rapport est 1/3 et (1/3)³ = 1/27.', '540 ÷ 27 = **20** cm³.'] },
    { niveau: 3, enonce: 'Un tronc de cône a des bases d’aires 16 cm² et 100 cm² ; sa hauteur est 9 cm. Quelle est la hauteur du cône entier, en cm ?', reponse: { type: 'nombre', valeur: 15 }, indice: 'Le rapport des aires est k².', corrige: ['k² = 0,16, donc k = 0,4.', 'Le tronc représente 1 − 0,4 = 0,6 de la hauteur : 9 ÷ 0,6 = **15** cm.'] },
    { niveau: 3, enonce: 'Quel est le volume de ce tronc, en cm³ ?', reponse: { type: 'nombre', valeur: 468 }, corrige: ['Cône entier : 100 × 15 ÷ 3 = 500 cm³.', 'Petit cône : 16 × 6 ÷ 3 = 32 cm³.', '500 − 32 = **468** cm³.'] },
    { niveau: 3, enonce: 'Un verre conique est rempli jusqu’à la moitié de sa hauteur. Quelle fraction de sa contenance, en pourcentage, est occupée ?', reponse: { type: 'nombre', valeur: 12.5 }, corrige: ['(1/2)³ = 1/8.', '100 ÷ 8 = **12,5** %.'] },
  ],
  questions: [
    { question: 'Quelle est la différence entre une arête latérale et la hauteur d’une face dans une pyramide régulière ?', reponse: 'L’arête latérale joint le sommet à un sommet de la base. La hauteur d’une face joint le sommet au milieu d’un côté de la base : elle est plus courte.' },
    { question: 'Pourquoi la surface latérale d’un cône se déplie-t-elle en un secteur de disque ?', reponse: 'Toutes les génératrices ont la même longueur et partent du même point : une fois à plat, elles deviennent les rayons d’un même disque.' },
    { question: 'Deux récipients ont la même ouverture et la même profondeur ; l’un est cylindrique, l’autre conique. Lequel contient le plus ?', reponse: 'Le cylindre : il contient trois fois plus que le cône.' },
    { question: 'On double le rayon d’un cône sans changer sa hauteur. Que devient son volume ?', reponse: 'Il est multiplié par 4, car le rayon intervient au carré.' },
  ],
  activite: {
    type: 'investigation',
    titre: 'Fabriquer un cône de contenance connue',
    objectif: 'Construire un patron de cône et vérifier son volume avec du mil ou du sable.',
    consignes: ['Choisis un rayon de 6 cm et une hauteur de 8 cm. Calcule la génératrice et l’angle du secteur.', 'Trace le secteur sur du carton avec un compas et un rapporteur, découpe-le en laissant une languette, puis colle.', 'Remplis le cône de sable sec et verse-le dans une boîte cylindrique de même rayon et de même hauteur. Compte les versements.'],
    visualisation: { widget: 'cone-pyramide', titre: 'Le patron à tracer', props: { vue: 'patron', solide: 'cone', base: 6, h: 8, choixSolide: false } },
    questions: [
      { question: 'Quelles dimensions trouves-tu pour le secteur ?', reponse: 'Un rayon de 10 cm et un angle de 216°.' },
      { question: 'Combien de versements faut-il ?', reponse: 'Trois, à la précision du découpage près.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'Le volume d’une pyramide est égal à :', options: ['base × hauteur', 'base × hauteur ÷ 2', 'base × hauteur ÷ 3', 'périmètre × hauteur'], correct: 2, explication: 'Une pyramide occupe le tiers du prisme droit de même base et de même hauteur.' },
    { question: 'La section d’un cône par un plan parallèle à la base est :', options: ['un triangle', 'un disque', 'un secteur', 'un rectangle'], correct: 1, explication: 'C’est une réduction du disque de base.' },
    { question: 'Les longueurs sont divisées par 3. Le volume est divisé par :', options: ['3', '6', '9', '27'], correct: 3, explication: '3 × 3 × 3 = 27.' },
    { question: 'Un cône a un rayon de 5 cm et une génératrice de 13 cm. Sa hauteur mesure :', options: ['8 cm', '12 cm', '18 cm', '14 cm'], correct: 1, explication: '13² − 5² = 144 et 12² = 144.' },
    { question: 'La hauteur d’une pyramide régulière passe par :', options: ['un sommet de la base', 'le milieu d’un côté', 'le centre de la base', 'n’importe quel point'], correct: 2, explication: 'C’est une des deux conditions de la définition.' },
  ],
  references: references('Géométrie dans l’espace'),
};

export default G4;
