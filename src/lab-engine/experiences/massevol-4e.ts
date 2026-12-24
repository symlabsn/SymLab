/**
 * Physique-chimie 4e, chapitre P3 « Masse, masse volumique et densité ». Atelier : identifier des
 * objets et des liquides par leur masse volumique, puis superposer quatre liquides.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { LACHERS, SOLIDES, massevolDepart, masseDe, nomLiquide, type MasseVol } from '../models/massevol/modele';
import { moteurMasseVol, type MesureMasseVol } from '../models/massevol/moteur';

type S = { montage: MasseVol; mesures: { n: number; donnees: MesureMasseVol }[]; vus: string[] };
const releve = (s: S, f: (d: MesureMasseVol) => boolean) => donnees(s).some(f);
const connu = (d: MesureMasseVol, ...ids: string[]) => ids.every((i) => d.solides[i]?.juste && d.solides[i].matiereJuste);
const toutPrevu = (d: MesureMasseVol) => LACHERS.every((l) => d.previsions[l.id] && d.laches.includes(l.id));

export const massevol4e = atelier4e({
  id: 'masse-volumique-4e',
  moteur: moteurMasseVol,
  dossier: 'massevol',
  chapitre: 'pc-4e:P3',
  titre: 'L’or, le laiton et la tour de liquides',
  duree: 60,
  problematique: 'Un marchand propose un bracelet « en or ». Comment savoir de quelle matière est fait un objet, sans l’abîmer, avec une balance et un peu d’eau ?',
  objectifs: ['Mesurer une masse, avec ou sans tare.', 'Mesurer le volume d’un solide par déplacement d’eau.', 'Calculer une masse volumique et identifier une matière.', 'Prévoir si un objet flotte ou coule, et l’ordre de liquides superposés.'],
  competences: ['Suivre un protocole', 'Mesurer et calculer avec des unités', 'Confronter un résultat à une table', 'Prévoir puis vérifier'],
  prerequis: ['Lire une éprouvette graduée (chapitre P2).', 'Division de nombres décimaux.'],
  materiel: [
    ['objets-solides', 'Huit objets à identifier, dont un bracelet et une couronne.'],
    ['balance-tare', 'Elle affiche le dixième de gramme et possède une touche tare.'],
    ['eprouvette-deplacement', 'Elle contient 50 mL d’eau au départ.'],
    ['aiguille-fine', 'Elle maintient sous l’eau un objet qui flotte.'],
    ['table-rho', 'Les masses volumiques de matières pures.'],
    ['liquides-a-peser', 'Cinq liquides, dont un inconnu.'],
    ['colonne-liquides', 'Quatre liquides versés doucement s’y superposent.'],
    ['objets-a-lacher', 'Cinq petits objets de masses volumiques différentes.'],
  ],
  securite: ['Descends les objets avec un fil : une chute casserait le fond de l’éprouvette.', 'L’alcool est inflammable : aucune flamme à proximité.', 'Le plomb est toxique : on se lave les mains après l’avoir touché.'],
  hypothese: ['Un bouchon de liège de 25 cm³ et un écrou de 10 cm³ sont plongés dans l’eau. Lequel fait le plus monter le niveau quand il est entièrement sous l’eau ?', ['l’écrou, car il est plus lourd', 'le bouchon, car il a le plus grand volume', 'les deux autant']],
  protocole: [
    ['materiel', 'Découvre la paillasse', 'Touche les huit éléments du matériel.', 'La paillasse change de poste quand tu en touches un.', vuTout('objets-solides', 'balance-tare', 'eprouvette-deplacement', 'aiguille-fine', 'table-rho', 'liquides-a-peser', 'colonne-liquides', 'objets-a-lacher')],
    ['premier', 'Un premier objet', 'Pèse le cylindre gris clair, plonge-le, calcule son volume puis sa masse volumique, et enregistre.', 'Volume : niveau final moins 50 mL. Utilise « Lire de près ».', (s) => releve(s, (d) => !!d.solides.cylindre?.juste)],
    ['identifier', 'De quelle matière ?', 'Trouve la matière du cylindre, de l’écrou, du barreau et de la bille, puis enregistre.', 'La table donne les masses volumiques des matières pures.', (s) => releve(s, (d) => connu(d, 'cylindre', 'ecrou', 'barreau', 'bille'))],
    ['bracelet', 'Le bracelet « en or »', 'Mesure le bracelet doré, dis de quelle matière il peut être, puis enregistre.', 'L’or pur a une masse volumique de 19,3 g/cm³.', (s) => releve(s, (d) => connu(d, 'bracelet'))],
    ['bouchon', 'Un objet qui flotte', 'Mesure le bouchon : plonge-le, puis enfonce-le entièrement avec l’aiguille. Enregistre.', 'Regarde le niveau avant et après l’avoir enfoncé.', (s) => releve(s, (d) => connu(d, 'bouchon'))],
    ['liquides', 'Peser un liquide', 'Avec la tare, trouve la masse volumique de l’huile, puis de l’alcool. Enregistre.', 'Pose le bécher vide, appuie sur Tare, puis verse 50 mL.', (s) => releve(s, (d) => !!d.liquides.huile?.juste && !!d.liquides.alcool?.juste)],
    ['colonne', 'La tour de liquides', 'Verse les quatre liquides et observe leur ordre, puis enregistre.', 'L’huile doit séparer l’eau et l’alcool.', (s) => releve(s, (d) => d.colonne.length === 4)],
    ['lacher', 'Prévois, puis lâche', 'Pour chacun des cinq objets, prévois où il va s’arrêter, lâche-le, puis enregistre.', 'Compare sa masse volumique à celle de chaque liquide.', (s) => releve(s, toutPrevu)],
  ],
  questions: [
    qNombre('q1', 'Un caillou de 65 g fait monter l’eau de 50 mL à 75 mL. Quelle est sa masse volumique, en g/cm³ ?', 2.6, 'g/cm³', 'V = 75 − 50 = 25 cm³, puis 65 : 25 = 2,6.'),
    qChoix('q2', 'On coupe un barreau de cuivre en deux. La masse volumique de chaque morceau est…', ['deux fois plus petite', 'la même', 'deux fois plus grande'], 1, 'Masse et volume sont divisés par 2 tous les deux : leur quotient ne change pas.'),
    qChoix('q3', 'Le bracelet doré a une masse volumique de 8,5 g/cm³. On peut conclure :', ['il est en or pur', 'il n’est pas en or pur', 'on ne peut rien dire'], 1, 'L’or pur a une masse volumique de 19,3 g/cm³.'),
    qNombre('q4', 'Quelle est la masse de 2 L d’huile d’arachide, en g ? (ρ = 0,92 g/cm³)', 1840, 'g', '2 L = 2 000 cm³ et 0,92 × 2 000 = 1 840.'),
    qChoix('q5', 'On oublie la tare avant de verser le liquide. La masse volumique calculée est…', ['trop grande', 'trop petite', 'juste quand même'], 0, 'On compte la masse du bécher en plus de celle du liquide.'),
    qChoix('q6', 'Une bille a une masse volumique de 0,95 g/cm³. Dans l’eau, elle…', ['coule', 'flotte', 'reste au milieu'], 1, 'Elle est moins dense que l’eau.'),
  ],
  conclusion: 'La masse volumique d’une matière est la masse d’une unité de volume : ρ = m ÷ V, en g/cm³ ou en kg/m³. On pèse l’objet, on mesure son volume par déplacement d’eau et on compare le résultat à une table. Elle ne dépend pas de la taille de l’objet : elle caractérise la matière et permet de vérifier une pureté. La densité est le rapport entre la masse volumique de la matière et celle de l’eau ; elle n’a pas d’unité. Un corps moins dense que l’eau flotte, un corps plus dense coule. Des liquides versés doucement se superposent, le plus dense en bas.',
  defis: [
    defi<S>('couronne', 'La couronne du roi', 'La couronne est-elle en or pur ? Mesure-la, choisis ta réponse dans la liste des matières, puis enregistre.', (s) => releve(s, (d) => connu(d, 'couronne')), 'Bravo : 15,4 g/cm³, c’est moins que l’or pur. L’orfèvre a mélangé un métal moins dense.', 'Compare ta valeur avec toutes celles de la table, sans oublier la dernière ligne de la liste.'),
    defi<S>('liquide-x', 'Le liquide X', 'Identifie le liquide X grâce à sa masse volumique, puis enregistre.', (s) => releve(s, (d) => !!d.liquides.inconnu?.juste && !!d.nomX?.juste), 'Bravo : le liquide X est de la glycérine.', 'Bécher vide, tare, 50 mL, puis la division.'),
    defi<S>('cinq-sur-cinq', 'Cinq sur cinq', 'Construis la colonne et prévois du premier coup la place des cinq objets, puis enregistre.', (s) => releve(s, (d) => toutPrevu(d) && LACHERS.every((l) => d.previsions[l.id].juste)), 'Bravo : cinq prévisions justes du premier coup.', 'Une prévision au moins est fausse, ou il manque un objet. Vide la colonne pour recommencer.'),
  ],
  limites: ['Les masses volumiques sont des valeurs usuelles arrondies, vers 20 °C ; celles du laiton et du verre varient selon leur composition.', 'Les volumes des objets sont des nombres entiers pour se lire sur l’éprouvette.', 'L’eau et le sirop finiraient par se mélanger : la colonne suppose que l’on verse très doucement et que l’on n’attend pas longtemps.', 'L’air enfermé dans un objet creux fausserait la mesure : ici, tous les objets sont pleins.'],
  pistes: ['Pèse un liquide sans faire la tare, puis avec la tare : compare.', 'Lâche les objets dans une colonne qui ne contient que de l’eau.', 'Cherche un objet de la maison qui flotte sur l’eau et coule dans l’huile.'],
  exercices: [
    ['Convertir', 'Exprime 7,87 g/cm³ en kg/m³.', '7,87 × 1 000 = 7 870 : la masse volumique du fer est 7 870 kg/m³.'],
    ['Trouver un volume', 'Quel est le volume de 113,5 g de plomb (ρ = 11,35 g/cm³) ?', 'V = m ÷ ρ, soit 113,5 ÷ 11,35 = 10 cm³.'],
    ['Superposer', 'On verse de l’huile (0,92) et du pétrole lampant (0,81) dans de l’eau. Quel liquide est tout en haut, s’ils ne se mélangent pas ?', 'Le moins dense : le pétrole lampant.'],
  ],
  analyse: (s) => {
    const d = donnees(s).at(-1);
    return tableau(
      ['n°', 'Relevé', 'Objets et liquides dont ρ est juste (g/cm³)'],
      s.mesures.map(({ n, donnees: e }) => [n, e.texte, [...SOLIDES.filter((o) => e.solides[o.id]?.juste).map((o) => `${o.nom} : ${fr(masseDe(o), 1)} g, ${fr(o.V)} cm³, ${fr(e.solides[o.id].rho)}`), ...Object.entries(e.liquides).filter(([, r]) => r.juste).map(([l, r]) => `${nomLiquide(l)} : ${fr(r.rho)}`)].join(' ; ') || '—']),
      d?.solides.bouchon?.juste ? ['Seul le bouchon a une masse volumique inférieure à celle de l’eau : c’est le seul qui flotte.'] : [],
    );
  },
  montage: (_m, d) => (d === 'couronne' ? massevolDepart({ objet: 'couronne' }) : d === 'liquide-x' ? massevolDepart({ poste: 'liquides', liquide: 'inconnu' }) : d ? massevolDepart({ poste: 'colonne' }) : massevolDepart()),
});
