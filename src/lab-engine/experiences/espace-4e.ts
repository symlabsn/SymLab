/**
 * Mathématiques 4e, chapitre G8 « Géométrie dans l'espace ». Atelier : ossature d'un abri de
 * marché, mât vérifié à l'équerre, pastèque coupée par un plan. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { espaceDepart, type Espace } from '../models/espace/modele';
import { moteurEspace, type MesureEspace } from '../models/espace/moteur';

type S = { montage: Espace; mesures: { n: number; donnees: MesureEspace }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const garde = (s: S, p: string) => donnees(s).some((d) => d.poste === p && d.juste);

export const espace4e = atelier4e({
  id: 'geometrie-espace-4e',
  moteur: moteurEspace,
  dossier: 'espace',
  chapitre: 'maths-4e:G8',
  titre: 'L’abri, le mât et la pastèque : droites et plans de l’espace',
  problematique: 'Comment être sûr qu’un mât est bien droit, et quelle est la taille d’une tranche de pastèque avant de la couper ?',
  objectifs: ['Reconnaître des droites sécantes, parallèles ou non coplanaires.', 'Reconnaître des plans parallèles ou sécants.', 'Vérifier qu’une droite est perpendiculaire à un plan.', 'Calculer le rayon de la section d’une sphère par un plan.'],
  competences: ['Voir dans l’espace en changeant de point de vue', 'Justifier une position relative', 'Utiliser une équerre dans l’espace', 'Appliquer le théorème de Pythagore'],
  prerequis: ['Pavé droit et perspective cavalière (6e, 5e).', 'Théorème de Pythagore (G4).'],
  materiel: [
    ['abri-marche', 'Un pavé droit ABCDEFGH en bois, avec deux barres de renfort.'],
    ['mat-drapeau', 'Une droite qui doit être perpendiculaire au sol.'],
    ['equerre-chantier', 'Elle mesure l’angle avec une droite du sol.'],
    ['pasteque', 'Une boule de 15 cm de rayon.'],
    ['couteau-plan', 'Sa lame est contenue dans le plan de coupe.'],
  ],
  hypothese: ['Deux droites de l’espace qui ne se coupent pas sont…', ['parallèles ou non coplanaires', 'toujours parallèles', 'toujours perpendiculaires']],
  protocole: [
    ['materiel', 'Découvre les objets', 'Touche l’abri, le mât, l’équerre, la pastèque et le couteau.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('abri-marche', 'mat-drapeau', 'equerre-chantier', 'pasteque', 'couteau-plan')],
    ['droites', 'Trois positions de droites', 'Choisis « Deux droites de l’abri ». Trouve une paire de droites sécantes, une paire de parallèles et une paire non coplanaire.', 'Tourne autour de l’abri avant de répondre.', (s) => a(s, 'secantes', 'paralleles', 'non-coplanaires')],
    ['faces', 'Deux plans', 'Choisis « Deux plans de l’abri ». Trouve deux plans parallèles, puis deux plans sécants.', 'Deux plans sécants se coupent suivant une droite.', (s) => a(s, 'plans-paralleles', 'plans-secantes')],
    ['mat', 'Le mât bien droit', 'Choisis « Le mât bien droit ». Règle les haubans et montre, avec l’équerre, que le mât est perpendiculaire au sol. Enregistre.', 'Une seule direction suffit-elle ?', (s) => a(s, 'mat') && garde(s, 'mat')],
    ['pasteque', 'La tranche de pastèque', 'Choisis « La pastèque coupée ». Calcule r pour deux positions du couteau, puis enregistre.', '« Voir à travers » montre le triangle OHM.', (s) => a(s, 'pasteque') && garde(s, 'pasteque')],
  ],
  questions: [
    qChoix('q1', 'Deux droites non coplanaires…', ['se coupent en un point', 'sont parallèles', 'ne sont contenues dans aucun plan commun'], 2, 'Elles ne se coupent pas et ne sont pas parallèles.'),
    qChoix('q2', 'Pour prouver qu’une droite est perpendiculaire à un plan, il suffit qu’elle soit perpendiculaire à…', ['une droite du plan', 'deux droites sécantes du plan', 'deux droites parallèles du plan'], 1, 'Une seule droite, ou deux parallèles, ne suffisent pas.'),
    qChoix('q3', 'Deux plans perpendiculaires à une même droite sont…', ['parallèles', 'sécants', 'perpendiculaires'], 0, 'Comme le sol et le toit de l’abri, perpendiculaires aux poteaux.'),
    qChoix('q4', 'La section d’une sphère par un plan qui la coupe est…', ['un cercle', 'un carré', 'une ellipse allongée'], 0, 'Toujours un cercle, quelle que soit la direction du plan.'),
    qNombre('q5', 'Une sphère de 13 cm de rayon est coupée à 5 cm du centre. Quel est le rayon de la section ?', 12, 'cm', '13² − 5² = 169 − 25 = 144, donc 12 cm.'),
    qNombre('q6', 'À quelle distance du centre faut-il couper une sphère de rayon 10 cm pour obtenir le plus grand cercle ?', 0, 'cm', 'Le plan passe par le centre : la section a le même rayon que la sphère.'),
  ],
  conclusion: 'Dans l’espace, deux droites sont sécantes, parallèles ou non coplanaires. Elles sont orthogonales quand leurs parallèles menées par un même point sont perpendiculaires. Une droite perpendiculaire à deux droites sécantes d’un plan est perpendiculaire à ce plan, donc orthogonale à toutes ses droites. Deux plans perpendiculaires à une même droite sont parallèles. Un plan qui coupe une sphère de rayon R à la distance d du centre donne un cercle de rayon r, avec r² = R² − d².',
  defis: [
    defi<S>('orthogonale', 'Orthogonale sans se couper', 'Trouve une droite de l’abri orthogonale à (BD) et non coplanaire avec elle. Vérifie, puis enregistre.', (s) => garde(s, 'orthogonale'), 'Bravo : elle est perpendiculaire au plan (ABC), qui contient (BD).', 'Cherche parmi les droites qui vont de l’avant vers l’arrière.'),
    defi<S>('diagonale', 'La plus longue perche', 'Quelle est la longueur de la plus longue perche droite qui tient dans l’abri de 6 m sur 3 m sur 2 m ? Réponds, puis enregistre.', (s) => garde(s, 'diagonale'), 'Bravo : AG mesure 7 m.', 'Calcule d’abord AF², sur le sol.'),
    defi<S>('tranche', 'Une tranche de 9 cm', 'Où couper la pastèque pour obtenir une tranche de 9 cm de rayon ? Place le couteau, coupe, puis enregistre.', (s) => garde(s, 'tranche'), 'Bravo : à 12 cm du centre.', 'Cette fois, c’est d que l’on cherche : d² = R² − r².'),
  ],
  limites: ['La pastèque est supposée parfaitement ronde.', 'Les poutres sont vues comme des droites sans épaisseur.', 'L’équerre mesure au dixième de degré, plus finement qu’une vraie équerre.'],
  pistes: ['Vérifie un poteau de ta classe avec deux équerres.', 'Cherche dans la salle deux droites non coplanaires.', 'Une tranche plus fine a-t-elle toujours un plus petit rayon ?'],
  exercices: [
    ['Position de droites', 'ABCDEFGH est un pavé droit, nommé comme l’abri. Quelle est la position de (AD) et (FG) ? de (AD) et (EF) ?', '(AD) et (FG) sont parallèles. (AD) et (EF) sont non coplanaires, et orthogonales.'],
    ['Plan et droite', 'Pourquoi (BF) est-elle perpendiculaire au plan (ABC) ?', 'Elle est perpendiculaire à (AB) et à (BC), deux droites sécantes en B de ce plan.'],
    ['Section', 'Un plan coupe une sphère de rayon 17 cm suivant un cercle de rayon 8 cm. À quelle distance du centre ?', '17² − 8² = 289 − 64 = 225, donc 15 cm.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Mesures', 'Résultat'],
      s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.valeurs, m.donnees.juste ? 'réussi' : 'à reprendre']),
      donnees(s).some((d) => d.juste) ? ['Une position dans l’espace se vérifie en changeant de point de vue, puis se justifie par une propriété.'] : [],
    ),
  montage: (_m, d) => espaceDepart(d === 'orthogonale' || d === 'diagonale' || d === 'tranche' ? d : 'droites'),
});
