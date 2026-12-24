/**
 * Mathématiques 3e, chapitre G3 « Relations trigonométriques dans un triangle rectangle ».
 * Atelier : poser une échelle, lire sinus et cosinus sur un bras de 1 m, mesurer un phare.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { FENETRE, trigoDepart, type Mode, type Trigo } from '../models/trigo/modele';
import { moteurTrigo, type MesureTrigo } from '../models/trigo/moteur';

type S = { montage: Trigo; mesures: { n: number; donnees: MesureTrigo }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureTrigo) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const trigo3e = atelier3e({
  id: 'phare-echelle-3e',
  moteur: moteurTrigo,
  dossier: 'trigo',
  chapitre: 'maths-3e:G3',
  titre: 'Le phare et l’échelle',
  problematique: 'Un maçon veut poser son échelle avec le bon angle, un élève veut connaître la hauteur d’un phare. Comment passer d’un angle à une longueur ?',
  objectifs: ['Reconnaître le côté opposé, le côté adjacent et l’hypoténuse.', 'Établir que les rapports de longueurs ne dépendent que de l’angle.', 'Utiliser le sinus, le cosinus et la tangente pour calculer une longueur.', 'Vérifier les relations entre sinus et cosinus.'],
  competences: ['Mesurer', 'Calculer avec une calculatrice', 'Modéliser', 'Vérifier un ordre de grandeur'],
  prerequis: ['Triangle rectangle et théorème de Pythagore (4e).', 'Cosinus d’un angle aigu (4e).', 'Théorème de Thalès.'],
  materiel: [
    ['echelle-mur', 'Elle forme un triangle rectangle avec le mur et le sol.'],
    ['planche-trigo', 'Son bras mesure 1 m : on lit directement le cosinus et le sinus.'],
    ['clinometre', 'Il mesure l’angle entre l’horizontale et la visée.'],
    ['phare-cote', 'Sa hauteur est à calculer, sans monter dessus.'],
  ],
  hypothese: ['On garde le même angle avec le sol et on prend une échelle plus longue. Le rapport hauteur ÷ longueur de l’échelle…', ['augmente', 'reste le même', 'diminue']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche l’échelle, la planche, le clinomètre et le phare.', 'Dans la boîte à matériel ou dans les quatre situations.', vuTout('echelle-mur', 'planche-trigo', 'clinometre', 'phare-cote')],
    ['rapport', 'Trois échelles, un angle', 'Garde le même angle et relève les rapports pour trois échelles différentes.', 'Seule la longueur change ; bouton « Relever ».', (s) => a(s, 'rapport-constant')],
    ['pied', 'Prévois la place du pied', 'Range le mètre, choisis un angle entre 65° et 75° et calcule la distance du pied au mur.', 'Distance = longueur de l’échelle × cos(angle).', (s) => a(s, 'pied')],
    ['planche', 'Lis la planche', 'Lis le sinus et le cosinus d’un angle, puis ceux de son complémentaire.', 'Par exemple 30°, puis 60°.', (s) => a(s, 'complementaires')],
    ['carres', 'Ajoute les carrés', 'Combien vaut (cos x)² + (sin x)² ? Essaie avec plusieurs angles.', 'Pense au théorème de Pythagore avec une hypoténuse de 1.', (s) => a(s, 'carres')],
    ['phare', 'Mesure le phare', 'Vise le sommet, calcule la hauteur totale du phare et enregistre une mesure.', 'Hauteur = distance × tan(angle) + 1,5 m.', (s) => a(s, 'hauteur') && note(s, (d) => d.mode === 'phare')],
    ['pirogue', 'À quelle distance est la pirogue ?', 'Depuis le phare, calcule la distance d’une pirogue.', 'tan(angle) = 18 ÷ distance.', (s) => s.montage.resolues.some((k) => k.startsWith('large:'))],
  ],
  questions: [
    qChoix('q1', 'ABC est rectangle en A. Le sinus de l’angle B est égal à…', ['AB/BC', 'AC/BC', 'AC/AB'], 1, 'Le côté opposé à B est [AC], l’hypoténuse est [BC].'),
    qNombre('q2', 'Une échelle de 4 m fait un angle de 60° avec le sol. À quelle distance du mur est son pied, en m ? (cos 60° = 0,5)', 2, 'm', '4 × 0,5 = 2.'),
    qNombre('q3', 'sin 25° ≈ 0,42. Que vaut environ cos 65° ?', 0.42, '', 'Les angles 25° et 65° sont complémentaires.', 0.005),
    qChoix('q4', 'Pour calculer la hauteur du phare, on connaît le côté adjacent et on cherche le côté opposé. On utilise…', ['le cosinus', 'le sinus', 'la tangente'], 2, 'tangente = côté opposé ÷ côté adjacent.'),
    qChoix('q5', 'Le sinus d’un angle aigu peut-il valoir 1,3 ?', ['oui, si l’angle est grand', 'non, jamais', 'oui, si le triangle est grand'], 1, 'Le côté opposé est plus court que l’hypoténuse.'),
  ],
  conclusion: 'Dans un triangle rectangle, les rapports de longueurs ne dépendent que de l’angle : on les appelle sinus, cosinus et tangente. Avec une échelle, on connaît l’hypoténuse : le cosinus donne la distance au mur, le sinus la hauteur atteinte. Pour le phare, on connaît le côté adjacent : la tangente donne la hauteur, à laquelle on ajoute celle de l’œil. Pour tout angle aigu, (cos x)² + (sin x)² = 1, et le sinus d’un angle est le cosinus de son complémentaire.',
  defis: [
    defi<S>('fenetre', 'La fenêtre du premier étage', 'Choisis une échelle dont le haut arrive juste à la fenêtre, à 4,70 m (à 2 cm près), avec un angle entre 65° et 75°. Enregistre.', (s) => note(s, (d) => d.mode === 'echelle' && d.oppose !== null && Math.abs(d.oppose - FENETRE) <= 0.02 && d.angle >= 65 && d.angle <= 75), 'Bravo : 5 × sin 70° ≈ 4,70 m.', 'Cherche la longueur L telle que L × sin(angle) soit égal à 4,70.'),
    defi<S>('demi-droit', 'Sans calculatrice', 'Place le clinomètre pour que l’angle soit exactement 45°, puis enregistre.', (s) => note(s, (d) => d.mode === 'phare' && d.angle === 45), 'Bravo : à 45°, la distance est égale à la hauteur au-dessus de l’œil.', 'tan 45° = 1 : la distance est égale à la hauteur cherchée moins 1,5 m.'),
    defi<S>('inconnu', 'Un sinus, rien d’autre', 'Un angle aigu a pour sinus 0,6. Calcule son cosinus, puis sa tangente, sans mesurer l’angle.', (s) => a(s, 'cos', 'tan'), 'Bravo !', '(cos x)² = 1 − 0,6², puis tan x = sin x ÷ cos x.'),
  ],
  limites: ['Le sol, le mur et la mer sont supposés parfaitement plans.', 'Le clinomètre donne l’angle au dixième de degré : la hauteur calculée est approchée.', 'La hauteur du phare est choisie pour l’exercice ; ce n’est pas celle d’un phare réel.', 'L’intervalle 65° à 75° est la règle de sécurité usuelle pour une échelle simple ; sur un chantier, une personne tient toujours le pied.'],
  pistes: ['Comment mesurer le phare s’il est au bord d’une falaise et que son pied est inaccessible ?', 'Pourquoi les pentes des routes sont-elles données en pourcentage ?', 'Que devient la tangente quand l’angle s’approche de 90° ?'],
  exercices: [
    ['Une rampe', 'Une rampe de 6 m monte avec un angle de 5°. De quelle hauteur monte-t-elle ? (sin 5° ≈ 0,087)', '6 × 0,087 ≈ 0,52 m.'],
    ['Un arbre', 'À 12 m d’un arbre, on voit son sommet sous un angle de 40° ; l’œil est à 1,6 m du sol. Calcule sa hauteur. (tan 40° ≈ 0,839)', '12 × 0,839 + 1,6 ≈ 11,7 m.'],
    ['Relation', 'cos x = 0,28 et x est aigu. Calcule sin x.', '1 − 0,28² = 0,9216, donc sin x = 0,96.'],
  ],
  analyse: (s) => tableau(['n°', 'Situation', 'Angle', 'Côté adjacent', 'Côté opposé', 'Hypoténuse'], s.mesures.map((m) => [m.n, m.donnees.situation, `${fr(m.donnees.angle)}°`, ...[m.donnees.adjacent, m.donnees.oppose, m.donnees.hypotenuse].map((v) => (v === null ? 'à calculer' : `${fr(v, 3)} m`))]), s.mesures.length > 1 ? ['opposé ÷ adjacent = tan(angle) dans chaque ligne complète.'] : []),
  montage: (mode, d) => trigoDepart(d === 'demi-droit' ? 'phare' : d === 'inconnu' ? 'planche' : d === 'fenetre' ? 'echelle' : ((['echelle', 'planche', 'phare', 'pirogue'].includes(mode as string) ? mode : 'echelle') as Mode)),
});
