/**
 * SVT 3e, leçon L7 « L'immunité et la réponse immunitaire ». Atelier : une écharde et l'inflammation, la phagocytose,
 * la spécificité des anticorps, la mémoire immunitaire. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { immuniteDepart, type Immunite, type Poste } from '../models/immunite/modele';
import { moteurImmunite, type MesureImmunite } from '../models/immunite/moteur';

type S = { montage: Immunite; mesures: { n: number; donnees: MesureImmunite }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);
const releves = (s: S, rappel: string) => notes(s, 'courbe').filter((d) => d.jour2 !== null && d.rappel === rappel);
const melanges = (s: S) => new Set(notes(s, 'serums').flatMap((d) => d.melanges));
const quatre = (s: S) => ['antiX|X', 'antiX|Y', 'antiY|X', 'antiY|Y'].every((k) => melanges(s).has(k));
const primaire = (s: S) => notes(s, 'courbe').some((d) => d.releves.some((x) => x.j >= 10 && x.j <= 18 && (d.jour2 === null || x.j <= d.jour2)));
const secondaire = (s: S, rappel: string) => releves(s, rappel).some((d) => d.releves.some((x) => x.j >= (d.jour2 as number) + 5));

export const immunite3e = atelier3e({
  id: 'immunite-3e',
  moteur: moteurImmunite,
  dossier: 'immunite',
  chapitre: 'svt-3e:L7',
  titre: 'De l’écharde aux anticorps',
  duree: 60,
  problematique: 'Une écharde fait entrer des milliers de microbes dans la peau. Pourtant, la plaie guérit presque toujours. Comment le corps se défend-il, et s’en souvient-il ?',
  objectifs: ['Ranger les étapes de la réaction inflammatoire.', 'Décrire les quatre étapes de la phagocytose.', 'Montrer qu’un anticorps ne reconnaît qu’un seul antigène.', 'Comparer la réponse primaire et la réponse secondaire, et expliquer la mémoire immunitaire.'],
  competences: ['Ranger des étapes', 'Comparer avec un témoin', 'Lire et expliquer une courbe'],
  prerequis: ['Les microbes et la contamination (4e). Les cellules du sang (4e).'],
  materiel: [
    ['peau-coupee', 'Un bloc de peau coupé, avec une écharde et un petit vaisseau.'],
    ['antiseptique-plaie', 'De quoi laver et désinfecter la plaie.'],
    ['polynucleaire-geant', 'Un globule blanc agrandi environ 20 000 fois.'],
    ['staphylocoque-geant', 'Un groupe de bactéries, les microbes à éliminer.'],
    ['plaque-serums', 'Une plaque blanche à huit puits pour les mélanges.'],
    ['serums-souris', 'Quatre flacons de sérum, dont un sans étiquette.'],
    ['anticorps-geant', 'Un modèle d’anticorps et d’antigènes, comme une clé et sa serrure.'],
    ['souris-immunisee', 'Une souris de laboratoire, suivie pendant 90 jours.'],
    ['seringues-antigenes', 'Deux seringues d’antigènes X et Y, sans danger.'],
  ],
  securite: ['Lave toujours une plaie à l’eau et au savon, puis désinfecte-la.', 'N’injecte jamais rien : seuls les soignants le font.', 'Aucun animal n’est utilisé ici : la souris est simulée.'],
  hypothese: ['Autour d’une écharde, la peau devient rouge et chaude. Pourquoi ?', ['les microbes sont rouges et chauds', 'plus de sang arrive pour apporter des globules blancs', 'la peau est brûlée par l’écharde']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('peau-coupee', 'antiseptique-plaie', 'polynucleaire-geant', 'staphylocoque-geant', 'plaque-serums', 'serums-souris', 'anticorps-geant', 'souris-immunisee', 'seringues-antigenes')],
    ['inflammation', 'Suis une plaie non lavée', 'Laisse passer au moins 12 heures sans laver la plaie. Range les cinq étapes dans l’ordre, vérifie et enregistre.', 'Rougeur, chaleur, gonflement, douleur : cherche la cause de chaque signe.', (s) => notes(s, 'plaie').some((d) => d.lave === null && d.t >= 12) && notes(s, 'plaie').some((d) => d.ordreJuste)],
    ['lavage', 'Laver change tout', 'Reprends une nouvelle écharde, lave la plaie avant 2 heures, puis attends 12 heures. Enregistre.', 'Compare le nombre de microbes et la température de la peau.', (s) => notes(s, 'plaie').some((d) => d.lave !== null && d.lave <= 2 && d.t >= 12)],
    ['phagocytose', 'Un globule blanc au travail', 'Avance le film et donne le bon nom aux quatre étapes de la phagocytose. Enregistre.', 'Regarde d’abord où se trouve le microbe : dehors, collé, dedans ?', (s) => notes(s, 'phago').some((d) => d.noms === 4)],
    ['specificite', 'À chaque antigène son anticorps', 'Mélange les sérums anti-X et anti-Y avec les microbes X et Y : quatre mélanges. Enregistre.', 'Ajoute aussi le sérum témoin : il sert de comparaison.', quatre],
    ['primaire', 'Premier contact', 'Injecte X à la souris. Prélève du sang entre le jour 10 et le jour 18, puis enregistre.', 'Le taux d’anticorps se lit en unités arbitraires (UA).', primaire],
    ['memoire', 'Deuxième contact', 'Fais une deuxième injection de X, prélève au moins 5 jours plus tard et enregistre. Recommence avec une nouvelle souris et les antigènes X et Y ensemble.', 'Attends au moins 3 semaines entre les deux injections.', (s) => secondaire(s, 'X') && secondaire(s, 'XY')],
  ],
  questions: [
    qChoix('q1', 'Pourquoi la peau est-elle rouge et chaude autour de la plaie ?', ['les microbes chauffent la peau', 'les petits vaisseaux s’élargissent et apportent plus de sang', 'l’écharde brûle la peau'], 1, 'Le sang est chaud et rouge : quand les vaisseaux s’élargissent, la peau rougit et chauffe.'),
    qChoix('q2', 'Que devient un microbe avalé par un globule blanc ?', ['il ressort vivant', 'il est digéré par des enzymes', 'il devient un anticorps'], 1, 'Des sacs d’enzymes se vident dans la poche qui l’enferme.'),
    qChoix('q3', 'Le sérum anti-X mélangé au microbe Y ne forme pas d’amas. On en déduit que :', ['les anticorps sont spécifiques', 'le microbe Y n’a pas d’antigène', 'le sérum est vide'], 0, 'L’anticorps anti-X ne correspond qu’à l’antigène X.'),
    qNombre('q4', 'Au premier contact, le taux maximal est de 12 UA. Au deuxième, il est de 120 UA. Par combien est-il multiplié ?', 10, '', '120 ÷ 12 = 10.', 0.01),
    qChoix('q5', 'Lors de la deuxième injection, on ajoute l’antigène Y, jamais rencontré. La réponse contre Y est :', ['rapide et forte', 'lente et faible', 'absente'], 1, 'Pour Y, c’est un premier contact : la réponse est primaire.'),
  ],
  conclusion: 'Quand des microbes traversent la peau, le corps réagit tout de suite : c’est la réaction inflammatoire. Les petits vaisseaux s’élargissent, la peau devient rouge, chaude, gonflée et douloureuse, et des globules blancs sortent du sang. Ils éliminent les microbes par phagocytose : adhésion, ingestion, digestion, rejet des débris. Cette réponse est rapide et la même pour tous les microbes : elle n’est pas spécifique. Une seconde défense est plus lente : l’organisme fabrique des anticorps. Un anticorps ne reconnaît qu’un seul antigène : la réponse est spécifique. Au premier contact, elle est lente et faible. Au second contact avec le même antigène, elle est rapide et forte, car l’organisme a gardé une mémoire. L’immunité est cette capacité à reconnaître et à éliminer ce qui est étranger au corps.',
  defis: [
    defi<S>('mystere', 'Le sérum mystère', 'Avec deux mélanges seulement, trouve ce que la souris inconnue avait rencontré. Enregistre.', (s) => notes(s, 'serums').some((d) => d.avisJuste && d.melanges.length === 2), 'Bravo : c’est ainsi qu’un laboratoire sait si une personne a déjà rencontré un microbe.', 'Vide la plaque, puis n’utilise que le sérum mystère, avec X puis avec Y.'),
    defi<S>('dernier-moment', 'Le lavage de la dernière chance', 'Une personne a très peu de globules blancs. Lave sa plaie et élimine tous les microbes. Enregistre après la guérison.', (s) => notes(s, 'plaie').some((d) => d.defenses === 'faibles' && d.lave !== null && d.issue === 'gueri'), 'Bravo : quand les défenses sont faibles, il faut laver tout de suite et consulter.', 'Ne laisse pas aux microbes le temps de se multiplier.'),
    defi<S>('rappel-trop-tot', 'Un rappel trop tôt', 'Montre qu’une deuxième injection de X faite avant le jour 14 donne moins de 80 UA. Prélève et enregistre.', (s) => releves(s, 'X').some((d) => (d.jour2 as number) < 14 && d.releves.some((x) => x.j >= (d.jour2 as number) + 6 && x.j <= (d.jour2 as number) + 12 && x.x < 80)), 'Bravo : la mémoire a besoin de quelques semaines pour se former.', 'Fais la deuxième injection entre le jour 7 et le jour 13, puis prélève 8 jours après.'),
  ],
  limites: ['Un point représente mille microbes, et le bloc de peau est agrandi environ 200 fois.', 'Les durées et les nombres sont des ordres de grandeur. Une vraie plaie dépend de sa profondeur et du microbe.', 'Les antigènes X et Y sont inventés, et leurs formes sont symboliques. Un vrai anticorps est beaucoup plus petit qu’un microbe.', 'Le taux d’anticorps est donné en unités arbitraires. D’autres cellules, les lymphocytes T, participent aussi : elles ne sont pas montrées.'],
  pistes: ['Demande à un infirmier comment il nettoie une plaie, et dans quel ordre.', 'Cherche dans ton carnet de vaccination les dates de rappel : quel écart y a-t-il entre deux doses ?', 'Pourquoi le médecin palpe-t-il le cou quand on a mal à la gorge ?'],
  exercices: [
    ['Les signes d’une plaie infectée', 'Cite les quatre signes de l’inflammation et donne la cause de chacun.', 'Rougeur et chaleur : les vaisseaux s’élargissent. Gonflement : du plasma sort du sang. Douleur : le gonflement et les substances d’alerte excitent les nerfs.'],
    ['Lire une courbe', 'Une souris a 12 UA d’anticorps anti-X au jour 14, puis 120 UA huit jours après la deuxième injection. Nomme les deux réponses et compare-les.', 'Réponse primaire, puis réponse secondaire. La seconde est 10 fois plus forte et plus rapide.'],
    ['Un mélange', 'Le sérum d’un lapin regroupe le microbe Y, mais pas le microbe X. Que sais-tu de ce lapin ?', 'Il a déjà rencontré l’antigène Y : son sang contient des anticorps anti-Y. Il n’a pas d’anticorps anti-X.'],
  ],
  analyse: (s) => {
    const nom = { plaie: 'plaie', phago: 'phagocytose', serums: 'sérums', courbe: 'anticorps' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    if (notes(s, 'plaie').some((d) => d.lave === null && d.t >= 12 && d.defenses === 'normales')) c.push('Sans lavage, les microbes se multiplient, puis les globules blancs les éliminent. La peau est rouge, chaude et gonflée.');
    if (notes(s, 'plaie').some((d) => d.lave !== null && d.lave <= 2)) c.push('Une plaie lavée tôt garde très peu de microbes : l’inflammation reste faible.');
    if (notes(s, 'phago').some((d) => d.noms === 4)) c.push('Phagocytose : adhésion, ingestion, digestion, rejet des débris.');
    if (quatre(s)) c.push('Des amas se forment seulement quand l’anticorps correspond à l’antigène : les anticorps sont spécifiques.');
    if (primaire(s)) c.push('Premier contact : la réponse est lente et faible.');
    if (secondaire(s, 'X')) c.push('Deuxième contact avec le même antigène : la réponse est rapide et environ 10 fois plus forte. L’organisme a une mémoire.');
    if (secondaire(s, 'XY')) c.push('La mémoire ne sert que pour l’antigène déjà rencontré : pour Y, la réponse est primaire.');
    return tableau(['n°', 'Poste', 'Objet', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'mystere' ? immuniteDepart('serums') : d === 'dernier-moment' ? immuniteDepart('plaie', { defenses: 'faibles' }) : d === 'rappel-trop-tot' ? immuniteDepart('courbe') : immuniteDepart((['plaie', 'phago', 'serums', 'courbe'].includes(mode as string) ? mode : 'plaie') as Poste)),
});
