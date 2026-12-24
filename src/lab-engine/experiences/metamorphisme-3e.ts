/**
 * SVT 3e, leçon L13 « La formation des roches métamorphiques ». Atelier : examiner une série de roches, en fabriquer dans une
 * presse chauffante, puis les retrouver sous une montagne et autour d'un granite. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { SERIE, metamorphismeDepart, type Metamorphisme, type Poste } from '../models/metamorphisme/modele';
import { moteurMetamorphisme, type MesureMetamorphisme } from '../models/metamorphisme/moteur';

type S = { montage: Metamorphisme; mesures: { n: number; donnees: MesureMetamorphisme }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);
const essaye = (s: S, roche: string, ...e: string[]) => notes(s, 'echantillons').some((d) => d.roche === roche && e.every((x) => d.essais.includes(x)));

export const metamorphisme3e = atelier3e({
  id: 'metamorphisme-3e',
  moteur: moteurMetamorphisme,
  dossier: 'metamorphisme',
  chapitre: 'svt-3e:L13',
  titre: 'Des roches transformées sans fondre',
  duree: 60,
  problematique: 'Dans la région de Kédougou, on trouve du marbre et des roches en feuillets brillants. Aucune mer ni aucun volcan ne fabrique ces roches. D’où viennent-elles ?',
  objectifs: ['Comparer les roches d’une série métamorphique.', 'Reconnaître la schistosité et la foliation.', 'Montrer le rôle de la température et de la pression.', 'Distinguer le métamorphisme général et le métamorphisme de contact.'],
  competences: ['Observer un échantillon et une lame mince', 'Faire varier un seul facteur', 'Relier une roche à un lieu de formation'],
  prerequis: ['Roches sédimentaires (5e) et magmatiques (4e, leçon 12).', 'Rapprochement des plaques (leçon 12).'],
  materiel: [
    ['coffret-roches', 'Neuf échantillons à examiner. Touche-en un pour le prendre.'],
    ['marteau-geologue', 'Fends la roche : s’ouvre-t-elle en feuillets ?'],
    ['lames-minces-roches', 'Une tranche si mince que la lumière la traverse, vue au microscope.'],
    ['acide-roches', 'Une goutte d’acide dilué mousse sur la calcite.'],
    ['plaque-verre-roches', 'Une roche plus dure que le verre le raye.'],
    ['presse-chauffante', 'Elle chauffe et écrase un bloc, comme les profondeurs de la Terre.'],
    ['diagramme-pression-temperature', 'L’écran place le bloc selon sa température et sa pression.'],
    ['coupe-terrain-roches', 'Une tranche de croûte : montagne ou granite brûlant.'],
    ['carotteuse', 'Elle remonte un cylindre de roche, une carotte.'],
  ],
  securite: ['Lunettes de protection pour casser une roche ou verser l’acide.', 'Acide chlorhydrique très dilué, une goutte à la fois ; rincer ensuite.', 'Ne jamais frapper une roche tenue à la main.'],
  hypothese: ['Comment une argile peut-elle devenir une roche dure en feuillets ?', ['elle a séché au Soleil pendant très longtemps', 'elle a été chauffée et écrasée en profondeur, sans fondre', 'elle a fondu, puis refroidi']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('coffret-roches', 'marteau-geologue', 'lames-minces-roches', 'acide-roches', 'plaque-verre-roches', 'presse-chauffante', 'diagramme-pression-temperature', 'coupe-terrain-roches', 'carotteuse')],
    ['serie', 'Suis la série de l’argile', 'Regarde au microscope l’argile, l’ardoise, le micaschiste et le gneiss. Enregistre chaque roche.', 'Prends la roche, choisis le microscope, puis essaie la lumière polarisée.', (s) => SERIE.every((r) => essaye(s, r, 'lame'))],
    ['jumeaux', 'Granite ou gneiss ?', 'Donne un coup de marteau au granite, puis au gneiss. Enregistre les deux.', 'Ils ont les mêmes minéraux : cherche ce qui change.', (s) => essaye(s, 'granite', 'marteau') && essaye(s, 'gneiss', 'marteau')],
    ['blanches', 'Deux roches blanches', 'Fais les essais de l’acide et du verre sur le marbre et sur le quartzite. Enregistre.', 'Fais les deux essais sur la même roche avant d’enregistrer.', (s) => essaye(s, 'marbre', 'acide', 'verre') && essaye(s, 'quartzite', 'acide', 'verre')],
    ['presse', 'Fabrique la série', 'Dans la presse, transforme l’argile en ardoise, puis en micaschiste, puis en gneiss. Enregistre chaque étape.', 'Mets 300 MPa, puis monte la température par paliers.', (s) => ['ardoise', 'micaschiste', 'gneiss'].every((r) => notes(s, 'presse').some((d) => d.depart === 'argile' && d.roche === r))],
    ['montagne', 'Sous la montagne', 'Remonte une carotte de l’épizone, une de la mésozone et une de la catazone.', 'Change la profondeur de la carotteuse, sans érosion.', (s) => ['epizone', 'mesozone', 'catazone'].every((z) => notes(s, 'terrain').some((d) => d.terrain === 'montagne' && d.zone === z))],
    ['contact', 'Autour d’un granite', 'Enregistre une cornéenne tout près du granite, puis une argile restée intacte plus loin.', 'Choisis le terrain « Autour d’un granite » et change la distance.', (s) => ['corneenne', 'argile'].every((r) => notes(s, 'terrain').some((d) => d.terrain === 'intrusion' && d.roche === r))],
  ],
  questions: [
    qChoix('q1', 'Une roche métamorphique se forme :', ['par dépôt de grains dans l’eau', 'par transformation d’une roche à l’état solide', 'par refroidissement d’un magma'], 1, 'La roche est chauffée et souvent écrasée, mais elle ne fond pas.'),
    qChoix('q2', 'Granite et gneiss ont les mêmes minéraux. Qu’est-ce qui les distingue ?', ['la disposition des minéraux', 'la couleur du quartz', 'la présence de fossiles'], 0, 'Dans le gneiss, les minéraux sont alignés en lits clairs et sombres : la foliation.'),
    qNombre('q3', 'La température est de 15 °C en surface et augmente de 30 °C par kilomètre. Quelle est-elle à 15 km de profondeur ?', 465, '°C', '30 × 15 = 450 ; 450 + 15 = 465. On est dans la mésozone.', 0.5),
    qChoix('q4', 'La cornéenne n’a pas de feuillets, car près du granite :', ['la chaleur agit presque seule, sans écrasement', 'la pression est énorme', 'la roche a fondu'], 0, 'Les feuillets viennent d’un écrasement dans une direction. Au contact du granite, c’est surtout la température qui agit.'),
    qChoix('q5', 'Une roche blanche mousse à l’acide et ne raye pas le verre. C’est :', ['un quartzite', 'un marbre', 'un gneiss'], 1, 'Le marbre est fait de calcite, comme le calcaire dont il vient.'),
  ],
  conclusion: 'Le métamorphisme est la transformation d’une roche à l’état solide, sous l’effet de la température et de la pression. Les roches métamorphiques sont cristallisées et souvent feuilletées : schistosité de l’ardoise et du micaschiste, foliation du gneiss. À partir de l’argile, on obtient, en chauffant et en écrasant de plus en plus, l’ardoise, le micaschiste, puis le gneiss ; au-delà, la roche commence à fondre. Le grès donne un quartzite, le calcaire donne un marbre, le granite donne un gneiss. Le métamorphisme général agit sur de grandes régions, dans les chaînes de montagnes, avec forte pression et forte température. Le métamorphisme de contact agit autour d’un magma, surtout par la chaleur. L’érosion ramène ensuite ces roches à la surface.',
  defis: [
    defi<S>('limite', 'Juste avant la fusion', 'Fabrique un gneiss à partir d’argile, le plus chaud possible, sans faire fondre le bloc : à 30 °C près.', (s) => notes(s, 'presse').some((d) => d.depart === 'argile' && d.roche === 'gneiss' && d.T >= 720), 'Bravo : vers 750 °C, le gneiss commence à fondre. Un peu plus, et on quitte le métamorphisme.', 'Monte par petits pas à partir de 700 °C. Si le bloc fond, remets de l’argile.'),
    defi<S>('mystere', 'La roche sans étiquette', 'Fais au moins deux essais sur la roche mystère, donne la roche dont elle vient, puis enregistre.', (s) => notes(s, 'echantillons').some((d) => d.roche === 'mystere' && d.essais.length >= 2 && d.essais.includes('acide') && d.avis === 'calcaire'), 'Bravo : elle mousse, donc elle contient de la calcite. C’est un marbre, un ancien calcaire.', 'Quelle roche blanche mousse à l’acide ?'),
    defi<S>('affleure', 'Marcher sur du gneiss', 'Laisse agir l’érosion jusqu’à ce que le gneiss affleure en surface, puis prends une carotte à 0 km.', (s) => notes(s, 'terrain').some((d) => d.terrain === 'montagne' && d.profondeur === 0 && d.roche === 'gneiss'), 'Bravo : trouver un gneiss au sol prouve qu’une vingtaine de kilomètres de roches ont disparu. Une ancienne montagne était là.', 'À quelle profondeur le gneiss se forme-t-il ? L’érosion doit enlever tout ce qui est au-dessus.'),
  ],
  limites: ['Une seconde vaut deux millions d’années ; aucune presse réelle ne garde un bloc aussi longtemps.', 'Les limites entre les roches sont franches dans le modèle. Dans la nature, le passage est progressif.', 'La même augmentation de température est prise partout : 30 °C par kilomètre. Elle varie selon les régions.', 'Le rôle de l’eau et la composition exacte des roches ne sont pas calculés.', 'Les lames minces sont dessinées par calcul, pas photographiées.'],
  pistes: ['Cherche dans ta maison ou ton quartier un objet en marbre, en ardoise ou en quartzite.', 'Presse des grains de riz mélangés à de la pâte à modeler : dans quel sens se couchent-ils ?', 'Pourquoi ne trouve-t-on presque jamais de fossiles dans un gneiss ?'],
  exercices: [
    ['Le bon ordre', 'Range ces roches de la moins transformée à la plus transformée : gneiss, argile, micaschiste, ardoise.', 'Argile, ardoise, micaschiste, gneiss.'],
    ['Une seule grandeur à la fois', 'Pour montrer le rôle de la pression, quels essais faut-il comparer dans la presse ?', 'Deux blocs de la même roche, à la même température, avec deux pressions différentes. Par exemple 500 °C : cornéenne à 50 MPa, micaschiste à 300 MPa.'],
    ['La marque du granite', 'Une couche d’argile devient dure et tachetée en approchant d’un granite. Quelle roche est arrivée en dernier ?', 'Le granite : il a cuit une argile qui était déjà là.'],
  ],
  analyse: (s) => {
    const nom = { echantillons: 'échantillon', presse: 'presse', terrain: 'terrain' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [a, ...b] = d.texte.split(' : '); return [n, nom[d.poste], a, b.join(' : ')]; });
    const c: string[] = [];
    if (SERIE.every((r) => essaye(s, r, 'lame'))) c.push('De l’argile au gneiss, les cristaux grandissent et se rangent en lits.');
    if (essaye(s, 'granite', 'marteau') && essaye(s, 'gneiss', 'marteau')) c.push('Granite et gneiss ont les mêmes minéraux ; seule leur disposition change.');
    const p = notes(s, 'presse').filter((d) => d.depart === 'argile');
    if (p.some((d) => d.roche === 'micaschiste' || d.roche === 'ardoise') && p.some((d) => d.roche === 'corneenne' || d.roche === 'schiste-tachete')) c.push('À température égale, c’est la pression qui fait apparaître les feuillets.');
    if (notes(s, 'terrain').some((d) => d.terrain === 'intrusion' && d.roche === 'corneenne')) c.push('Près du granite, la roche est cuite sans être feuilletée : c’est le métamorphisme de contact.');
    return tableau(['n°', 'Poste', 'Essai', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'limite' ? metamorphismeDepart('presse', { T: 600, P: 400 }) : d === 'mystere' ? metamorphismeDepart('echantillons', { roche: 'mystere' }) : d === 'affleure' ? metamorphismeDepart('terrain') : metamorphismeDepart((['echantillons', 'presse', 'terrain'].includes(mode as string) ? mode : 'echantillons') as Poste)),
});
