/**
 * Mathématiques 4e, chapitre G3 « Droites remarquables dans un triangle ». Atelier : un puits, des
 * sentiers, une plaque en équilibre et un bassin pour les quatre points de concours.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { remarquablesDepart, type Remarquables } from '../models/remarquables/modele';
import { moteurRemarquables, type MesureRemarquables } from '../models/remarquables/moteur';

type S = { montage: Remarquables; mesures: { n: number; donnees: MesureRemarquables }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));

export const remarquables4e = atelier4e({
  id: 'droites-remarquables-4e',
  moteur: moteurRemarquables,
  dossier: 'remarquables',
  chapitre: 'maths-4e:G3',
  titre: 'Le bon point : puits, plaque et bassin',
  problematique: 'Où creuser un puits à la même distance de trois maisons ? Où poser une plaque triangulaire pour qu’elle tienne en équilibre ?',
  objectifs: ['Tracer médiatrices, hauteurs, médianes et bissectrices d’un triangle.', 'Constater que trois droites d’une même famille sont concourantes.', 'Associer chaque point de concours à sa propriété.', 'Situer le point selon que le triangle est aigu, rectangle ou obtus.'],
  competences: ['Choisir la bonne famille de droites', 'Conjecturer en déformant une figure', 'Mesurer pour vérifier', 'Justifier par une égalité de distances'],
  prerequis: ['Médiatrice et bissectrice (6e et 5e).', 'Distance d’un point à une droite.'],
  materiel: [
    ['piquet-terrain', 'Il marque un sommet ; déplace-le pour déformer le triangle.'],
    ['cordeau-traceur', 'Il trace une droite de couleur sur le sol.'],
    ['plaque-triangle', 'Plaque de bois posée sur une pointe.'],
    ['bassin-jardin', 'Son bord touche le côté le plus proche.'],
  ],
  hypothese: ['Le puits à la même distance des trois maisons se trouve à l’intersection…', ['des médianes', 'des médiatrices', 'des hauteurs']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche un piquet, le cordeau, la plaque et le bassin.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('piquet-terrain', 'cordeau-traceur', 'plaque-triangle', 'bassin-jardin')],
    ['puits', 'Le puits des trois maisons', 'Choisis « Le puits des trois maisons ». Trace les trois médiatrices, place le puits à leur intersection, note, puis enregistre.', 'PA, PB et PC doivent être égales.', (s) => a(s, 'puits') && donnees(s).some((d) => d.poste === 'puits' && d.juste)],
    ['formes', 'Où va le puits ?', 'Garde les trois médiatrices. Déplace un sommet pour obtenir un triangle aigu, un triangle rectangle, puis un triangle obtus. Note chaque fois.', 'La carte « Triangle » indique le plus grand angle.', (s) => a(s, 'puits:aigu', 'puits:rectangle', 'puits:obtus')],
    ['sentiers', 'Les hauteurs', 'Choisis « Les plus courts sentiers ». Trace les trois hauteurs, place le point à leur intersection et note.', 'Chaque sentier est perpendiculaire à la clôture opposée.', (s) => a(s, 'sentiers')],
    ['plaque', 'La plaque en équilibre', 'Choisis « La plaque en équilibre ». Trace les médianes, pose la pointe à leur intersection, note, puis enregistre.', 'Compare AG avec la médiane AA′.', (s) => a(s, 'plaque') && donnees(s).some((d) => d.poste === 'plaque' && d.juste)],
    ['bassin', 'Le plus grand bassin', 'Choisis « Le bassin du jardin ». Trace les bissectrices, place le centre et note le rayon.', 'Le bassin doit toucher les trois clôtures.', (s) => a(s, 'bassin')],
  ],
  questions: [
    qChoix('q1', 'Le point à égale distance des trois sommets est l’intersection…', ['des médianes', 'des médiatrices', 'des bissectrices'], 1, 'Un point de la médiatrice de [AB] est à égale distance de A et de B.'),
    qChoix('q2', 'Le centre du cercle inscrit est l’intersection…', ['des hauteurs', 'des médianes', 'des bissectrices'], 2, 'Un point de la bissectrice est à égale distance des deux côtés de l’angle.'),
    qNombre('q3', 'G est le centre de gravité de ABC et la médiane AA′ mesure 9 cm. Combien vaut AG ?', 6, 'cm', 'G est aux deux tiers à partir de A : 9 × 2 ÷ 3 = 6 cm.'),
    qChoix('q4', 'Dans un triangle rectangle, l’orthocentre est…', ['le milieu de l’hypoténuse', 'le sommet de l’angle droit', 'le centre de gravité'], 1, 'Les deux côtés de l’angle droit sont des hauteurs.'),
    qChoix('q5', 'Dans un triangle qui a un angle obtus, le centre du cercle circonscrit est…', ['à l’intérieur', 'sur un côté', 'à l’extérieur'], 2, 'Il est du côté opposé à l’angle obtus, hors du triangle.'),
    qNombre('q6', 'Le triangle RST est rectangle en R et ST = 13 cm. Quel est le rayon de son cercle circonscrit ?', 6.5, 'cm', 'Le centre est le milieu de l’hypoténuse : 13 ÷ 2 = 6,5 cm.'),
  ],
  conclusion: 'Dans un triangle, les trois droites d’une même famille sont concourantes. Les médiatrices se coupent en O, à égale distance des trois sommets : c’est le centre du cercle circonscrit, à l’intérieur si le triangle est aigu, au milieu de l’hypoténuse s’il est rectangle, à l’extérieur s’il est obtus. Les hauteurs se coupent en H, l’orthocentre. Les médianes se coupent en G, le centre de gravité, situé aux deux tiers de chaque médiane à partir du sommet : une plaque posée en G reste en équilibre. Les bissectrices se coupent en I, à égale distance des trois côtés : c’est le centre du cercle inscrit.',
  defis: [
    defi<S>('metre', 'Le puits sans aucun tracé', 'Sans tracer de médiatrice, place le puits pour que PA, PB et PC soient égales à 10 cm près, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'puits' && d.traces === 0 && d.etendue <= 0.1), 'Bravo : tu as trouvé le centre du cercle circonscrit en mesurant.', 'Éloigne-toi de la maison la plus proche, petit à petit.'),
    defi<S>('rayon', 'Un bassin de 1,50 m', 'Déforme le jardin et place le bassin pour qu’il touche les trois côtés avec un rayon de 1,50 m, à 5 cm près. Enregistre.', (s) => donnees(s).some((d) => d.poste === 'bassin' && d.juste && Math.abs(d.rayon - 1.5) <= 0.05), 'Bravo : le bassin est bien le cercle inscrit de ton jardin.', 'Trace les trois bissectrices, place le centre, puis rapproche les sommets.'),
    defi<S>('confondus', 'Quatre points en un seul', 'Dans « Les quatre points ensemble », déplace A, B et C pour réunir O, H, G et I à moins de 12 cm, puis enregistre.', (s) => donnees(s).some((d) => d.poste === 'quatre' && d.ecart < 0.12), 'Bravo : le triangle est alors équilatéral.', 'Donne la même longueur aux trois côtés : pose B et C à la même hauteur et A au-dessus de leur milieu.'),
  ],
  limites: ['Le bois de la plaque est supposé partout de même épaisseur et de même masse.', 'L’inclinaison de la plaque est agrandie pour être visible.', 'Le terrain est supposé plat.'],
  pistes: ['Découpe un triangle en carton et cherche son centre de gravité avec un crayon.', 'Peut-on toujours creuser un puits à égale distance de quatre maisons ?', 'Où placer un haut-parleur entre trois écoles ?'],
  exercices: [
    ['Construire', 'Construis un triangle de côtés 6 cm, 7 cm et 8 cm, puis son cercle circonscrit.', 'On trace deux médiatrices ; leur intersection O est le centre ; le rayon est OA.'],
    ['Médiane', 'AA′ = 12 cm et G est le centre de gravité de ABC. Calcule AG et GA′.', 'AG = 12 × 2 ÷ 3 = 8 cm et GA′ = 12 − 8 = 4 cm.'],
    ['Choisir', 'On veut découper le plus grand disque possible dans une chute de tôle triangulaire. Où placer son centre ?', 'À l’intersection des bissectrices : c’est le centre du cercle inscrit.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Triangle', 'Longueurs', 'Point'],
      s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.type, m.donnees.valeurs, m.donnees.juste ? 'point de concours' : '—']),
      donnees(s).some((d) => d.juste) ? ['Deux droites suffisent pour trouver le point ; la troisième sert à vérifier.'] : [],
    ),
  montage: (_m, d) => remarquablesDepart(d === 'rayon' ? 'bassin' : d === 'confondus' ? 'quatre' : 'puits'),
});
