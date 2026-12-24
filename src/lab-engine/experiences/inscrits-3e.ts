/**
 * Mathématiques 3e, chapitre G2 « Angles inscrits ». Atelier : deux caméras cadrent le même arc
 * d'une arène, l'une au centre, l'autre sur le bord.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { areneDepart, type Arene } from '../models/inscrits/modele';
import { moteurInscrits, type MesureArene } from '../models/inscrits/moteur';

type S = { montage: Arene; mesures: { n: number; donnees: MesureArene }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureArene) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const inscrits3e = atelier3e({
  id: 'cameras-arene-3e',
  moteur: moteurInscrits,
  dossier: 'inscrits',
  chapitre: 'maths-3e:G2',
  titre: 'Les caméras de l’arène',
  problematique: 'Une caméra placée au bord de l’arène doit cadrer les deux fanions A et B. Faut-il changer son objectif quand elle se déplace le long du cercle ?',
  objectifs: ['Distinguer un angle inscrit et un angle au centre.', 'Reconnaître l’arc intercepté.', 'Établir que l’angle au centre est le double de l’angle inscrit qui intercepte le même arc.', 'Calculer un angle inconnu.'],
  competences: ['Expérimenter', 'Conjecturer', 'Calculer un angle', 'Justifier'],
  prerequis: ['Vocabulaire du cercle : rayon, corde, diamètre, arc.', 'Somme des angles d’un triangle, triangle isocèle.', 'Triangle rectangle et cercle (4e).'],
  materiel: [
    ['arene-lutte', 'Son bord est un cercle de centre O et de rayon 5 m.'],
    ['camera-bord', 'Posée en M sur le cercle : elle filme sous l’angle inscrit AMB.'],
    ['camera-centre', 'Posée en O : elle filme sous l’angle au centre AOB.'],
    ['fanions-arc', 'Ils marquent les extrémités A et B de l’arc.'],
  ],
  hypothese: ['La caméra du bord se déplace sur le cercle, toujours en bas. L’angle AMB va…', ['rester le même', 'augmenter vers les côtés', 'diminuer vers les côtés']],
  protocole: [
    ['materiel', 'Découvre l’arène', 'Touche l’arène, les deux caméras et les fanions.', 'Dans la boîte à matériel ou dans la scène.', vuTout('arene-lutte', 'camera-bord', 'camera-centre', 'fanions-arc')],
    ['stable', 'Promène la caméra du bord', 'Relève l’angle AMB pour trois positions de M sur le bas du cercle.', 'Bouge M d’au moins 10° entre deux relevés.', (s) => a(s, 'stable')],
    ['rapport', 'Compare les deux caméras', 'Par quel nombre faut-il multiplier l’angle inscrit pour obtenir l’angle au centre ? Enregistre une mesure.', 'Divise AOB par AMB.', (s) => a(s, 'rapport') && note(s, (d) => d.ou.startsWith('sur'))],
    ['prevoir', 'Prévois un angle', 'Masque l’angle AMB, change l’arc AB, calcule AMB et vérifie.', 'AMB est la moitié de l’angle au centre.', (s) => a(s, 'prevu')],
    ['diametre', 'Quand [AB] est un diamètre', 'Règle l’arc à 180°. Quel est l’angle AMB ?', 'La moitié de 180° est 90°.', (s) => a(s, 'diametre')],
    ['dehors', 'Quitte le cercle', 'Éloigne M du cercle, puis rapproche-la du centre, et ramène-la sur le cercle.', 'Dehors, l’angle diminue ; dedans, il augmente.', (s) => a(s, 'dehors', 'dedans', 'rentre')],
    ['petit', 'Sur l’autre arc', 'Avec un arc AB plus petit que 180°, place M entre A et B, en haut, et relève l’angle.', 'M intercepte alors le grand arc AB.', (s) => a(s, 'petit-arc')],
  ],
  questions: [
    qNombre('q1', 'Un angle au centre mesure 96°. Combien mesure un angle inscrit qui intercepte le même arc ?', 48, '°', '96 ÷ 2 = 48.'),
    qNombre('q2', 'Un angle inscrit mesure 27°. Combien mesure un autre angle inscrit qui intercepte le même arc ?', 27, '°', 'Deux angles inscrits qui interceptent le même arc sont égaux.'),
    qChoix('q3', 'Pour qu’un angle AMB soit inscrit dans un cercle, il faut que…', ['M soit le centre', 'A, M et B soient sur le cercle', 'M soit à l’intérieur du cercle'], 1, 'Le sommet est sur le cercle et les côtés recoupent le cercle.'),
    qChoix('q4', '[AB] est un diamètre et M est un point du cercle. Le triangle AMB est…', ['équilatéral', 'rectangle en M', 'isocèle en M dans tous les cas'], 1, 'L’angle au centre est plat, donc l’angle inscrit mesure 90°.'),
    qNombre('q5', 'M est sur le petit arc AB et l’angle AOB mesure 100°. Combien mesure AMB ?', 130, '°', 'L’arc intercepté mesure 360° − 100° = 260°, et 260 ÷ 2 = 130.'),
  ],
  conclusion: 'Sur un même arc du cercle, la caméra du bord garde le même angle : deux angles inscrits qui interceptent le même arc ont la même mesure. La caméra du centre a besoin d’un angle double. Si [AB] est un diamètre, l’angle inscrit est droit. Dès que la caméra quitte le cercle, la propriété n’est plus vraie : l’angle diminue dehors et augmente dedans. De l’autre côté de la corde [AB], l’arc intercepté change et les deux angles inscrits sont supplémentaires.',
  defis: [
    defi<S>('cadre', 'L’objectif de 75°', 'La caméra du bord a un objectif de 75° exactement. Règle l’arc AB pour qu’elle cadre juste A et B, puis enregistre.', (s) => note(s, (d) => d.inscrit === 75 && d.ou.startsWith('sur')), 'Bravo : l’angle au centre mesure 150°, ou 210° de l’autre côté.', 'Double 75° pour trouver l’angle au centre.'),
    defi<S>('obtus', 'Un angle obtus', 'Obtiens un angle inscrit de 115° et enregistre.', (s) => note(s, (d) => d.inscrit === 115 && d.ou.startsWith('sur')), 'Bravo : l’arc intercepté mesure 230°.', 'Place M sur le petit arc AB : AMB = 180° − AOB ÷ 2.'),
    defi<S>('enigmes', 'Trois énigmes', 'Résous les trois énigmes de l’arène, sans rapporteur.', (s) => a(s, 'enigme:0', 'enigme:1', 'enigme:2'), 'Bravo !', 'Dessine la figure et marque les rayons égaux.'),
  ],
  limites: ['Les caméras sont des points : leur taille n’est pas prise en compte.', 'Une vraie arène n’est pas toujours un cercle parfait.', 'Les mesures d’angles sont arrondies au dixième de degré.'],
  pistes: ['Comment retrouver le centre d’un cercle avec une équerre seulement ?', 'Un marin voit deux phares sous un angle constant : quelle courbe suit-il ?', 'Que vaut la somme de deux angles opposés d’un quadrilatère dont les sommets sont sur un cercle ?'],
  exercices: [
    ['Angle au centre', 'L’angle inscrit AMB mesure 41°. Calcule AOB.', '41 × 2 = 82°.'],
    ['Triangle isocèle', 'OA = OB et AOB = 124°. Calcule OAB, puis l’angle inscrit AMB (M sur le grand arc).', 'OAB = (180 − 124) ÷ 2 = 28° ; AMB = 62°.'],
    ['Diamètre', '[AB] est un diamètre, M est sur le cercle et MAB = 37°. Calcule MBA.', '90 − 37 = 53°.'],
  ],
  analyse: (s) => tableau(['n°', 'Position de M', 'Arc AB du haut', 'Angle AMB', 'Angle au centre de même arc'], s.mesures.map((m) => [m.n, m.donnees.ou, `${m.donnees.arc}°`, m.donnees.inscrit === null ? 'masqué' : `${fr(m.donnees.inscrit)}°`, `${fr(m.donnees.centre)}°`]), s.mesures.length > 1 ? ['Sur le cercle, l’angle au centre est toujours le double de AMB.'] : []),
  montage: (_m, d) => (d === 'enigmes' ? areneDepart('enigme') : areneDepart()),
});
