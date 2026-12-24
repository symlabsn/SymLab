/**
 * SVT 4e, leçon L3 « Le sang : composition et maladies ». Atelier : vaisseau ouvert, frottis au
 * microscope, sédimentation et coagulation, analyses de quatre patients fictifs. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { sangDepart, type Sang } from '../models/sang/modele';
import { moteurSang, type MesureSang } from '../models/sang/moteur';

type S = { montage: Sang; mesures: { n: number; donnees: MesureSang }[]; vus: string[] };
const releve = (s: S, f: (d: MesureSang) => boolean) => donnees(s).some(f);

export const sang4e = atelier4e({
  id: 'sang-composition-4e',
  moteur: moteurSang,
  dossier: 'sang-composition',
  chapitre: 'svt-4e:L3',
  titre: 'Une goutte de sang à la loupe',
  duree: 60,
  problematique: 'Une goutte de sang peut-elle dire de quelle maladie souffre une personne ?',
  objectifs: ['Reconnaître les cellules du sang au microscope.', 'Distinguer plasma et sérum, sédimentation et coagulation.', 'Lire une analyse de sang.', 'Relier anémie, drépanocytose et leucémie à leurs signes dans le sang.'],
  competences: ['Utiliser un microscope', 'Comparer à une norme', 'Interpréter une analyse', 'Conclure'],
  prerequis: ['Le microscope (SVT 6e).', 'Digestion et absorption (leçon 2).'],
  materiel: [
    ['vaisseau-ouvert', 'Petit vaisseau où coulent les cellules.'],
    ['robinet-o2', 'Règle le dioxygène du sang.'],
    ['microscope-sang', 'Objectifs ×10, ×40 et ×100.'],
    ['lames-frottis', 'Gouttes de sang étalées et colorées de quatre patients.'],
    ['oculaire-frottis', 'Ce que l’œil voit : touche une cellule.'],
    ['tube-sedimentation', 'Sang avec anticoagulant.'],
    ['tube-coagulation', 'Sang sans anticoagulant.'],
    ['cube-sang', 'Un millimètre cube de sang, très agrandi.'],
    ['fiche-analyse', 'Nombres de cellules et valeurs normales.'],
  ],
  securite: ['En classe, on n’utilise jamais de sang humain : il peut transmettre des maladies. On observe des lames du commerce ou des images.', 'Seul un médecin pose un diagnostic. Les dossiers de cet atelier sont inventés.'],
  hypothese: ['On laisse un tube de sang avec anticoagulant reposer 24 heures. On verra…', ['un liquide rouge partout pareil', 'un liquide jaune en haut et un dépôt rouge en bas', 'un liquide rouge en haut et jaune en bas']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments.', 'Boîte à matériel ou scène.', vuTout('vaisseau-ouvert', 'robinet-o2', 'microscope-sang', 'lames-frottis', 'oculaire-frottis', 'tube-sedimentation', 'tube-coagulation', 'cube-sang', 'fiche-analyse')],
    ['net', 'Mets au point', 'Frottis du patient A : objectif ×40, puis une image nette.', 'Règle la vis jusqu’à voir le bord des cellules.', (s) => s.montage.trouvees.length > 0 || (s.montage.objectif >= 40 && Math.abs(s.montage.vis - (s.montage.objectif === 40 ? 55 : 60)) <= 3)],
    ['cellules', 'Reconnais les cellules', 'Touche une hématie, un polynucléaire, un lymphocyte et une plaquette, puis enregistre.', 'Le bouton « Chercher une autre cellule » en amène une nouvelle au centre.', (s) => releve(s, (d) => ['hematie', 'polynucleaire', 'lymphocyte', 'plaquette'].every((t) => d.trouvees.includes(t as never)))],
    ['repos', 'Laisse reposer', 'Deux tubes du patient A : attends au moins 6 heures et enregistre.', 'Compare le liquide jaune des deux tubes.', (s) => releve(s, (d) => d.poste === 'tubes' && d.heures >= 6 && d.patient === 'A')],
    ['faucilles', 'Quand le dioxygène manque', 'Vaisseau du patient C : diminue le dioxygène et enregistre le débit.', 'Regarde la forme des hématies.', (s) => releve(s, (d) => d.poste === 'vaisseau' && d.patient === 'C' && !d.o2)],
    ['dossiers', 'Résous les quatre dossiers', 'Compare chaque patient aux valeurs normales et conclus. Enregistre quand les quatre sont justes.', 'Pour B et C, regarde aussi le frottis.', (s) => releve(s, (d) => d.justes === 4)],
  ],
  questions: [
    qChoix('q1', 'Une cellule sans noyau, rouge, en forme de disque creux est…', ['un lymphocyte', 'une hématie', 'un monocyte'], 1, 'L’hématie contient l’hémoglobine, qui transporte le dioxygène.'),
    qChoix('q2', 'Le noyau d’un polynucléaire est…', ['absent', 'rond et unique', 'formé de plusieurs lobes'], 2, 'Un seul noyau, mais découpé en lobes reliés entre eux.'),
    qChoix('q3', 'Le liquide jaune au-dessus d’un caillot s’appelle…', ['le plasma', 'le sérum', 'la lymphe'], 1, 'Le plasma se voit quand le sang n’a pas coagulé.'),
    qNombre('q4', 'Un patient a 3 millions d’hématies par mm³. Combien en a-t-il dans 2 mm³ ?', 6, 'millions', '3 × 2 = 6.'),
    qChoix('q5', 'Une analyse montre 95 000 leucocytes par mm³. Cela fait penser à…', ['une anémie', 'une leucémie', 'un sang normal'], 1, 'La norme va de 4 000 à 10 000.'),
    qChoix('q6', 'La drépanocytose est…', ['contagieuse', 'due à un manque de fer', 'héréditaire'], 2, 'Elle est transmise par les parents. On ne l’attrape pas.'),
  ],
  conclusion: 'Le sang est formé d’un liquide jaune, le plasma, où baignent des cellules : les hématies, sans noyau, qui transportent le dioxygène grâce à l’hémoglobine ; les leucocytes (polynucléaires, lymphocytes, monocytes), qui défendent le corps ; les plaquettes, qui aident à arrêter les saignements. Avec un anticoagulant, les cellules se déposent sous le plasma : c’est la sédimentation. Sans lui, le sang coagule et le caillot laisse sortir le sérum. L’anémie est un manque d’hématies ou d’hémoglobine. La drépanocytose, héréditaire, déforme les hématies en faucille. La leucémie est un cancer où des leucocytes anormaux se multiplient.',
  defis: [
    defi<S>('blancs', 'Chasse aux globules blancs', 'Trouve les trois sortes de globules blancs du sang normal : polynucléaire, lymphocyte et monocyte. Enregistre.', (s) => releve(s, (d) => ['polynucleaire', 'lymphocyte', 'monocyte'].every((t) => d.trouvees.includes(t as never))), 'Bravo : le monocyte est le plus rare et le plus grand.', 'Regarde la forme du noyau, et déplace la lame.'),
    defi<S>('couche', 'La couche blanche', 'Trouve le patient dont le tube montre une couche blanche épaisse entre plasma et hématies, après au moins 3 heures. Enregistre.', (s) => releve(s, (d) => d.poste === 'tubes' && d.patient === 'D' && d.heures >= 3), 'Bravo : cette couche est faite de leucocytes. Le patient D en a beaucoup trop.', 'Essaie chaque patient.'),
    defi<S>('dossiers', 'Service d’urgence', 'Résous les quatre dossiers, puis enregistre.', (s) => releve(s, (d) => d.justes === 4), 'Bravo : analyse, frottis et signes vont dans le même sens.', 'Compte les hématies, puis les leucocytes, puis regarde les formes.'),
  ],
  limites: ['Sur les lames, les globules blancs sont environ cinq fois plus nombreux qu’en vrai, pour en trouver vite.', 'Dans le millimètre cube, une hématie dessinée en représente 100 000, un leucocyte 4 000, une plaquette 10 000.', 'Les couleurs dépendent du colorant ; en vrai, les globules blancs sont transparents.', 'Les patients et leurs résultats sont inventés. Un vrai diagnostic demande d’autres examens.'],
  pistes: ['Le sang du patient B est-il plus pâle au microscope ? Pourquoi ?', 'Rends le dioxygène au patient C : toutes les hématies reprennent-elles leur forme ?', 'Compare la hauteur du plasma des patients A et B.', 'Cherche une plaquette : combien de fois est-elle plus petite qu’une hématie ?'],
  exercices: [
    ['Lire une analyse', 'Une analyse donne : hématies 3 200 000 par mm³, leucocytes 6 500 par mm³, plaquettes 210 000 par mm³. Quelle valeur est anormale ? À quelle maladie penses-tu ?', 'Les hématies : la norme commence à 4 600 000 par mm³. Les autres valeurs sont normales. On pense à une anémie.'],
    ['Plasma ou sérum ?', 'On te donne deux tubes avec un liquide jaune au-dessus. Dans le premier, le dépôt rouge est liquide. Dans le second, c’est un bloc. Nomme les deux liquides.', 'Premier tube : le sang n’a pas coagulé, c’est du plasma. Second tube : le bloc est un caillot, le liquide est du sérum.'],
    ['Bien réagir', 'Un camarade atteint de drépanocytose a une crise en sport. Cite deux gestes utiles et une idée fausse à combattre.', 'L’aider à s’arrêter et à boire, prévenir un adulte et l’infirmerie ou le poste de santé. Idée fausse : « c’est contagieux ». La drépanocytose est héréditaire.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.valeur]);
    const notes: string[] = [];
    const vus = [...new Set(donnees(s).map((d) => d.patient))];
    vus.forEach((p) => { const a = donnees(s).find((d) => d.patient === p)!.analyse; notes.push(`Patient ${p} : hématies ${fr(a.hematies / 1e6, 1)} millions, leucocytes ${fr(a.leucocytes, 0)}, plaquettes ${fr(a.plaquettes, 0)} par mm³.`); });
    return tableau(['n°', 'Situation', 'Résultat'], lignes, notes);
  },
  montage: (_m, d) => (d === 'blancs' ? sangDepart({ poste: 'frottis', objectif: 40, vis: 55 }) : d === 'couche' ? sangDepart({ poste: 'tubes' }) : d === 'dossiers' ? sangDepart({ poste: 'analyse' }) : sangDepart()),
});
