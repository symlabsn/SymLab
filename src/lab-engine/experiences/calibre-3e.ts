/**
 * Mathématiques 3e, chapitre A5 « Statistique ». Atelier : peser et calibrer 40 mangues, regrouper
 * en classes, lire médiane et quartiles sur le polygone des effectifs cumulés. Données inventées.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { calibreDepart, type Calibre } from '../models/calibre/modele';
import { moteurCalibre, type MesureCalibre } from '../models/calibre/moteur';

type S = { montage: Calibre; mesures: { n: number; donnees: MesureCalibre }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureCalibre) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));
const v = (x: number | null) => (x === null ? '—' : fr(x));

export const calibre3e = atelier3e({
  id: 'pesee-mangues-3e',
  moteur: moteurCalibre,
  dossier: 'calibre',
  chapitre: 'maths-3e:A5',
  titre: 'La pesée des mangues',
  problematique: 'Une station reçoit 40 mangues de masses toutes différentes. Comment décrire le lot avec quelques nombres, et le comparer à celui d’un autre verger ?',
  objectifs: ['Regrouper des valeurs en classes et construire un histogramme.', 'Calculer une moyenne à l’aide des centres des classes.', 'Lire la médiane et les quartiles sur le polygone des effectifs cumulés.', 'Comparer deux séries.'],
  competences: ['Mesurer', 'Organiser des données', 'Calculer un indicateur', 'Interpréter un graphique'],
  prerequis: ['Effectifs, fréquences, moyenne et effectifs cumulés (4e).', 'Représentation d’un point dans un repère.', 'Proportionnalité.'],
  materiel: [
    ['lot-mangues', 'Les 40 mangues à étudier : la population.'],
    ['balance-tri', 'Elle affiche la masse de chaque mangue en grammes.'],
    ['casier-classes', 'Chaque colonne est une classe : ensemble, elles forment l’histogramme.'],
    ['tableau-stat', 'Il montre l’histogramme ou le polygone des effectifs cumulés.'],
  ],
  hypothese: ['Les masses vont de 200 g à 500 g. À ton avis, la masse moyenne d’une mangue du verger A est…', ['proche de 250 g', 'proche de 340 g', 'proche de 450 g']],
  protocole: [
    ['materiel', 'Découvre la station', 'Touche le lot, la balance, le casier et le tableau.', 'Dans la boîte à matériel ou dans la scène.', vuTout('lot-mangues', 'balance-tri', 'casier-classes', 'tableau-stat')],
    ['peser', 'Pèse le lot A', 'Pèse quelques mangues une à une, puis tout le lot.', 'Observe dans quelle colonne va chaque mangue.', (s) => a(s, 'pese:A')],
    ['modale', 'La classe modale', 'Indique la classe qui contient le plus de mangues.', 'C’est la colonne la plus haute.', (s) => a(s, 'modale:A')],
    ['moyenne', 'La moyenne', 'Calcule la masse moyenne avec les centres des classes.', '(225 × 2 + 275 × 6 + 325 × 16 + 375 × 10 + 425 × 4 + 475 × 2) ÷ 40', (s) => a(s, 'moyenne:A')],
    ['mediane', 'La médiane', 'Affiche les effectifs cumulés. Fais glisser le point jusqu’à 20 mangues et donne la médiane.', 'La moitié de 40 est 20. Lis la masse sous le point.', (s) => a(s, 'cumules:A', 'mediane:A')],
    ['quartiles', 'Les quartiles', 'Trouve de la même façon Q1 (10 mangues) et Q3 (30 mangues), puis enregistre.', 'Le quart de 40 est 10 ; les trois quarts, 30.', (s) => a(s, 'q1:A', 'q3:A') && note(s, (d) => d.q1 !== null)],
    ['large', 'Des classes plus larges', 'Choisis une amplitude de 100 g. Que perd-on ?', 'Il n’y a plus que trois colonnes : le lot paraît plus régulier qu’il ne l’est.', (s) => a(s, 'large:A')],
  ],
  questions: [
    qNombre('q1', 'Quel est le centre de la classe [250 ; 300[ ?', 275, 'g', '(250 + 300) ÷ 2 = 275.'),
    qChoix('q2', 'Une mangue pèse exactement 300 g. Dans quelle classe va-t-elle ?', ['[250 ; 300[', '[300 ; 350[', 'dans les deux'], 1, 'Le crochet ouvert de [250 ; 300[ exclut 300.'),
    qNombre('q3', '8 mangues pèsent moins de 300 g et 24 pèsent moins de 350 g. Combien y en a-t-il dans [300 ; 350[ ?', 16, '', '24 − 8 = 16.'),
    qChoix('q4', 'La médiane d’un lot est 337,5 g. Cela veut dire que…', ['toutes les mangues pèsent 337,5 g', 'la moitié des mangues pèsent moins de 337,5 g', '337,5 mangues sont lourdes'], 1, 'La médiane partage la série rangée en deux moitiés.'),
    qChoix('q5', 'Entre Q1 et Q3, on trouve environ…', ['un quart de la population', 'la moitié de la population', 'toute la population'], 1, 'Un quart est au-dessous de Q1, un quart au-dessus de Q3 : il reste la moitié.'),
  ],
  conclusion: 'Quand les valeurs sont nombreuses et toutes différentes, on les regroupe en classes de même amplitude. L’histogramme montre la forme de la série et sa classe modale. La moyenne se calcule avec les centres des classes : c’est une approximation. Sur le polygone des effectifs cumulés, la médiane correspond à la moitié de l’effectif total ; les quartiles, au quart et aux trois quarts. Deux lots peuvent avoir la même médiane et être très différents : l’écart entre Q1 et Q3 montre lequel est le plus régulier.',
  defis: [
    defi<S>('B', 'Le lot le plus régulier', 'Pèse le verger B, trouve sa médiane, Q1 et Q3, puis enregistre. Compare avec le verger A.', (s) => note(s, (d) => d.lot === 'B' && d.mediane !== null && d.q1 !== null && d.q3 !== null), 'Bravo : même médiane (337,5 g), mais Q3 − Q1 vaut 125 g au lieu de 73,75 g : le verger B est moins régulier.', 'Repère 20, 10 et 30 mangues sur le polygone.'),
    defi<S>('perso', 'Ta propre série', 'Dans « Ma série », règle les effectifs (au moins 10 mangues) pour que la classe modale soit [400 ; 450[ et enregistre après l’avoir indiquée.', (s) => note(s, (d) => d.lot === 'perso' && d.n >= 10 && d.modale === '[400 ; 450['), 'Bravo !', 'La colonne [400 ; 450[ doit être la plus haute, toute seule.'),
    defi<S>('A', 'Le prix du regroupement', 'Avec le lot A et des classes de 100 g, calcule la moyenne et enregistre. Compare avec celle des classes de 50 g.', (s) => note(s, (d) => d.lot === 'A' && d.amplitude === 100 && d.moyenne !== null), 'Bravo : 345 g au lieu de 342,5 g. Plus les classes sont larges, moins le calcul est précis.', 'Les centres sont 250, 350 et 450 ; les effectifs 8, 26 et 6.'),
  ],
  limites: ['Les masses sont inventées ; une vraie récolte dépend de la variété, de l’eau et du sol.', 'Dans une classe, on suppose les mangues réparties régulièrement : médiane et quartiles sont des valeurs approchées.', 'Une balance réelle a aussi une précision limitée.'],
  pistes: ['Que devient la moyenne si on ajoute une mangue de 1 kg ? Et la médiane ?', 'Comment choisir l’amplitude des classes pour 200 mangues ?', 'Pèse vraiment 20 fruits et construis leur histogramme.'],
  exercices: [
    ['Effectif manquant', 'Sur 50 mangues, 12 pèsent moins de 300 g, 21 sont dans [300 ; 400[ et x pèsent 400 g ou plus. Combien vaut x ?', 'x = 50 − 12 − 21 = 17.'],
    ['Moyenne', 'Dans [0 ; 10[ : 4 élèves ; dans [10 ; 20[ : 6 élèves. Donne la moyenne avec les centres.', '(5 × 4 + 15 × 6) ÷ 10 = 11.'],
    ['Médiane par Thalès', '18 personnes sont avant 20 ans, 30 avant 30 ans, pour un total de 48. Quelle est la médiane ?', '48 ÷ 2 = 24, et 20 + 10 × 6 ÷ 12 = 25 ans.'],
  ],
  analyse: (s) => tableau(['n°', 'Lot', 'Classes (g)', 'Classe modale', 'Moyenne (g)', 'Q1 (g)', 'Médiane (g)', 'Q3 (g)'], s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.amplitude, m.donnees.modale || '—', v(m.donnees.moyenne), v(m.donnees.q1), v(m.donnees.mediane), v(m.donnees.q3)]), s.mesures.length > 1 ? ['Compare les médianes, puis les écarts Q3 − Q1.'] : []),
  montage: (_m, d) => (d === 'perso' ? { ...calibreDepart('perso'), peses: 10 } : calibreDepart(d === 'B' ? 'B' : 'A')),
});
