/**
 * Mathématiques 3e, chapitre A1 « Racine carrée ». Atelier : un maraîcher trace des planches
 * carrées dont il connaît l'aire. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { racineDepart, type Racine } from '../models/racine/modele';
import { metres, moteurRacine, type MesureRacine } from '../models/racine/moteur';

type S = { montage: Racine; mesures: { n: number; donnees: MesureRacine }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureRacine) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const racine3e = atelier3e({
  id: 'potager-racine-3e',
  moteur: moteurRacine,
  dossier: 'racine',
  chapitre: 'maths-3e:A1',
  titre: 'Le potager carré : du mètre carré au côté',
  problematique: 'Le maraîcher veut une planche carrée de 2 m². Peut-on écrire exactement la longueur de son côté ?',
  objectifs: ['Comprendre √a comme le côté d’un carré d’aire a.', 'Encadrer une racine carrée au dixième, puis au centième.', 'Écrire √(a²b) sous la forme a√b.', 'Montrer que √a + √b n’est pas √(a + b).'],
  competences: ['Mesurer et encadrer', 'Relier une aire et une longueur', 'Calculer avec des radicaux', 'Rejeter une égalité fausse par un exemple'],
  prerequis: ['Aire du carré (6e).', 'Puissances et rationnels (4e).', 'Théorème de Pythagore (4e).'],
  materiel: [
    ['cordeau-carre', 'Il tend un carré dont on règle le côté.'],
    ['mesureur-aire', 'Il affiche l’aire du carré tendu.'],
    ['plaques-gazon', 'Deux carrés de 1 m² à couper et à assembler.'],
    ['cordeaux-partage', 'Ils coupent un carré en petits carrés égaux.'],
  ],
  hypothese: ['Un carré a une aire de 2 m². Son côté mesure…', ['1 m', 'exactement 1,4 m', 'un nombre qui n’a pas d’écriture décimale exacte']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les cordeaux, la tablette et les plaques de gazon.', 'Dans la boîte à matériel ou dans la scène : le bon poste s’ouvre tout seul.', vuTout('cordeau-carre', 'mesureur-aire', 'plaques-gazon', 'cordeaux-partage')],
    ['entier', 'Un carré de 16 m²', 'Règle le côté pour que l’aire soit exactement 16 m², puis note le côté.', 'Tire le piquet orange, ou utilise « Allonger » et « Raccourcir ».', (s) => a(s, 'exact:16')],
    ['gazon', 'Fabrique 2 m²', 'Coupe les deux carrés de gazon de 1 m² selon une diagonale, puis assemble les quatre morceaux.', 'Rien n’est perdu : l’aire du nouveau carré est 1 + 1.', (s) => a(s, 'gazon')],
    ['encadrer', 'Encadre √2', 'Choisis l’aire 2 m². Note des côtés trop courts et trop longs jusqu’à encadrer √2 au centième.', 'Commence au pas de 1 m, puis 0,1 m, puis 0,01 m.', (s) => a(s, 'centieme:2')],
    ['simplifier', 'Simplifie √18', 'Partage le carré de 18 m² en petits carrés égaux d’aire entière, puis écris √18 sous la forme a√b.', '18 = 9 × 2 : que se passe-t-il si on coupe chaque côté en 3 ?', (s) => a(s, 'simple:18')],
    ['somme', 'Additionne deux racines', 'Pose les carrés de 9 m² et 16 m² côte à côte, puis compare avec le carré de 25 m².', '√9 + √16 est la longueur totale ; √25 est le côté du grand carré.', (s) => a(s, 'comparer:9+16')],
    ['noter', 'Enregistre', 'Enregistre l’encadrement de √2 ou la forme simplifiée de √18.', 'Bouton « Enregistrer la mesure ».', (s) => note(s, (d) => (d.aire === 2 && d.haut !== null && d.bas !== null && d.haut - d.bas <= 1) || d.ecriture === '3√2')],
  ],
  questions: [
    qNombre('q1', 'Combien vaut √49 ?', 7, '', '7 est positif et 7² = 49.'),
    qChoix('q2', 'Quel nombre n’a pas de racine carrée ?', ['0', '−9', '7'], 1, 'Un carré est toujours positif ou nul : aucun nombre n’a pour carré −9.'),
    qChoix('q3', '√50 est égal à…', ['25', '5√2', '2√5'], 1, '50 = 25 × 2, donc √50 = √25 × √2 = 5√2.'),
    qNombre('q4', 'Entre quels entiers consécutifs est √30 ? Écris le plus petit.', 5, '', '5² = 25 et 6² = 36 : 30 est entre les deux.'),
    qChoix('q5', '√9 + √16 est…', ['égal à √25', 'plus grand que √25', 'plus petit que √25'], 1, '√9 + √16 = 3 + 4 = 7, alors que √25 = 5.'),
    qNombre('q6', 'Quelle est l’aire d’un carré dont le côté mesure 3√5 m ?', 45, 'm²', '(3√5)² = 9 × 5 = 45.'),
  ],
  conclusion: 'La racine carrée de a est le nombre positif dont le carré est a : c’est le côté d’un carré d’aire a. Pour 16, 25 ou 49, on trouve un nombre entier ; pour 2, 10 ou 30, on ne peut écrire qu’un encadrement décimal, et la valeur exacte se note √2, √10 ou √30. Couper le côté en n parts montre que √(n² × b) = n√b, donc √18 = 3√2. Les racines carrées se multiplient, mais elles ne s’additionnent pas sous le même radical : √9 + √16 = 7 et √25 = 5.',
  defis: [
    defi<S>('trente', 'La planche de 30 m²', 'Encadre √30 au centième, puis enregistre.', (s) => note(s, (d) => d.poste === 'carre' && d.aire === 30 && d.bas === 547 && d.haut === 548), 'Bravo : 5,47 < √30 < 5,48.', '5² = 25 et 6² = 36. Cherche ensuite au pas de 0,1 m, puis 0,01 m.'),
    defi<S>('soixante-douze', 'Le plus grand carré possible', 'Écris √72 sous la forme a√b avec b le plus petit possible, puis enregistre.', (s) => note(s, (d) => d.poste === 'partage' && d.aire === 72 && d.ecriture === '6√2'), 'Bravo : 72 = 36 × 2, donc √72 = 6√2.', '72 se divise par 4, par 9 et par 36 : choisis le plus grand carré.'),
    defi<S>('bout-a-bout', 'Deux planches bout à bout', 'Les planches de 8 m² et 18 m² sont côte à côte. Écris leur longueur totale √8 + √18 sous la forme a√b, puis enregistre.', (s) => note(s, (d) => d.poste === 'somme' && d.ecriture === '5√2'), 'Bravo : 2√2 + 3√2 = 5√2.', 'Simplifie d’abord √8 et √18 : ce sont deux multiples de √2.'),
  ],
  limites: ['Le cordeau est réglé au centimètre : √2 n’est jamais atteint, seulement encadré.', 'L’épaisseur des cordes et l’herbe perdue à la coupe sont négligées.'],
  pistes: ['Encadre √10 : pourquoi est-ce une bonne valeur approchée du nombre π, mais pas sa valeur exacte ?', 'Le côté d’un carré de 200 m² est-il dix fois celui d’un carré de 2 m² ?', 'Cherche deux nombres a et b pour lesquels √a + √b = √(a + b).'],
  exercices: [
    ['Simplifier', 'Écris √75 sous la forme a√3.', '75 = 25 × 3, donc √75 = 5√3.'],
    ['Diagonale', 'Une cour carrée a 20 m de côté. Quelle est la valeur exacte de sa diagonale ?', 'd² = 20² + 20² = 800 = 400 × 2, donc d = 20√2 m, environ 28,3 m.'],
    ['Sans racine au dénominateur', 'Écris 6/√3 sans radical au dénominateur.', '6/√3 = 6√3/3 = 2√3.'],
  ],
  analyse: (s) => tableau(['n°', 'Poste', 'Aire (m²)', 'Encadrement du côté (m)', 'Écriture a√b'], s.mesures.map((m) => [m.n, { carre: 'cordeau', gazon: 'gazon', partage: 'partage', somme: 'deux carrés' }[m.donnees.poste] ?? '', m.donnees.aire, m.donnees.poste === 'carre' ? `${metres(m.donnees.bas)} à ${metres(m.donnees.haut)}` : '—', m.donnees.ecriture || '—']), s.mesures.length > 1 ? ['Le côté d’un carré d’aire a est √a : son carré redonne l’aire.'] : []),
  montage: (_m, d) => (d === 'trente' ? racineDepart('carre', { aire: 30 }) : d === 'soixante-douze' ? racineDepart('partage', { aire: 72 }) : d === 'bout-a-bout' ? racineDepart('somme', { paire: 2 }) : racineDepart()),
});
