/**
 * SVT 3e, leçon L4 « Phénomènes énergétiques accompagnant la respiration ». Atelier : épreuve d'effort, sang d'un muscle,
 * oxydation du glucose dans une fibre, chaleur de graines vivantes. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { LISTE_ACTIVITES, bonTemoin, effortDepart, vitesseTenue, type Energie, type Poste } from '../models/effort/modele';
import { moteurEffort, type MesureEffort } from '../models/effort/moteur';

type S = { montage: Energie; mesures: { n: number; donnees: MesureEffort }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);

export const energieEffort3e = atelier3e({
  id: 'energie-effort-3e',
  moteur: moteurEffort,
  dossier: 'effort',
  chapitre: 'svt-3e:L4',
  titre: 'L’énergie pendant l’effort',
  duree: 60,
  problematique: 'Pendant une course, le cœur bat plus vite, la respiration s’accélère et le corps chauffe. À quoi sert tout ce dioxygène, et d’où vient l’énergie des muscles ?',
  objectifs: ['Mesurer les changements du corps pendant l’effort.', 'Comparer le sang qui entre dans un muscle et le sang qui en sort.', 'Relier la consommation de dioxygène et de glucose à la libération d’énergie.', 'Prouver, avec un témoin, que des êtres vivants libèrent de la chaleur.'],
  competences: ['Construire et comparer des graphiques', 'Calculer une consommation à partir de deux analyses', 'Choisir un témoin'],
  prerequis: ['Le sang transporte le dioxygène, le dioxyde de carbone et les nutriments.', 'Le glucose vient de la digestion des aliments.'],
  materiel: [
    ['tapis-roulant', 'Un tapis roulant réglable de 0 à 14 km/h.'],
    ['masque-mesure', 'Un masque relié à un analyseur de gaz.'],
    ['ecran-effort', 'Un écran qui affiche les relevés.'],
    ['bras-muscle', 'Un bras anatomique qui soulève un haltère.'],
    ['seringues-sang', 'Deux points de prélèvement : artère et veine.'],
    ['analyseur-sang', 'Un analyseur de sang.'],
    ['fibre-musculaire', 'Une fibre musculaire géante, ouverte.'],
    ['flacons-isolants', 'Deux flacons isolants et des graines de niébé.'],
    ['eau-chaux-graines', 'De l’eau de chaux pour repérer le dioxyde de carbone.'],
  ],
  securite: ['Le coureur de l’atelier est virtuel. Une vraie épreuve d’effort se fait avec un médecin.', 'Pendant un effort réel, bois de l’eau, protège-toi du soleil et arrête-toi si tu as mal ou si tu te sens mal.', 'L’eau de chaux pique les yeux : porte des lunettes si tu fais l’expérience en classe.'],
  hypothese: ['Un muscle qui travaille prend plus de dioxygène dans le sang. Que fait-il de ce dioxygène ?', ['il le garde en réserve pour plus tard', 'il l’utilise avec le glucose pour libérer de l’énergie', 'il le transforme en glucose']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('tapis-roulant', 'masque-mesure', 'ecran-effort', 'bras-muscle', 'seringues-sang', 'analyseur-sang', 'fibre-musculaire', 'flacons-isolants', 'eau-chaux-graines')],
    ['courbe', 'Fais courir le coureur', 'Au niveau de la mer, note quatre vitesses différentes, dont le repos. Enregistre.', 'Change la vitesse, puis appuie sur « Noter ». Les points s’ajoutent sur l’écran.', (s) => notes(s, 'effort').some((d) => { const v = d.releves.filter((x) => x.alt === 0).map((x) => x.v); return v.length >= 4 && v.includes(0); })],
    ['altitude', 'Cours en altitude', 'Note la même vitesse au niveau de la mer et en altitude. Enregistre.', 'En altitude, chaque litre d’air contient moins de dioxygène.', (s) => notes(s, 'effort').some((d) => d.releves.some((x) => x.alt > 0 && x.v > 0 && d.releves.some((y) => y.alt === 0 && y.v === x.v)))],
    ['repos', 'Analyse le sang du muscle au repos', 'Prélève du sang dans l’artère, puis dans la veine. Enregistre.', 'L’artère apporte le sang au muscle, la veine l’emporte.', (s) => notes(s, 'muscle').some((d) => d.comparees.includes('repos'))],
    ['activite', 'Analyse le sang du muscle actif', 'Fais travailler le muscle au maximum et recommence les deux prélèvements. Enregistre.', 'Compare ce que le muscle prend en une minute, au repos et pendant l’effort.', (s) => notes(s, 'muscle').some((d) => d.comparees.includes('intense'))],
    ['fibre', 'Libère l’énergie', 'Apporte du glucose et du dioxygène à la fibre, puis lance l’oxydation. Enregistre.', 'Une molécule de glucose a besoin de six molécules de dioxygène.', (s) => notes(s, 'fibre').some((d) => d.brulees > 0)],
    ['graines', 'Mesure la chaleur de la vie', 'Prépare deux flacons, dont un vrai témoin, et attends 48 heures. Enregistre.', 'Le témoin ne diffère que par une seule chose : ses graines ne sont plus vivantes.', (s) => notes(s, 'graines').some((d) => d.essais.some((e) => bonTemoin(e.A, e.B)))],
  ],
  questions: [
    qChoix('q1', 'Quand la vitesse augmente, la consommation de dioxygène :', ['diminue', 'reste la même', 'augmente'], 2, 'Les muscles ont besoin de plus d’énergie, donc de plus de dioxygène.'),
    qChoix('q2', 'Dans la veine qui sort d’un muscle actif, le sang contient :', ['plus de dioxygène et plus de glucose', 'moins de dioxygène et plus de dioxyde de carbone', 'la même chose que dans l’artère'], 1, 'Le muscle a pris du dioxygène et du glucose, et il a rejeté du dioxyde de carbone.'),
    qNombre('q3', 'L’artère apporte 20 mL de dioxygène pour 100 mL de sang, la veine en emporte 4 mL. Le muscle reçoit 300 mL de sang par minute. Combien de dioxygène prend-il en une minute ?', 48, 'mL', '20 − 4 = 16 mL pour 100 mL de sang, et 16 × 3 = 48 mL.', 0.5),
    qChoix('q4', 'L’oxydation du glucose dans la cellule produit :', ['du dioxygène et du glucose', 'du dioxyde de carbone, de l’eau et de l’énergie', 'seulement de la chaleur'], 1, 'Le glucose et le dioxygène sont consommés, le dioxyde de carbone et l’eau sont des déchets.'),
    qChoix('q5', 'Le bon témoin des graines germées est un flacon :', ['vide', 'avec des graines germées et tuées par l’eau bouillante', 'avec des graines de maïs'], 1, 'Une seule chose doit changer : la vie des graines.'),
  ],
  conclusion: 'Pendant l’effort, le corps consomme plus de dioxygène : la respiration et le cœur accélèrent pour en apporter aux muscles. Le sang qui sort d’un muscle contient moins de dioxygène et de glucose, et plus de dioxyde de carbone, que le sang qui y entre. Dans les fibres du muscle, le glucose est oxydé par le dioxygène. Cette réaction libère de l’énergie, du dioxyde de carbone et de l’eau. Une partie de l’énergie devient mouvement, le reste devient chaleur. Toutes les cellules vivantes font de même, jour et nuit : des graines qui germent chauffent, des graines mortes ne chauffent pas.',
  defis: [
    defi<S>('limite-altitude', 'La limite en altitude', 'Trouve et note la plus grande vitesse que le coureur peut tenir à 4 500 m. Enregistre.', (s) => notes(s, 'effort').some((d) => d.releves.some((x) => x.alt === 4500 && x.v === vitesseTenue(4500))), 'Bravo : avec moins de dioxygène dans l’air, le muscle libère moins d’énergie par minute.', 'Augmente la vitesse de 1 km/h à la fois. Quand il s’essouffle, reviens juste en dessous.'),
    defi<S>('sans-reste', 'Trois glucoses, aucun reste', 'Oxyde exactement trois glucoses sans qu’il reste ni glucose ni dioxygène. Enregistre.', (s) => notes(s, 'fibre').some((d) => d.brulees === 3 && !d.gaspille), 'Bravo : 3 glucoses demandent 18 dioxygènes, et tu as libéré 48 kJ.', 'Vide la fibre et recommence : combien faut-il de dioxygène pour chaque glucose ?'),
    defi<S>('trois-regimes', 'Trois régimes du muscle', 'Compare le sang avant et après le muscle au repos, en effort léger et en effort intense. Enregistre.', (s) => notes(s, 'muscle').some((d) => d.comparees.length === LISTE_ACTIVITES.length), 'Bravo : au repos, le muscle prend 0,5 mL de dioxygène par minute, et 48 mL pendant un effort intense.', 'Six prélèvements sont nécessaires : deux pour chaque régime.'),
  ],
  limites: ['Les valeurs décrivent un coureur entraîné de 60 kg. Elles changent avec l’âge, le sexe, la masse et l’entraînement.', 'Chaque mesure est prise quand le corps s’est habitué à la vitesse, après quelques minutes.', 'Le muscle utilise aussi des graisses et ses propres réserves de glucose. L’atelier montre seulement le glucose du sang.', 'Dans la fibre, l’oxydation se fait en de nombreuses étapes. Ici, elle est résumée en une seule.', 'Les molécules sont dessinées beaucoup trop grandes par rapport à la fibre. Pour compter l’énergie, chaque glucose dessiné représente un gramme de glucose.'],
  pistes: ['Pourquoi les athlètes vont-ils parfois s’entraîner en altitude ?', 'Pourquoi transpire-t-on pendant un effort ?', 'Mesure ton pouls au repos, puis après vingt flexions. Combien de temps met-il à redescendre ?'],
  exercices: [
    ['Le muscle économe', 'Au repos, 100 mL de sang perdent 5 mL de dioxygène en traversant un muscle. Pendant l’effort, ils en perdent 16 mL. Que conclus-tu ?', 'Le muscle actif prend plus de dioxygène dans le même volume de sang. Comme il reçoit aussi plus de sang par minute, sa consommation augmente énormément.'],
    ['La chaleur du coureur', 'Pendant une course, l’organisme libère 40 kJ par minute et 10 kJ deviennent mouvement. Que devient le reste ?', '40 − 10 = 30 kJ deviennent de la chaleur. La sueur, en s’évaporant, évacue cette chaleur.'],
    ['Le sac de grains', 'Un sac de mil humide chauffe au fond d’un grenier. Explique.', 'Les grains humides commencent à germer et des moisissures se développent. Ils respirent, et une partie de l’énergie libérée devient chaleur. Il faut stocker les grains bien secs.'],
  ],
  analyse: (s) => {
    const nom = { effort: 'épreuve d’effort', muscle: 'sang du muscle', fibre: 'fibre musculaire', graines: 'graines' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [x, ...y] = d.texte.split(' : '); return [n, nom[d.poste], x, y.join(' : ')]; });
    const c: string[] = [];
    const e = notes(s, 'effort').at(-1)?.releves ?? [];
    if (e.filter((x) => x.alt === 0).length >= 3) c.push('Plus la vitesse augmente, plus le corps consomme de dioxygène, et plus le cœur bat vite.');
    if (e.some((x) => x.alt > 0)) c.push('En altitude, l’air contient moins de dioxygène : le cœur et la respiration accélèrent davantage pour la même vitesse.');
    const m = notes(s, 'muscle').at(-1)?.comparees ?? [];
    if (m.includes('repos') && m.includes('intense')) c.push('En une minute, le muscle en plein effort prend environ cent fois plus de dioxygène qu’au repos.');
    if (notes(s, 'fibre').some((d) => d.brulees > 0)) c.push('L’oxydation du glucose libère de l’énergie. Un quart devient mouvement, trois quarts deviennent chaleur.');
    if (notes(s, 'graines').some((d) => d.essais.some((x) => bonTemoin(x.A, x.B)))) c.push('Seules les graines vivantes ont chauffé : la chaleur vient de leur respiration.');
    return tableau(['n°', 'Poste', 'Objet', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'limite-altitude' ? effortDepart('effort', { alt: 4500 }) : d === 'sans-reste' ? effortDepart('fibre') : d === 'trois-regimes' ? effortDepart('muscle') : effortDepart((['effort', 'muscle', 'fibre', 'graines'].includes(mode as string) ? mode : 'effort') as Poste)),
});
