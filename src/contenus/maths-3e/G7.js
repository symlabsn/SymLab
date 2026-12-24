// Mathématiques 3e, G7 : Transformations du plan (translations et symétries successives, rotation).
// Contenu original SymLab ; notions vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const G7 = {
  ref: 'maths-3e:G7',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître et construire l’image d’une figure par une translation, une rotation ou une symétrie.',
    'Trouver les éléments d’une transformation : vecteur, axe, centre, angle.',
    'Remplacer deux translations ou deux symétries successives par une seule transformation.',
    'Utiliser les propriétés de conservation pour démontrer.',
  ],
  prerequis: ['Symétrie axiale (6e), symétrie centrale (5e), translation et rotation (4e).', 'Somme de vecteurs (G5).', 'Médiatrice, droite des milieux.'],
  cours: [
    {
      titre: '1. Les quatre transformations',
      texte: `Une transformation associe à chaque point $M$ du plan un point $M'$, son **image**.

- **Translation** de vecteur $\\vec{u}$ : $\\overrightarrow{MM'} = \\vec{u}$. On fait glisser la figure.
- **Symétrie centrale** de centre $O$ : $O$ est le milieu de $[MM']$. On fait un demi-tour.
- **Rotation** de centre $O$ et d’angle $\\alpha$ : $OM' = OM$ et $\\widehat{MOM'} = \\alpha$, dans le sens choisi. On fait tourner la figure.
- **Symétrie axiale** d’axe $(D)$ : $(D)$ est la médiatrice de $[MM']$. On retourne la figure, comme par un pliage.

La symétrie centrale est une rotation de 180°.

**Points invariants** (égaux à leur image) : aucun pour une translation de vecteur non nul, le centre pour une rotation, tous les points de l’axe pour une symétrie axiale.`,
    },
    {
      titre: '2. Ce que ces transformations conservent',
      texte: `Ces quatre transformations conservent :
- les **longueurs** et les **aires** ;
- les mesures des **angles** ;
- l’**alignement**, le **parallélisme** et les **milieux**.

L’image d’une droite est une droite, l’image d’un cercle est un cercle de même rayon, dont le centre est l’image du centre.

**Une différence importante.** La translation, la rotation et la symétrie centrale gardent le **sens de lecture** de la figure. La symétrie axiale le **change** : une main droite devient une main gauche. C’est le premier test pour reconnaître une transformation.

Pour la translation et la symétrie centrale, l’image d’une droite est une droite **parallèle**.`,
    },
    {
      titre: '3. Deux translations successives',
      texte: `On applique la translation de vecteur $\\vec{u}$, puis celle de vecteur $\\vec{v}$. Un point $M$ va en $M'$, puis en $M''$ :

$$\\overrightarrow{MM''} = \\overrightarrow{MM'} + \\overrightarrow{M'M''} = \\vec{u} + \\vec{v}$$

Le résultat est la **translation de vecteur $\\vec{u} + \\vec{v}$**. L’ordre n’a pas d’importance.

Exemple dans un repère : $\\vec{u}\\,(3\\ ;\\ 1)$ puis $\\vec{v}\\,(-5\\ ;\\ 4)$ donnent la translation de vecteur $(-2\\ ;\\ 5)$.`,
    },
    {
      titre: '4. Deux symétries d’axes parallèles',
      texte: `$(D)$ et $(D')$ sont deux droites **parallèles**. On applique la symétrie d’axe $(D)$, puis la symétrie d’axe $(D')$.

**Propriété.** Le résultat est une **translation** dont le vecteur est :
- **perpendiculaire** aux deux axes ;
- dirigé de $(D)$ vers $(D')$ ;
- de longueur égale au **double** de la distance entre les axes.

**Pourquoi ?** Soit $H$ le milieu de $[MM']$, sur $(D)$, et $K$ le milieu de $[M'M'']$, sur $(D')$. Tous ces points sont sur la même perpendiculaire aux axes et

$$\\overrightarrow{MM''} = \\overrightarrow{MM'} + \\overrightarrow{M'M''} = 2\\overrightarrow{HM'} + 2\\overrightarrow{M'K} = 2\\overrightarrow{HK}$$

Si on échange l’ordre des axes, on obtient la translation de vecteur opposé.`,
    },
    {
      titre: '5. Deux symétries d’axes sécants',
      texte: `$(D)$ et $(D')$ se coupent en $I$. On applique la symétrie d’axe $(D)$, puis la symétrie d’axe $(D')$.

**Propriété.** Le résultat est une **rotation** :
- de **centre $I$** ;
- d’angle égal au **double** de l’angle entre $(D)$ et $(D')$ ;
- dans le sens qui va de $(D)$ vers $(D')$.

**Pourquoi ?** Les symétries conservent les distances et $I$ est sur les deux axes, donc $IM = IM' = IM''$. De plus, $(D)$ est la bissectrice de $\\widehat{MIM'}$ et $(D')$ celle de $\\widehat{M'IM''}$ : l’angle total est deux fois l’angle des axes.

**Cas particulier.** Si les axes sont **perpendiculaires**, l’angle est $2 \\times 90° = 180°$ : on obtient la **symétrie centrale** de centre $I$.`,
    },
    {
      titre: '6. Deux symétries centrales successives',
      texte: `On applique la symétrie de centre $P$, puis la symétrie de centre $R$.

$P$ est le milieu de $[MM']$ et $R$ celui de $[M'M'']$. Dans le triangle $MM'M''$, la droite des milieux donne

$$\\overrightarrow{MM''} = 2\\overrightarrow{PR}$$

**Propriété.** Le résultat est la **translation de vecteur $2\\overrightarrow{PR}$**.

Exemple : si $PR = 3$ cm, tous les points se déplacent de 6 cm, dans la direction de $(PR)$, de $P$ vers $R$.`,
    },
    {
      titre: '7. Trouver une transformation',
      texte: `On donne une figure et son image. On procède dans cet ordre :

1. **La figure est-elle retournée ?** Si oui, c’est une symétrie axiale (dans les cas étudiés ici) : l’axe est la médiatrice de $[AA']$ et de $[BB']$.
2. **Sinon, a-t-elle gardé la même orientation ?** Si oui, c’est une translation : le vecteur est $\\overrightarrow{AA'}$.
3. **Sinon, c’est une rotation.** Le centre est à égale distance de $A$ et $A'$, et de $B$ et $B'$ : c’est l’**intersection des médiatrices** de $[AA']$ et $[BB']$. L’angle est $\\widehat{AOA'}$.

Si l’angle vaut 180°, c’est une symétrie centrale : le centre est le milieu de $[AA']$.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Pour construire l’image d’un polygone** : construis l’image de chaque sommet, puis relie-les dans le même ordre. Vérifie une longueur et un angle.

**Pour démontrer avec une transformation** : dis quelle transformation tu utilises, donne les images des points, puis cite la propriété de conservation.

**Erreurs fréquentes** :
- oublier de préciser le **sens** d’une rotation ;
- confondre symétrie axiale et symétrie centrale : l’une retourne la figure, l’autre lui fait faire un demi-tour ;
- prendre l’écart des axes au lieu de son **double** ;
- échanger les deux axes sans changer le sens du résultat ;
- croire que l’image d’une droite par une rotation lui est toujours parallèle : c’est vrai seulement pour un demi-tour.`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Conservation', texte: 'Translation, rotation et symétries conservent longueurs, angles, aires, alignement et parallélisme. Seule la symétrie axiale retourne la figure.' },
    { type: 'propriete', titre: 'Deux translations', texte: 'Vecteurs u puis v : translation de vecteur u + v.' },
    { type: 'propriete', titre: 'Axes parallèles', texte: 'Translation perpendiculaire aux axes, de longueur le double de leur écart.' },
    { type: 'propriete', titre: 'Axes sécants', texte: 'Rotation autour du point commun, d’angle le double de l’angle des axes. Axes perpendiculaires : symétrie centrale.' },
    { type: 'propriete', titre: 'Deux symétries centrales', texte: 'Centres P puis R : translation de vecteur 2 PR.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Deux symétries axiales de suite',
      consigne: 'Rapproche ou éloigne les axes, puis rends-les sécants. Quelle transformation unique mène de ABC à A″B″C″ ?',
      props: { scene: 'composees', options: { axes: 'paralleles' } },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Deux demi-tours de suite',
      consigne: 'Déplace P et R. Compare le vecteur PR et le vecteur AA″.',
      props: { scene: 'composees', options: { axes: 'centres' } },
    },
  ],
  exemples: [
    {
      titre: 'Reconnaître une composée',
      enonce: 'Deux droites parallèles (D) et (D′) sont distantes de 3,5 cm. Un point M est à 2 cm de (D), du côté opposé à (D′). On applique la symétrie d’axe (D), puis celle d’axe (D′). Calcule MM″.',
      etapes: ['Première symétrie : M′ est à 2 cm de (D), entre les deux droites.', 'M′ est donc à 3,5 − 2 = 1,5 cm de (D′).', 'M″ est à 1,5 cm de (D′), de l’autre côté.', 'MM″ : 2 + 3,5 + 1,5 = 7.'],
      conclusion: 'MM″ mesure 7 cm, soit bien le double de 3,5 cm.',
    },
    {
      titre: 'Utiliser une rotation',
      enonce: 'ABC est un triangle équilatéral. E est un point de [AB] et F le point de [BC] tel que BF = AE. O est le centre du triangle. Montre que OE = OF.',
      etapes: ['La rotation de centre O et d’angle 120° qui amène A en B amène aussi B en C.', 'L’image du segment [AB] est donc [BC].', 'E est sur [AB] à la distance AE de A ; son image est sur [BC] à la même distance de B : c’est F.'],
      conclusion: 'F est l’image de E par une rotation de centre O, donc OE = OF (et l’angle EOF mesure 120°).',
    },
    {
      titre: 'Dans un repère',
      enonce: 'A(1 ; 2), P(3 ; 0) et R(−1 ; 1). On applique la symétrie de centre P, puis celle de centre R. Trouve l’image finale de A de deux manières.',
      etapes: ['Pas à pas : A′ a pour coordonnées (2 × 3 − 1 ; 2 × 0 − 2), c’est-à-dire (5 ; −2).', 'Puis A″ : (2 × (−1) − 5 ; 2 × 1 + 2), c’est-à-dire (−7 ; 4).', 'Avec la propriété : PR (−4 ; 1), donc 2 PR (−8 ; 2) et 1 − 8 = −7, 2 + 2 = 4.'],
      conclusion: 'Les deux méthodes donnent A″(−7 ; 4).',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Quelle transformation retourne la figure ?', reponse: { type: 'choix', options: ['La translation', 'La rotation', 'La symétrie centrale', 'La symétrie axiale'], correct: 3 }, corrige: ['**La symétrie axiale** change le sens de lecture, comme un pliage ou un miroir.'] },
    { niveau: 1, enonce: 'Deux axes parallèles sont distants de 6 cm. On applique les deux symétries. De combien de centimètres chaque point se déplace-t-il ?', reponse: { type: 'nombre', valeur: 12 }, corrige: ['Le double de l’écart : 2 × 6 = **12** cm.'] },
    { niveau: 1, enonce: 'Deux axes sécants font un angle de 40°. Quel est l’angle de la rotation obtenue, en degrés ?', reponse: { type: 'nombre', valeur: 80 }, corrige: ['Le double de l’angle : 2 × 40 = **80**°.'] },
    { niveau: 1, enonce: 'Un triangle a une aire de 15 cm². Quelle est l’aire de son image par une rotation de 70°, en cm² ?', reponse: { type: 'nombre', valeur: 15 }, corrige: ['La rotation conserve les aires : **15** cm².'] },
    { niveau: 2, enonce: 'On applique la translation de vecteur (4 ; −3), puis celle de vecteur (−6 ; 1). Quelles sont les coordonnées du vecteur de la translation unique ?', reponse: { type: 'choix', options: ['(10 ; −4)', '(−2 ; −2)', '(2 ; 2)', '(−2 ; 4)'], correct: 1 }, corrige: ['4 + (−6) = −2 et −3 + 1 = −2.', 'Le vecteur est **(−2 ; −2)**.'] },
    { niveau: 2, enonce: 'Quel angle faut-il entre deux axes sécants pour obtenir une rotation de 50°, en degrés ?', reponse: { type: 'nombre', valeur: 25 }, corrige: ['La moitié de 50 : **25**°.'] },
    { niveau: 2, enonce: 'P et R sont distants de 4,5 cm. On applique la symétrie de centre P, puis celle de centre R. Quelle est la longueur du vecteur de la translation, en cm ?', reponse: { type: 'nombre', valeur: 9 }, corrige: ['2 × 4,5 = **9** cm.'] },
    { niveau: 2, enonce: 'ABCD est un carré de centre O. Quelle est l’image de A par la rotation de centre O et d’angle 90° qui amène B en C ?', reponse: { type: 'choix', options: ['A', 'B', 'C', 'D'], correct: 1 }, corrige: ['Cette rotation fait avancer chaque sommet d’un rang : A va en **B**, B en C, C en D.'] },
    { niveau: 2, enonce: 'Une figure et son image ont la même orientation et ne sont pas retournées. Quelle transformation les relie ?', reponse: { type: 'choix', options: ['Une symétrie axiale', 'Une rotation de 90°', 'Une translation', 'Une symétrie centrale'], correct: 2 }, corrige: ['La figure a seulement glissé : c’est **une translation**.'] },
    { niveau: 3, enonce: 'Dans un repère, on applique la symétrie d’axe la droite d’équation x = 2, puis celle d’axe x = −1. Quelle est l’abscisse de l’image finale du point A(5 ; 3) ?', reponse: { type: 'nombre', valeur: -1 }, indice: 'Le symétrique de l’abscisse 5 par rapport à 2 est 2 × 2 − 5.', corrige: ['Première image : 2 × 2 − 5 = −1.', 'Seconde image : 2 × (−1) − (−1) = **−1** : A′ est sur le second axe, il ne bouge plus.', 'Vérification : le vecteur vaut 2 × (−1 − 2) = −6 et 5 − 6 = −1.'] },
    { niveau: 3, enonce: 'On applique la symétrie de centre P(1 ; 2), puis celle de centre R(4 ; 0). Quelle est l’ordonnée de l’image finale de B(−3 ; 5) ?', reponse: { type: 'nombre', valeur: 1 }, corrige: ['Vecteur PR (3 ; −2), donc 2 PR (6 ; −4).', '5 − 4 = **1**.'] },
    { niveau: 3, enonce: 'Une rosace est obtenue en répétant une rotation de 24° autour de I. Combien de motifs différents contient-elle ?', reponse: { type: 'nombre', valeur: 15 }, corrige: ['La figure revient sur elle-même après un tour complet : 360 ÷ 24 = **15** motifs.'] },
  ],
  questions: [
    { question: 'Pourquoi deux symétries axiales successives ne peuvent-elles pas donner une symétrie axiale ?', reponse: 'Chaque symétrie axiale retourne la figure. Après deux retournements, la figure a retrouvé son sens de lecture, alors qu’une symétrie axiale l’aurait changé.' },
    { question: 'Comment trouver le centre d’une rotation à partir d’une figure et de son image ?', reponse: 'On trace les médiatrices de deux segments [AA′] et [BB′] : le centre est à égale distance d’un point et de son image, donc à l’intersection.' },
    { question: 'Que donnent deux symétries de même axe, appliquées l’une après l’autre ?', reponse: 'Chaque point revient à sa place : c’est la translation de vecteur nul.' },
    { question: 'Une symétrie centrale est-elle une rotation ?', reponse: 'Oui, c’est la rotation de 180° autour du même centre ; le sens n’a alors pas d’importance.' },
  ],
  activite: {
    type: 'investigation',
    titre: 'Retourner une feuille transparente',
    objectif: 'Découvrir avec un calque ce que donnent deux symétries axiales successives.',
    consignes: ['Trace deux droites parallèles distantes de 3 cm et une figure non symétrique. Décalque la figure.', 'Construis son image par la première symétrie, puis l’image de cette image par la seconde.', 'Fais glisser le calque de la première figure à la dernière sans le retourner. Mesure le déplacement.', 'Recommence avec deux droites sécantes qui font un angle de 40°.'],
    visualisation: { widget: 'planche-geometrie', titre: 'Vérifier avec la planche', props: { scene: 'composees', options: { axes: 'secants' } } },
    questions: [
      { question: 'Quel déplacement mesures-tu avec les droites parallèles ?', reponse: '6 cm, le double de l’écart, perpendiculairement aux droites.' },
      { question: 'Et avec les droites sécantes ?', reponse: 'Le calque tourne de 80° autour du point commun.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'Deux symétries d’axes parallèles donnent :', options: ['une rotation', 'une translation', 'une symétrie axiale', 'une symétrie centrale'], correct: 1, explication: 'La figure est retournée deux fois : elle a seulement glissé.' },
    { question: 'Deux symétries d’axes perpendiculaires donnent :', options: ['une translation', 'une symétrie centrale', 'une rotation de 90°', 'une symétrie axiale'], correct: 1, explication: 'Le double de 90° est 180° : un demi-tour.' },
    { question: 'Le centre d’une rotation qui amène A en A′ est toujours :', options: ['le milieu de [AA′]', 'sur la droite (AA′)', 'sur la médiatrice de [AA′]', 'le point A'], correct: 2, explication: 'Le centre est à égale distance de A et de A′.' },
    { question: 'La translation de vecteur u suivie de la translation de vecteur −u donne :', options: ['la translation de vecteur 2u', 'chaque point à sa place', 'une symétrie centrale', 'une rotation'], correct: 1, explication: 'La somme de deux vecteurs opposés est le vecteur nul.' },
    { question: 'Quelle grandeur une rotation peut-elle changer ?', options: ['une longueur', 'une aire', 'la direction d’une droite', 'un angle'], correct: 2, explication: 'Elle conserve longueurs, aires et angles, mais elle change en général la direction des droites.' },
  ],
  references: references('Transformations du plan'),
};

export default G7;
