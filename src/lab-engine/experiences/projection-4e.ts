/**
 * Mathématiques 4e, chapitre G6 « Projection orthogonale ». Atelier : l'ombre d'une échelle quand
 * le soleil est au zénith, une corde tendue sur une rampe, un mur quadrillé. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { projectionDepart, type Projection } from '../models/projection/modele';
import { moteurProjection, type MesureProjection } from '../models/projection/moteur';

type S = { montage: Projection; mesures: { n: number; donnees: MesureProjection }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const garde = (s: S, p: string) => donnees(s).some((d) => d.poste === p && d.juste);

export const projection4e = atelier4e({
  id: 'projection-orthogonale-4e',
  moteur: moteurProjection,
  dossier: 'projection',
  chapitre: 'maths-4e:G6',
  titre: 'L’ombre de midi : projeter une échelle sur le sol',
  problematique: 'Quand le soleil est juste au-dessus de nos têtes, que devient une échelle inclinée sur le sol, et où tombe l’ombre de son milieu ?',
  objectifs: ['Construire le projeté orthogonal d’un point sur une droite.', 'Comparer un segment et son projeté selon l’inclinaison.', 'Vérifier que la projection orthogonale conserve le milieu.', 'Calculer les coordonnées du milieu d’un segment.'],
  competences: ['Reconnaître une perpendiculaire à une droite inclinée', 'Mesurer et comparer', 'Se repérer dans un plan', 'Justifier par une propriété'],
  prerequis: ['Distance d’un point à une droite (G1).', 'Droite des milieux (G2).', 'Repère du plan (A5).'],
  materiel: [
    ['echelle-suspendue', 'Son ombre au zénith est son projeté orthogonal sur le sol.'],
    ['rampe-chargement', 'Son bord est la droite (d), inclinée.'],
    ['fil-plomb', 'Il montre la verticale.'],
    ['mur-quadrille', 'Il porte un repère orthonormal.'],
  ],
  hypothese: ['L’ombre de midi d’une échelle inclinée est…', ['plus courte que l’échelle', 'aussi longue que l’échelle', 'plus longue que l’échelle']],
  protocole: [
    ['materiel', 'Découvre le chantier', 'Touche l’échelle, la rampe, le fil à plomb et le mur quadrillé.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('echelle-suspendue', 'rampe-chargement', 'fil-plomb', 'mur-quadrille')],
    ['point', 'Le pied de la perpendiculaire', 'Choisis « La corde et la rampe ». Fais glisser H sur la rampe jusqu’à l’angle droit, vérifie, puis enregistre.', 'Regarde aussi la longueur MH : est-elle la plus courte ?', (s) => a(s, 'point') && garde(s, 'point')],
    ['segment', 'Trois ombres', 'Choisis « L’ombre de l’échelle à midi ». Note trois cas : échelle parallèle au sol, échelle perpendiculaire au sol, échelle inclinée.', 'Tire sur B pour tourner l’échelle.', (s) => a(s, 'parallele', 'perpendiculaire', 'oblique')],
    ['milieu', 'L’ombre du milieu', 'Choisis « L’ombre du milieu ». Place I′ sous la lanterne, vérifie, change l’inclinaison d’au moins 10° et recommence. Enregistre.', 'Compare A′I′ et I′B′.', (s) => a(s, 'milieu') && garde(s, 'milieu')],
    ['repere', 'Les coordonnées du milieu', 'Choisis « Le mur quadrillé ». Calcule les coordonnées de M, milieu de la guirlande.', 'Projette A et B sur chaque axe.', (s) => a(s, 'repere')],
  ],
  questions: [
    qChoix('q1', 'H est le projeté orthogonal de M sur (d). Alors…', ['(MH) est verticale', '(MH) est perpendiculaire à (d)', 'MH est parallèle à (d)'], 1, 'La perpendiculaire à (d), pas la verticale, sauf si (d) est horizontale.'),
    qChoix('q2', 'Un segment parallèle à (d) se projette en un segment…', ['de même longueur', 'plus court', 'réduit à un point'], 0, 'ABB′A′ est alors un rectangle.'),
    qChoix('q3', 'Un segment perpendiculaire à (d) se projette en…', ['un segment de même longueur', 'un point', 'un segment plus long'], 1, 'A et B ont le même projeté.'),
    qNombre('q4', 'I est le milieu de [AB] et A′B′ = 9 cm. Combien mesure A′I′ ?', 4.5, 'cm', 'La projection orthogonale conserve le milieu : 9 ÷ 2.'),
    qNombre('q5', 'A(−2 ; 5) et B(6 ; 1). Quelle est l’abscisse du milieu de [AB] ?', 2, '', '(−2 + 6) ÷ 2 = 4 ÷ 2, soit 2.'),
    qChoix('q6', 'Si M est déjà sur (d), son projeté orthogonal sur (d) est…', ['M', 'l’origine de (d)', 'il n’existe pas'], 0, 'La perpendiculaire à (d) passant par M coupe (d) en M.'),
  ],
  conclusion: 'Le projeté orthogonal de M sur (d) est le pied H de la perpendiculaire à (d) passant par M ; MH est la distance de M à (d). Un segment parallèle à (d) garde sa longueur, un segment perpendiculaire à (d) se réduit à un point, un segment incliné raccourcit. Dans tous les cas, le milieu se projette au milieu. En projetant sur les deux axes d’un repère, on obtient les coordonnées du milieu : la moyenne des abscisses et la moyenne des ordonnées.',
  defis: [
    defi<S>('ombre', 'Une ombre de 3 m', 'L’échelle mesure 5 m. Incline-la pour que son ombre mesure 3 m, vérifie, puis enregistre.', (s) => garde(s, 'ombre'), 'Bravo : la différence de hauteur est alors de 4 m.', 'Pense au triangle rectangle de côtés 3, 4 et 5.'),
    defi<S>('quart', 'La lanterne au quart', 'Une lanterne L sera accrochée au milieu de [AI], où I est le milieu de [AB]. Place son ombre L′, vérifie, puis enregistre.', (s) => garde(s, 'quart'), 'Bravo : A′L′ est le quart de A′B′.', 'Applique deux fois la propriété du milieu.'),
    defi<S>('symetrique', 'L’autre bout de la guirlande', 'M(−1 ; 3) est le milieu de [AB]. Place B, vérifie, puis enregistre.', (s) => garde(s, 'symetrique'), 'Bravo : tu as retrouvé B à partir du milieu.', 'De A à M, puis encore autant de M à B, sur chaque axe.'),
  ],
  limites: ['Les rayons du soleil sont supposés parallèles.', 'À Dakar, le soleil ne passe au zénith que deux jours par an, vers le 30 avril et vers le 12 août. Les autres jours, l’ombre de midi est un peu décalée.', 'L’ombre du rail n’est pas dessinée.'],
  pistes: ['Observe l’ombre d’un bâton vertical à plusieurs heures.', 'Où tombe l’ombre d’un point situé au tiers de l’échelle ?', 'Projette un triangle sur une droite : que deviennent ses milieux ?'],
  exercices: [
    ['Triangle rectangle', 'ABC est rectangle en A. H est le pied de la hauteur issue de A. Quel est le projeté orthogonal de [AB] sur (BC) ?', 'B se projette en B et A se projette en H : le projeté est [BH].'],
    ['Coordonnées', 'K(3 ; −2) est le milieu de [RS] avec R(1 ; 4). Calcule les coordonnées de S.', 'Abscisse : 2 × 3 − 1 = 5. Ordonnée : 2 × (−2) − 4 = −8. S(5 ; −8).'],
    ['Longueur', 'Une planche de 13 dm a une ombre de 12 dm au zénith. Quelle est la différence de hauteur entre ses deux bouts ?', '13² − 12² = 169 − 144 = 25, donc 5 dm.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Mesures', 'Résultat'],
      s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.valeurs, m.donnees.juste ? 'réussi' : 'à reprendre']),
      donnees(s).some((d) => d.juste) ? ['La longueur du projeté dépend de l’inclinaison ; le milieu, lui, est conservé.'] : [],
    ),
  montage: (_m, d) => projectionDepart(d === 'ombre' || d === 'quart' || d === 'symetrique' ? d : 'point'),
});
