/**
 * SVT 3e, leçon L15 « La chronologie en géologie ». Atelier : lire l'histoire d'une coupe, relier deux falaises par leurs
 * fossiles, dater avec des atomes radioactifs, placer les grands événements sur une corde. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { FAITS, FALAISES, chronologieDepart, type Chronologie, type Poste } from '../models/chronologie/modele';
import { moteurChronologie, type MesureChronologie } from '../models/chronologie/moteur';

type S = { montage: Chronologie; mesures: { n: number; donnees: MesureChronologie }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);
const lue = (s: S, coupe: string) => notes(s, 'coupe').some((d) => d.coupe === coupe && d.juste);
const compte = (s: S, x: number) => notes(s, 'atomes').some((d) => Math.abs(d.temps - x) < 0.05);
const date = (s: S, ...e: string[]) => e.every((x) => notes(s, 'atomes').some((d) => d.echantillon === x && d.ageJuste));
const N_COUCHES = FALAISES.nord.couches.length + FALAISES.sud.couches.length;

export const chronologie3e = atelier3e({
  id: 'chronologie-3e',
  moteur: moteurChronologie,
  dossier: 'chronologie',
  chapitre: 'svt-3e:L15',
  titre: 'Lire l’âge des roches',
  duree: 55,
  problematique: 'Personne n’a vu naître les falaises de Popenguine ni les granites de Kédougou. Comment les géologues savent-ils ce qui s’est passé, dans quel ordre, et quand ?',
  objectifs: ['Remettre dans l’ordre les événements d’une coupe géologique.', 'Relier des couches éloignées grâce à leurs fossiles.', 'Trouver l’âge d’un échantillon à partir de sa radioactivité.', 'Placer les grands événements de l’histoire de la Terre et de la vie.'],
  competences: ['Raisonner à partir d’indices de terrain', 'Lire une courbe', 'Utiliser une échelle de temps'],
  prerequis: ['Roches et couches sédimentaires (5e), plis et failles (leçon 12), roches magmatiques et métamorphiques.'],
  materiel: [
    ['bloc-coupe', 'Un bloc de terrain découpé : couches, faille, granite, plis.'],
    ['rail-evenements', 'Un rail en bois où tu ranges les événements, du plus ancien au plus récent.'],
    ['falaises-fossiles', 'Deux falaises éloignées de 40 km, à fouiller couche par couche.'],
    ['table-fossiles', 'Le fossile trouvé, agrandi, sur une caisse de fouille.'],
    ['cuve-atomes', 'Une cuve de 400 atomes radioactifs, très agrandis.'],
    ['compteur-atomes', 'Un écran qui compte les atomes restants et trace la courbe.'],
    ['echantillons-dater', 'Charbon, os, cendre volcanique et cristal à dater.'],
    ['corde-temps', 'Une corde de 46 m dans la cour : 1 m vaut 100 millions d’années.'],
    ['piquets-temps', 'Dix piquets pour les grands événements.'],
  ],
  securite: ['Sur le terrain : casque au pied d’une falaise, jamais seul.', 'Lunettes de protection pour casser une roche.', 'Un fossile rare se signale et ne se vend pas.'],
  hypothese: ['Une faille coupe trois couches. Quand s’est-elle formée ?', ['avant les couches', 'en même temps que les couches', 'après les couches']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('bloc-coupe', 'rail-evenements', 'falaises-fossiles', 'table-fossiles', 'cuve-atomes', 'compteur-atomes', 'echantillons-dater', 'corde-temps', 'piquets-temps')],
    ['falaise', 'Lis ta première coupe', 'Range les six événements de la « Falaise à la faille », vérifie, regarde le film, puis enregistre.', 'Une couche est plus récente que celle qu’elle recouvre. Une faille est plus récente que ce qu’elle coupe.', (s) => lue(s, 'falaise')],
    ['granite', 'Le granite et la faille', 'Fais de même avec « Granite dans les couches ». Enregistre.', 'Le granite a cuit ce qu’il a touché : la couche D, elle, n’est pas cuite.', (s) => lue(s, 'granite')],
    ['fossiles', 'Relie les deux falaises', 'Fouille les huit couches, puis relie celles qui ont le même âge. Enregistre.', 'Regarde les fossiles, pas la couleur des roches.', (s) => notes(s, 'fossiles').some((d) => d.liens === 3 && d.faux === 0 && d.vues === N_COUCHES)],
    ['moitie', 'La moitié, puis la moitié', 'Compte les atomes restants après 1, 2 et 3 périodes. Enregistre à chaque fois.', 'Le bouton « Une période » avance juste ce qu’il faut.', (s) => [1, 2, 3].every((x) => compte(s, x))],
    ['dater', 'Date deux échantillons', 'Mesure le carbone 14 du charbon, puis celui de l’os. Trouve leur âge et enregistre.', 'Déplace l’âge jusqu’à ce que la courbe passe par la part mesurée.', (s) => date(s, 'charbon', 'os')],
    ['corde', 'La corde du temps', 'Plante au bon endroit au moins cinq piquets, dont la formation de la Terre et Homo sapiens. Enregistre.', '1 m vaut 100 millions d’années, 1 cm vaut 1 million d’années. Change de loupe pour les dates récentes.', (s) => notes(s, 'corde').some((d) => d.piquets.length >= 5 && d.piquets.includes('terre') && d.piquets.includes('sapiens'))],
  ],
  questions: [
    qChoix('q1', 'Dans des couches qui n’ont pas été renversées, la plus ancienne est :', ['celle du dessus', 'celle du dessous', 'la plus épaisse'], 1, 'Les sédiments se déposent les uns sur les autres : c’est le principe de superposition.'),
    qChoix('q2', 'Quel fossile permet le mieux de dater une couche ?', ['une espèce qui a vécu peu de temps et partout', 'une espèce qui vit encore', 'une espèce très grande'], 0, 'Une vie courte donne une date précise, et une large répartition permet de comparer des régions éloignées.'),
    qNombre('q3', 'Un échantillon contient 1 000 atomes radioactifs. Combien en reste-t-il en moyenne après deux périodes ?', 250, 'atomes', '1 000 ÷ 2 = 500, puis 500 ÷ 2 = 250.', 0.01),
    qChoix('q4', 'Pourquoi ne date-t-on pas un os de dinosaure au carbone 14 ?', ['les os n’ont jamais de carbone', 'il n’en reste plus après 66 millions d’années', 'c’est interdit'], 1, 'Après 50 000 ans environ, il reste trop peu de carbone 14 pour être mesuré.'),
    qNombre('q5', 'Sur la corde, 1 m vaut 100 millions d’années. À quelle distance d’aujourd’hui planter un événement vieux de 250 millions d’années ?', 2.5, 'm', '250 ÷ 100 = 2,5.', 0.01),
  ],
  conclusion: 'La datation relative donne l’ordre des événements. Une couche est plus récente que celle qu’elle recouvre : c’est la superposition. Une faille, un pli, un granite ou une érosion sont plus récents que ce qu’ils coupent ou déforment : c’est le recoupement. Deux couches éloignées qui contiennent les mêmes bons fossiles ont le même âge : c’est l’identité paléontologique. La datation absolue donne un âge en années, grâce à des atomes radioactifs dont la moitié se transforme à chaque période : 5 730 ans pour le carbone 14, des milliards d’années pour l’uranium 238. En combinant ces méthodes, les géologues ont construit l’échelle des temps géologiques. La Terre a 4,56 milliards d’années, et notre espèce environ 300 000 ans.',
  defis: [
    defi<S>('plis', 'Sept événements, une chance', 'Lis la coupe « Couches plissées » : ta première vérification doit être juste. Enregistre.', (s) => notes(s, 'coupe').some((d) => d.coupe === 'plis' && d.juste && d.essais === 1), 'Bravo : tu raisonnes comme un géologue de terrain.', 'Quelles couches sont plissées, lesquelles ne le sont pas ? Et que traverse le filon ?'),
    defi<S>('ammonites', 'L’âge des ammonites', 'Une couche de cendre se trouve entre deux couches à ammonites. Date cette cendre et enregistre.', (s) => date(s, 'cendre'), 'Bravo : une roche volcanique donne l’âge des couches qui l’entourent.', 'La période du potassium 40 est immense : la cendre n’a vécu qu’une petite partie d’une période.'),
    defi<S>('dix-piquets', 'Toute l’histoire', 'Plante les dix piquets au bon endroit et enregistre.', (s) => notes(s, 'corde').some((d) => d.piquets.length === Object.keys(FAITS).length), 'Bravo : sur 46 m de corde, toute l’histoire de l’humanité tient dans les derniers millimètres.', 'Utilise les trois loupes : la corde, les derniers mètres, les derniers centimètres.'),
  ],
  limites: ['Les coupes sont simplifiées : une vraie coupe compte des dizaines de couches, et une couche peut être renversée par un pli.', 'La cuve compte 400 atomes. Un vrai échantillon en contient des milliards de milliards, et la courbe est alors parfaitement régulière.', 'Le spectromètre donne directement la part restante. En réalité, il faut aussi connaître la quantité de départ, ce que les géologues déduisent des atomes formés.', 'Les dates des fossiles et des événements sont arrondies. Les scientifiques les précisent encore.'],
  pistes: ['Mesure 46 m dans la cour avec une vraie corde, et plante les dix piquets avec ta classe.', 'Lance 100 pièces de monnaie, retire les piles, recommence : trace le nombre de pièces restantes.', 'Cherche dans quel étage de couches se trouvent les phosphates de Taïba.'],
  exercices: [
    ['Faille et couches', 'Une faille coupe les couches 1, 2 et 3, mais pas la couche 4 qui les recouvre. Quand s’est-elle formée ?', 'Après la couche 3 et avant la couche 4.'],
    ['Deux falaises', 'Un calcaire et une argile contiennent les mêmes ammonites. Que peux-tu dire de leur âge ?', 'Ils ont le même âge : principe d’identité paléontologique. La nature de la roche n’y change rien.'],
    ['Un vieux foyer', 'Un charbon ne contient plus que 12,5 % de son carbone 14. Quel est son âge ?', '100 → 50 → 25 → 12,5 : trois périodes. 3 × 5 730 = 17 190 ans.'],
  ],
  analyse: (s) => {
    const nom = { coupe: 'coupe', fossiles: 'fossiles', atomes: 'radioactivité', corde: 'corde' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    if (lue(s, 'falaise')) c.push('Falaise : la faille coupe A, B et C, mais pas D. Elle s’est donc formée entre C et D.');
    if (lue(s, 'granite')) c.push('Granite : il a cuit la couche C, mais pas la couche D, déposée plus tard.');
    if (notes(s, 'fossiles').some((d) => d.liens === 3)) c.push('Des roches différentes peuvent avoir le même âge : ce sont les fossiles qui le montrent.');
    if ([1, 2, 3].every((x) => compte(s, x))) c.push('Après 1, 2 et 3 périodes, il reste environ la moitié, le quart et le huitième des atomes.');
    if (date(s, 'charbon')) c.push('Le charbon a gardé un quart de son carbone 14 : il a environ 2 × 5 730 = 11 460 ans.');
    return tableau(['n°', 'Poste', 'Objet', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'plis' ? chronologieDepart('coupe', { coupe: 'plis' }) : d === 'ammonites' ? chronologieDepart('atomes', { echantillon: 'cendre' }) : d === 'dix-piquets' ? chronologieDepart('corde') : chronologieDepart((['coupe', 'fossiles', 'atomes', 'corde'].includes(mode as string) ? mode : 'coupe') as Poste)),
});
