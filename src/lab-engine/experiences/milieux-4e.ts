/**
 * Mathématiques 4e, chapitre G2 « Droites des milieux ». Atelier : mesurer un marigot sans le
 * traverser, poser une pièce de charpente, plier une voile d'ombrage. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { milieuxDepart, type Milieux } from '../models/milieux/modele';
import { moteurMilieux, type MesureMilieux } from '../models/milieux/moteur';

type S = { montage: Milieux; mesures: { n: number; donnees: MesureMilieux }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));

export const milieux4e = atelier4e({
  id: 'droites-milieux-4e',
  moteur: moteurMilieux,
  dossier: 'milieux',
  chapitre: 'maths-4e:G2',
  titre: 'Mesurer un marigot sans se mouiller',
  problematique: 'Comment mesurer la largeur d’un marigot avec des cordes, sans jamais le traverser ?',
  objectifs: ['Découvrir que la droite des milieux est parallèle au troisième côté.', 'Utiliser l’égalité IJ = BC ÷ 2 pour trouver une longueur inaccessible.', 'Utiliser la réciproque pour reconnaître un milieu.', 'Relier la propriété à quatre triangles superposables.'],
  competences: ['Conjecturer à partir de plusieurs figures', 'Choisir entre propriété et réciproque', 'Calculer une longueur inaccessible', 'Rédiger : on sait que, or, donc'],
  prerequis: ['Milieu d’un segment et droites parallèles (6e).', 'Parallélogramme (5e).'],
  materiel: [
    ['corde-arpenteur', 'Tendue entre deux piquets, elle donne leur distance.'],
    ['piquet-terrain', 'I et J glissent le long des cordes.'],
    ['niveau-bulle', 'La bulle est au centre quand la pièce est horizontale.'],
    ['toile-ombrage', 'Triangle de tissu coupé le long des droites des milieux.'],
  ],
  hypothese: ['I et J sont les milieux de deux côtés d’un triangle ABC. Alors IJ mesure…', ['la même longueur que BC', 'la moitié de BC', 'cela dépend de la position de A']],
  protocole: [
    ['materiel', 'Découvre le chantier', 'Touche une corde, un piquet, le niveau à bulle et la voile d’ombrage.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('corde-arpenteur', 'piquet-terrain', 'niveau-bulle', 'toile-ombrage')],
    ['milieux', 'Deux milieux sur la rive', 'Choisis « La largeur du marigot ». Glisse I au milieu de [AB] et J au milieu de [AC], puis note IJ.', 'Les longueurs de chaque côté de I doivent être égales, et pareil pour J.', (s) => a(s, 'milieux')],
    ['deplacer', 'Et si A change de place ?', 'Déplace A de plusieurs mètres, note encore IJ, puis enregistre.', 'I et J restent aux milieux.', (s) => a(s, 'deuxieme') && donnees(s).some((d) => d.poste === 'marigot' && d.milieux)],
    ['largeur', 'La largeur du marigot', 'Calcule BC à partir de IJ et écris ta réponse.', 'IJ mesure la moitié de BC.', (s) => a(s, 'marigot')],
    ['charpente', 'La réciproque sur un toit', 'Choisis « La pièce de charpente ». I est déjà au milieu. Glisse J jusqu’à ce que la bulle soit au centre, note, puis enregistre.', 'Horizontale veut dire ici : parallèle à la poutre [BC].', (s) => a(s, 'charpente') && donnees(s).some((d) => d.poste === 'charpente' && d.milieux)],
    ['fanion', 'Quatre triangles superposables', 'Choisis « La voile d’ombrage en quatre morceaux ». Fais pivoter les coins A, B et C, puis note les périmètres.', 'Chaque coin fait un demi-tour autour du milieu d’un côté de IJK.', (s) => a(s, 'fanion')],
  ],
  questions: [
    qNombre('q1', 'M et N sont les milieux de [RS] et [RT], et ST = 13 m. Combien vaut MN ?', 6.5, 'm', 'MN est la moitié de ST : 13 ÷ 2 = 6,5 m.'),
    qNombre('q2', 'I et J sont les milieux de [AB] et [AC], et IJ = 4,2 m. Combien vaut BC ?', 8.4, 'm', 'BC est le double de IJ : 2 × 4,2 = 8,4 m.'),
    qChoix('q3', 'I est le milieu de [AB]. La parallèle à (BC) passant par I coupe [AC] en J. Alors…', ['J est le milieu de [AC]', 'J est au tiers de [AC]', 'on ne peut rien dire'], 0, 'C’est la réciproque : un milieu et une parallèle donnent l’autre milieu.'),
    qChoix('q4', 'Pour démontrer que deux droites sont parallèles avec deux milieux, on utilise…', ['la propriété de la droite des milieux', 'sa réciproque', 'l’inégalité triangulaire'], 0, 'On connaît deux milieux et on veut une parallèle : c’est la propriété directe.'),
    qNombre('q5', 'Le triangle ABC a pour périmètre 27 cm. Quel est le périmètre du triangle des milieux ?', 13.5, 'cm', 'Chaque côté est divisé par 2, donc le périmètre aussi : 27 ÷ 2 = 13,5 cm.'),
    qChoix('q6', 'L’aire du triangle des milieux est égale à…', ['la moitié de l’aire de ABC', 'le tiers de l’aire de ABC', 'le quart de l’aire de ABC'], 2, 'Les quatre triangles sont superposables : chacun représente un quart de l’aire.'),
  ],
  conclusion: 'Dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté, et le segment qui les joint mesure la moitié de ce côté. On peut donc mesurer une distance inaccessible : on plante A sur la rive, on marque les milieux I et J de [AB] et [AC], on mesure IJ et on double. Réciproquement, la parallèle à un côté menée par le milieu d’un autre côté coupe le troisième en son milieu : c’est ce que vérifie le charpentier avec son niveau. Les trois segments des milieux partagent le triangle en quatre triangles superposables.',
  defis: [
    defi<S>('etang', 'Un autre marigot', 'Trouve la largeur de ce nouveau marigot et enregistre ta réponse.', (s) => donnees(s).some((d) => d.poste === 'etang' && d.juste), 'Bravo : tu as mesuré le marigot sans le traverser.', 'Place I et J aux milieux, lis IJ et multiplie par 2.'),
    defi<S>('champ', 'Le champ à quatre côtés', 'Déplace les quatre coins du champ, note trois formes différentes, puis dis ce que forment toujours les milieux et enregistre.', (s) => donnees(s).some((d) => d.poste === 'champ' && d.juste), 'Bravo : c’est toujours un parallélogramme, quelle que soit la forme du champ.', 'Trace une diagonale du champ : deux côtés du quadrilatère lui sont parallèles.'),
    defi<S>('commande', 'La commande du tailleur', 'Un client veut une pièce centrale IJK de 9 m de périmètre, à 5 cm près. Déplace A, B ou C, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'fanion' && Math.abs(d.pm - 9) <= 0.05), 'Bravo : la grande toile a alors 18 m de périmètre.', 'Le périmètre de ABC doit valoir deux fois 9 m.'),
  ],
  limites: ['Le terrain est supposé plat et les cordes bien tendues.', 'Les pièces de bois sont représentées par leur axe : on néglige leur épaisseur.', 'Longueurs affichées au centimètre.'],
  pistes: ['Mesure la largeur d’un bâtiment de l’école en restant d’un seul côté.', 'Que se passe-t-il si I et J sont au quart des côtés, à partir de A ?', 'Cherche des droites des milieux dans un toit, une balançoire ou un escabeau.'],
  exercices: [
    ['Longueur', 'Dans EFG, P est le milieu de [EF] et Q le milieu de [EG]. FG = 9,6 cm. Calcule PQ.', 'PQ = 9,6 ÷ 2 = 4,8 cm.'],
    ['Démontrer un milieu', 'ABC est un triangle, I est le milieu de [AB]. La parallèle à (BC) passant par I coupe [AC] en J. AC = 7 cm. Calcule AJ.', 'D’après la réciproque, J est le milieu de [AC], donc AJ = 7 ÷ 2 = 3,5 cm.'],
    ['Périmètre', 'ABC a pour côtés 6 cm, 7 cm et 9 cm. Quel est le périmètre du triangle des milieux ?', '6 + 7 + 9 = 22, puis 22 ÷ 2 = 11 cm.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Longueurs', 'Remarque'],
      s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.valeurs, m.donnees.juste ? `réponse juste : ${m.donnees.reponse}` : m.donnees.milieux ? 'I et J sont les milieux' : '—']),
      donnees(s).some((d) => d.milieux) ? ['Quand I et J sont les milieux, (IJ) est parallèle à (BC) et IJ mesure la moitié de BC.'] : [],
    ),
  montage: (_m, d) => milieuxDepart(d === 'etang' || d === 'champ' ? d : d === 'commande' ? 'fanion' : 'marigot'),
});
