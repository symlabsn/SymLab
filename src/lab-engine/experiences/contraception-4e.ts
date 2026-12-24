/**
 * SVT 4e, leçon L8 « Comment éviter la grossesse ? ». Atelier : lieu d'action des méthodes, période de
 * fécondité, 100 couples suivis un an, conseils au poste de santé. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { CAS, METHODES, contraceptionDepart, type Contraception } from '../models/contraception/modele';
import { moteurContraception, type MesureContraception } from '../models/contraception/moteur';

type S = { montage: Contraception; mesures: { n: number; donnees: MesureContraception }[]; vus: string[] };
const releve = (s: S, f: (d: MesureContraception) => boolean) => donnees(s).some(f);

export const contraception4e = atelier4e({
  id: 'eviter-grossesse-4e',
  moteur: moteurContraception,
  dossier: 'contraception',
  chapitre: 'svt-4e:L8',
  titre: 'Choisir le bon moment pour un enfant',
  duree: 60,
  problematique: 'Comment agissent les méthodes qui évitent une grossesse, et lesquelles sont sûres ?',
  objectifs: ['Dire ce qu’est l’abstinence et pourquoi elle est la seule méthode sûre à 100 %.', 'Situer l’endroit où agit chaque méthode contraceptive.', 'Trouver la période de fécondité à partir d’une courbe de température.', 'Comparer l’efficacité des méthodes.', 'Associer une méthode à une situation, et distinguer grossesse et infections.'],
  competences: ['Lire une courbe', 'Comparer des nombres pour 100', 'Expliquer un mode d’action', 'Argumenter un choix de santé'],
  prerequis: ['Le cycle sexuel et l’ovulation (leçon 6).', 'La fécondation et la nidation (leçon 7).'],
  materiel: [
    ['etagere-methodes', 'Les huit méthodes, emballées ou en modèle.'],
    ['modele-barriere', 'Appareil féminin ouvert : la barrière y apparaît.'],
    ['calendrier-fecondite', 'Un jour par case.'],
    ['releve-temperature', 'Température au réveil, jour après jour.'],
    ['plateau-couples', 'Cent couples suivis pendant un an.'],
    ['ecran-efficacite', 'Compare les méthodes déjà suivies.'],
    ['poste-sante', 'Un soignant écoute et conseille.'],
    ['table-methodes', 'Les méthodes à proposer.'],
  ],
  securite: ['À ton âge, la meilleure protection est l’abstinence. Tu as le droit de dire non, à tout moment.', 'Si quelqu’un te force ou te gêne, parles-en vite à un adulte de confiance ou au poste de santé.', 'Une méthode contraceptive se choisit avec une sage-femme, un infirmier ou un médecin.'],
  hypothese: ['Quelle méthode protège à la fois d’une grossesse et des infections ?', ['la pilule', 'le préservatif', 'le stérilet']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les huit éléments.', 'Boîte à matériel ou scène.', vuTout('etagere-methodes', 'modele-barriere', 'calendrier-fecondite', 'releve-temperature', 'plateau-couples', 'ecran-efficacite', 'poste-sante', 'table-methodes')],
    ['place', 'Place les huit méthodes', 'Dis où agit chaque méthode, puis enregistre.', 'Regarde où les spermatozoïdes s’arrêtent.', (s) => releve(s, (d) => d.places === METHODES.length)],
    ['calendrier', 'Trouve les jours féconds', 'Marque l’ovulation, colorie les six jours et enregistre.', 'Trois jours avant, le jour même, deux jours après.', (s) => releve(s, (d) => d.poste === 'fecondite' && d.bonneMarque && d.juste && !d.suivant)],
    ['limite', 'Teste le calendrier', 'Passe au cycle suivant et enregistre les jours oubliés.', 'Bouton « Voir le cycle suivant ».', (s) => releve(s, (d) => d.poste === 'fecondite' && d.suivant && d.oublies > 0)],
    ['efficacite', 'Compare l’efficacité', 'Suis un an sans méthode, puis avec trois méthodes. Enregistre.', 'Bouton « Aller à 12 mois ».', (s) => releve(s, (d) => d.poste === 'efficacite' && d.comparees.includes('aucune') && d.comparees.length >= 4)],
    ['conseils', 'Conseille cinq personnes', 'Trouve une méthode adaptée à chacune et enregistre.', 'Relis bien la demande.', (s) => releve(s, (d) => d.conseilles === CAS.length)],
  ],
  questions: [
    qChoix('q1', 'Quelle méthode ne laisse aucun risque de grossesse ?', ['le stérilet', 'l’abstinence', 'le calendrier'], 1, 'Sans rapport, les gamètes ne se rencontrent pas.'),
    qChoix('q2', 'La pilule agit en…', ['détruisant les spermatozoïdes', 'bloquant l’ovulation', 'fermant les trompes'], 1, 'Ses hormones mettent l’ovaire au repos.'),
    qChoix('q3', 'Une grossesse est-elle possible dès le premier rapport ?', ['oui', 'non'], 0, 'Il suffit d’un ovule et d’un spermatozoïde.'),
    qNombre('q4', 'Une femme ovule le jour 14. Quel est le premier jour où un rapport peut donner une grossesse ?', 11, 'jour', 'Les spermatozoïdes vivent 3 jours : 14 − 3 = 11.'),
    qChoix('q5', 'Le préservatif masculin…', ['protège aussi des infections sexuelles', 'se réutilise', 'empêche la nidation'], 0, 'Il retient les spermatozoïdes et les microbes ; on en change à chaque rapport.'),
    qChoix('q6', 'Pourquoi le calendrier n’est-il pas sûr ?', ['La température ne change jamais', 'La durée du cycle varie', 'L’ovule vit un mois'], 1, 'Le jour de l’ovulation se déplace d’un cycle à l’autre.'),
  ],
  conclusion: 'La contraception est l’ensemble des moyens qui évitent une grossesse de façon provisoire. L’abstinence, c’est ne pas avoir de rapport sexuel : elle est sûre à 100 % et protège aussi des infections. Le préservatif retient les spermatozoïdes. Le diaphragme ferme l’entrée de l’utérus, le spermicide détruit les spermatozoïdes. La pilule et l’implant bloquent l’ovulation par des hormones. Le stérilet au cuivre gêne les spermatozoïdes et empêche la nidation. La stérilisation ferme les trompes et est presque toujours définitive. Un rapport peut donner une grossesse pendant environ six jours par cycle, autour de l’ovulation ; mais ce jour varie, donc le calendrier n’est pas sûr. Seuls l’abstinence et le préservatif protègent aussi des infections. Espacer les naissances protège la santé de la mère et des enfants.',
  defis: [
    defi<S>('sures', 'Les plus sûres', 'Suis un an deux méthodes qui donnent moins de 1 grossesse pour 100 couples, sans compter l’abstinence.', (s) => releve(s, (d) => d.poste === 'efficacite' && ['implant', 'sterilet', 'sterilisation'].filter((x) => d.comparees.includes(x)).length >= 2), 'Bravo : une fois posées, elles ne demandent aucun effort.', 'Cherche les méthodes posées par un soignant.'),
    defi<S>('court', 'Le cycle court', 'Trouve les jours féconds de Madame B et enregistre.', (s) => releve(s, (d) => d.poste === 'fecondite' && d.femme === 'b' && d.juste && d.bonneMarque && !d.suivant), 'Bravo : son ovulation arrive dès le jour 11.', 'Son cycle dure 25 jours : l’ovulation est plus tôt.'),
    defi<S>('hormones', 'Sans ovule', 'Retrouve les deux méthodes qui agissent sur l’ovaire et enregistre.', (s) => releve(s, (d) => d.reponses.pilule === 'ovaire' && d.reponses.implant === 'ovaire'), 'Bravo : sans ovulation, pas de fécondation.', 'Elles contiennent des hormones.'),
  ],
  limites: ['Les nombres de grossesses sont des moyennes en usage courant ; ils changent selon les études et le soin apporté.', 'Vie de l’ovule 48 h et des spermatozoïdes 72 h : valeurs du programme ; certains spermatozoïdes vivent jusqu’à 5 jours.', 'Les barrières et les spermatozoïdes sont très agrandis.', 'Le vrai choix dépend de la santé de la personne : seul un soignant peut conseiller.'],
  pistes: ['Pourquoi le stérilet est-il plus sûr que la pilule en usage courant ?', 'Comment expliquer à un ami que le premier rapport peut donner une grossesse ?', 'Quels sont les avantages d’espacer les naissances pour la mère, pour l’enfant, pour la famille ?', 'Exposé : interroge une sage-femme sur la planification familiale.'],
  exercices: [
    ['Dates', 'Le cycle d’une femme dure 30 jours et l’ovulation a lieu 14 jours avant les règles suivantes. Trouve le jour de l’ovulation et les jours féconds.', '30 − 14 = 16 : ovulation le jour 16. Jours féconds : du jour 13 au jour 18.'],
    ['Pour 100', 'Dans une ville imaginaire, 200 couples utilisent la pilule. Avec 7 grossesses pour 100 couples en un an, combien de grossesses attend-on ?', '7 × 2 = 14. On attend environ 14 grossesses, souvent dues à des oublis.'],
    ['Vrai ou faux', 'Corrige si besoin : a) Le préservatif empêche la nidation. b) Tous les cycles durent 28 jours. c) La pilule protège des infections.', 'a) Faux : il empêche les spermatozoïdes d’entrer. b) Faux : la durée varie d’une femme à l’autre et d’un mois à l’autre. c) Faux : seuls le préservatif et l’abstinence en protègent.'],
  ],
  analyse: (s) => {
    const notes: string[] = [];
    const d = donnees(s).filter((x) => x.poste === 'fecondite' && x.suivant).at(-1);
    if (d) notes.push(`Au cycle suivant, ${d.oublies} jours féconds n’étaient pas prévus : le calendrier n’est pas une protection.`);
    return tableau(['n°', 'Situation', 'Résultat'], s.mesures.map(({ n, donnees: x }) => [n, x.texte, x.valeur]), notes);
  },
  montage: (_m, d) => (d === 'sures' ? contraceptionDepart({ poste: 'efficacite' }) : d === 'court' ? contraceptionDepart({ poste: 'fecondite', femme: 'b' }) : contraceptionDepart()),
});
