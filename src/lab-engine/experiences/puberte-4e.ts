/**
 * SVT 4e, leçon L6 « La puberté et le rôle des organes génitaux ». Atelier : croissance et changements,
 * organes et rôles, expériences d'ablation chez l'animal, cycle sexuel. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { CHANGEMENTS, ORGANES, SEMAINES, puberteDepart, type Puberte } from '../models/puberte/modele';
import { moteurPuberte, type MesurePuberte } from '../models/puberte/moteur';

type S = { montage: Puberte; mesures: { n: number; donnees: MesurePuberte }[]; vus: string[] };
const releve = (s: S, f: (d: MesurePuberte) => boolean) => donnees(s).some(f);
const fini = (s: S, t: string, b = 'coq') => releve(s, (d) => d.poste === 'ablation' && d.bete === b && d.traitement === t && d.semaine >= SEMAINES);

export const puberte4e = atelier4e({
  id: 'puberte-organes-4e',
  moteur: moteurPuberte,
  dossier: 'puberte',
  chapitre: 'svt-4e:L6',
  titre: 'La puberté et le cycle',
  duree: 60,
  problematique: 'Qu’est-ce qui déclenche les changements de la puberté, et comment fonctionne le cycle ?',
  objectifs: ['Reconnaître les changements de la puberté.', 'Nommer les organes génitaux internes et donner leur rôle.', 'Déduire le rôle des testicules et des ovaires d’expériences d’ablation.', 'Repérer l’ovulation et les règles dans un cycle.'],
  competences: ['Classer des informations', 'Comparer à un témoin', 'Lire une courbe', 'Tirer une conclusion d’une expérience'],
  prerequis: ['Les cellules reproductrices (5e).', 'Lire un graphique.'],
  materiel: [
    ['toise', 'Mesure la taille en centimètres.'],
    ['courbe-taille', 'Taille selon l’âge.'],
    ['tableau-puberte', 'Neuf changements à classer.'],
    ['modele-feminin', 'Ovaires, trompes, utérus, vagin.'],
    ['modele-masculin', 'Testicules, canaux, glandes, urètre.'],
    ['ecran-roles', 'Rôle de chaque organe.'],
    ['animal-temoin', 'Animal non opéré.'],
    ['animal-opere', 'Animal opéré, à comparer.'],
    ['loupe-hormone', 'Grains jaunes : hormones du sang.'],
    ['ecran-ablation', 'Mesures semaine par semaine.'],
    ['ovaire-cycle', 'Un follicule y mûrit.'],
    ['uterus-cycle', 'Sa muqueuse s’épaissit.'],
    ['thermometre-cycle', 'Température au réveil.'],
  ],
  securite: ['Les expériences sur l’animal sont faites par des chercheurs, sous anesthésie : ne les refais jamais.', 'Chacun grandit à son rythme : ne te moque de personne.', 'Règles très douloureuses, retard ou inquiétude : parles-en à un adulte de confiance ou au poste de santé.'],
  hypothese: ['Si on enlève les testicules d’un jeune coq, sa crête…', ['devient plus grande', 'reste petite ou rapetisse', 'ne change pas']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les treize éléments.', 'Boîte à matériel ou scène.', vuTout('toise', 'courbe-taille', 'tableau-puberte', 'modele-feminin', 'modele-masculin', 'ecran-roles', 'animal-temoin', 'animal-opere', 'loupe-hormone', 'ecran-ablation', 'ovaire-cycle', 'uterus-cycle', 'thermometre-cycle')],
    ['changements', 'Classe les changements', 'Range les neuf cartes, puis enregistre.', 'Lis la carte écrite en bas du tableau.', (s) => releve(s, (d) => d.classes === CHANGEMENTS.length)],
    ['organes', 'Retrouve les huit organes', 'Réponds aux questions de l’écran en touchant l’organe. Enregistre.', 'Quatre organes par appareil.', (s) => releve(s, (d) => d.trouves.length === ORGANES.length)],
    ['ablation', 'Le coq opéré', 'Fais l’ablation et laisse passer huit semaines. Enregistre.', 'Bouton « Ablation ».', (s) => fini(s, 'ablation')],
    ['preuve', 'La preuve par l’hormone', 'Refais l’expérience avec une greffe, puis avec l’hormone. Enregistre à huit semaines.', 'Regarde aussi la loupe sur le sang.', (s) => fini(s, 'greffe') && fini(s, 'hormone')],
    ['cycle', 'Trouve l’ovulation', 'Cycle de 28 jours : avance jusqu’au bon jour et marque l’ovulation. Enregistre.', 'Dernier jour avant la montée de température.', (s) => releve(s, (d) => d.poste === 'cycle' && d.duree === 28 && d.marque === d.ovulation)],
  ],
  questions: [
    qChoix('q1', 'La puberté, c’est…', ['le début de la vieillesse', 'le passage de l’enfance à l’adolescence, où l’on devient capable de procréer', 'une maladie'], 1, 'Le corps se transforme et les organes génitaux commencent à fonctionner.'),
    qChoix('q2', 'Les testicules produisent…', ['des ovules', 'des spermatozoïdes et une hormone', 'de l’urine'], 1, 'L’hormone s’appelle la testostérone.'),
    qChoix('q3', 'Après l’injection d’hormone, le coq opéré garde sa crête. Cela montre que…', ['la crête fabrique l’hormone', 'le testicule agit par une substance portée par le sang', 'l’opération est inutile'], 1, 'Cette substance est une hormone.'),
    qNombre('q4', 'Un cycle dure 30 jours. Quel jour l’ovulation a-t-elle lieu ?', 16, '', '30 − 14 = 16 : le seizième jour.'),
    qChoix('q5', 'Les règles sont dues…', ['à une blessure', 'à la muqueuse de l’utérus qui se détache', 'à l’ovule qui éclate'], 1, 'S’il n’y a pas de grossesse, la muqueuse épaissie se détache.'),
    qChoix('q6', 'Après l’ovulation, la température au réveil…', ['monte un peu', 'baisse beaucoup', 'reste la même'], 0, 'Elle monte d’environ un demi-degré.'),
  ],
  conclusion: 'La puberté est la période où le corps de l’enfant se transforme et devient capable de procréer. La taille augmente vite et les caractères sexuels secondaires apparaissent : voix grave et barbe chez le garçon, poitrine et hanches chez la fille, poils chez les deux. Les testicules produisent les spermatozoïdes, les ovaires libèrent les ovules. L’ablation montre qu’ils ont un second rôle : ils fabriquent des hormones, portées par le sang, qui commandent ces changements. Chez la femme, le cycle dure environ 28 jours. Il commence le premier jour des règles. Un follicule mûrit, la muqueuse de l’utérus s’épaissit, puis l’ovulation a lieu environ 14 jours avant les règles suivantes. Sans grossesse, la muqueuse se détache : ce sont les règles.',
  defis: [
    defi<S>('souris', 'Et chez la femelle ?', 'Prouve, chez la souris, que l’ovaire commande le développement de l’utérus : ablation, puis greffe, huit semaines chacune.', (s) => fini(s, 'ablation', 'souris') && fini(s, 'greffe', 'souris'), 'Bravo : sans ovaire l’utérus reste mince ; avec une greffe il se développe.', 'Il faut les deux expériences, enregistrées à huit semaines.'),
    defi<S>('long', 'Un cycle plus long', 'Trouve l’ovulation dans un cycle de 32 jours et enregistre.', (s) => releve(s, (d) => d.poste === 'cycle' && d.duree === 32 && d.marque === d.ovulation), 'Bravo : jour 18, car 32 − 14 = 18.', 'Ce n’est pas toujours le jour 14.'),
    defi<S>('cartes', 'Cartes au premier essai', 'Classe les neuf cartes et enregistre.', (s) => releve(s, (d) => d.classes === CHANGEMENTS.length), 'Bravo : neuf sur neuf.', 'Trois changements sont communs aux deux.'),
  ],
  limites: ['Les tailles sont des moyennes : une personne peut être plus grande ou plus petite, et commencer sa puberté plus tôt ou plus tard.', 'Les organes sont des modèles simplifiés et coupés. Les canaux sont élargis pour être visibles.', 'Les résultats d’ablation suivent une loi simplifiée.', 'Un vrai cycle n’est pas toujours régulier : la température et le calendrier ne suffisent pas à prévoir l’ovulation.'],
  pistes: ['À quel âge les filles sont-elles en moyenne plus grandes que les garçons ?', 'Que montre la loupe sur le sang après une greffe ?', 'Que devient la courbe de température s’il y a une grossesse ?', 'Compare deux cycles, de 26 et de 32 jours.'],
  exercices: [
    ['Calendrier', 'Une jeune fille a ses règles le 3 mars, puis le 1er avril. Calcule la durée du cycle et la date probable de l’ovulation.', 'Du 3 mars au 1er avril, il y a 29 jours : le cycle dure 29 jours. 29 − 14 = 15 : l’ovulation a lieu le quinzième jour, le 17 mars.'],
    ['Expérience', 'On enlève les testicules d’un jeune coq, puis on lui greffe un testicule sous la peau. Sa crête grandit normalement. Le testicule greffé n’est relié à rien, sauf aux vaisseaux sanguins. Que peut-on conclure ?', 'Le testicule agit par une substance qu’il verse dans le sang : une hormone. Le sang la porte jusqu’à la crête.'],
    ['Vocabulaire', 'Donne un seul mot : a) sortie de l’ovule de l’ovaire ; b) cellule reproductrice ; c) écoulement de sang au début du cycle.', 'a) l’ovulation ; b) un gamète ; c) les règles, ou menstrues.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.valeur]);
    const notes: string[] = [];
    const l = donnees(s).filter((d) => d.poste === 'ablation' && d.bete === 'coq' && d.semaine >= SEMAINES);
    const [a, h] = [l.find((d) => d.traitement === 'ablation'), l.find((d) => d.traitement === 'hormone')];
    if (a && h) notes.push(`Crête après huit semaines : ${fr(a.mesure, 1)} cm sans testicules, ${fr(h.mesure, 1)} cm avec l’hormone.`);
    return tableau(['n°', 'Situation', 'Résultat'], lignes, notes);
  },
  montage: (_m, d) => (d === 'souris' ? puberteDepart({ poste: 'ablation', bete: 'souris' }) : d === 'long' ? puberteDepart({ poste: 'cycle', duree: 32 }) : puberteDepart()),
});
