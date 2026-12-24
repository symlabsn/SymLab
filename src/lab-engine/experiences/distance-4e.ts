/**
 * Mathématiques 4e, chapitre G1 « Distance ». Atelier : cordes et piquets sur le terrain d'un
 * village, pour l'inégalité triangulaire, la distance à une droite, les positions d'une droite et
 * d'un cercle, la médiatrice et la bissectrice. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { distanceDepart, type Distance } from '../models/distance/modele';
import { moteurDistance, type MesureDistance } from '../models/distance/moteur';

type S = { montage: Distance; mesures: { n: number; donnees: MesureDistance }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));

export const distance4e = atelier4e({
  id: 'terrain-distances-4e',
  moteur: moteurDistance,
  dossier: 'distance',
  chapitre: 'maths-4e:G1',
  titre: 'Sur le terrain : la plus courte distance',
  problematique: 'Pour relier une maison à la route avec le moins de tuyau possible, où faut-il creuser ?',
  objectifs: ['Utiliser l’inégalité triangulaire et reconnaître un triangle constructible.', 'Mesurer la distance d’un point à une droite sur la perpendiculaire.', 'Distinguer droite sécante, tangente ou sans point commun avec un cercle.', 'Reconnaître la médiatrice et la bissectrice comme ensembles de points à égale distance.'],
  competences: ['Conjecturer en déplaçant un point', 'Mesurer et comparer', 'Relier une observation à une propriété', 'Choisir le plus court chemin'],
  prerequis: ['Médiatrice, perpendiculaires et cercle (6e).', 'Bissectrice (5e).'],
  materiel: [
    ['corde-arpenteur', 'Tendue entre deux piquets, elle donne leur distance.'],
    ['piquet-terrain', 'Il marque un point ; celui qui est entouré d’orange se déplace.'],
    ['arroseur-rotatif', 'Il mouille un disque dont le rayon est la portée du jet.'],
    ['borne-distance', 'Fontaine ou lampadaire à placer à égale distance.'],
  ],
  hypothese: ['Pour aller de M à la route par le chemin le plus court, on marche…', ['vers le point de la route le plus à gauche', 'perpendiculairement à la route', 'dans n’importe quelle direction']],
  protocole: [
    ['materiel', 'Découvre le terrain', 'Touche une corde, un piquet, l’arroseur et la fontaine.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('corde-arpenteur', 'piquet-terrain', 'arroseur-rotatif', 'borne-distance')],
    ['chemin', 'Le chemin le plus court', 'Choisis « Le chemin le plus court ». Note les longueurs avec B loin de [AC], puis avec B sur le segment [AC].', 'Compare AB + BC avec AC.', (s) => a(s, 'chemin')],
    ['cordes', 'Trois cordes', 'Choisis « Trois cordes ». Trouve trois longueurs qui forment un triangle, puis trois qui n’en forment pas.', 'Compare la plus grande longueur à la somme des deux autres.', (s) => a(s, 'cordes:oui', 'cordes:non')],
    ['route', 'La distance à une droite', 'Choisis « Le tuyau jusqu’à la route ». Glisse P jusqu’à la longueur la plus petite, note-la et enregistre.', 'Une marque d’angle droit apparaît quand tu y es.', (s) => donnees(s).some((d) => d.poste === 'route' && d.ok) && a(s, 'route')],
    ['cercle', 'Droite et cercle', 'Avec l’arroseur, obtiens les trois positions : sentier sec, juste touché, traversé. Nomme chaque position.', 'Le sentier est à 3,5 m du centre.', (s) => a(s, 'arroseur:secante', 'arroseur:tangente', 'arroseur:disjointe')],
    ['fontaine', 'À égale distance de deux points', 'Place F à égale distance de A et de B, à trois endroits éloignés. Note chaque fois, puis enregistre.', 'Quand les trois points sont trouvés, leur droite se trace.', (s) => donnees(s).some((d) => d.poste === 'fontaine' && d.resolu)],
  ],
  questions: [
    qChoix('q1', 'Peut-on construire un triangle de côtés 3 cm, 4 cm et 8 cm ?', ['oui', 'non'], 1, '8 > 3 + 4 : les deux petits côtés ne se rejoignent pas.'),
    qChoix('q2', 'La distance d’un point M à une droite (d) est…', ['la longueur de n’importe quel segment de M à (d)', 'la longueur MH, avec (MH) perpendiculaire à (d) en H', 'la distance entre M et le bout de la droite'], 1, 'C’est la plus petite distance entre M et un point de la droite.'),
    qChoix('q3', 'Un cercle a pour rayon 5 cm. Une droite est à 5 cm de son centre. Elle est…', ['sécante', 'tangente', 'sans point commun'], 1, 'd = r : un seul point commun, la droite est tangente.'),
    qNombre('q4', 'B est sur le segment [AC], AB = 3,5 m et AC = 9 m. Combien vaut BC ?', 5.5, 'm', 'AC = AB + BC, donc BC = 9 − 3,5 = 5,5 m.'),
    qChoix('q5', 'MA = MB. On peut affirmer que M est…', ['le milieu de [AB]', 'sur la médiatrice de [AB]', 'sur le segment [AB]'], 1, 'Tous les points de la médiatrice conviennent, pas seulement le milieu.'),
    qChoix('q6', 'La tangente à un cercle de centre O en T est…', ['parallèle à (OT)', 'perpendiculaire à (OT)', 'la droite (OT)'], 1, 'Elle est perpendiculaire au rayon [OT] au point de contact.'),
  ],
  conclusion: 'Le plus court chemin entre deux points est le segment : pour tout point B, AC ≤ AB + BC, avec égalité seulement si B est sur [AC]. On peut donc construire un triangle quand la plus grande longueur est plus petite que la somme des deux autres. La distance d’un point à une droite se mesure sur la perpendiculaire. En comparant cette distance d au rayon r d’un cercle, on sait si la droite est sécante (d < r), tangente (d = r) ou sans point commun (d > r). Les points à égale distance de deux points forment la médiatrice du segment ; les points à égale distance des deux côtés d’un angle forment sa bissectrice.',
  defis: [
    defi<S>('lampe', 'Le lampadaire du carrefour', 'Place le lampadaire à égale distance des deux rues, à trois endroits éloignés, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'lampe' && d.resolu), 'Bravo : ces points sont sur la bissectrice de l’angle formé par les rues.', 'Compare les deux cordes perpendiculaires aux rues. Note chaque position juste.'),
    defi<S>('detour', 'De la maison au puits par la route', 'Va de M à N en touchant la route : trouve le point P qui rend MP + PN le plus petit possible, note-le et enregistre.', (s) => donnees(s).some((d) => d.poste === 'detour' && d.ok) && a(s, 'detour'), 'Bravo : c’est le point où les deux cordes font le même angle avec la route.', 'Imagine le symétrique de N de l’autre côté de la route, puis la ligne droite de M à ce symétrique.'),
    defi<S>('egalite', 'Tout juste aplati', 'Dans « Trois cordes », trouve trois longueurs pour lesquelles les points sont alignés, donne ton verdict et enregistre.', (s) => donnees(s).some((d) => d.poste === 'cordes' && d.verdict === 'non' && /a = (\d+) m ; b = (\d+) m ; c = (\d+) m/.test(d.valeurs) && ((l) => 2 * Math.max(...l) === l[0] + l[1] + l[2])(d.valeurs.match(/\d+/g)!.map(Number))), 'Bravo : quand la plus grande longueur est égale à la somme des deux autres, le triangle est aplati.', 'La plus grande longueur doit être exactement égale à la somme des deux autres.'),
  ],
  limites: ['Le terrain est supposé plat et sans obstacle.', 'Le jet de l’arroseur est représenté par un disque parfait, sans vent.', 'Les longueurs sont affichées au centimètre près.'],
  pistes: ['Trouve dans ta cour deux objets et marque trois points à égale distance des deux.', 'Combien d’arroseurs faut-il pour mouiller tout un champ carré sans toucher le chemin ?', 'Pourquoi les pylônes portent-ils les câbles au plus court ?'],
  exercices: [
    ['Constructible ?', 'Peut-on construire un triangle de côtés 6 cm, 7 cm et 12 cm ? et 6 cm, 7 cm et 13 cm ?', '12 < 6 + 7 : oui. 13 = 6 + 7 : les points sont alignés, ce n’est pas un vrai triangle.'],
    ['Tangente', 'Construis un cercle de rayon 3 cm, place T sur ce cercle et trace la tangente en T.', 'On trace la perpendiculaire à [OT] passant par T.'],
    ['Cour de ferme', 'Une chèvre est attachée à un piquet par une corde de 4 m. Le potager est à 5,5 m du piquet. Risque-t-elle de l’atteindre ?', '5,5 > 4 : le bord du potager est hors de portée.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Longueurs', 'Résultat'],
      s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.valeurs, m.donnees.verdict ?? (m.donnees.ok ? 'position remarquable' : '—')]),
      donnees(s).some((d) => d.ok) ? ['La plus courte distance se trouve sur un segment ou sur une perpendiculaire.'] : [],
    ),
  montage: (_m, d) => distanceDepart(d === 'lampe' || d === 'detour' ? d : d === 'egalite' ? 'cordes' : 'chemin'),
});
