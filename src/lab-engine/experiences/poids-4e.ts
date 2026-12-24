/**
 * Physique-chimie 4e, chapitre P4 « Poids, relation entre poids et masse ». Atelier : dynamomètre,
 * masses marquées et balance à plateaux dans cinq lieux.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { justesA, lieuDe, poidsDepart, type Poids } from '../models/poids/modele';
import { moteurPoids, type MesurePoids } from '../models/poids/moteur';

type S = { montage: Poids; mesures: { n: number; donnees: MesurePoids }[]; vus: string[] };
const releve = (s: S, f: (d: MesurePoids) => boolean) => donnees(s).some(f);
const justes = (d: MesurePoids, lieu: string) => justesA(d.lectures, lieu).length;

export const poids4e = atelier4e({
  id: 'poids-dynamometre-4e',
  moteur: moteurPoids,
  dossier: 'poids',
  chapitre: 'pc-4e:P4',
  titre: 'Peser à Dakar, sur la Lune et ailleurs',
  duree: 60,
  problematique: 'Un sac de riz suspendu à un peson n’affiche pas la même valeur à Dakar et sur la Lune. A-t-il pourtant perdu un seul grain de riz ?',
  objectifs: ['Mesurer un poids avec un dynamomètre de calibre adapté.', 'Représenter le poids par une flèche à l’échelle.', 'Établir la relation P = m × g et calculer g.', 'Distinguer la masse, qui ne change pas, et le poids, qui dépend du lieu.'],
  competences: ['Mesurer', 'Tracer et exploiter un graphique', 'Reconnaître une situation de proportionnalité', 'Argumenter'],
  prerequis: ['La masse et les balances (chapitre P3).', 'Proportionnalité (5e et 4e).'],
  materiel: [
    ['dynamo-ressort', 'Trois calibres : 2 N, 10 N et 30 N.'],
    ['masses-marquees', '50 g, 100 g, 200 g, 500 g et 1 kg.'],
    ['support-inclinable', 'Il peut pencher ; un fil à plomb montre alors la verticale.'],
    ['pierre-mystere', 'Une pierre de masse inconnue.'],
    ['balance-plateaux', 'Elle compare deux masses.'],
    ['ecran-poids', 'Il place tes lectures : poids en fonction de la masse.'],
    ['carte-lieux', 'Dakar, pôle Nord, Lune, Mars et Jupiter.'],
  ],
  securite: ['Ne suspends jamais plus que le calibre : le ressort resterait déformé.', 'Éloigne tes pieds et tes doigts sous les masses suspendues.'],
  hypothese: ['On emporte une masse marquée de 1 kg sur la Lune. Là-bas…', ['sa masse et son poids sont plus petits', 'sa masse est la même, son poids est plus petit', 'rien ne change']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les sept éléments.', 'Boîte à matériel ou scène.', vuTout('dynamo-ressort', 'masses-marquees', 'support-inclinable', 'pierre-mystere', 'balance-plateaux', 'ecran-poids', 'carte-lieux')],
    ['lecture', 'Une première lecture', 'À Dakar, accroche 200 g, lis le poids en newtons, note-le, puis enregistre.', 'Choisis le calibre le plus petit qui convient et utilise « Lire de près ».', (s) => releve(s, (d) => d.lectures.some((l) => l.lieu === 'dakar' && l.m === 200 && l.juste))],
    ['serie', 'Quatre masses, un graphique', 'Toujours à Dakar, note le poids d’au moins quatre masses différentes, puis enregistre.', 'Tu peux accrocher plusieurs masses à la suite.', (s) => releve(s, (d) => justes(d, 'dakar') >= 4)],
    ['g', 'Calcule g à Dakar', 'Divise un poids par la masse en kilogrammes, vérifie, puis enregistre.', '500 g = 0,5 kg.', (s) => releve(s, (d) => !!d.g.dakar?.juste)],
    ['vecteur', 'La flèche du poids', 'Incline le support, puis dessine la flèche du poids à l’échelle 1 cm pour 2 N. Enregistre avec le support incliné et la flèche juste.', 'Le dynamomètre reste parallèle au fil à plomb.', (s) => releve(s, (d) => d.incline && d.flecheJuste)],
    ['lune', 'Direction la Lune', 'Sur la Lune, note trois lectures justes et calcule g, puis enregistre.', 'Les poids sont petits : prends le dynamomètre de 2 N.', (s) => releve(s, (d) => justes(d, 'lune') >= 3 && !!d.g.lune?.juste)],
    ['masse', 'Et la masse ?', 'Équilibre la pierre avec des masses marquées à Dakar, puis dans un autre lieu. Enregistre.', 'Combien de grammes faut-il dans les deux cas ?', (s) => releve(s, (d) => d.equilibres.includes('dakar') && d.equilibres.length >= 2)],
    ['planetes', 'Mars et Jupiter', 'Note au moins une lecture juste sur Mars et une sur Jupiter, puis enregistre.', 'Attention au calibre sur Jupiter.', (s) => releve(s, (d) => justes(d, 'mars') >= 1 && justes(d, 'jupiter') >= 1)],
  ],
  questions: [
    qNombre('q1', 'Quel est le poids d’un sac de 50 kg de riz à Dakar, en N ? (g = 9,8 N/kg)', 490, 'N', '50 × 9,8 = 490.'),
    qChoix('q2', 'Sur le graphique P en fonction de m, les points d’un même lieu sont…', ['sur une droite qui passe par l’origine', 'sur une droite horizontale', 'dispersés'], 0, 'Le poids est proportionnel à la masse.'),
    qChoix('q3', 'La pierre équilibre les mêmes masses marquées à Dakar et sur la Lune. Cela montre que…', ['son poids n’a pas changé', 'sa masse n’a pas changé', 'la balance est fausse'], 1, 'Une balance à plateaux compare des masses.'),
    qNombre('q4', 'Un objet a un poids de 8 N sur la Lune (g = 1,6 N/kg). Quelle est sa masse, en kg ?', 5, 'kg', '8 : 1,6 = 5.'),
    qChoix('q5', 'Le support penche. Le fil du dynamomètre…', ['penche aussi', 'reste vertical', 'devient horizontal'], 1, 'Le poids agit toujours selon la verticale du lieu.'),
    qNombre('q6', 'À l’échelle 1 cm pour 10 N, quelle est la longueur de la flèche d’un poids de 35 N, en cm ?', 3.5, 'cm', '35 : 10 = 3,5.'),
  ],
  conclusion: 'Le poids d’un objet est l’attraction qu’exerce sur lui la Terre, ou l’astre où il se trouve. Il s’applique au centre de gravité, selon la verticale, vers le bas ; sa valeur se mesure en newtons avec un dynamomètre. En un lieu donné, le poids est proportionnel à la masse : P = m × g, avec g voisin de 9,8 N/kg sur la Terre et de 1,6 N/kg sur la Lune. La masse, mesurée en kilogrammes avec une balance, est la même partout ; c’est le poids qui change avec g.',
  defis: [
    defi<S>('pierre', 'La pierre de Mars', 'Tu es sur Mars et la balance est en panne. Trouve la masse de la pierre avec le dynamomètre, à 5 % près, puis enregistre.', (s) => releve(s, (d) => !!d.massePierre?.juste && d.lectures.some((l) => l.lieu === 'mars' && l.juste)), 'Bravo : tu as utilisé m = P ÷ g.', 'Mesure le poids de la pierre, cherche g avec une masse marquée, puis calcule.'),
    defi<S>('cabine', 'La cabine sans fenêtre', 'La cabine est posée dans l’un des cinq lieux. Calcule g, donne le nom du lieu, puis enregistre.', (s) => releve(s, (d) => !!d.g.cache?.juste && !!d.nomLieu?.juste), 'Bravo : g vaut environ 3,7 N/kg, la cabine est sur Mars.', 'Fais une lecture juste avec une masse connue, puis divise.'),
    defi<S>('ressorts', 'Pas un ressort abîmé', 'Sur Jupiter, note trois lectures justes et calcule g sans jamais dépasser un calibre, puis enregistre.', (s) => releve(s, (d) => justes(d, 'jupiter') >= 3 && !!d.g.jupiter?.juste && d.surcharges === 0), 'Bravo : trois lectures et aucun ressort déformé.', 'Estime le poids avant d’accrocher : 1 kg pèse près de 25 N sur Jupiter. Relance le défi si un calibre a été dépassé.'),
  ],
  limites: ['Jupiter n’a pas de sol : la valeur de g est donnée au niveau de l’atmosphère où la pression vaut 1 bar, et la plate-forme est imaginaire.', 'Sur Terre, g ne varie que de 9,78 à 9,83 N/kg : la différence est trop petite pour ces dynamomètres.', 'Le poids des crochets et du ressort est négligé.', 'Personne n’a encore pesé d’objet sur Mars avec un dynamomètre tenu à la main : ces scènes sont des reconstitutions.'],
  pistes: ['Compare 500 g à Dakar et au pôle Nord : vois-tu une différence ?', 'Cherche quelle masse pèse 10 N sur chaque astre.', 'Au marché, observe un peson : de quelle grandeur sa graduation donne-t-elle le nom ?'],
  exercices: [
    ['Astronaute', 'Un astronaute équipé a une masse de 120 kg. Calcule son poids sur la Terre (9,8 N/kg) puis sur la Lune (1,6 N/kg).', '120 × 9,8 = 1 176 N sur la Terre et 120 × 1,6 = 192 N sur la Lune.'],
    ['Choisir un calibre', 'On veut mesurer le poids d’un objet de 700 g à Dakar. Quel calibre choisir parmi 2 N, 10 N et 30 N ?', 'Le poids est voisin de 6,9 N : le calibre 10 N convient, et il est plus précis que celui de 30 N.'],
    ['Vocabulaire', 'Corrige : « Je pèse 45 kg. »', 'En physique, on dit : « Ma masse est de 45 kg. » Le poids correspondant est d’environ 441 N.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, lieuDe(d.lieu).nom, d.texte, d.g[d.lieu]?.juste ? `${fr(d.g[d.lieu].v)} N/kg` : '—', d.equilibres.map((l) => lieuDe(l).nom).join(', ') || '—']);
    const d = donnees(s).at(-1);
    return tableau(['n°', 'Lieu', 'Relevé', 'g calculé', 'Équilibres de la pierre'], lignes, d && justesA(d.lectures, 'dakar').length >= 3 ? ['À Dakar, P ÷ m garde presque la même valeur : le poids est proportionnel à la masse.'] : []);
  },
  montage: (_m, d) => (d === 'pierre' ? poidsDepart({ lieu: 'mars', pierre: 850, sansBalance: true }) : d === 'cabine' ? poidsDepart({ lieu: 'cache' }) : d === 'ressorts' ? poidsDepart({ lieu: 'jupiter', dynamo: 'd2' }) : poidsDepart()),
});
