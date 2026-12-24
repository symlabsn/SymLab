/**
 * Physique-chimie 4e, chapitre P2 « Grandeurs physiques et mesures ». Atelier : cinq grandeurs,
 * des instruments de précisions différentes, des lectures à écrire et une durée répétée.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { POSTES, RANG_FAUX, instrumentDe, metrologieDepart, posteDe, type Grandeur, type Metrologie } from '../models/metrologie/modele';
import { moteurMetrologie, type MesureMetrologie } from '../models/metrologie/moteur';

type S = { montage: Metrologie; mesures: { n: number; donnees: MesureMetrologie }[]; vus: string[] };
const lu = (s: S, g: Grandeur, ...i: string[]) => donnees(s).some((d) => i.every((x) => d.lectures[g]?.some((l) => l.instrument === x && l.juste)));
const releve = (s: S, f: (d: MesureMetrologie) => boolean) => donnees(s).some(f);

export const metrologie4e = atelier4e({
  id: 'metrologie-4e',
  moteur: moteurMetrologie,
  dossier: 'metrologie',
  chapitre: 'pc-4e:P2',
  titre: 'Le banc de mesure : lire, choisir, recommencer',
  problematique: 'Deux élèves mesurent la même tige : l’un trouve 8 cm, l’autre 8,47 cm. L’un des deux s’est-il trompé ? Et comment chronométrer un pendule trop rapide pour le doigt ?',
  objectifs: ['Associer une grandeur, son instrument et son unité.', 'Lire une graduation et écrire le bon nombre de décimales.', 'Choisir l’instrument adapté à la précision voulue.', 'Répéter une mesure, écarter une valeur anormale et calculer une moyenne.', 'Convertir et écrire un résultat avec une puissance de dix.'],
  competences: ['Mesurer', 'Choisir un instrument', 'Exercer son esprit critique sur un résultat', 'Calculer et convertir'],
  prerequis: ['Nombres décimaux et unités usuelles.', 'Puissances de dix (4e, début d’année).'],
  materiel: [
    ['ruban-cm', 'Il est gradué en centimètres seulement.'],
    ['regle-mm', 'Elle est graduée en millimètres.'],
    ['pied-coulisse', 'Il serre l’objet et affiche le dixième de millimètre.'],
    ['balance-menage', 'Elle affiche de 5 g en 5 g.'],
    ['balance-precision', 'Elle affiche le dixième de gramme.'],
    ['becher-gradue', 'Ses traits sont tous les 25 mL : il sert à verser, pas à mesurer.'],
    ['eprouvette-graduee', 'Un trait par millilitre.'],
    ['thermo-cadran', 'Un trait tous les 5 °C.'],
    ['thermo-verre', 'Un trait par degré.'],
    ['pendule-simple', 'Une bille au bout d’un fil : ses oscillations ont toutes la même durée.'],
    ['chrono-main', 'Il affiche le centième de seconde, mais ton doigt est moins précis.'],
    ['carnet-mesures', 'Il garde toutes les durées, même celles qui semblent fausses.'],
  ],
  securite: ['Un thermomètre en verre est fragile : on ne s’en sert jamais pour remuer.', 'On pose l’éprouvette sur la table pour la lire, on ne la tient pas en l’air.'],
  hypothese: ['Pour connaître la durée d’une oscillation d’un pendule, le plus sûr est de…', ['chronométrer une seule oscillation', 'chronométrer dix oscillations et diviser par 10', 'compter dans sa tête']],
  protocole: [
    ['materiel', 'Découvre les instruments', 'Touche chaque instrument.', 'Douze éléments : le banc change de poste quand tu en touches un.', vuTout('ruban-cm', 'regle-mm', 'pied-coulisse', 'balance-menage', 'balance-precision', 'becher-gradue', 'eprouvette-graduee', 'thermo-cadran', 'thermo-verre', 'pendule-simple', 'chrono-main', 'carnet-mesures')],
    ['longueur', 'Une tige, trois instruments', 'Lis la longueur de la tige avec le mètre ruban, puis la règle, puis le pied à coulisse. Écris tes trois lectures en centimètres et enregistre.', 'Rapproche-toi avec le zoom. Le pied à coulisse affiche des millimètres.', (s) => lu(s, 'longueur', 'ruban', 'regle', 'coulisse')],
    ['masse', 'Pèse le cadenas', 'Compare la balance de cuisine et la balance de précision, puis enregistre.', 'Recopie toutes les décimales de l’afficheur.', (s) => lu(s, 'masse', 'cuisine', 'precision')],
    ['volume', 'L’œil en face', 'Mesure le volume de sirop avec l’éprouvette, l’œil à la bonne hauteur, puis enregistre.', 'Change d’instrument, puis baisse l’œil. On lit le bas de la surface courbe.', (s) => lu(s, 'volume', 'eprouvette')],
    ['temperature', 'La température de l’eau', 'Lis le thermomètre à cadran, puis le thermomètre en verre, et enregistre.', 'Cherche d’abord ce que vaut une graduation.', (s) => lu(s, 'temperature', 'cadran', 'verre')],
    ['repeter', 'Une oscillation, ou dix ?', 'Chronomètre quatre fois une oscillation, puis au moins cinq fois dix oscillations. Enregistre.', 'Compare l’écart entre les mesures à la durée mesurée.', (s) => releve(s, (d) => d.series['1'].length >= 4 && d.series['10'].length >= 5)],
    ['moyenne', 'Écarte et fais la moyenne', 'Une des durées est anormale. Écarte-la, calcule la moyenne des autres, puis la durée d’une oscillation. Enregistre.', 'Quelqu’un a compté neuf oscillations au lieu de dix.', (s) => releve(s, (d) => d.ecartes.join() === String(RANG_FAUX) && !!d.moyenne?.juste && !!d.periode?.juste)],
    ['scientifique', 'Avec une puissance de dix', 'Écris la longueur de la tige en mètres, en notation scientifique, puis enregistre.', 'La saisie est dans les réglages du poste « Longueur ».', (s) => releve(s, (d) => !!d.scientifique?.juste)],
  ],
  questions: [
    qChoix('q1', 'L’élève qui trouve 8 cm et celui qui trouve 8,47 cm :', ['l’un des deux se trompe', 'utilisent des instruments de précisions différentes', 'n’ont pas mesuré le même objet'], 1, 'Chaque lecture est juste à la précision de son instrument.'),
    qChoix('q2', 'Avec une règle graduée en millimètres, quel résultat peut-on écrire ?', ['8,5 cm', '8,473 cm', '8 473 cm'], 0, 'Un millimètre, c’est le premier chiffre après la virgule en centimètres.'),
    qNombre('q3', 'Dix oscillations durent 14,2 s. Quelle est la durée d’une oscillation, en s ?', 1.42, 's', '14,2 : 10 = 1,42.'),
    qNombre('q4', 'Convertis 128,4 g en kilogrammes.', 0.1284, 'kg', '1 kg vaut 1 000 g : on divise par 1 000.'),
    qChoix('q5', 'L’œil est au-dessus du niveau dans l’éprouvette. Le volume lu est…', ['trop petit', 'juste', 'trop grand'], 2, 'Le regard traverse la paroi plus haut que le niveau du liquide.'),
    qNombre('q6', 'Cent feuilles empilées ont une épaisseur de 9 mm. Quelle est l’épaisseur d’une feuille, en mm ?', 0.09, 'mm', 'Même idée que pour le pendule : on mesure cent fois plus grand, puis on divise.'),
  ],
  conclusion: 'Mesurer une grandeur, c’est la comparer à une unité à l’aide d’un instrument ; le résultat s’écrit avec un nombre et une unité. Toute mesure a une précision limitée : on n’écrit pas plus de décimales que l’instrument n’en donne. Pour lire un volume, on place l’œil en face du bas du ménisque. Quand la grandeur est très petite, on mesure un multiple, par exemple dix oscillations ou cent feuilles. On répète les mesures, on écarte une valeur anormale après avoir cherché son origine et on calcule la moyenne des autres.',
  defis: [
    defi<S>('objets-b', 'Le meilleur instrument', 'Nouveaux objets : mesure longueur, masse, volume et température avec l’instrument le plus précis, puis enregistre.', (s) => releve(s, (d) => d.lot === 'B' && POSTES.filter((p) => p.id !== 'duree').every((p) => d.lectures[p.id]?.some((l) => l.juste && l.instrument === p.instruments.at(-1)!.id))), 'Bravo : quatre mesures, chacune avec l’instrument le plus fin.', 'Il manque une grandeur, ou l’un des instruments n’est pas le plus précis.'),
    defi<S>('pendule-b', 'Le pendule rapide', 'Trouve la durée d’une oscillation du nouveau pendule, avec au moins six mesures de dix oscillations, puis enregistre.', (s) => releve(s, (d) => d.lot === 'B' && d.series['10'].length >= 6 && d.ecartes.join() === String(RANG_FAUX) && !!d.moyenne?.juste && !!d.periode?.juste), 'Bravo : six mesures, une valeur écartée, une moyenne et une division.', 'Cherche la durée trop courte, écarte-la, puis fais la moyenne des autres.'),
    defi<S>('puissance-b', 'La tige en mètres', 'Mesure la nouvelle tige au pied à coulisse et écris sa longueur en mètres, en notation scientifique. Enregistre.', (s) => releve(s, (d) => d.lot === 'B' && !!d.lectures.longueur?.some((l) => l.juste && l.instrument === 'coulisse') && !!d.scientifique?.juste), 'Bravo : la mesure et sa notation scientifique sont justes.', 'Convertis les millimètres en centimètres, puis en mètres.'),
  ],
  limites: ['Les erreurs de déclenchement du chronomètre sont fixées à l’avance, pour que chaque élève puisse discuter les mêmes valeurs.', 'Le pendule est dessiné sans frottement : ses oscillations gardent la même amplitude.', 'La notion de précision est limitée à la plus petite graduation ; un vrai instrument a aussi une tolérance indiquée par le fabricant.', 'Le mètre ruban réel porte presque toujours des millimètres : celui-ci est volontairement simplifié.'],
  pistes: ['Monte et baisse l’œil devant l’éprouvette, puis compare les lectures.', 'Fais huit mesures d’une oscillation et compare leur écart avec celui des dix oscillations.', 'Chez toi : mesure l’épaisseur d’une feuille à partir d’un paquet entier.'],
  exercices: [
    ['Choisir', 'On veut peser 2 g de levure. La balance de cuisine affiche de 5 g en 5 g. Convient-elle ?', 'Non : 2 g est plus petit que sa plus petite variation. Il faut une balance de précision.'],
    ['Convertir', 'Écris 63 mL en litres, puis en mètres cubes.', '0,063 L, puis 0,000 063 m³, c’est-à-dire 6,3 × 10⁻⁵ m³.'],
    ['Moyenne', 'Trois durées de dix oscillations : 12,8 s ; 12,5 s ; 12,7 s. Quelle est la moyenne ? Et la durée d’une oscillation ?', 'La moyenne est environ 12,67 s ; une oscillation dure environ 1,27 s.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Objets', 'Grandeur', 'Lectures justes', 'Durées (10 oscillations)'],
      s.mesures.map(({ n, donnees: d }) => [n, d.lot, posteDe(d.grandeur).nom, (d.lectures[d.grandeur] ?? []).filter((l) => l.juste).map((l) => `${fr(l.v)} ${posteDe(d.grandeur).unite} (${instrumentDe({ ...metrologieDepart(), instruments: { ...metrologieDepart().instruments, [d.grandeur]: l.instrument } }, d.grandeur).nom.toLowerCase()})`).join(' ; ') || '—', d.series['10'].map((v, i) => (d.ecartes.includes(i) ? `[${fr(v)}]` : fr(v))).join(' ; ') || '—']),
      donnees(s).some((d) => d.series['10'].length > 3) ? ['Une valeur entre crochets a été écartée : elle ne compte pas dans la moyenne.'] : [],
    ),
  montage: (_m, d) => (d === 'pendule-b' ? metrologieDepart({ lot: 'B', grandeur: 'duree', n: 10 }) : d ? metrologieDepart({ lot: 'B' }) : metrologieDepart()),
});
