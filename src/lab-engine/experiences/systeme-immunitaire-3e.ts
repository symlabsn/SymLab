/**
 * SVT 3e, leçon L8 « Le système immunitaire ». Atelier : organes de défense et voyage des globules blancs, comptage des
 * globules blancs, greffe de moelle chez la souris, ganglion pendant une angine. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { systemeDepart, type Poste, type Systeme } from '../models/defense/modele';
import { moteurDefense, nombre, type MesureDefense } from '../models/defense/moteur';

type S = { montage: Systeme; mesures: { n: number; donnees: MesureDefense }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);
const compte = (s: S, p: string) => notes(s, 'comptage').find((d) => d.patient === p && d.comptes);
const lot = (s: S, cle: string, jour = 30) => notes(s, 'greffe').some((d) => d.lot === cle && d.jour >= jour);
const gonfle = (s: S) => notes(s, 'ganglion').some((d) => d.malade && d.releves.some((x) => x.t <= 1) && d.releves.some((x) => x.t >= 5 && x.t <= 9));

export const systemeImmunitaire3e = atelier3e({
  id: 'systeme-immunitaire-3e',
  moteur: moteurDefense,
  dossier: 'defense',
  chapitre: 'svt-3e:L8',
  titre: 'Les gardiens du corps',
  duree: 60,
  problematique: 'Quand on a une angine, des boules douloureuses apparaissent sous la mâchoire. D’où viennent les globules blancs, et où combattent-ils les microbes ?',
  objectifs: ['Situer les organes du système immunitaire et distinguer organes primaires et organes secondaires.', 'Suivre un lymphocyte de sa naissance à son lieu de garde.', 'Compter des globules blancs et interpréter une analyse de sang.', 'Montrer par des expériences le rôle de la moelle rouge et du thymus.'],
  competences: ['Observer et classer', 'Compter et comparer à une norme', 'Raisonner avec un témoin'],
  prerequis: ['Les anticorps et la phagocytose (L7). Les cellules du sang (4e).'],
  materiel: [
    ['torse-defenses', 'Un corps transparent avec ses os, son thymus, sa rate, ses amygdales et ses ganglions.'],
    ['modeles-leucocytes', 'Deux modèles géants : un lymphocyte et un phagocyte.'],
    ['microscope-comptage', 'Un microscope relié à un écran.'],
    ['lame-comptage', 'Une lame gravée de dix cases, remplie d’une goutte de sang préparée.'],
    ['souris-greffe', 'Une souris de laboratoire, et deux loupes sur ses os et son sang.'],
    ['moelle-greffe', 'Une seringue de cellules de moelle rouge.'],
    ['microbe-affaibli', 'Un flacon de microbes affaiblis, pour tester les défenses.'],
    ['ganglion-geant', 'Un ganglion coupé en deux, agrandi.'],
    ['pied-coulisse', 'Un pied à coulisse pour mesurer le vrai ganglion.'],
  ],
  securite: ['Ne presse pas un ganglion gonflé et ne le masse pas.', 'Une angine se montre à un soignant : mal soignée, elle peut abîmer le cœur.', 'Aucun animal n’est utilisé ici : la souris est simulée.'],
  hypothese: ['Pourquoi les ganglions du cou gonflent-ils pendant une angine ?', ['ils se remplissent d’eau', 'les microbes les mangent', 'des globules blancs s’y multiplient']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('torse-defenses', 'modeles-leucocytes', 'microscope-comptage', 'lame-comptage', 'souris-greffe', 'moelle-greffe', 'microbe-affaibli', 'ganglion-geant', 'pied-coulisse')],
    ['voyage', 'Suis deux lymphocytes', 'Suis un lymphocyte B, puis un lymphocyte T, de la moelle rouge jusqu’à un ganglion. Enregistre.', 'Note où chacun devient actif : ce n’est pas le même organe.', (s) => notes(s, 'corps').some((d) => d.voyages.includes('B') && d.voyages.includes('T'))],
    ['organes', 'Primaire ou secondaire ?', 'Donne un rôle aux cinq organes, vérifie et enregistre.', 'Primaire : les globules blancs y naissent ou y deviennent actifs. Secondaire : ils y rencontrent les microbes.', (s) => notes(s, 'corps').some((d) => d.triJuste)],
    ['comptage', 'Compte les globules blancs', 'Compte la première case du sang d’Aïda, laisse finir l’automate et enregistre. Fais de même avec Cheikh, qui a une angine.', 'Lymphocyte : un gros noyau rond. Phagocyte : un noyau en plusieurs morceaux ou en haricot.', (s) => !!compte(s, 'aida') && !!compte(s, 'cheikh')],
    ['bilans', 'Explique les analyses', 'Donne la bonne conclusion pour au moins trois patients. Enregistre.', 'Compare chaque nombre avec l’intervalle normal affiché à l’écran.', (s) => notes(s, 'comptage').some((d) => d.bilansJustes.length >= 3)],
    ['greffe', 'Le rôle de la moelle rouge', 'Compare trois souris au jour 30 : témoin, moelle détruite, moelle détruite puis greffée. Enregistre chaque résultat.', 'Une seule chose change d’une souris à l’autre : c’est ce qui rend la comparaison valable.', (s) => lot(s, '--T') && lot(s, 'R-T') && lot(s, 'RMT')],
    ['ganglion', 'Un ganglion au travail', 'Mesure le ganglion au début de l’angine, puis entre le jour 5 et le jour 9. Enregistre.', 'Regarde quelles cellules deviennent plus nombreuses.', gonfle],
  ],
  questions: [
    qChoix('q1', 'Où naissent tous les globules blancs ?', ['dans le thymus', 'dans la moelle rouge des os', 'dans les ganglions'], 1, 'Quand la moelle rouge est détruite, ils disparaissent tous du sang.'),
    qChoix('q2', 'Où les lymphocytes T deviennent-ils actifs ?', ['dans le thymus', 'dans la rate', 'dans la moelle rouge'], 0, 'T comme thymus. Les lymphocytes B, eux, deviennent actifs dans la moelle rouge.'),
    qNombre('q3', 'Aïda a 1 900 lymphocytes et 5 100 phagocytes par mm³ de sang. Combien a-t-elle de globules blancs par mm³ ?', 7000, 'par mm³', '1 900 + 5 100 = 7 000. C’est un nombre normal.', 0.5),
    qChoix('q4', 'Dans l’angine de Cheikh, due à une bactérie, quels globules blancs augmentent le plus ?', ['les lymphocytes', 'les phagocytes', 'aucun'], 1, 'Ils passent de 5 100 à 13 200 par mm³ : la moelle en fabrique davantage pour manger les bactéries.'),
    qChoix('q5', 'Pourquoi un ganglion gonfle-t-il pendant une infection ?', ['des lymphocytes s’y multiplient', 'il se remplit de globules rouges', 'il fabrique de la lymphe'], 0, 'Les lymphocytes qui reconnaissent le microbe se divisent un grand nombre de fois.'),
  ],
  conclusion: 'Le système immunitaire est formé d’organes et de cellules. Les cellules sont les globules blancs, ou leucocytes : les phagocytes, qui mangent les microbes, et les lymphocytes B et T. Tous naissent dans la moelle rouge des os. Les lymphocytes B y deviennent actifs, les lymphocytes T deviennent actifs dans le thymus : moelle rouge et thymus sont les organes primaires. Les ganglions, la rate et les amygdales sont les organes secondaires : c’est là que les globules blancs rencontrent les microbes. Pendant une infection, ils s’y multiplient : le ganglion gonfle, et le nombre de globules blancs du sang augmente. Une analyse de sang aide donc le médecin à reconnaître une infection.',
  defis: [
    defi<S>('sans-erreur', 'Quatre patients, aucune erreur', 'Compte le sang des quatre patients et donne les quatre bonnes conclusions, sans te tromper. Enregistre.', (s) => notes(s, 'comptage').some((d) => d.bilansJustes.length === 4 && d.rates === 0), 'Bravo : tu lis une analyse de sang comme un laborantin.', 'Regarde d’abord lequel des nombres sort de l’intervalle normal.'),
    defi<S>('sans-t', 'Des B, mais pas de T', 'Trouve un traitement où les lymphocytes B reviennent, mais pas les lymphocytes T. Enregistre au jour 30 ou après.', (s) => notes(s, 'greffe').some((d) => d.lot === 'RM-' && d.jour >= 30 && d.B >= 90 && d.T < 10), 'Bravo : sans thymus, la greffe de moelle ne suffit pas pour les lymphocytes T.', 'Quel organe les lymphocytes T doivent-ils traverser ?'),
    defi<S>('plus-gros', 'Le jour du plus gros ganglion', 'Avec trois mesures au plus, trouve le jour où le ganglion malade est le plus gros. Enregistre.', (s) => notes(s, 'ganglion').some((d) => d.malade && d.releves.length <= 3 && d.releves.some((x) => x.t === 7)), 'Bravo : après une semaine, les lymphocytes sont les plus nombreux.', 'Regarde l’écran : quand la courbe des lymphocytes est-elle au plus haut ?'),
  ],
  limites: ['Le corps est celui d’un enfant de 1,26 m. Les ganglions sont grossis et colorés en vert : il y en a plusieurs centaines, seuls quelques-uns sont montrés.', 'Dix cases de lame suffisent ici. Un vrai laboratoire compte beaucoup plus de cellules, avec un automate.', 'Les durées des greffes et les pourcentages sont des ordres de grandeur. Les patients sont inventés.', 'Le ganglion géant grossit moins que le vrai : lis le pied à coulisse pour connaître sa taille.'],
  pistes: ['Cherche avec deux doigts, sans appuyer, les ganglions sous ta mâchoire. Les sens-tu ?', 'Renseigne-toi : comment devient-on donneur de moelle osseuse ou de sang ?', 'Pourquoi un médecin demande-t-il une prise de sang quand on a de la fièvre ?'],
  exercices: [
    ['L’intrus', 'Trouve l’intrus et justifie : moelle rouge, thymus, moelle épinière, rate, ganglions.', 'La moelle épinière : elle appartient au système nerveux. Les autres sont des organes du système immunitaire.'],
    ['Lire une analyse', 'Avant une angine : 1 900 lymphocytes et 5 100 phagocytes par mm³. Pendant : 2 100 et 13 200. Compare.', 'Le total passe de 7 000 à 15 300. Les phagocytes augmentent beaucoup, les lymphocytes très peu : l’organisme lutte contre une bactérie.'],
    ['Une souris sans thymus', 'On enlève le thymus d’un souriceau à la naissance. Quels globules blancs lui manqueront ?', 'Les lymphocytes T. Elle aura des phagocytes et des lymphocytes B, mais elle fabriquera peu d’anticorps, car les T aident les B.'],
  ],
  analyse: (s) => {
    const nom = { corps: 'organes', comptage: 'comptage', greffe: 'greffe', ganglion: 'ganglion' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    const [a, b] = [compte(s, 'aida'), compte(s, 'cheikh')];
    if (notes(s, 'corps').some((d) => d.voyages.includes('B') && d.voyages.includes('T'))) c.push('Les lymphocytes naissent dans la moelle rouge. Les B y deviennent actifs ; les T deviennent actifs dans le thymus.');
    if (notes(s, 'corps').some((d) => d.triJuste)) c.push('Organes primaires : moelle rouge et thymus. Organes secondaires : ganglions, rate et amygdales.');
    if (a && b) c.push(`Phagocytes : ${nombre(a.comptes!.phagocytes)} par mm³ chez Aïda, ${nombre(b.comptes!.phagocytes)} chez Cheikh. L’angine a fait augmenter leur nombre.`);
    if (lot(s, 'R-T') && lot(s, 'RMT')) c.push('Sans moelle rouge, les globules blancs disparaissent. Après une greffe de moelle, ils reviennent : c’est donc elle qui les fabrique.');
    if (lot(s, 'RM-') || lot(s, '---')) c.push('Sans thymus, les lymphocytes T manquent presque tous.');
    if (gonfle(s)) c.push('Pendant l’angine, le ganglion gonfle, car les lymphocytes s’y multiplient.');
    return tableau(['n°', 'Poste', 'Objet', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'sans-erreur' ? systemeDepart('comptage') : d === 'sans-t' ? systemeDepart('greffe') : d === 'plus-gros' ? systemeDepart('ganglion') : systemeDepart((['corps', 'comptage', 'greffe', 'ganglion'].includes(mode as string) ? mode : 'corps') as Poste)),
});
