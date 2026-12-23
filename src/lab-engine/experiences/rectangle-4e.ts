/**
 * Mathématiques 4e, chapitre G4 « Triangle rectangle ». Atelier : machine à eau de Pythagore,
 * échelle, corde à nœuds, arène de lutte et charpente. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { rectangleDepart, type Rectangle } from '../models/rectangle/modele';
import { moteurRectangle, type MesureRectangle } from '../models/rectangle/moteur';

type S = { montage: Rectangle; mesures: { n: number; donnees: MesureRectangle }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));

export const rectangle4e = atelier4e({
  id: 'triangle-rectangle-4e',
  moteur: moteurRectangle,
  dossier: 'rectangle',
  chapitre: 'maths-4e:G4',
  titre: 'La machine à eau de Pythagore',
  problematique: 'Une échelle de 5 m doit arriver à une fenêtre située à 4,80 m. À quelle distance du mur faut-il poser son pied ?',
  objectifs: ['Découvrir l’égalité de Pythagore avec des aires remplies d’eau.', 'Calculer un côté d’un triangle rectangle.', 'Utiliser la réciproque pour vérifier un angle droit.', 'Relier triangle rectangle et cercle de diamètre l’hypoténuse.'],
  competences: ['Conjecturer à partir d’une expérience', 'Choisir entre théorème et réciproque', 'Calculer avec des carrés', 'Critiquer un résultat'],
  prerequis: ['Aire d’un carré, carré d’un nombre.', 'Cercle circonscrit (chapitre précédent).'],
  materiel: [
    ['cuves-pythagore', 'Trois cuves carrées construites sur les côtés d’un triangle.'],
    ['echelle-chantier', 'Sa longueur ne change pas quand son pied glisse.'],
    ['corde-noeuds', 'Douze intervalles de 1 m pour former un triangle.'],
    ['piquet-terrain', 'Il marque le point A dans l’arène.'],
  ],
  hypothese: ['On retourne la machine d’un triangle rectangle. L’eau du grand carré…', ['déborde des deux petits carrés', 'remplit exactement les deux petits carrés', 'ne remplit pas les deux petits carrés']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les cuves, l’échelle, la corde à nœuds et un piquet.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('cuves-pythagore', 'echelle-chantier', 'corde-noeuds', 'piquet-terrain')],
    ['cuves', 'Retourne la machine', 'Choisis « Les cuves de Pythagore ». Avec un angle de 90°, retourne la machine, regarde l’eau couler, puis enregistre.', 'Compare AB² + AC² et BC².', (s) => a(s, 'cuves:rectangle') && donnees(s).some((d) => d.poste === 'cuves' && d.nature === 'rectangle' && d.retourne)],
    ['autres', 'Et sans angle droit ?', 'Règle l’angle A sur 75°, puis sur 105°, et retourne la machine chaque fois.', 'L’eau manque ou reste dans la grande cuve.', (s) => a(s, 'cuves:aigu', 'cuves:obtus')],
    ['echelle', 'L’échelle du peintre', 'Choisis « L’échelle du peintre ». Glisse son pied et note deux positions, puis calcule d pour atteindre la fenêtre.', 'L’échelle est l’hypoténuse : d² = 5² − 4,8².', (s) => a(s, 'deux-positions', 'echelle')],
    ['corde', 'Un angle droit avec une corde', 'Choisis « La corde à nœuds ». Juge un triangle sans angle droit, puis trouve celui qui en a un.', 'Calcule la somme des carrés des deux petits côtés.', (s) => a(s, 'corde:oui', 'corde:non')],
    ['arene', 'Le cercle de l’arène', 'Choisis « L’arène de lutte ». Trouve trois positions éloignées de A où l’angle BAC mesure 90°, note-les, puis enregistre.', 'Regarde où ces positions se trouvent.', (s) => a(s, 'arene') && donnees(s).some((d) => d.poste === 'arene' && d.nature === 'rectangle')],
  ],
  questions: [
    qNombre('q1', 'ABC est rectangle en A, AB = 9 cm et AC = 12 cm. Combien vaut BC ?', 15, 'cm', '81 + 144 = 225, et 15² = 225.'),
    qNombre('q2', 'Une échelle de 2,5 m est posée à 0,7 m d’un mur. Jusqu’à quelle hauteur monte-t-elle ?', 2.4, 'm', '2,5² − 0,7², c’est 6,25 − 0,49, soit 5,76, le carré de 2,4.'),
    qChoix('q3', 'Un triangle a pour côtés 6 cm, 7 cm et 9 cm. Est-il rectangle ?', ['oui', 'non'], 1, '6² + 7² = 85 et 9² = 81 : pas d’égalité.'),
    qChoix('q4', 'Pour prouver qu’un angle est droit à partir de trois longueurs, on utilise…', ['le théorème de Pythagore', 'la réciproque du théorème de Pythagore', 'l’inégalité triangulaire'], 1, 'On connaît l’égalité des carrés, on conclut à l’angle droit.'),
    qChoix('q5', 'A est sur le cercle de diamètre [BC]. Le triangle ABC est…', ['rectangle en A', 'rectangle en B', 'équilatéral'], 0, 'L’angle droit est opposé au diamètre.'),
    qNombre('q6', 'ABC est rectangle en A, AB = 6 cm, AC = 8 cm et BC = 10 cm. Combien mesure la hauteur issue de A ?', 4.8, 'cm', '6 × 8 ÷ 10 = 4,8 cm.'),
  ],
  conclusion: 'Si un triangle ABC est rectangle en A, alors BC² = AB² + AC² : l’eau du carré construit sur l’hypoténuse remplit exactement les deux autres. Avec un angle aigu elle ne suffit pas, avec un angle obtus il en reste. Ce théorème permet de calculer un côté : l’hypoténuse par une somme, un côté de l’angle droit par une différence. Réciproquement, si l’égalité est vraie, le triangle est rectangle ; c’est ainsi qu’un maçon vérifie un angle avec 3 m, 4 m et 5 m. Un triangle rectangle est inscrit dans le cercle qui a son hypoténuse pour diamètre.',
  defis: [
    defi<S>('murs', 'Trois murs à vérifier', 'Le maçon a mesuré trois coins. Dis pour chacun s’il est d’équerre, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'murs' && d.complet), 'Bravo : tu as utilisé la réciproque de Pythagore comme sur un vrai chantier.', 'Calcule séparément le carré de la diagonale et la somme des deux autres carrés.'),
    defi<S>('poteau', 'Le poteau du toit', 'Le toit forme un angle droit en A. Calcule la longueur du poteau [AH], réponds, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'poteau' && d.juste), 'Bravo : AH = AB × AC ÷ BC.', 'Écris l’aire de deux façons.'),
    defi<S>('pompiers', 'La grande échelle', 'Une échelle de 6,50 m doit arriver à 6,30 m. Calcule d, pose l’échelle, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'pompiers' && d.juste), 'Bravo : l’échelle arrive juste sous la fenêtre.', '6,5² − 6,3² = 2,56. Quel nombre a pour carré 2,56 ?'),
  ],
  limites: ['Les cuves ont toutes 1 dm d’épaisseur : 1 dm² d’aire correspond à 1 L d’eau.', 'Le mur est parfaitement vertical et le sol horizontal.', 'Pour la sécurité, une vraie échelle se pose avec une pente adaptée et tenue par une autre personne.'],
  pistes: ['Vérifie l’angle d’une table avec trois mesures.', 'Cherche d’autres triangles à côtés entiers qui ont un angle droit.', 'Pourquoi la diagonale d’un écran se mesure-t-elle avec Pythagore ?'],
  exercices: [
    ['Diagonale', 'Une porte mesure 0,9 m sur 2 m. Une plaque de 2,10 m de large passe-t-elle en diagonale ?', '0,81 + 4 = 4,81 et 2,1² = 4,41 : la diagonale mesure environ 2,19 m, la plaque passe.'],
    ['Côté de l’angle droit', 'EFG est rectangle en F, EG = 17 cm et EF = 8 cm. Calcule FG.', 'FG² = 289 − 64 = 225, donc FG = 15 cm.'],
    ['Réciproque', 'Un triangle a pour côtés 1,5 m, 2 m et 2,5 m. Est-il rectangle ?', '2,25 + 4 = 6,25 et 2,5² = 6,25 : il est rectangle, l’angle droit est opposé au côté de 2,5 m.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Mesures', 'Triangle'],
      s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.valeurs, m.donnees.nature]),
      donnees(s).some((d) => d.nature === 'rectangle') ? ['Dans un triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.'] : [],
    ),
  montage: (_m, d) => rectangleDepart(d === 'murs' || d === 'poteau' || d === 'pompiers' ? d : 'cuves'),
});
