/**
 * Physique-chimie 3e, chapitre C2 « Acides et bases ». Atelier : reconnaître neuf solutions, doser un acide par une
 * base, observer un acide sur du calcaire. Contenu original SymLab.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { INCONNUE, acidesDepart, type Acides, type Poste } from '../models/acides/modele';
import { moteurAcides, type MesureAcides } from '../models/acides/moteur';

type S = { montage: Acides; mesures: { n: number; donnees: MesureAcides }[]; vus: string[] };
const faits = (s: S) => s.mesures.map((m) => m.donnees).filter(Boolean);
const note = (s: S, f: (d: MesureAcides) => boolean) => faits(s).some(f);

export const acides3e = atelier3e({
  id: 'acides-bases-3e',
  moteur: moteurAcides,
  dossier: 'acides',
  chapitre: 'pc-3e:C2',
  titre: 'Jaune, vert, bleu',
  duree: 60,
  problematique: 'Comment savoir si une solution est acide, neutre ou basique, et que se passe-t-il quand un acide rencontre une base ou une pierre ?',
  objectifs: ['Reconnaître une solution acide, neutre ou basique avec un indicateur coloré.', 'Mesurer un pH avec du papier pH et un pH-mètre.', 'Réaliser le dosage d’un acide par une base et repérer l’équivalence.', 'Observer l’action d’un acide sur le calcaire et identifier le gaz formé.'],
  competences: ['Choisir un test adapté', 'Verser goutte à goutte et lire une burette', 'Interpréter un changement de couleur'],
  prerequis: ['Concentration molaire, C = n ÷ V (C1).', 'Ions, équation-bilan (4e, C4 et C5).'],
  materiel: [
    ['solutions-maison', 'Neuf solutions de la maison, à tester par petites gouttes sur une plaque à godets.'],
    ['bbt-gouttes', 'Bleu de bromothymol : jaune, vert ou bleu selon la solution.'],
    ['papier-ph-3e', 'Une bandelette et une échelle de couleurs, de 1 à 14.'],
    ['phmetre-3e', 'Une électrode et un écran : le pH au dixième.'],
    ['burette-dosage', 'Tube gradué de 25 mL avec un robinet : on verse un volume précis.'],
    ['becher-dosage', 'La solution à doser, avec du BBT, sur un agitateur magnétique.'],
    ['loupe-ions', 'Elle montre les ions présents dans le bécher.'],
    ['pierre-calcaire', 'Un morceau de calcaire coquillier de 10 g.'],
    ['tube-chaux', 'L’eau de chaux se trouble en présence de dioxyde de carbone.'],
  ],
  securite: ['Les acides et la soude brûlent la peau et les yeux : lunettes, gants et blouse.', 'En cas de projection, rince tout de suite à grande eau et préviens le professeur.', 'Verse toujours l’acide dans l’eau, jamais l’eau dans l’acide concentré.', 'Ne mélange jamais l’eau de Javel avec un acide : il se dégage un gaz toxique.'],
  hypothese: ['On verse peu à peu de la soude dans un acide. À ton avis, comment change le pH ?', ['il augmente régulièrement', 'il change peu, puis très vite d’un seul coup', 'il ne change pas']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('solutions-maison', 'bbt-gouttes', 'papier-ph-3e', 'phmetre-3e', 'burette-dosage', 'becher-dosage', 'loupe-ions', 'pierre-calcaire', 'tube-chaux')],
    ['couleurs', 'Trois couleurs', 'Teste des solutions avec le BBT jusqu’à trouver un jaune, un vert et un bleu. Enregistre les trois.', 'Clique sur un bécher, puis sur « Une goutte de BBT ».', (s) => ['jaune', 'vert', 'bleu'].every((c) => note(s, (d) => d.poste === 'classer' && d.couleur === c))],
    ['bissap', 'Le cas du bissap', 'Mesure le pH du jus de bissap avec un autre test que le BBT et enregistre.', 'Il est déjà rouge : papier pH ou pH-mètre.', (s) => note(s, (d) => d.poste === 'classer' && d.solution === 'bissap' && d.pH !== null)],
    ['avant', 'Le dosage commence', 'Au poste « Doser », verse un peu de soude dans l’acide et enregistre tant que la solution est jaune.', 'Regarde la loupe : quels ions diminuent ?', (s) => note(s, (d) => d.poste === 'doser' && d.etat === 'avant' && d.v > 0)],
    ['equivalence', 'Juste au vert', 'Verse jusqu’à l’équivalence, quand la solution devient verte, et enregistre.', 'Verse par 5 mL, puis par 1 mL, puis goutte à goutte. Le volume se calcule : C × V ÷ 0,1.', (s) => note(s, (d) => d.poste === 'doser' && d.etat === 'equivalence')],
    ['apres', 'Un peu trop', 'Verse encore 1 mL ou plus et enregistre.', 'Quelle couleur ? Quels ions sont en excès ?', (s) => note(s, (d) => d.poste === 'doser' && d.etat === 'apres')],
    ['calcaire', 'L’acide et la pierre', 'Au troisième poste, plonge le calcaire dans l’acide chlorhydrique, attends et enregistre quand l’eau de chaux est trouble.', 'Quelques minutes suffisent.', (s) => note(s, (d) => d.poste === 'calcaire' && d.acide === 'chlorhydrique' && d.co2 >= 0.05)],
  ],
  questions: [
    qChoix('q1', 'Une goutte de BBT devient bleue dans une solution. Cette solution est…', ['acide', 'neutre', 'basique'], 2, 'Le BBT est jaune dans un acide, vert dans une solution neutre et bleu dans une base.'),
    qChoix('q2', 'Quel ion est responsable du caractère acide ?', ['H⁺', 'OH⁻', 'Na⁺'], 0, 'Une solution acide contient plus d’ions H⁺ que d’ions OH⁻.'),
    qNombre('q3', 'On dose 20 mL d’acide chlorhydrique à 0,08 mol/L par de la soude à 0,1 mol/L. Quel volume verser pour l’équivalence, en mL ?', 16, 'mL', '0,08 × 20 ÷ 0,1 = 16.', 0.2),
    qNombre('q4', 'Il faut 15 mL de soude à 0,1 mol/L pour neutraliser 10 mL d’acide. Quelle est la concentration de l’acide, en mol/L ?', 0.15, 'mol/L', '0,1 × 15 ÷ 10 = 0,15.', 0.002),
    qChoix('q5', 'Quel gaz se dégage quand un acide attaque le calcaire ?', ['le dihydrogène', 'le dioxyde de carbone', 'le dioxygène'], 1, 'Il trouble l’eau de chaux.'),
  ],
  conclusion: 'Une solution acide contient des ions H⁺ en excès : son pH est inférieur à 7 et le BBT y est jaune. Une solution basique contient des ions OH⁻ en excès : son pH est supérieur à 7 et le BBT y est bleu. Une solution neutre a un pH égal à 7 et le BBT y est vert. Quand on mélange un acide et une base, les ions H⁺ et OH⁻ réagissent un pour un et donnent de l’eau : H⁺ + OH⁻ → H₂O ; la réaction dégage un peu de chaleur. À l’équivalence, la quantité d’acide et la quantité de base sont égales : Ca × Va = Cb × Vb, ce qui permet de trouver une concentration inconnue. Un acide attaque aussi le calcaire en libérant du dioxyde de carbone : c’est ainsi que les pluies acides abîment les façades et les statues.',
  defis: [
    defi<S>('classement', 'Neuf sur neuf', 'Teste et classe les neuf solutions sans erreur, puis enregistre.', (s) => note(s, (d) => d.poste === 'classer' && d.justes === 9), 'Bravo : quatre acides, deux solutions neutres et trois bases.', 'Chaque solution doit être testée puis classée. Un BBT vert ou une bandelette à 7 indiquent une solution neutre.'),
    defi<S>('inconnue', 'L’acide sans étiquette', 'Le bécher contient 20 mL d’un acide de concentration inconnue. Dose-le, règle « Ma réponse », puis enregistre à l’équivalence.', (s) => note(s, (d) => d.poste === 'doser' && d.etat === 'equivalence' && d.C === INCONNUE && Math.abs(d.reponse - INCONNUE) < 0.001), 'Bravo : 12 mL de soude, donc 0,1 × 12 ÷ 20 = 0,06 mol/L.', 'Trouve d’abord le volume exact du virage au vert, puis utilise Ca × 20 = 0,1 × Vb.'),
    defi<S>('pierre', 'Deux grammes et demi', 'Fais disparaître exactement 2,5 g de calcaire : choisis la concentration et le volume d’acide chlorhydrique, attends la fin de la réaction et enregistre.', (s) => note(s, (d) => d.poste === 'calcaire' && d.acide === 'chlorhydrique' && d.fini && Math.abs(d.dissous - 2.5) < 0.06), 'Bravo : 2,5 g, c’est 0,025 mol de CaCO₃ ; il faut deux fois plus de H⁺, soit 0,05 mol.', 'M(CaCO₃) = 100 g/mol, et une mole de calcaire consomme deux moles de H⁺.'),
  ],
  limites: ['Les pH des produits de la maison sont des valeurs moyennes : ils changent d’un citron ou d’un savon à l’autre.', 'L’eau pure laissée à l’air dissout un peu de dioxyde de carbone et devient légèrement acide ; ici elle est supposée fraîche.', 'Le dosage suppose un acide fort et une base forte, bien mélangés à chaque ajout.', 'La loupe montre 7 pastilles par millimole : dans une seule goutte, il y a des milliards de milliards d’ions.', 'La vitesse de la réaction sur le calcaire dépend de la taille du morceau, de sa pureté et de la température : les durées sont des ordres de grandeur.'],
  pistes: ['Écrase une fleur de bissap dans l’eau : ajoute du citron, puis de l’eau de cendre. C’est un indicateur coloré naturel.', 'Teste la terre de deux jardins : mélange-la avec de l’eau pure, laisse reposer et trempe un papier pH.', 'Cherche pourquoi on répand de la chaux ou de la cendre sur un sol trop acide.'],
  exercices: [
    ['Reconnaître trois flacons', 'Trois flacons sans étiquette contiennent de la soude, de l’acide chlorhydrique et de l’eau salée. Comment les reconnaître ?', 'On verse une goutte de BBT dans un échantillon de chacun : bleu pour la soude, jaune pour l’acide, vert pour l’eau salée.'],
    ['Acide ou basique ?', 'On mélange 25 mL d’acide chlorhydrique à 0,1 mol/L et 20 mL de soude à 0,15 mol/L. Quelle est la nature du mélange ?', 'H⁺ : 0,1 × 25 = 2,5 mmol ; OH⁻ : 0,15 × 20 = 3 mmol. Il reste 0,5 mmol de OH⁻ : le mélange est basique.'],
    ['Le gaz du calcaire', 'On dissout 5 g de calcaire CaCO₃ (M = 100 g/mol) dans un acide. Quel volume de CO₂ obtient-on (24 L/mol) ?', 'n = 5 ÷ 100 = 0,05 mol ; V = 0,05 × 24 = 1,2 L.'],
  ],
  analyse: (s) => {
    const f = faits(s);
    const ligne = ({ n, donnees: d }: S['mesures'][number]) =>
      d.poste === 'classer'
        ? [n, d.texte.split(' : ')[0], d.couleur === 'masquee' ? 'illisible' : d.couleur || '-', d.pH === null ? '-' : fr(d.pH, 1), d.classe || 'pas classée']
        : d.poste === 'doser'
          ? [n, `Dosage : ${fr(d.v, 1)} mL versés`, d.couleur, fr(d.pH as number, 1), d.etat === 'equivalence' ? 'équivalence' : d.etat === 'avant' ? 'avant l’équivalence' : 'après l’équivalence']
          : [n, d.texte.split(' : ')[0], '-', '-', `${fr(d.dissous, 2)} g dissous, ${fr(d.co2, 2)} L de CO₂`];
    const conclusions: string[] = [];
    if (note(s, (d) => d.etat === 'equivalence') && note(s, (d) => d.etat === 'apres')) conclusions.push('Le BBT change de couleur à l’équivalence : une goutte suffit pour passer de l’excès d’un réactif à l’excès de l’autre.');
    if (note(s, (d) => d.poste === 'classer' && d.couleur === 'jaune') && note(s, (d) => d.poste === 'classer' && d.couleur === 'bleu')) conclusions.push('Les solutions qui jaunissent le BBT ont un pH inférieur à 7, celles qui le bleuissent un pH supérieur à 7.');
    return tableau(['n°', 'Relevé', 'BBT', 'pH', 'Bilan'], f.length ? s.mesures.map(ligne) : [], conclusions);
  },
  montage: (mode, d) => (d === 'classement' ? acidesDepart('classer') : d === 'inconnue' ? acidesDepart('doser', { inconnue: true, C: INCONNUE, V: 20, becher: 'acide' }) : d === 'pierre' ? acidesDepart('calcaire') : acidesDepart((['classer', 'doser', 'calcaire'].includes(mode as string) ? mode : 'classer') as Poste)),
});
