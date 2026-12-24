/**
 * Mathématiques 3e, chapitre G6 « Repérage dans le plan ». Atelier : travailler sur un chantier de
 * fouilles muni d'un repère orthonormal, avec des coordonnées, des distances, des équations de
 * droites et le centre d'un cercle de pierres.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { fouilleDepart, type Fouille, type Mode } from '../models/fouilles/modele';
import { moteurFouille, type MesureFouille } from '../models/fouilles/moteur';

type S = { montage: Fouille; mesures: { n: number; donnees: MesureFouille }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureFouille) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const fouilles3e = atelier3e({
  id: 'fouilles-reperage-3e',
  moteur: moteurFouille,
  dossier: 'fouilles',
  chapitre: 'maths-3e:G6',
  titre: 'Le cercle de pierres',
  problematique: 'Il ne reste que trois pierres debout. Comment retrouver les objets enfouis et le cercle entier avec un repère, sans creuser partout ?',
  objectifs: ['Placer un point et lire ses coordonnées.', 'Calculer les coordonnées d’un vecteur et d’un milieu, et une distance.', 'Reconnaître des vecteurs orthogonaux.', 'Écrire l’équation réduite d’une droite, d’une parallèle et d’une perpendiculaire.'],
  competences: ['Se repérer dans le plan', 'Calculer avec des coordonnées', 'Raisonner et démontrer'],
  prerequis: ['Vecteurs : somme, égalité, colinéarité (G5).', 'Théorème de Pythagore, cercle circonscrit à un triangle rectangle.', 'Racines carrées.'],
  materiel: [
    ['carroyage', 'Il matérialise le repère : une corde toutes les 50 cm.'],
    ['carnet-fouille', 'Il donne la position des objets.'],
    ['truelle', 'Elle ouvre un carré de fouille au point choisi.'],
    ['laser-chantier', 'Il trace la droite y = ax + b.'],
    ['corde-piquet', 'Ils tracent un cercle de centre choisi.'],
  ],
  securite: ['Un site ancien est protégé : on ne creuse et on ne ramasse rien sans archéologue. Un laser de chantier ne se regarde jamais en face.'],
  hypothese: ['Les pierres A, B et C sont sur un même cercle. Où est son centre ?', ['À égale distance de A, B et C', 'Au milieu de [AB]', 'À l’origine O du repère']],
  protocole: [
    ['materiel', 'Découvre le chantier', 'Touche le carroyage, le carnet, la truelle, le laser et le piquet à corde.', 'Dans la boîte à matériel ou dans la scène.', vuTout('carroyage', 'carnet-fouille', 'truelle', 'laser-chantier', 'corde-piquet')],
    ['placer', 'Fouille au bon endroit', 'Retrouve la jarre et les perles avec leurs coordonnées.', 'Le premier nombre est l’abscisse, le second l’ordonnée.', (s) => a(s, 'jarre', 'perles')],
    ['calculer', 'Calcule avant de creuser', 'Retrouve le fer de lance et le bracelet : le carnet ne donne qu’un vecteur et un milieu.', 'L = J + JL ; un milieu est une moyenne de coordonnées.', (s) => a(s, 'lance', 'bracelet')],
    ['mesurer', 'Mesure sans ruban', 'Pour les pierres A et C, calcule le vecteur, la distance et le milieu, puis enregistre une mesure.', 'La distance vient du théorème de Pythagore.', (s) => a(s, 'paire:AC') && note(s, (d) => d.mode === 'mesure' && d.juste)],
    ['angle', 'Un angle droit ?', 'Calcule xx’ + yy’ pour les vecteurs BA et BC.', 'BA (−7 ; 1) : fais de même pour BC, puis multiplie.', (s) => a(s, 'angle')],
    ['laser', 'Trace deux tranchées', 'Trouve l’équation de (EF), puis celle de sa perpendiculaire passant par G.', 'Perpendiculaires : le produit des coefficients directeurs vaut −1.', (s) => a(s, 'trace:0', 'trace:1')],
    ['cercle', 'Retrouve le cercle', 'Place le piquet au centre du cercle qui passe par A, B et C.', 'ABC est rectangle en B : son cercle circonscrit a pour diamètre [AC].', (s) => a(s, 'cercle')],
  ],
  questions: [
    qChoix('q1', 'A (1 ; 4) et B (3 ; −2). Les coordonnées du vecteur AB sont…', ['(4 ; 2)', '(2 ; −6)', '(−2 ; 6)'], 1, 'On calcule arrivée moins départ : 3 − 1 = 2 et −2 − 4 = −6.'),
    qNombre('q2', 'M (−1 ; 2) et N (5 ; 10). Calcule la distance MN.', 10, 'unités', '6² + 8² = 100, donc MN = 10.'),
    qChoix('q3', 'Les vecteurs (3 ; −2) et (4 ; 6) sont…', ['colinéaires', 'orthogonaux', 'égaux'], 1, '3 × 4 + (−2) × 6 = 0.'),
    qChoix('q4', 'Une droite perpendiculaire à y = 4x + 1 a pour coefficient directeur…', ['4', '−4', '−1/4'], 2, 'Le produit des deux coefficients vaut −1.'),
    qNombre('q5', 'Le point (2 ; k) est sur la droite y = −3x + 5. Calcule k.', -1, '', '−3 × 2 + 5 = −1.'),
  ],
  conclusion: 'Avec un repère orthonormal, une figure devient un calcul. Le vecteur AB s’obtient par « arrivée moins départ », le milieu par la moyenne des coordonnées, la distance par le théorème de Pythagore. Deux vecteurs sont orthogonaux exactement quand xx’ + yy’ = 0. Une droite non verticale a une équation y = ax + b : même coefficient pour deux parallèles, produit égal à −1 pour deux perpendiculaires. Ici, l’angle droit en B montre que [AC] est un diamètre : son milieu est le centre, et toutes les pierres sont à 5 unités, soit 2,50 m.',
  defis: [
    defi<S>('pierre', 'La quatrième pierre', 'ABCD est un parallélogramme. Calcule les coordonnées de D, puis fouille à cet endroit.', (s) => a(s, 'pierre'), 'Bravo : la pierre D était enfouie. Comme l’angle en B est droit et AB = BC, ABCD est même un carré.', 'Les vecteurs AD et BC sont égaux.'),
    defi<S>('parallele', 'La tranchée parallèle', 'Trace au laser la parallèle à (EF) qui passe par la pierre A.', (s) => a(s, 'trace:2'), 'Bravo : même coefficient directeur, ordonnée à l’origine 4.', 'Garde a = 0,5, puis cherche b avec les coordonnées de A.'),
    defi<S>('precision', 'Fouille de précision', 'Retrouve les quatre objets en ouvrant au plus un carré vide.', (s) => a(s, 'precision'), 'Bravo : le site est presque intact.', 'Calcule toutes les coordonnées avant de creuser ; tu peux reboucher et recommencer.'),
  ],
  limites: ['Le chantier est imaginaire. Il s’inspire des cercles mégalithiques de Sénégambie : 8 à 14 pierres de latérite par cercle, pour 4 à 6 m de diamètre.', 'Les pierres sont placées à des points de coordonnées entières pour simplifier les calculs ; de vraies pierres ne sont pas aussi régulières.', 'Les objets sont agrandis pour être visibles.', 'Une droite verticale n’a pas d’équation de la forme y = ax + b : le laser ne la trace pas ici.'],
  pistes: ['Comment retrouver le centre d’un cercle dont il reste trois points, si le triangle n’est pas rectangle ?', 'Pourquoi les archéologues notent-ils la position de chaque objet avant de le déplacer ?', 'Que faudrait-il ajouter pour repérer aussi la profondeur ?'],
  exercices: [
    ['Milieu', 'I est le milieu de [RS], R (−4 ; 1) et I (1 ; 3). Calcule les coordonnées de S.', 'S = (2 × 1 − (−4) ; 2 × 3 − 1) = (6 ; 5).'],
    ['Alignement', 'Les points E (−4 ; −3), F (4 ; 1) et K (2 ; 0) sont-ils alignés ?', 'Oui : 0,5 × 2 − 1 = 0, donc K est sur la droite (EF).'],
    ['Appartenance', 'Le point T (1 ; 4) est-il sur le cercle de centre (1 ; −1) et de rayon 5 ?', 'Oui : la distance du centre à T vaut 5.'],
  ],
  analyse: (s) => tableau(['n°', 'Travail', 'Données', 'Résultat'], s.mesures.map((m) => [m.n, m.donnees.situation, m.donnees.donnees, m.donnees.resultat]), note(s, (d) => d.mode === 'cercle' && d.juste) ? ['Le centre est à égale distance de toutes les pierres du cercle.'] : []),
  montage: (mode, d) => (d === 'parallele' ? { ...fouilleDepart('laser'), trace: 2 } : fouilleDepart(d ? 'fouille' : ((['fouille', 'mesure', 'laser', 'cercle'].includes(mode as string) ? mode : 'fouille') as Mode))),
});
